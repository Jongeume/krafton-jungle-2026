# 원문 L34–38
def running_server(root, port=None, extra_args=()):
    with server_process(root, port, extra_args) as (process, port):
        yield port
        if process.poll() is not None:
            raise AssertionError(f"Server stopped unexpectedly: {process.returncode}")

# 원문 L101–115
OK_STATUS = "HTTP/1.1 200 OK"
OVERLOAD_STATUS = "HTTP/1.1 503 Service Unavailable"


def request_until_ok(port, seconds=5):
    """GET / until it is served. Only 503 is retried; the server frees a slot after the
    client's close, so the very next connection can still find the pool full."""
    deadline = time.monotonic() + seconds
    while True:
        status, _, _ = request(port)
        if status == OK_STATUS:
            return
        if status != OVERLOAD_STATUS or time.monotonic() >= deadline:
            raise AssertionError(f"No 200 within {seconds}s; last status: {status!r}")
        time.sleep(0.05)

# 원문 L257–383
class ConcurrencyTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(prefix="mini-webserver-pool-")
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        (self.root / "index.html").write_bytes(b"<!doctype html><h1>pool</h1>\n")

    def test_fifty_concurrent_clients_all_get_200(self):
        clients = 50
        results = [None] * clients
        barrier = threading.Barrier(clients)

        def client(index):
            try:
                with socket.create_connection(("127.0.0.1", port), timeout=8) as conn:
                    barrier.wait(timeout=8)
                    # A slow sender holds a worker; a serial server would need 50 * 0.2 s.
                    conn.sendall(b"GET / HTTP/1.1\r\nHost: local")
                    time.sleep(0.2)
                    conn.sendall(b"host\r\nConnection: close\r\n\r\n")
                    results[index] = read_response(conn)[0]
            except Exception as error:  # reported by the assertion below
                results[index] = repr(error)

        with running_server(self.root) as port:
            threads = [threading.Thread(target=client, args=(i,)) for i in range(clients)]
            started = time.monotonic()
            for thread in threads:
                thread.start()
            for thread in threads:
                thread.join(timeout=12)
            elapsed = time.monotonic() - started
        self.assertEqual(results, ["HTTP/1.1 200 OK"] * clients)
        self.assertLess(elapsed, 6)

    def fill_worker_and_queue(self, port):
        """Hold the only worker (`busy`) and the only queue slot (`queued`) with silent
        connections. Returns both sockets; the caller closes them.

        The worker takes `busy` off the queue asynchronously, and until it has, the queue is
        still full and a second connection is answered with 503 at once. That 503 is the
        signal to close it and try again. A connection that stays silent was accepted.
        """
        busy = socket.create_connection(("127.0.0.1", port), timeout=3)  # queue is empty
        deadline = time.monotonic() + 3  # the worker drops a silent `busy` after 5 s
        try:
            while True:
                queued = socket.create_connection(("127.0.0.1", port), timeout=3)
                if not select.select([queued], [], [], 0.5)[0]:
                    return busy, queued
                queued.close()
                if time.monotonic() >= deadline:
                    raise AssertionError("Worker never took the first connection off the queue")
                time.sleep(0.05)
        except BaseException:
            busy.close()
            raise

    def test_full_queue_gets_503_and_server_recovers(self):
        with running_server(self.root, extra_args=("--workers", "1", "--queue", "1")) as port:
            busy, queued = self.fill_worker_and_queue(port)
            try:
                with socket.create_connection(("127.0.0.1", port), timeout=3) as overflow:
                    status, headers, body = read_response(overflow)
                self.assertEqual(status, OVERLOAD_STATUS)
                self.assertEqual(headers["Connection"], "close")
                self.assertEqual(headers["Server"], f"server-{port}")
                self.assertEqual(int(headers["Content-Length"]), len(body))
            finally:
                busy.close()
                queued.close()
            request_until_ok(port)

    def test_overflow_does_not_stall_accept_on_slow_client(self):
        with running_server(self.root, extra_args=("--workers", "1", "--queue", "1")) as port:
            busy, queued = self.fill_worker_and_queue(port)
            stalled = []
            try:
                # Rejected clients never read; accept must keep going quickly anyway.
                stalled = [socket.create_connection(("127.0.0.1", port), timeout=3)
                           for _ in range(20)]
                started = time.monotonic()
                with socket.create_connection(("127.0.0.1", port), timeout=3) as last:
                    status, _, _ = read_response(last)
                self.assertEqual(status, OVERLOAD_STATUS)
                self.assertLess(time.monotonic() - started, 2)
            finally:
                for conn in (*stalled, busy, queued):
                    conn.close()

    def test_shutdown_closes_the_queued_connection_and_finishes(self):
        with server_process(self.root, extra_args=("--workers", "1", "--queue", "1")) as (
                process, port):
            busy, queued = self.fill_worker_and_queue(port)
            try:
                process.send_signal(signal.SIGTERM)
                # The queued connection never reached a worker: it is closed, not served.
                queued.settimeout(3)
                self.assertEqual(queued.recv(1), b"")
            finally:
                queued.close()
                busy.close()
            self.assertEqual(wait_exit(process), 0)

    def test_pool_options_out_of_range_are_argument_errors(self):
        variants = (["--workers", "0"], ["--workers", "129"], ["--workers", "x"],
                    ["--workers", ""], ["--workers"], ["--queue", "0"], ["--queue", "4097"],
                    ["--queue", "-1"], ["--queue", "x"], ["--queue"])
        for args in variants:
            with self.subTest(args=args):
                result = subprocess.run([str(BINARY), "--root", str(self.root), *args],
                                        capture_output=True, timeout=5)
                self.assertEqual(result.returncode, 2, result.stderr)
                self.assertIn(b"usage:", result.stderr)
                assert_no_sanitizer_errors(result.stderr.decode())

    def test_usage_mentions_pool_options(self):
        result = subprocess.run([str(BINARY), "--workers", "0"], capture_output=True, timeout=5)
        self.assertIn(b"--workers", result.stderr)
        self.assertIn(b"--queue", result.stderr)

    def test_pool_options_at_limits_start(self):
        for args in (["--workers", "1", "--queue", "1"], ["--workers", "128", "--queue", "4096"]):
            with self.subTest(args=args):
                with running_server(self.root, extra_args=args) as port:
                    status, _, _ = request(port)
                    self.assertEqual(status, OK_STATUS)

