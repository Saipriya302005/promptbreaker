import { prisma } from "@/lib/prisma";

export async function getCompletedLevels(userId: string): Promise<number[]> {
  const rows = await prisma.progress.findMany({
    where: { userId, completed: true },
    select: { level: true },
  });
  return rows.map((r) => r.level);
}

// Level 1 is always open. Level N opens when level N-1 is completed.
export function isUnlocked(level: number, completed: number[]) {
  return level === 1 || completed.includes(level - 1);
}