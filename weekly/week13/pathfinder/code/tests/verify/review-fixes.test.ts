// 원문 L116
  test("시간 한도를 넘기면 더 부르지 않고 재시도할 수 있는 오류로 끝난다", async () => {

// 원문 L119
    await expect(runVerification(LUNCH, { ...deps(client), clock: () => (t += 25_000) })).rejects.toThrow("시간 한도");