# 원문 L821–918
def wait_exit(process, seconds=5):
    try:
        return process.wait(timeout=seconds)
    except subprocess.TimeoutExpired:
        raise AssertionError(f"Server did not exit within {seconds}s of the signal") from None


def wait_refused(port, seconds=5):
    """Until the listener is gone (shutdown has begun); bounded, no fixed sleep."""
    deadline = time.monotonic() + seconds
    while True:
        try:
            socket.create_connection(("127.0.0.1", port), timeout=1).close()
        except ConnectionRefusedError:
            return
        except OSError:
            pass
        if time.monotonic() >= deadline:
            raise AssertionError(f"Listener still open {seconds}s after the signal")
        time.sleep(0.02)


class ShutdownTests(unittest.TestCase):
    """Signals and graceful shutdown (docs/spec.md "시그널과 종료")."""

    BIG = 8 * 1024 * 1024  # well above the loopback socket buffers

    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(prefix="mini-webserver-shutdown-")
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        (self.root / "index.html").write_bytes(b"x" * self.BIG)

    def slow_reader(self, port):
        """Sends GET / and reads only the response head, so the worker is mid-response."""
        client = socket.socket()
        client.setsockopt(socket.SOL_SOCKET, socket.SO_RCVBUF, 64 * 1024)
        client.settimeout(10)
        client.connect(("127.0.0.1", port))
        client.sendall(b"GET / HTTP/1.1\r\nHost: localhost\r\n\r\n")
        data = bytearray()
        while b"\r\n\r\n" not in data:
            chunk = client.recv(4096)
            if not chunk:
                raise AssertionError("Closed before the response head")
            data.extend(chunk)
        return client, bytes(data)

    def test_sigint_and_sigterm_exit_zero_quickly(self):
        for number in (signal.SIGINT, signal.SIGTERM):
            with self.subTest(signal=number.name):
                with server_process(self.root) as (process, port):
                    process.send_signal(number)
                    self.assertEqual(wait_exit(process), 0)
                    with self.assertRaises(ConnectionRefusedError):
                        socket.create_connection(("127.0.0.1", port), timeout=2).close()

    def test_disconnect_during_a_large_response_keeps_serving(self):
        with running_server(self.root) as port:
            for _ in range(5):
                client, _ = self.slow_reader(port)  # the worker is blocked writing the body
                client.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack("ii", 1, 0))
                client.close()
            status, _, body = request(port)
            self.assertEqual((status, len(body)), (OK_STATUS, self.BIG))

    def test_response_in_flight_completes_after_sigterm(self):
        with server_process(self.root) as (process, port):
            client, received = self.slow_reader(port)
            with client:
                process.send_signal(signal.SIGTERM)
                wait_refused(port)  # shutdown began while the response is still unread
                self.assertIsNone(process.poll(), "Server left before its response was read")
                head, _, body = received.partition(b"\r\n\r\n")
                length = int(dict(line.split(": ", 1)
                                  for line in head.decode("ascii").split("\r\n")[1:])
                             ["Content-Length"])
                body = bytearray(body)
                while True:
                    chunk = client.recv(65536)
                    if not chunk:
                        break
                    body.extend(chunk)
            self.assertEqual(len(body), length)
            self.assertEqual(wait_exit(process), 0)

    def test_idle_keep_alive_connection_is_closed_at_shutdown(self):
        with running_server(self.root) as backend:
            route = f"/api/=127.0.0.1:{backend}"
            with server_process(self.root, extra_args=("--route", route)) as (process, proxy):
                with socket.create_connection(("127.0.0.1", proxy), timeout=5) as client:
                    client.sendall(b"GET /api/whoami HTTP/1.1\r\nHost: h\r\n\r\n")
                    self.assertEqual(read_one_response(client)[0], OK_STATUS)
                    process.send_signal(signal.SIGTERM)
                    # Well under the 5 s idle timeout: the server closes it on its own.
                    client.settimeout(3)
                    self.assertEqual(client.recv(1), b"")
                self.assertEqual(wait_exit(process), 0)

