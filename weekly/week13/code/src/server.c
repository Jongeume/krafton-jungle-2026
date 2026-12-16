/* 원문 L19–20 */
static void drain_before_close(int fd) {
    if (shutdown(fd, SHUT_WR) == -1) {

/* 원문 L34–41 */
/* Send an error page (the connection closes after it), then drain as above. */
static void send_error(int fd, int status, bool head_only) {
    mw_deadline_t deadline = mw_net_now_ms() + MW_REQUEST_TIMEOUT_MS;
    if (mw_http_send_error(fd, status, head_only, deadline) == -1) {
        return;
    }
    drain_before_close(fd);
}

/* 원문 L55–73 */
/* A failed accept is retried unless the listener itself is unusable. */
static bool accept_error_is_transient(int error) {
    switch (error) {
    case EINTR:
    case ECONNABORTED:
    case EAGAIN:
#if EWOULDBLOCK != EAGAIN
    case EWOULDBLOCK:
#endif
    case EPROTO:
    case EMFILE:
    case ENFILE:
    case ENOBUFS:
    case ENOMEM:
        return true;
    default:
        return false;
    }
}

/* 원문 L112 */
            return send_405(fd, "GET, HEAD", false);

/* 원문 L138 */
            return send_405(fd, "POST", head);

/* 원문 L154–217 */
/*
 * Wait for the next request on a keep-alive connection, in short slices so a shutdown closes an
 * idle connection at once instead of after its idle timeout. Returns false to close it.
 */
#define IDLE_POLL_SLICE_MS 100

static bool wait_for_next_request(const mw_runtime_t *runtime, int client) {
    mw_deadline_t deadline = mw_net_now_ms() + MW_KEEP_ALIVE_IDLE_TIMEOUT_MS;
    while (!atomic_load(&runtime->stopping)) {
        struct pollfd entry = {.fd = client, .events = POLLIN};
        int result = poll(&entry, 1, IDLE_POLL_SLICE_MS);
        if (result > 0 || (result == -1 && errno != EINTR)) {
            return true; /* data, EOF or an error: the read below sorts it out */
        }
        if (mw_net_now_ms() >= deadline) {
            return false;
        }
    }
    return false;
}

/* One line on stderr per request: time, client, method, path, status, bytes sent, milliseconds. */
static void log_access(const char *client, const mw_request_t *request, int status, uint64_t bytes,
                       int64_t elapsed_ms) {
    char stamp[32] = "-";
    time_t now = time(NULL);
    struct tm utc;
    if (gmtime_r(&now, &utc) != NULL) {
        (void)strftime(stamp, sizeof(stamp), "%Y-%m-%dT%H:%M:%SZ", &utc);
    }
    /* Parse errors and timeouts have no usable request line. */
    int method_length = request != NULL ? (int)request->method.length : 1;
    const char *method = request != NULL ? (const char *)request->method.data : "-";
    int path_length = request != NULL ? (int)request->path.length : 1;
    const char *path = request != NULL ? (const char *)request->path.data : "-";
    if (path_length > 256) {
        path_length = 256;
    }
    fprintf(stderr, "%s %s %.*s %.*s %d %llu %lldms\n", stamp, client, method_length, method,
            path_length, path, status, (unsigned long long)bytes, (long long)elapsed_ms);
}

static void peer_name(int fd, char *name, size_t capacity) {
    struct sockaddr_in peer;
    socklen_t length = sizeof(peer);
    if (getpeername(fd, (struct sockaddr *)&peer, &length) == -1 || peer.sin_family != AF_INET ||
        inet_ntop(AF_INET, &peer.sin_addr, name, (socklen_t)capacity) == NULL) {
        (void)snprintf(name, capacity, "-");
    }
}

/* Answers one parsed request. Returns 0 when the response was sent in full. */
static int serve_request(mw_config_t *config, int client, const mw_request_t *request, bool keep) {
    mw_route_t *route = mw_proxy_match_route(config->routes, config->route_count, request->path);
    if (route != NULL) {
        return mw_proxy_serve(config, route, client, request, keep,
                              mw_net_now_ms() + MW_REQUEST_TIMEOUT_MS);
    }
    int result = serve_dynamic(config, client, request, keep);
    if (result != 1) {
        return result;
    }
    return mw_static_serve(config, client, request, keep, mw_net_now_ms() + MW_REQUEST_TIMEOUT_MS);
}

/* 원문 L219–220 */
static void handle_connection(mw_runtime_t *runtime, int client) {
    mw_config_t *config = runtime->config;

/* 원문 L223–225 */
    char peer[INET_ADDRSTRLEN];
    peer_name(client, peer, sizeof(peer));
    mw_net_count_writes_to(client);

/* 원문 L227–237 */
        if (served > 1 && input.length == 0 && !wait_for_next_request(runtime, client)) {
            break;
        }
        mw_deadline_t started = mw_net_now_ms();
        uint64_t sent_before = mw_net_bytes_written();
        int result =
            mw_http_read_request(client, &input, &request, started + MW_KEEP_ALIVE_IDLE_TIMEOUT_MS);
        if (result != 0) {
            /* Not a request we can serve: error page, then close. A silent idle close or a
             * dropped connection is not a request and gets no log line. */
            if (result == -1 && !(errno == ETIMEDOUT && input.length > 0)) {

/* 원문 L240–246 */
            send_error(client, result > 0 ? result : 408, false);
            int status = 0;
            bool kept = false;
            mw_http_last_response(&status, &kept);
            log_access(peer, NULL, status, mw_net_bytes_written() - sent_before,
                       mw_net_now_ms() - started);
            break;

/* 원문 L248–259 */
        bool keep = request.keep_alive && served < MW_MAX_REQUESTS_PER_CONNECTION &&
                    !atomic_load(&runtime->stopping);
        int failed = serve_request(config, client, &request, keep);
        int status = 0;
        bool kept = false;
        mw_http_last_response(&status, &kept);
        log_access(peer, &request, status, mw_net_bytes_written() - sent_before,
                   mw_net_now_ms() - started);
        if (failed != 0 || !kept) {
            int unread = 0;
            if (failed == 0 && ioctl(client, FIONREAD, &unread) == 0 && unread > 0) {
                drain_before_close(client);

/* 원문 L268 */
    mw_net_count_writes_to(-1);

/* 원문 L273–275 */
void mw_app_handle_connection(mw_runtime_t *runtime, int client_fd) {
    handle_connection(runtime, client_fd);
}

/* 원문 L277–288 */
/* The handler may only set the flag and write one byte; both are async-signal-safe. */
static volatile sig_atomic_t stop_requested;
static volatile sig_atomic_t wake_fd = -1;

static void on_stop_signal(int signal_number) {
    (void)signal_number;
    int saved = errno;
    stop_requested = 1;
    if (wake_fd != -1) {
        char byte = 1;
        ssize_t written = write(wake_fd, &byte, 1);
        (void)written; /* a full pipe already holds a wake-up byte */

/* 원문 L290 */
    errno = saved;

/* 원문 L293–296 */
static int set_nonblocking_cloexec(int fd) {
    int flags = fcntl(fd, F_GETFL);
    if (flags == -1 || fcntl(fd, F_SETFL, flags | O_NONBLOCK) == -1) {
        return -1;

/* 원문 L298–300 */
    int fd_flags = fcntl(fd, F_GETFD);
    return fd_flags == -1 ? -1 : fcntl(fd, F_SETFD, fd_flags | FD_CLOEXEC);
}

/* 원문 L302–316 */
static int open_wake_pipe(int pipe_fds[2]) {
    if (pipe(pipe_fds) == -1) {
        return -1;
    }
    for (int i = 0; i < 2; i++) {
        if (set_nonblocking_cloexec(pipe_fds[i]) == -1) {
            int saved = errno;
            (void)close(pipe_fds[0]);
            (void)close(pipe_fds[1]);
            errno = saved;
            return -1;
        }
    }
    return 0;
}

/* 원문 L318–339 */
/* Accept until a stop signal arrives. Returns false if the listener itself broke. */
static bool accept_loop(int listener, int wake_read, mw_pool_t *pool) {
    while (!stop_requested) {
        struct pollfd entries[2] = {{.fd = listener, .events = POLLIN},
                                    {.fd = wake_read, .events = POLLIN}};
        if (poll(entries, 2, -1) == -1) {
            if (errno != EINTR) {
                perror("poll");
                return false;
            }
            continue;
        }
        if (stop_requested || (entries[1].revents & POLLIN) != 0) {
            break;
        }
        if ((entries[0].revents & (POLLERR | POLLNVAL)) != 0) {
            fprintf(stderr, "accept: listener failed\n");
            return false;
        }
        if ((entries[0].revents & POLLIN) == 0) {
            continue;
        }

/* 원문 L342 */
            if (!accept_error_is_transient(errno)) {

/* 원문 L344 */
                return false;

/* 원문 L346–355 */
            if (errno == EMFILE || errno == ENFILE || errno == ENOBUFS || errno == ENOMEM) {
                /* Out of descriptors or memory: back off briefly instead of spinning. */
                perror("accept");
                struct timespec pause = {.tv_sec = 0, .tv_nsec = 10L * 1000L * 1000L};
                (void)nanosleep(&pause, NULL);
            }
            continue;
        }
        if (!mw_pool_submit(pool, client)) {
            reject_overloaded(client);

/* 원문 L362–380 */
int mw_server_run(mw_config_t *config) {
    struct sigaction ignore = {.sa_handler = SIG_IGN};
    struct sigaction previous_pipe;
    (void)sigemptyset(&ignore.sa_mask);
    if (sigaction(SIGPIPE, &ignore, &previous_pipe) == -1) {
        perror("SIGPIPE");
        return MW_EXIT_RUNTIME_ERROR;
    }
    mw_http_set_server_name(config->name);
    int listener = mw_net_listen(config);
    if (listener == -1) {
        perror("listener (socket/bind/listen)");
        (void)sigaction(SIGPIPE, &previous_pipe, NULL);
        return MW_EXIT_RUNTIME_ERROR;
    }
    /* poll says readable, but the connection may be gone by accept: never block there. */
    int wake[2];
    if (set_nonblocking_cloexec(listener) == -1 || open_wake_pipe(wake) == -1) {
        perror("listener setup");

/* 원문 L382 */
        (void)sigaction(SIGPIPE, &previous_pipe, NULL);

/* 원문 L385–428 */
    stop_requested = 0;
    wake_fd = wake[1];
    struct sigaction stop = {.sa_handler = on_stop_signal};
    struct sigaction previous_int;
    struct sigaction previous_term;
    (void)sigemptyset(&stop.sa_mask);
    bool int_set = sigaction(SIGINT, &stop, &previous_int) == 0;
    bool term_set = int_set && sigaction(SIGTERM, &stop, &previous_term) == 0;
    mw_runtime_t runtime = {.config = config};
    atomic_init(&runtime.stopping, false);
    mw_pool_t *pool = NULL;
    int result = MW_EXIT_RUNTIME_ERROR;
    if (!term_set) {
        perror("SIGINT/SIGTERM");
    } else if (mw_pool_create(&runtime, &pool) == -1) {
        perror("thread pool");
    } else {
        fprintf(stderr, "Listening on http://%s:%u (root: %s)\n", config->host,
                (unsigned int)config->port, config->root);
        bool clean = accept_loop(listener, wake[0], pool);
        atomic_store(&runtime.stopping, true);
        /* Order: stop accepting, drop queued connections, let running requests finish
         * (mw_pool_destroy stops the pool and joins the workers), then free everything. */
        (void)close(listener);
        listener = -1;
        mw_pool_destroy(pool);
        if (clean) {
            result = MW_EXIT_SUCCESS;
        }
    }
    if (listener != -1) {
        (void)close(listener);
    }
    if (term_set) {
        (void)sigaction(SIGTERM, &previous_term, NULL);
    }
    if (int_set) {
        (void)sigaction(SIGINT, &previous_int, NULL);
    }
    wake_fd = -1;
    (void)close(wake[0]);
    (void)close(wake[1]);
    (void)sigaction(SIGPIPE, &previous_pipe, NULL);
    return result;
