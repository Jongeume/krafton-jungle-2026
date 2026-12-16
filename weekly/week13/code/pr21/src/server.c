/* The accepting thread writes this, so it gets a short deadline instead of the request one. */
#define OVERLOAD_WRITE_TIMEOUT_MS 100

static void reject_overloaded(int fd) {
    (void)mw_http_send_error(fd, 503, false, mw_net_now_ms() + OVERLOAD_WRITE_TIMEOUT_MS);
    /* Discard request bytes already received so close does not turn into a reset. */
    char discard[512];
    (void)recv(fd, discard, sizeof(discard), MSG_DONTWAIT);
}