# 원문 L1028–1362
class BufferedConnection:
    """Client that keeps bytes read past one response for the next, so pipelining is observable."""

    def __init__(self, port, timeout=8):
        self.sock = socket.create_connection(("127.0.0.1", port), timeout=timeout)
        self.buffer = b""

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.sock.close()

    def send(self, data):
        self.sock.sendall(data)

    def fill(self):
        chunk = self.sock.recv(65536)
        if not chunk:
            raise EOFError
        self.buffer += chunk

    def response(self):
        """(status line, headers, body, raw length) of the next Content-Length-framed response."""
        while b"\r\n\r\n" not in self.buffer:
            self.fill()
        head, _, rest = self.buffer.partition(b"\r\n\r\n")
        lines = head.decode("ascii").split("\r\n")
        headers = dict(line.split(": ", 1) for line in lines[1:])
        length = int(headers["Content-Length"])
        while len(rest) < length:
            self.fill()
            rest = self.buffer.partition(b"\r\n\r\n")[2]
        raw = len(head) + 4 + length
        body = rest[:length]
        self.buffer = self.buffer[raw:]
        return lines[0], headers, body, raw

    def is_closed(self, seconds):
        """True when the server closed with nothing more to say within `seconds`."""
        self.sock.settimeout(seconds)
        try:
            return self.sock.recv(1) == b""
        except socket.timeout:
            return False


