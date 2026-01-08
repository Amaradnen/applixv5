import { ArrowUpRight, Users, CreditCard, Sparkles, Activity } from 'lucide-react';

function Stat({ title, value, hint, icon: Icon }: { title: string; value: string; hint: string; icon: any }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-white/50 font-bold uppercase tracking-wider">{title}</div>
          <div className="mt-2 text-3xl font-black text-white">{value}</div>
          <div className="mt-1 text-sm text-white/60">{hint}</div>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white/70" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white">Dashboard</h1>
            <p className="text-white/60 mt-1">Vue d’ensemble — ventes NFC, pages profils, et usage IA.</p>
          </div>
          <div className="flex gap-2">
            <a href="/ai" className="px-4 py-2 rounded-2xl bg-indigo-600 text-white font-bold inline-flex items-center gap-2">
              Ouvrir IA <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="/nfc" className="px-4 py-2 rounded-2xl bg-white text-black font-bold inline-flex items-center gap-2">
              NFC Studio <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat title="Utilisateurs" value="1,284" hint="+7% cette semaine" icon={Users} />
        <Stat title="Cartes NFC" value="356" hint="Commandes confirmées" icon={CreditCard} />
        <Stat title="IA" value="12,940" hint="Messages générés" icon={Sparkles} />
        <Stat title="Revenus" value="€4,230" hint="(démo)" icon={Activity} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6">
          <div className="font-black text-white">À faire (setup production)</div>
          <ul className="mt-4 space-y-2 text-sm text-white/70 list-disc pl-5">
            <li>Connecter PostgreSQL (Supabase/Neon) + Prisma</li>
            <li>Ajouter Auth (Auth.js / NextAuth) + organisations</li>
            <li>Stripe (abonnements, invoices) ou checkout local</li>
            <li>Activer Gemini API via route server (/api/ai/chat)</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6">
          <div className="font-black text-white">Dernières commandes (démo)</div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-white/60">
                <tr>
                  <th className="text-left p-3">ID</th>
                  <th className="text-left p-3">Produit</th>
                  <th className="text-left p-3">Montant</th>
                  <th className="text-left p-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  { id: 'APX-71C2', product: 'Carte Metal Noir', amount: '7,900 DA', status: 'Paid' },
                  { id: 'APX-19FA', product: 'Carte PVC', amount: '2,800 DA', status: 'Paid' },
                  { id: 'APX-02BC', product: 'Profil Pro Annuel', amount: '4,900 DA', status: 'Active' }
                ].map((r) => (
                  <tr key={r.id} className="text-white/80">
                    <td className="p-3 font-mono text-xs">{r.id}</td>
                    <td className="p-3">{r.product}</td>
                    <td className="p-3">{r.amount}</td>
                    <td className="p-3"><span className="px-2 py-1 rounded-full text-xs bg-emerald-500/15 border border-emerald-500/20 text-emerald-300 font-bold">{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
