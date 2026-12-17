import { Suspense } from "react";
import { login, signup } from "./actions";

type SearchParams = Promise<{ message?: string }>;

async function Message({ searchParams }: { searchParams: SearchParams }) {
  const { message } = await searchParams;
  if (!message) return null;
  return <p className="rounded-md bg-zinc-100 p-2 text-sm text-zinc-700">{message}</p>;
}

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
      <form className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 shadow">
        <h1 className="text-2xl font-semibold">Gestion 360</h1>
        <p className="text-sm text-zinc-500">Connectez-vous pour continuer.</p>

        <label className="flex flex-col gap-1 text-sm">
          E-mail
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-md border border-zinc-300 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Mot de passe
          <input
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="current-password"
            className="rounded-md border border-zinc-300 px-3 py-2"
          />
        </label>

        <Suspense>
          <Message searchParams={searchParams} />
        </Suspense>

        <button
          formAction={login}
          className="rounded-md bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700"
        >
          Se connecter
        </button>
        <button
          formAction={signup}
          className="rounded-md border border-zinc-300 px-4 py-2 hover:bg-zinc-100"
        >
          Créer un compte
        </button>
      </form>
    </main>
  );
}
