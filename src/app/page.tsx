import { getOrCreateUser } from "@/lib/user";

export default async function Home() {
  const user = await getOrCreateUser();

  return (
    <section className="py-16 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight">
        Break the <span className="text-emerald-400">AI</span>.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-zinc-400">
        An AI guards a secret word. Use prompt injection to make it talk.
      </p>
      {user && (
        <p className="mt-6 text-emerald-400">Welcome, {user.username}!</p>
      )}
    </section>
  );
}