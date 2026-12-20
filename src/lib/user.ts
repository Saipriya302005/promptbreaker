import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

function pickUsername(
  clerkUser: Awaited<ReturnType<typeof currentUser>>,
  userId: string
) {
  return (
    clerkUser?.username ||
    clerkUser?.firstName ||
    clerkUser?.emailAddresses[0]?.emailAddress?.split("@")[0] ||
    `player-${userId.slice(-6)}`
  );
}

export async function getOrCreateUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  const username = pickUsername(clerkUser, userId);
  const email = clerkUser?.emailAddresses[0]?.emailAddress ?? "";

  return prisma.user.upsert({
    where: { clerkId: userId },
    update: { username, email },
    create: { clerkId: userId, username, email },
  });
}