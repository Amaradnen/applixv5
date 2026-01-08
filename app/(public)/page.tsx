import Link from 'next/link';
import { Sparkles, CreditCard, LayoutGrid } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-4xl">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8 md:p-12 shadow-2xl">
          <div className="flex items-center gap-3 text-white/80">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="font-black tracking-tight">APPLIX</div>
            <span className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">v5</span>
          </div>

          <h1 className="mt-6 text-4xl md:text-5xl font-black text-white tracking-tight">
            AI Suite + NFC Studio
          </h1>
          <p className="mt-4 text-white/70 max-w-2xl">
            Une plateforme SaaS: génération IA (chat + images), création de cartes NFC, pages profil, commandes, et un dashboard admin.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <Feature icon={<LayoutGrid className="w-5 h-5" />} title="Dashboard" text="Stats, projets, commandes, profils." />
            <Feature icon={<Sparkles className="w-5 h-5" />} title="IA App" text="Chat multi-modèles + markdown + code blocks." />
            <Feature icon={<CreditCard className="w-5 h-5" />} title="NFC Studio" text="Studio Pro exact HTML via iframe." />
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link href="/dashboard" className="px-5 py-3 rounded-2xl bg-white text-slate-950 font-black text-center hover:bg-white/90">
              Ouvrir l'app
            </Link>
            <a href="#" className="px-5 py-3 rounded-2xl border border-white/10 bg-white/5 text-white/80 font-bold text-center hover:bg-white/10">
              Documentation (README)
            </a>
          </div>

          <div className="mt-10 text-xs text-white/50">
            Conseil: déployez sur Vercel + Postgres (Neon/Supabase) + Prisma.
          </div>
        </div>
      </div>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <div className="flex items-center gap-2 text-white">
        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">{icon}</div>
        <div className="font-black">{title}</div>
      </div>
      <p className="mt-2 text-sm text-white/70">{text}</p>
    </div>
  );
}
