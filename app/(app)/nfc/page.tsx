export default function NfcPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">NFC Studio Pro</h1>
          <p className="text-sm text-white/60">Version HTML exacte (iframe) — builder cartes, templates pages, panier, checkout.</p>
        </div>
        <a
          className="text-sm font-bold text-indigo-300 hover:text-indigo-200"
          href="/nfc/studio-pro.html"
          target="_blank"
          rel="noreferrer"
        >
          Ouvrir plein écran →
        </a>
      </div>

      <div className="rounded-3xl border border-white/10 bg-black/30 overflow-hidden">
        <iframe
          title="APPLIX NFC Studio"
          src="/nfc/studio-pro.html"
          className="w-full"
          style={{ height: '80vh', border: 0 }}
        />
      </div>
    </div>
  );
}
