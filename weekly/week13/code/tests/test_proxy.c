    CHECK(match(routes, 3, "/api/%61dmin/x") == &routes[0] &&
          match(routes, 3, "/api%2Fadmin/") == NULL);
    CHECK(match(routes, 3, "/service/") == &routes[2] && match(routes, 3, "/servic") == NULL);
