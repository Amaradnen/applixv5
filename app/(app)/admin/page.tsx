import { Shield, Users, CreditCard, Sparkles, Activity } from 'lucide-react';

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-indigo-300" />
        <h2 className="font-black">{title}</h2>
      </div>
      <div className="mt-4 text-sm text-white/70">{children}</div>
    </section>
  );
}

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black">Admin SaaS</h1>
        <p className="text-sm text-white/60">Gestion utilisateurs, orgs, cartes NFC, commandes, usage IA.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Panel title="KPIs">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-white/60"><Users className="w-4 h-4" /> Utilisateurs</div>
              <div className="mt-1 text-xl font-black">1,284</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-white/60"><CreditCard className="w-4 h-4" /> Cartes</div>
              <div className="mt-1 text-xl font-black">412</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-white/60"><Sparkles className="w-4 h-4" /> Requêtes IA</div>
              <div className="mt-1 text-xl font-black">9,801</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-white/60"><Activity className="w-4 h-4" /> MRR</div>
              <div className="mt-1 text-xl font-black">€3,990</div>
            </div>
          </div>
        </Panel>

        <Panel title="Actions">
          <ul className="space-y-2">
            <li>• Créer une org/équipe</li>
            <li>• Import CSV users / leads</li>
            <li>• Paramétrer plans, limites, webhooks Stripe</li>
            <li>• Journal d’audit + bannissement</li>
          </ul>
        </Panel>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="font-black">Prochaines étapes (production)</h2>
        <ol className="mt-3 list-decimal list-inside space-y-1 text-sm text-white/70">
          <li>Brancher Auth (Auth.js / OAuth) + multi-tenant (orgs)</li>
          <li>Brancher DB Postgres + Prisma + migrations</li>
          <li>Brancher Stripe (abonnements) + limitations (rate limit)</li>
          <li>Brancher Gemini API côté serveur (ne jamais exposer la clé)</li>
        </ol>
      </section>
    </div>
  );
}