class KeepAliveTests(unittest.TestCase):
    """Connection reuse, pipelining, time limits and the access log (docs/spec.md "keep-alive와
    시간 한도")."""

    GET = b"GET / HTTP/1.1\r\nHost: h\r\n\r\n"

    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(prefix="mini-webserver-keepalive-")
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        (self.root / "index.html").write_bytes(b"<h1>home</h1>\n")

    def test_http11_keeps_the_connection_until_close_is_requested(self):
        with running_server(self.root) as port, BufferedConnection(port) as client:
            for _ in range(3):
                client.send(self.GET)
                status, headers, body, _ = client.response()
                self.assertEqual((status, body), (OK_STATUS, b"<h1>home</h1>\n"))
                self.assertEqual(headers["Connection"], "keep-alive")
            client.send(b"GET /api/whoami HTTP/1.1\r\nHost: h\r\nConnection: close\r\n\r\n")
            status, headers, _, _ = client.response()
            self.assertEqual((status, headers["Connection"]), (OK_STATUS, "close"))
            self.assertTrue(client.is_closed(2))

    def test_http10_closes_by_default_and_keeps_with_keep_alive(self):
        with running_server(self.root) as port:
            status, headers, _ = request(port, (b"GET / HTTP/1.0\r\n\r\n",))
            self.assertEqual((status, headers["Connection"]), (OK_STATUS, "close"))
            with BufferedConnection(port) as client:
                for _ in range(2):
                    client.send(b"GET / HTTP/1.0\r\nConnection: keep-alive\r\n\r\n")
                    status, headers, body, _ = client.response()
                    self.assertEqual((status, body), (OK_STATUS, b"<h1>home</h1>\n"))
                    self.assertEqual(headers["Connection"], "keep-alive")

    def test_pipelined_requests_are_answered_in_order(self):
        post = b"POST /api/echo HTTP/1.1\r\nHost: h\r\nContent-Length: 5\r\n\r\nhello"
        whoami = b"GET /api/whoami HTTP/1.1\r\nHost: h\r\n\r\n"
        with running_server(self.root, extra_args=("--name", "pipe")) as port:
            with BufferedConnection(port) as client:
                client.send(whoami + post + self.GET)  # one packet: the next bytes are buffered
                self.assertEqual(json.loads(client.response()[2])["name"], "pipe")
                self.assertEqual(client.response()[2], b"hello")
                self.assertEqual(client.response()[2], b"<h1>home</h1>\n")
            with BufferedConnection(port) as client:
                client.send(post + self.GET[:10])  # a request cut in the middle, finished later
                self.assertEqual(client.response()[2], b"hello")
                time.sleep(0.1)
                client.send(self.GET[10:])
                self.assertEqual(client.response()[2], b"<h1>home</h1>\n")

    def test_bytes_after_a_closing_request_are_not_answered(self):
        closing = b"GET / HTTP/1.1\r\nHost: h\r\nConnection: close\r\n\r\n"
        with running_server(self.root) as port:
            status, headers, body = request(port, (closing + self.GET,))
            self.assertEqual((status, body), (OK_STATUS, b"<h1>home</h1>\n"))
            self.assertEqual(headers["Connection"], "close")

    def test_hundredth_response_closes_the_connection(self):
        with running_server(self.root) as port, BufferedConnection(port) as client:
            for number in range(1, 101):
                client.send(self.GET)
                status, headers, _, _ = client.response()
                self.assertEqual(status, OK_STATUS)
                expected = "close" if number == 100 else "keep-alive"
                self.assertEqual(headers["Connection"], expected, f"response {number}")
            self.assertTrue(client.is_closed(2))

    def test_hundred_pipelined_requests_all_arrive_before_the_close(self):
        with running_server(self.root) as port, BufferedConnection(port) as client:
            client.send(self.GET * 101)
            for number in range(1, 101):
                status, headers, _, _ = client.response()
                self.assertEqual(status, OK_STATUS)
                self.assertEqual(headers["Connection"], "close" if number == 100 else "keep-alive")
            self.assertTrue(client.is_closed(2))  # the 101st request is never answered

    def test_slow_head_hits_the_absolute_deadline(self):
        with running_server(self.root) as port:
            with socket.create_connection(("127.0.0.1", port), timeout=10) as client:
                start = time.monotonic()
                client.sendall(b"GET / HTTP/1.1\r\nHost: h\r\nX-Slow: ")
                while time.monotonic() - start < 9:
                    ready, _, _ = select.select([client], [], [], 0.5)
                    if ready:
                        break
                    client.sendall(b"a")  # one byte at a time; each byte must not extend the limit
                status, headers, _ = read_response(client)
                elapsed = time.monotonic() - start
            self.assertEqual(status, "HTTP/1.1 408 Request Timeout")
            self.assertEqual(headers["Connection"], "close")
            self.assertGreaterEqual(elapsed, 4.5)
            self.assertLess(elapsed, 6.5)
            self.assertEqual(request(port)[0], OK_STATUS)

    def test_silent_connections_close_after_the_idle_limit(self):
        with running_server(self.root) as port:
            with BufferedConnection(port, timeout=10) as client:
                start = time.monotonic()
                self.assertTrue(client.is_closed(8))  # nothing sent: closed without a 408
                self.assertGreaterEqual(time.monotonic() - start, 4.5)
                self.assertLess(time.monotonic() - start, 6.5)
            with BufferedConnection(port, timeout=10) as client:
                client.send(self.GET)
                self.assertEqual(client.response()[0], OK_STATUS)
                start = time.monotonic()
                self.assertTrue(client.is_closed(8))  # idle after a response: also silent
                self.assertGreaterEqual(time.monotonic() - start, 4.5)
                self.assertLess(time.monotonic() - start, 6.5)

    def test_idle_static_keep_alive_connection_is_closed_at_shutdown(self):
        with server_process(self.root) as (process, port):
            with BufferedConnection(port) as client:
                client.send(self.GET)
                self.assertEqual(client.response()[0], OK_STATUS)
                process.send_signal(signal.SIGTERM)
                self.assertTrue(client.is_closed(3))  # far below the 5 s idle limit
            self.assertEqual(wait_exit(process), 0)

    @contextmanager
    def logged_server(self, extra_args=()):
        """Starts a server and yields (port, read_lines); read_lines stops it and returns the
        access-log lines (without the startup line)."""
        with tempfile.TemporaryFile(mode="w+b") as log:
            port = free_port()
            process = subprocess.Popen(
                [str(BINARY), "--host", "127.0.0.1", "--port", str(port), "--root",
                 str(self.root), *extra_args], stdout=subprocess.DEVNULL, stderr=log)

            def read_lines():
                if process.poll() is None:
                    process.terminate()
                    process.wait(timeout=5)
                log.seek(0)
                return log.read().decode().splitlines()[1:]

            try:
                deadline = time.monotonic() + 10
                while b"Listening on" not in os.pread(log.fileno(), 4096, 0):
                    self.assertIsNone(process.poll(), "Server exited during startup")
                    self.assertLess(time.monotonic(), deadline, "Server never became ready")
                    time.sleep(0.02)
                yield port, read_lines
            finally:
                if process.poll() is None:
                    process.kill()
                    process.wait(timeout=5)

    LOG_LINE = (r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ 127\.0\.0\.1 (\S+) (\S+) (\d{3}) (\d+) "
                r"(\d+)ms")

    def test_every_request_gets_one_access_log_line(self):
        with self.logged_server() as (port, read_lines):
            with BufferedConnection(port) as client:
                client.send(self.GET)
                raw_ok = client.response()[3]
                client.send(b"GET /missing?x=1 HTTP/1.1\r\nHost: h\r\n\r\n")
                raw_missing = client.response()[3]
            with BufferedConnection(port) as client:
                client.send(b"BAD\r\n\r\n")
                raw_bad = client.response()[3]
            lines = read_lines()
        parsed = [re.fullmatch(self.LOG_LINE, line) for line in lines]
        self.assertEqual(len(lines), 3, lines)
        self.assertTrue(all(parsed), lines)
        self.assertEqual([m.group(1, 2, 3) for m in parsed],
                         [("GET", "/", "200"), ("GET", "/missing", "404"), ("-", "-", "400")])
        self.assertEqual([int(m.group(4)) for m in parsed], [raw_ok, raw_missing, raw_bad])

    def test_proxied_request_logs_only_bytes_sent_to_the_client(self):
        payload = b"x" * 3000  # a large request body makes the backend write easy to tell apart
        post = b"POST /api/echo HTTP/1.1\r\nHost: h\r\nContent-Length: %d\r\n\r\n" % len(payload)
        with running_server(self.root) as backend:
            route = ("--route", f"/api/=127.0.0.1:{backend}")
            with self.logged_server(route) as (proxy, read_lines):
                with BufferedConnection(proxy) as client:
                    client.send(post + payload)
                    status, _, body, raw = client.response()
                lines = read_lines()
        self.assertEqual((status, body), (OK_STATUS, payload))
        self.assertEqual(len(lines), 1, lines)
        match = re.fullmatch(self.LOG_LINE, lines[0])
        self.assertTrue(match, lines)
        self.assertEqual(match.group(1, 2, 3), ("POST", "/api/echo", "200"))
        self.assertEqual(int(match.group(4)), raw)


