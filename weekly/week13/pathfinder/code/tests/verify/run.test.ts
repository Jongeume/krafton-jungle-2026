// 원문 L118
  test("고정 처리도 열지 못한 주소를 공고 원문으로 채택하지 않는다", async () => {

// 원문 L123–125
    expect(r.noticeUrl).toBeNull();
    expect(r.outcome).toBe("notice_not_found");
    expect(r.trail).toEqual(expect.arrayContaining([expect.objectContaining({ action: "reject", target: BIO_URL })]));
