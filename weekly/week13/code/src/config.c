/* 원문 L40–56 */
static bool parse_size(const char *text, size_t minimum, size_t maximum, size_t *result) {
    size_t value = 0;
    if (*text == '\0') {
        return false;
    }
    for (const unsigned char *p = (const unsigned char *)text; *p != '\0'; p++) {
        if (*p < '0' || *p > '9' || value > (maximum - (size_t)(*p - '0')) / 10U) {
            return false;
        }
        value = value * 10U + (size_t)(*p - '0');
    }
    if (value < minimum || value > maximum) {
        return false;
    }
    *result = value;
    return true;
}

/* 원문 L58–67 */
/* "host:port" in text[0..length): resolved once, the first getaddrinfo result is fixed for the
 * whole run. */
static bool parse_backend(mw_backend_t *backend, const char *text, size_t length) {
    const char *colon = NULL;
    for (size_t i = 0; i < length; i++) {
        if (text[i] == ':') {
            colon = text + i;
        }
    }
    if (colon == NULL) {

/* 원문 L70–73 */
    size_t host_length = (size_t)(colon - text);
    size_t port_length = length - host_length - 1U;
    char port_text[8];
    if (host_length == 0 || host_length > MW_MAX_BACKEND_HOST || port_length >= sizeof(port_text)) {

/* 원문 L76–81 */
    memcpy(port_text, colon + 1, port_length);
    port_text[port_length] = '\0';
    if (!parse_port(port_text, &backend->port)) {
        return false;
    }
    memcpy(backend->host, text, host_length);

/* 원문 L85 */
    int error = getaddrinfo(backend->host, port_text, &hints, &found);

/* 원문 L96–122 */
/* "/prefix=host:port[,host:port...]": up to MW_MAX_BACKENDS backends, tried in this order by the
 * round robin. The route is only counted once everything in it is valid. */
static bool parse_route(mw_config_t *config, const char *text) {
    const char *equals = strchr(text, '=');
    if (config->route_count == MW_MAX_ROUTES || text[0] != '/' || equals == NULL) {
        return false;
    }
    size_t prefix_length = (size_t)(equals - text);
    mw_route_t *route = &config->routes[config->route_count];
    if (prefix_length > MW_MAX_REQUEST_LINE) {
        return false;
    }
    size_t count = 0;
    for (const char *entry = equals + 1;;) {
        const char *comma = strchr(entry, ',');
        size_t length = comma != NULL ? (size_t)(comma - entry) : strlen(entry);
        if (count == MW_MAX_BACKENDS || !parse_backend(&route->backends[count], entry, length)) {
            return false;
        }
        count++;
        if (comma == NULL) {
            break;
        }
        entry = comma + 1;
    }
    memcpy(route->prefix, text, prefix_length);
    route->prefix[prefix_length] = '\0';

/* 원문 L126–127 */
    route->backend_count = count;
    route->next_backend = 0;

/* 원문 L156–164 */
        } else if (strcmp(argv[i], "--workers") == 0) {
            if (!parse_size(value, MW_MIN_WORKERS, MW_MAX_WORKERS, &config->workers)) {
                return invalid_config(config, "invalid workers");
            }
        } else if (strcmp(argv[i], "--queue") == 0) {
            if (!parse_size(value, MW_MIN_QUEUE_CAPACITY, MW_MAX_QUEUE_CAPACITY,
                            &config->queue_capacity)) {
                return invalid_config(config, "invalid queue");
            }

/* 원문 L174–176 */
                return invalid_config(
                    config,
                    "invalid route (/prefix=host:port[,host:port...], max 16 routes, 8 backends)");
