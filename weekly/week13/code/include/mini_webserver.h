/* 원문 L162–165 */
/* Count the bytes mw_net_write_all sends to `fd` on the calling thread (one fd; -1 stops). */
void mw_net_count_writes_to(int fd);
/* The count so far; subtract two readings. Writes to other fds, e.g. a backend, are excluded. */
uint64_t mw_net_bytes_written(void);

/* 원문 L182–184 */
/* What this thread's latest mw_http_send_response sent: status and whether it kept the connection.
 */
void mw_http_last_response(int *status, bool *keep_alive);
