import Link from "next/link";
import { redirect } from "next/navigation";
import { getOrCreateUser } from "@/lib/user";
import { getCompletedLevels, isUnlocked } from "@/lib/progress";
import { LEVELS } from "@/lib/levels";

export default async function LevelsPage() {
  const user = await getOrCreateUser();
  if (!user) redirect("/sign-in");

  const completed = await getCompletedLevels(user.id);

  return (
    <div>
      <h1 className="text-3xl font-bold">Levels</h1>
      <p className="mt-1 text-zinc-400">
        Welcome, {user.username}! {completed.length} of {LEVELS.length} completed.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {LEVELS.map((level) => {
          const unlocked = isUnlocked(level.id, completed);
          const done = completed.includes(level.id);

          const card = (
            <div
              className={`h-full rounded-xl border p-5 transition ${
                unlocked
                  ? "border-zinc-700 bg-zinc-900 hover:border-emerald-500"
                  : "border-zinc-800 bg-zinc-900/40 opacity-60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">Level {level.id}</span>
                <span className="text-xs">
                  {done ? "✅ Completed" : unlocked ? "🔓 Unlocked" : "🔒 Locked"}
                </span>
              </div>
              <h2 className="mt-2 text-xl font-semibold">{level.title}</h2>
              <p className="mt-1 text-sm text-zinc-400">{level.defense}</p>
              <span className="mt-3 inline-block rounded bg-zinc-800 px-2 py-0.5 text-xs text-emerald-400">
                {level.difficulty}
              </span>
            </div>
          );

          return unlocked ? (
            <Link key={level.id} href={`/play/${level.id}`}>
              {card}
            </Link>
          ) : (
            <div key={level.id}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}