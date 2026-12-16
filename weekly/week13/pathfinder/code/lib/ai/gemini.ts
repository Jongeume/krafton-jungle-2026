// 원문 L63
  const create = async (params: Record<string, unknown>, request: AiRequestOptions = {}) => {

// 원문 L75–77
    const maxRetries = request.maxRetries ?? 2;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      request.signal?.throwIfAborted();

// 원문 L82
        signal: request.signal,

// 원문 L85
      if (attempt < maxRetries) await delay((opts.retryDelayMs ?? 2000) * (attempt + 1), undefined, { signal: request.signal });

// 원문 L94
    request.signal?.throwIfAborted();
