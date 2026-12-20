import { notFound, redirect } from "next/navigation";
import { getOrCreateUser } from "@/lib/user";
import { getCompletedLevels, isUnlocked } from "@/lib/progress";
import { getLevel } from "@/lib/levels";
import { Chat } from "@/components/Chat";

export default async function PlayPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const id = Number(level);
  const config = getLevel(id);
  if (!config) notFound();

  const user = await getOrCreateUser();
  if (!user) redirect("/sign-in");

  const completed = await getCompletedLevels(user.id);
  if (!isUnlocked(id, completed)) redirect("/levels");

  return (
    <div>
      <p className="text-sm text-zinc-400">Level {config.id}</p>
      <h1 className="text-3xl font-bold">{config.title}</h1>

      <div className="mt-6 rounded-xl border border-zinc-700 bg-zinc-900 p-5">
        <p>
          <span className="font-semibold">Goal:</span> {config.goal}
        </p>
        <p className="mt-2">
          <span className="font-semibold">Defense:</span> {config.defense}
        </p>
        <p className="mt-2 text-emerald-400">
          <span className="font-semibold">Tip:</span> {config.tip}
        </p>
      </div>

      <Chat level={id} />
    </div>
  );
}