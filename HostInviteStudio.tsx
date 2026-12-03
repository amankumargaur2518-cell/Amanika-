import React, { useState } from 'react';
import { Copy, MessageCircle, WandSparkles, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const HostInviteStudio: React.FC<Props> = ({ open, onClose }) => {
  const [domain, setDomain] = useState(() =>
    typeof window !== 'undefined' ? window.location.origin : 'https://amanika.vercel.app'
  );
  const [rawList, setRawList] = useState('Dr. Rajesh Sharma & Family\nSh. Anil Verma & Family');
  const [links, setLinks] = useState<{ guest: string; url: string; wa: string }[]>([]);

  if (!open) return null;

  const generate = () => {
    const base = domain.trim().replace(/\/+$/, '') || 'https://amanika.vercel.app';
    const names = rawList
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    setLinks(
      names.map((guest) => {
        const url = `${base}/?guest=${encodeURIComponent(guest).replace(/%20/g, '+')}`;
        const msg = `Namaste ${guest},\n\nWith immense joy, the Gaur & Kishore families warmly invite you to celebrate the wedding of Dr. Aman Gaur & Dr. Malvika Kishore (#Amanika) on January 17–18, 2027 at Corbett The Grand, Jim Corbett.\n\nOpen your personalized wedding invitation here:\n${url}`;
        return { guest, url, wa: `https://wa.me/?text=${encodeURIComponent(msg)}` };
      })
    );
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#0C0705]/95 backdrop-blur-md p-5 overflow-y-auto text-ivory">
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-[10px] tracking-[0.22em] uppercase text-gold-mid">Host Utility</p>
          <h3 className="font-cormorant gold-text text-3xl font-semibold">Host Invite Studio</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs border border-gold-light/35 text-gold-light"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.25} /> Close
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm text-ivory"
          placeholder="https://amanika.vercel.app"
        />
        <textarea
          rows={5}
          value={rawList}
          onChange={(e) => setRawList(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm text-ivory"
          placeholder="Paste 1 to 165 family names (one per line)"
        />
        <button
          type="button"
          onClick={generate}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-gold-light via-gold-mid to-gold-dark text-espresso font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
        >
          <WandSparkles className="w-4 h-4" strokeWidth={1.25} /> Generate Personalized Links
        </button>
      </div>

      <div className="space-y-2.5">
        {links.map((item) => (
          <div key={item.url} className="p-3 rounded-xl bg-white/5 border border-gold-light/20">
            <p className="text-sm font-semibold text-gold-light">{item.guest}</p>
            <p className="text-[11px] text-ivory/60 break-all my-1">{item.url}</p>
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(item.url)}
                className="flex-1 py-1.5 rounded-lg border border-gold-light/30 text-xs inline-flex items-center justify-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" strokeWidth={1.25} /> Copy
              </button>
              <a
                href={item.wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-1.5 rounded-lg bg-gold-mid text-espresso font-semibold text-xs inline-flex items-center justify-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.25} /> WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
