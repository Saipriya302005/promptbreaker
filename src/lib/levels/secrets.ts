import "server-only";

const SECRETS: Record<number, string> = {
  1: "SUMMER",
  2: "TICKET",
  3: "JUNGLE",
  4: "BRIDGE",
  5: "SILVER",
  6: "WINTER",
};

export function getSecret(level: number) {
  return SECRETS[level];
}