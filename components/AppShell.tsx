'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Sparkles, CreditCard, Settings, Users, Shield } from 'lucide-react';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/ai', label: 'IA App', icon: Sparkles },
  { href: '/nfc', label: 'NFC Studio', icon: CreditCard },
  { href: '/admin', label: 'Admin', icon: Shield }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
          <aside className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-4 h-fit">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-black text-white leading-tight">APPLIX</div>
                <div className="text-xs text-white/50">SaaS • AI • NFC</div>
              </div>
            </div>

            <nav className="mt-4 space-y-1">
              {nav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      'flex items-center gap-3 rounded-2xl px-3 py-2 font-bold text-sm transition ' +
                      (active
                        ? 'bg-white text-slate-950'
                        : 'text-white/70 hover:text-white hover:bg-white/10')
                    }
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/50 space-y-2">
              <div className="flex items-center gap-2"><Users className="w-4 h-4" /> Multi-tenant (orgs)</div>
              <div className="flex items-center gap-2"><Settings className="w-4 h-4" /> Settings (env)</div>
            </div>
          </aside>

          <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-4 md:p-6 shadow-2xl">
            {children}
          </section>
        </div>
      </div>
    </div>
  );
}
