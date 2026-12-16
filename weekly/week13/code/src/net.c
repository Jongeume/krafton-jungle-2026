/* 원문 L11–20 */
static _Thread_local uint64_t bytes_written;
static _Thread_local int counted_fd = -1;

void mw_net_count_writes_to(int fd) {
    counted_fd = fd;
}

uint64_t mw_net_bytes_written(void) {
    return bytes_written;
}

/* 원문 L164–166 */
        if (fd == counted_fd) {
            bytes_written += (uint64_t)count;
        }
