import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Gestion 360</h1>
        <form action="/auth/signout" method="post">
          <button className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100">
            Se déconnecter
          </button>
        </form>
      </header>
      <section className="rounded-xl border border-zinc-200 p-6">
        <Suspense fallback={<p className="text-zinc-400">Chargement…</p>}>
          <CurrentUser />
        </Suspense>
        <p className="mt-2 text-sm text-zinc-500">Tableau de bord à construire.</p>
      </section>
    </main>
  );
}

/** Lit la session à la requête : doit rester derrière un <Suspense>. */
async function CurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    redirect("/login");
  }

  return (
    <p className="text-zinc-600">
      Connecté en tant que <strong>{String(data.claims.email ?? "")}</strong>.
    </p>
  );
}
