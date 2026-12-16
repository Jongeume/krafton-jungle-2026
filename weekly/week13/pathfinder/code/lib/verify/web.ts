// 원문 L8–9
/** 페이지 하나가 시간 안에 안 열림(검증 전체 deadline과 다르다) */
class PageTimeout extends Error {}

// 원문 L31–49
const FOCUS_KEYWORDS = /지원\s*대상|신청\s*자격|자격|연령|나이|만\s*\d+\s*세|소득|중위|거주|주소|신청\s*기간|접수|모집\s*기간|지원\s*내용|지원\s*금액|제출\s*서류|구비\s*서류/;

/** AI에게 보낼 본문 줄이기: 자격·기간·서류 키워드 문단과 앞뒤 문단을 모아 limit자로 만든다. 없으면 앞에서 자른다 */
export function focusText(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const paras = text.split("\n");
  const picked = new Set<number>();
  let size = 0;
  for (let i = 0; i < paras.length && size < limit; i++) {
    if (!FOCUS_KEYWORDS.test(paras[i])) continue;
    for (const j of [i - 1, i, i + 1]) {
      if (j < 0 || j >= paras.length || picked.has(j)) continue;
      picked.add(j);
      size += paras[j].length + 1;
    }
  }
  if (!picked.size) return text.slice(0, limit);
  return [...picked].sort((a, b) => a - b).map((i) => paras[i]).join("\n").slice(0, limit);
}

// 원문 L103–113
/** 원본 HTML 의 <a href> 를 절대 주소와 글자로 뽑는다(http 계열만) */
export function extractLinks(html: string, baseUrl: string): { href: string; text: string }[] {
  const out: { href: string; text: string }[] = [];
  for (const m of html.matchAll(/<a\s[^>]*?href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try {
      const href = new URL(m[1].trim(), baseUrl).toString();
      if (/^https?:/.test(href)) out.push({ href, text: normalizeSpace(htmlToText(m[2])) });
    } catch { /* 잘못된 주소는 건너뛴다 */ }
  }
  return out;
}

// 원문 L116–117
  pageLinks(url: string): { href: string; text: string }[];
  openPage(url: string, signal?: AbortSignal): Promise<{ ok: boolean; text: string }>;

// 원문 L125
  const links = new Map<string, { href: string; text: string }[]>();

// 원문 L129–141
  async function fetchPage(url: string, options: RequestInit, signal?: AbortSignal) {
    const timeout = AbortSignal.timeout(LIMITS.timeoutMs);
    const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
    try {
      combined.throwIfAborted();
      const response = await fetchFn(url, { ...options, signal: combined });
      return { response, text: response.ok ? await response.text() : "" };
    } catch (error) {
      signal?.throwIfAborted();
      if (timeout.aborted) throw new PageTimeout();
      throw error;
    }
  }

// 원문 L143
  async function robotsFor(origin: string, signal?: AbortSignal): Promise<string> {

// 원문 L147–150
        const { text } = await fetchPage(`${origin}/robots.txt`, { redirect: "manual" }, signal);
        robotsCache.set(origin, text);
      } catch (error) {
        signal?.throwIfAborted();

// 원문 L158–161
    async openPage(url: string, signal?: AbortSignal) {
      // 이미 열어 둔 페이지는 다시 요청하지 않고 열기 횟수도 세지 않는다
      const cached = pages.get(url);
      if (cached !== undefined) return { ok: true, text: cached };

// 원문 L169
        let body = "";

// 원문 L173–174
          if (!robotsAllows(await robotsFor(u.origin, signal), u.pathname + u.search)) return { ok: false, text: "robots.txt가 이 페이지 수집을 허용하지 않습니다." };
          ({ response: res, text: body } = await fetchPage(current, { redirect: "manual", headers: { "user-agent": "galimgil-policy-verifier/0.1" } }, signal));

// 원문 L183–184
        signal?.throwIfAborted();
        const text = htmlToText(body).slice(0, LIMITS.maxChars);

// 원문 L186
        links.set(url, extractLinks(body, current));

// 원문 L189–190
        signal?.throwIfAborted();
        if (e instanceof PageTimeout) return { ok: false, text: "접속 시간 초과" };

// 원문 L194
    pageLinks: (url) => links.get(url) ?? [],
