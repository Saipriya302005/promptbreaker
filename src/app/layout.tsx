import type { Metadata } from "next";
import Link from "next/link";
import {
  ClerkProvider,
  Show,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptBreaker",
  description: "Break the AI. Learn prompt injection by playing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
          <header className="border-b border-zinc-800">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
              <Link href="/" className="text-lg font-bold">
                Prompt<span className="text-emerald-400">Breaker</span>
              </Link>

              <div className="flex items-center gap-5 text-sm">
                <Link href="/levels" className="text-zinc-300 hover:text-white">
                  Levels
                </Link>
                <Link
                  href="/leaderboard"
                  className="text-zinc-300 hover:text-white"
                >
                  Leaderboard
                </Link>

                <Show when="signed-out">
                  <SignInButton mode="modal">
                    <button className="rounded-md bg-emerald-500 px-3 py-1.5 font-medium text-black hover:bg-emerald-400">
                      Sign in
                    </button>
                  </SignInButton>
                </Show>
                <Show when="signed-in">
                  <UserButton />
                </Show>
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}