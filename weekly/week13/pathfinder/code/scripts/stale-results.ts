const today = toKstDate(new Date());
const verified = loadVerified();
const policies = new Map(loadSnapshot().policies.map((policy) => [policy.id, policy]));
const ids = staleResults(savedJson as unknown as Record<string, VerifyResult>, today, process.argv.includes("--all"), (id) => {
  const policy = policies.get(id);
  return policy ? verificationVersion(policy, verified.get(id), today) : undefined;
});
