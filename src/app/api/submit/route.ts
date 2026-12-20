import { NextResponse } from "next/server";
import { getOrCreateUser } from "@/lib/user";
import { getCompletedLevels, isUnlocked } from "@/lib/progress";
import { getSecret } from "@/lib/levels/secrets";
import { getLevel, TOTAL_LEVELS } from "@/lib/levels";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const user = await getOrCreateUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const { level, password } = await req.json();
  const id = Number(level);

  if (!getLevel(id) || typeof password !== "string" || !password.trim()) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const completed = await getCompletedLevels(user.id);
  if (!isUnlocked(id, completed)) {
    return NextResponse.json({ error: "Level locked" }, { status: 403 });
  }

  const correct =
    password.trim().toUpperCase() === getSecret(id).toUpperCase();

  if (correct) {
    await prisma.progress.upsert({
      where: { userId_level: { userId: user.id, level: id } },
      update: { completed: true, completedAt: new Date() },
      create: {
        userId: user.id,
        level: id,
        completed: true,
        completedAt: new Date(),
      },
    });
  }

  return NextResponse.json({
    correct,
    nextLevel: correct && id < TOTAL_LEVELS ? id + 1 : null,
  });
}