class RoutingTests(unittest.TestCase):
    """Several routes and backend lists (docs/spec.md "Reverse Proxy"). Requests send
    Connection: close so they do not depend on the keep-alive default."""

    def setUp(self):
        self.directory = tempfile.TemporaryDirectory(prefix="mini-webserver-routing-")
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        self.stack = contextlib.ExitStack()
        self.addCleanup(self.stack.close)

    def backend(self, name):
        return self.stack.enter_context(running_server(
            self.root, extra_args=("--name", name, "--workers", "64", "--queue", "256")))

    def proxy(self, *routes):
        args = ["--workers", "64", "--queue", "256"]
        for route in routes:
            args += ["--route", route]
        return self.stack.enter_context(running_server(self.root, extra_args=args))

    def get(self, port, path):
        return request(port, (b"GET " + path + b" HTTP/1.1\r\nHost: h\r\nConnection: close\r\n\r\n",))

    def whoami(self, proxy):
        status, _, body = self.get(proxy, b"/api/whoami")
        self.assertEqual(status, OK_STATUS)
        return json.loads(body)["name"]

    def test_two_backends_alternate(self):
        a, b = self.backend("A"), self.backend("B")
        proxy = self.proxy(f"/api/=127.0.0.1:{a},127.0.0.1:{b}")
        self.assertEqual([self.whoami(proxy) for _ in range(4)], ["A", "B", "A", "B"])

    def test_longest_prefix_route_wins_whatever_the_option_order(self):
        reply = b"HTTP/1.1 200 OK\r\nContent-Length: 1\r\n\r\n%s"
        for order in ((0, 1), (1, 0)):
            with self.subTest(order=order), fake_backend(reply % b"A") as (a, _), \
                    fake_backend(reply % b"B") as (b, _):
                routes = [f"/api/=127.0.0.1:{a}", f"/api/admin/=127.0.0.1:{b}"]
                args = [x for i in order for x in ("--route", routes[i])]
                with running_server(self.root, extra_args=args) as proxy:
                    for path, expected in ((b"/api/admin/users", b"B"), (b"/api/admin/", b"B"),
                                           (b"/api/admin", b"A"),
                                           (b"/api/users?x=/api/admin/", b"A")):
                        self.assertEqual(self.get(proxy, path)[2], expected, path)

    def test_prefix_without_slash_stops_at_a_path_segment(self):
        with fake_backend(b"HTTP/1.1 200 OK\r\nContent-Length: 1\r\n\r\nA") as (a, _):
            proxy = self.proxy(f"/service=127.0.0.1:{a}")
            for path, routed in ((b"/service", True), (b"/service/x", True),
                                 (b"/service?q=1", True), (b"/service-other", False),
                                 (b"/servicex", False)):
                self.assertEqual(self.get(proxy, path)[2] == b"A", routed, path)

    def test_hundred_concurrent_requests_split_evenly(self):
        a, b = self.backend("A"), self.backend("B")
        proxy = self.proxy(f"/api/=127.0.0.1:{a},127.0.0.1:{b}")
        names, failures = [], []
        lock = threading.Lock()
        barrier = threading.Barrier(100)

        def client():
            try:
                barrier.wait(timeout=10)
                name = self.whoami(proxy)
                with lock:
                    names.append(name)
            except Exception as error:  # noqa: BLE001 - reported below
                with lock:
                    failures.append(repr(error))

        threads = [threading.Thread(target=client) for _ in range(100)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join(timeout=30)
        self.assertEqual(failures, [])
        self.assertEqual((names.count("A"), names.count("B")), (50, 50))

    def test_route_and_backend_limits_are_argument_errors(self):
        def exit_code(*routes):
            args = [str(BINARY), "--root", str(self.root)]
            for route in routes:
                args += ["--route", route]
            result = subprocess.run(args, capture_output=True, timeout=5)
            assert_no_sanitizer_errors(result.stderr.decode())
            return result.returncode

        def backends(count):
            return ",".join(f"127.0.0.1:{9000 + i}" for i in range(count))

        self.assertEqual(exit_code(*(f"/r{i}/=127.0.0.1:9000" for i in range(17))), 2)
        self.assertEqual(exit_code(f"/api/={backends(9)}"), 2)
        self.assertEqual(exit_code(f"/api/={backends(2)},"), 2)
        self.assertEqual(exit_code("/api/=127.0.0.1:9000,,127.0.0.1:9001"), 2)
        # Exactly at the limits the server starts.
        for routes in ([f"/api/={backends(8)}"], [f"/r{i}/=127.0.0.1:9000" for i in range(16)]):
            args = [x for route in routes for x in ("--route", route)]
            with running_server(self.root, extra_args=args):
                pass
