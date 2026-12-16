/* 원문 L582–588 */
static _Thread_local int last_status;
static _Thread_local bool last_keep_alive;

void mw_http_last_response(int *status, bool *keep_alive) {
    *status = last_status;
    *keep_alive = last_keep_alive;
}

/* 원문 L592–593 */
    last_status = response->status;
    last_keep_alive = keep_alive;
