import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  CalendarPlus,
  ChevronDown,
  Download,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  SunSnow,
} from 'lucide-react';
import { LookbookKey, weddingConfig } from './config/weddingConfig';
import { fetchWishes, submitRsvp, submitWish, WishPayload } from './services/weddingApi';
import { CurtainIntro } from './components/CurtainIntro';
import { WaxSealEnvelope } from './components/WaxSealEnvelope';
import { ScratchDateCard } from './components/ScratchDateCard';
import { HostInviteStudio } from './components/HostInviteStudio';

export default function App() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const guestParam = (params.get('guest') || '').trim();
  const guestName = guestParam || 'Dear Family & Friends';

  const [stage, setStage] = useState<'intro' | 'envelope' | 'open'>('intro');
  const [adminOpen, setAdminOpen] = useState(params.get('admin') === 'true');
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [lookbookKey, setLookbookKey] = useState<LookbookKey>('haldi');
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(null);
  const [travelOpen, setTravelOpen] = useState(false);

  // Countdown
  const [cd, setCd] = useState({ d: '00', h: '00', m: '00', s: '00' });
  useEffect(() => {
    const target = new Date(weddingConfig.couple.weddingDateISO).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setCd({
        d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        h: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
        m: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
        s: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // RSVP & Wishes
  const [rsvpName, setRsvpName] = useState(guestParam);
  const [attending, setAttending] = useState(true);
  const [guestCount, setGuestCount] = useState(2);
  const [events, setEvents] = useState<string[]>([
    'Haldi',
    'Cocktail & Sangeet',
    'Ghudchadi & Baraat',
    'Day Wedding (Pheras)',
    'Gala Reception Dinner',
    'Vidai & Farewell',
  ]);
  const [notes, setNotes] = useState('');
  const [wishName, setWishName] = useState(guestParam);
  const [wishFamily, setWishFamily] = useState<'Both Families' | 'Gaur Family' | 'Kishore Family'>('Both Families');
  const [wishMsg, setWishMsg] = useState('');
  const [wishes, setWishes] = useState<WishPayload[]>([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchWishes().then(setWishes);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const activeEvent = weddingConfig.timeline[timelineIdx];
  const activeLook = weddingConfig.lookbooks[lookbookKey];

  const lookThemeClass: Record<LookbookKey, string> = {
    haldi: 'bg-gradient-to-b from-[#FFE5C2] to-[#FDE4CC] text-[#3A1B12]',
    sangeet: 'bg-gradient-to-b from-[#16254E] to-[#080C1C] text-ivory',
    wedding: 'bg-gradient-to-b from-[#FBE4E9] to-[#F2E8E0] text-[#3A252B]',
    gala: 'bg-gradient-to-b from-[#540D17] to-[#130407] text-ivory',
  };

  const downloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      'DTSTART:20270117T053000Z',
      'DTEND:20270119T073000Z',
      'SUMMARY:Dr. Aman Gaur & Dr. Malvika Kishore Wedding (#Amanika)',
      `LOCATION:${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Amanika-Wedding-Jan-2027.ics';
    a.click();
    URL.revokeObjectURL(url);
    notify('Saved Amanika-Wedding-Jan-2027.ics');
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[radial-gradient(circle_at_20%_20%,rgba(200,155,60,0.2),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(109,18,29,0.35),transparent_55%),#0D0705] flex items-center justify-center">
      <div className="relative w-full h-[100dvh] sm:w-[430px] sm:h-[min(92dvh,880px)] sm:rounded-[34px] overflow-hidden bg-espresso sm:shadow-[0_0_0_1px_rgba(247,225,153,0.25),0_32px_90px_rgba(0,0,0,0.85)]">
        <div className="grain-overlay absolute inset-0 z-50 pointer-events-none" />

        {toast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-espresso border border-gold-light/50 text-gold-light text-xs whitespace-nowrap shadow-xl">
            {toast}
          </div>
        )}

        <AnimatePresence>
          {stage === 'intro' && <CurtainIntro onComplete={() => setStage('envelope')} />}
          {stage === 'envelope' && (
            <WaxSealEnvelope
              onOpened={() => {
                setStage('open');
              }}
            />
          )}
        </AnimatePresence>


        <main className={`h-full no-scrollbar ${stage === 'open' ? 'overflow-y-auto' : 'overflow-hidden'}`}>
          {/* ACT 1C: Formal Personalized Card */}
          <section className="min-h-[100dvh] bg-gradient-to-b from-[#FCF7EC] to-[#EFE2CC] p-5 flex flex-col justify-between text-center">
            <div className="flex-1 rounded-3xl border border-gold-mid/40 bg-white/75 p-6 flex flex-col items-center justify-between shadow-lg">
              <div>
                <div className="inline-flex flex-col px-4 py-1.5 rounded-full bg-gold-mid/15 border border-gold-mid/40">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-gold-dark font-semibold">
                    Specially Invited
                  </span>
                  <span className="font-cormorant text-xl font-semibold text-crimson">{guestName}</span>
                </div>
              </div>

              <div className="my-4">
                <p className="font-playfair text-gold-dark tracking-[0.2em] text-lg mb-2">
                  {weddingConfig.couple.monogram}
                </p>
                <h1 className="font-cormorant text-4xl font-semibold text-crimson leading-none">
                  {weddingConfig.couple.groom}
                </h1>
                <p className="text-xs italic text-[#6A5344] mt-1">{weddingConfig.couple.groomParents}</p>
                <p className="font-script text-3xl text-gold-dark my-1">&amp;</p>
                <h2 className="font-cormorant text-4xl font-semibold text-crimson leading-none">
                  {weddingConfig.couple.bride}
                </h2>
                <p className="text-xs italic text-[#6A5344] mt-1">{weddingConfig.couple.brideParents}</p>
                <div className="w-24 h-px bg-gradient-to-r from-gold-light via-gold-mid to-gold-dark mx-auto my-4" />
                <p className="text-xs tracking-[0.2em] uppercase font-semibold text-[#2B1D16]">
                  {weddingConfig.couple.dateHeadline}
                </p>
              </div>

              <div className="w-full max-w-[300px]">
                <div className="grid grid-cols-4 gap-2">
                  {[
                    ['Days', cd.d],
                    ['Hrs', cd.h],
                    ['Min', cd.m],
                    ['Sec', cd.s],
                  ].map(([lbl, val]) => (
                    <div key={lbl} className="py-2 rounded-xl bg-crimson/5 border border-gold-mid/35">
                      <div className="font-cormorant text-2xl font-semibold text-crimson leading-none">{val}</div>
                      <div className="text-[9px] tracking-[0.16em] uppercase text-[#6A5344] mt-1">{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ACT 2: Our Story */}
          <section className="bg-espresso text-ivory px-5 py-16">
            <div className="text-center py-12">
              <p className="text-[10px] tracking-[0.26em] uppercase text-gold-mid">Two Doctors · Two Families</p>
              <h2 className="font-cormorant gold-text text-6xl font-medium leading-[0.9] mt-3">
                Our <span className="block italic ml-6">Story</span>
              </h2>
            </div>
            <div className="space-y-7">
              {weddingConfig.story.map((ch) => (
                <article key={ch.index} className="rounded-2xl p-3.5 bg-[#1B110C] border border-gold-light/20 shadow-xl">
                  <div className="aspect-[4/3] rounded-xl bg-[#261710] border border-gold-mid/30 overflow-hidden">
                    <img
                      src={ch.imagePath}
                      alt={ch.headline}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const frame = e.currentTarget.parentElement;
                        if (frame) frame.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="pt-4 px-1">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-gold-mid font-semibold">{ch.index}</p>
                    <h3 className="font-cormorant text-3xl font-semibold mt-1">{ch.headline}</h3>
                    <p className="text-xs leading-relaxed text-ivory/75 mt-1.5">{ch.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ACT 3: Scratch Date Card */}
          <ScratchDateCard />

          {/* ACT 4: Venue Showcase */}
          <section className="bg-ivory px-5 pb-16">
            <div className="rounded-3xl p-6 min-h-[320px] bg-gradient-to-b from-[#2A1F17] to-[#120B07] text-ivory border border-gold-mid/45 flex flex-col justify-between shadow-2xl">
              <div className="flex justify-between items-center">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider bg-black/50 border border-gold-light/30 text-gold-light">
                  <MapPin className="w-3 h-3" strokeWidth={1.25} /> Destination Venue
                </span>
              </div>
              <div className="mt-20">
                <h3 className="font-cormorant text-4xl font-semibold">{weddingConfig.venue.name}</h3>
                <p className="text-xs text-ivory/80 mt-2 leading-relaxed">{weddingConfig.venue.address}</p>
                <a
                  href={weddingConfig.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-light via-gold-mid to-gold-dark text-espresso text-xs font-semibold"
                >
                  Get Directions <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </section>

          {/* ACT 5: Timeline */}
          <section className="bg-mahogany text-ivory px-5 py-16">
            <div className="text-center">
              <p className="text-[10px] tracking-[0.26em] uppercase text-gold-mid">The Celebrations Unfold</p>
              <h2 className="font-cormorant gold-text text-4xl font-semibold mt-1">What to Expect</h2>
            </div>

            <div className="flex justify-center gap-2 my-5">
              {['Jan 17 · Day 1', 'Jan 18 · Day 2', 'Jan 19 · Day 3'].map((lbl, d) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => {
                    const idx = weddingConfig.timeline.findIndex((e) => e.dayIndex === d);
                    if (idx >= 0) setTimelineIdx(idx);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[10.5px] uppercase tracking-wider border ${
                    activeEvent.dayIndex === d
                      ? 'bg-gradient-to-r from-gold-light to-gold-mid text-espresso font-semibold border-transparent'
                      : 'border-gold-light/25 text-ivory/70'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-6 gap-1 my-4">
              {weddingConfig.timeline.map((ev, i) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setTimelineIdx(i)}
                  className={`flex flex-col items-center gap-1.5 text-[9.5px] ${
                    i === timelineIdx ? 'text-gold-light font-semibold' : 'text-ivory/50'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      i === timelineIdx ? 'bg-gold-light ring-4 ring-gold-mid/40' : 'bg-gold-mid/40'
                    }`}
                  />
                  {ev.timeShort.replace(' ', '')}
                </button>
              ))}
            </div>

            <div className="rounded-3xl p-5 bg-[#23140D] border border-gold-light/25 shadow-xl">
              <div className="flex justify-between text-[11px] text-gold-mid">
                <span>{activeEvent.dayLabel}</span>
                <span className="font-semibold text-gold-light">{activeEvent.timeShort}</span>
              </div>
              <h3 className="font-cormorant text-3xl font-semibold mt-2">{activeEvent.title}</h3>
              <p className="font-cormorant italic text-base text-gold-light mt-1">{activeEvent.tagline}</p>
              <p className="text-xs leading-relaxed text-ivory/75 mt-2">{activeEvent.description}</p>
              {activeEvent.lookbookKey && (
                <button
                  type="button"
                  onClick={() => {
                    setLookbookKey(activeEvent.lookbookKey!);
                    setSelectedSwatch(0);
                    document.getElementById('lookbook-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-gold-light/10 border border-gold-light/35 text-xs text-gold-light"
                >
                  Dress Code: <strong>{activeEvent.dressLabel}</strong>
                </button>
              )}
            </div>
          </section>

          {/* ACT 6: Chameleon Lookbook */}
          <section id="lookbook-section" className={`px-4 py-16 transition-colors duration-700 ${lookThemeClass[lookbookKey]}`}>
            <div className="text-center">
              <p className="text-[10px] tracking-[0.24em] uppercase opacity-75 font-semibold">Chameleon Lookbook</p>
              <h2 className="font-cormorant text-4xl font-semibold mt-1">The Style &amp; Vibe Guide</h2>
            </div>

            <div className="grid grid-cols-2 gap-2 my-5">
              {(Object.keys(weddingConfig.lookbooks) as LookbookKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setLookbookKey(k);
                    setSelectedSwatch(0);
                  }}
                  className={`px-2.5 py-2.5 rounded-xl text-xs border ${
                    lookbookKey === k
                      ? 'bg-gradient-to-r from-gold-light to-gold-mid text-espresso font-semibold border-transparent'
                      : 'border-gold-mid/40 bg-white/10'
                  }`}
                >
                  {weddingConfig.lookbooks[k].tabLabel}
                </button>
              ))}
            </div>

            <div className="text-center mb-4">
              <h3 className="font-cormorant text-3xl font-semibold">{activeLook.dressCode}</h3>
              <p className="text-xs italic opacity-80 mt-1">{activeLook.note}</p>
            </div>

            <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
              {activeLook.boards.map((b) => (
                <button
                  key={b.src}
                  type="button"
                  onClick={() => setLightbox(b)}
                  className="relative flex-none w-[84%] snap-center rounded-2xl overflow-hidden border border-gold-mid/45 shadow-lg text-left"
                >
                  <img src={b.src} alt={b.label} className="w-full h-72 object-cover" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 to-transparent text-ivory text-[11px] flex justify-between items-center">
                    <span>{b.label}</span>
                    <span className="inline-flex items-center gap-1 text-gold-light">
                      <Maximize2 className="w-3 h-3" strokeWidth={1.25} /> Zoom
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 mt-4">
              {activeLook.swatches.map((sw, i) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => setSelectedSwatch(i)}
                  style={{ backgroundColor: sw.hex }}
                  aria-label={sw.name}
                  className={`w-9 h-9 rounded-full border-2 border-white/80 shadow ${
                    selectedSwatch === i ? 'scale-110 ring-2 ring-gold-mid' : ''
                  }`}
                />
              ))}
            </div>
            <p className="text-center text-xs font-medium mt-2">
              {activeLook.swatches[selectedSwatch]?.name} · {activeLook.swatches[selectedSwatch]?.hex}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <div className="p-3.5 rounded-2xl bg-white/15 border border-gold-mid/35">
                <p className="text-[10px] tracking-[0.18em] uppercase text-gold-mid font-bold mb-1">For Her</p>
                <p className="text-xs leading-relaxed">{activeLook.forHer}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/15 border border-gold-mid/35">
                <p className="text-[10px] tracking-[0.18em] uppercase text-gold-mid font-bold mb-1">For Him</p>
                <p className="text-xs leading-relaxed">{activeLook.forHim}</p>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl border border-gold-mid/40 bg-gold-mid/10 flex gap-2.5 text-xs leading-relaxed">
              <SunSnow className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.25} />
              <span>
                <strong>Jim Corbett January Weather:</strong> Sunny ~20°C afternoons for Haldi &amp; Day Wedding · Crisp
                ~7°C evenings—bring a chic shawl, pashmina, or velvet layer for Cocktail &amp; Gala!
              </span>
            </div>
          </section>

          {/* ACT 7: Action Hub */}
          <section className="bg-ivory px-5 py-16 space-y-3.5">
            <h2 className="font-cormorant text-4xl font-semibold text-crimson text-center mb-4">
              Plan Your Celebrations
            </h2>
            <div className="rounded-2xl bg-white/80 border border-gold-mid/35 p-4 shadow-sm">
              <h3 className="font-cormorant text-2xl font-semibold">Save the Date</h3>
              <p className="text-xs text-[#6A5344] mt-1 mb-3">Jan 17 – 19, 2027 · Corbett The Grand</p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    'Dr. Aman Gaur & Dr. Malvika Kishore Wedding (#Amanika)'
                  )}&dates=20270117T053000Z/20270119T073000Z&location=${encodeURIComponent(
                    weddingConfig.venue.name + ', ' + weddingConfig.venue.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-gradient-to-r from-gold-light to-gold-mid text-espresso text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.25} /> Google Cal
                </a>
                <button
                  type="button"
                  onClick={downloadIcs}
                  className="py-2.5 rounded-xl border border-gold-dark/45 text-xs font-medium inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={1.25} /> Download .ics
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 border border-gold-mid/35 p-4 shadow-sm">
              <button
                type="button"
                onClick={() => setTravelOpen((v) => !v)}
                className="w-full flex justify-between items-center font-cormorant text-2xl font-semibold"
              >
                <span>Getting to Jim Corbett</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${travelOpen ? 'rotate-180' : ''}`} />
              </button>
              {travelOpen && (
                <ul className="mt-3 pt-3 border-t border-gold-mid/25 space-y-2 text-xs text-[#6A5344]">
                  <li><strong>By Rail:</strong> Ramnagar Railway Station (~10 km / 20 mins)</li>
                  <li><strong>By Air:</strong> Pantnagar Airport (~80 km / 2 hrs) or Dehradun Jolly Grant (~145 km)</li>
                  <li><strong>By Road:</strong> Scenic ~5 hr drive from Delhi NCR / Karnal</li>
                  <li><strong>Resort Check-out:</strong> {weddingConfig.couple.checkoutNote}</li>
                </ul>
              )}
            </div>

            <div className="rounded-2xl bg-white/80 border border-gold-mid/35 p-4 shadow-sm">
              <h3 className="font-cormorant text-2xl font-semibold mb-3">Family Hospitality Concierge</h3>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${weddingConfig.concierge.gaurFamilyWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl bg-gradient-to-r from-gold-light to-gold-mid text-espresso text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.25} /> WhatsApp
                </a>
                <a
                  href={`tel:+${weddingConfig.concierge.gaurFamilyWhatsApp}`}
                  className="py-2.5 rounded-xl border border-gold-dark/45 text-xs font-medium inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.25} /> Call Family
                </a>
              </div>
            </div>
          </section>

          {/* ACT 8: RSVP & Send a Wish */}
          <section className="bg-espresso text-ivory px-5 py-16 space-y-6">
            <h2 className="font-cormorant gold-text text-4xl font-semibold text-center">RSVP &amp; Blessings</h2>
            <p className="text-center text-[11px] text-ivory/60">Your RSVP opens as a prepared WhatsApp message to the Gaur family. Please tap Send in WhatsApp to confirm.</p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!rsvpName.trim()) return;
                const rsvp = {
                  guestName: rsvpName.trim(),
                  attending,
                  guestCount: attending ? guestCount : 0,
                  events: attending ? events : [],
                  notes: notes.trim(),
                  createdAt: new Date().toISOString(),
                };
                const rsvpMessage = [
                  'Namaste! Here is my RSVP for #Amanika.',
                  `Name / Family: ${rsvp.guestName}`,
                  `Response: ${rsvp.attending ? 'Joyfully attending' : 'Unable to attend; sending blessings from afar'}`,
                  ...(rsvp.attending ? [`Guest count: ${rsvp.guestCount}`, `Events: ${rsvp.events.join(', ') || 'Not specified'}`] : []),
                  ...(rsvp.notes ? [`Notes: ${rsvp.notes}`] : []),
                ].join('\n');
                window.open(`https://wa.me/${weddingConfig.concierge.gaurFamilyWhatsApp}?text=${encodeURIComponent(rsvpMessage)}`, '_blank', 'noopener,noreferrer');
                await submitRsvp(rsvp);
                confetti({ particleCount: 60, spread: 60, colors: ['#F7E199', '#C89B3C', '#F4B6C2'] });
                notify('Your RSVP is ready in WhatsApp — tap Send to deliver it.');
              }}
              className="rounded-3xl p-5 bg-[#1B100B] border border-gold-light/25 space-y-3"
            >
              <h3 className="font-cormorant text-2xl font-semibold text-gold-light">Confirm Your Presence</h3>
              <input
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Your Name / Family"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`flex-1 py-2 rounded-xl text-xs border ${
                    attending ? 'bg-gold-mid/25 border-gold-light text-gold-light font-semibold' : 'border-gold-light/20'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`flex-1 py-2 rounded-xl text-xs border ${
                    !attending ? 'bg-gold-mid/25 border-gold-light text-gold-light font-semibold' : 'border-gold-light/20'
                  }`}
                >
                  Blessings from Afar
                </button>
              </div>
              {attending && (
                <>
                  <div className="flex justify-between items-center px-3 py-2 rounded-xl bg-white/5 border border-gold-light/20 text-xs">
                    <span>Guests</span>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => setGuestCount((c) => Math.max(1, c - 1))}>−</button>
                      <span className="font-semibold">{guestCount}</span>
                      <button type="button" onClick={() => setGuestCount((c) => Math.min(12, c + 1))}>+</button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Haldi', 'Cocktail & Sangeet', 'Ghudchadi & Baraat', 'Day Wedding (Pheras)', 'Gala Reception Dinner', 'Vidai & Farewell'].map((ev) => {
                      const on = events.includes(ev);
                      return (
                        <button
                          key={ev}
                          type="button"
                          onClick={() => setEvents((prev) => (on ? prev.filter((x) => x !== ev) : [...prev, ev]))}
                          className={`px-3 py-1.5 rounded-full text-[11px] border ${
                            on ? 'bg-gold-mid/25 border-gold-light text-gold-light' : 'border-gold-light/20 text-ivory/65'
                          }`}
                        >
                          {ev}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Arrival time / dietary notes"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm"
                  />
                </>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-crimson-bright via-crimson to-crimson-deep border border-gold-light/40 text-gold-light text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Confirm RSVP
              </button>
            </form>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!wishName.trim() || !wishMsg.trim()) return;
                const updated = await submitWish({
                  name: wishName.trim(),
                  family: wishFamily,
                  message: wishMsg.trim(),
                  createdAt: new Date().toISOString(),
                });
                setWishes(updated);
                setWishMsg('');
                confetti({ particleCount: 60, spread: 60, colors: ['#F7E199', '#C89B3C', '#F4B6C2'] });
                notify('Your blessing has been added!');
              }}
              className="rounded-3xl p-5 bg-[#1B100B] border border-gold-light/25 space-y-3"
            >
              <h3 className="font-cormorant text-3xl font-semibold text-gold-light">Send a Wish</h3>
              <p className="text-xs text-ivory/70">Leave your wishes &amp; love for Aman &amp; Malvika</p>
              <input
                required
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm"
              />
              <select
                value={wishFamily}
                onChange={(e) => setWishFamily(e.target.value as WishPayload['family'])}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#1B100B] border border-gold-light/25 text-sm"
              >
                <option value="Both Families">To: Both Families</option>
                <option value="Gaur Family">To: Gaur Family</option>
                <option value="Kishore Family">To: Kishore Family</option>
              </select>
              <textarea
                required
                rows={3}
                value={wishMsg}
                onChange={(e) => setWishMsg(e.target.value)}
                placeholder="Write a warm blessing..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-gold-light/25 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-crimson-bright via-crimson to-crimson-deep border border-gold-light/40 text-gold-light text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Send Your Wishes →
              </button>

              <div className="pt-4 space-y-2.5">
                {wishes.slice(0, 6).map((w, i) => (
                  <div key={`${w.name}-${i}`} className="p-3 rounded-xl bg-white/5 border border-gold-light/15">
                    <p className="font-cormorant italic text-base">“{w.message}”</p>
                    <p className="text-[11px] text-gold-light mt-1">
                      {w.name} · <span className="text-ivory/60">{w.family}</span>
                    </p>
                  </div>
                ))}
              </div>
            </form>

            <footer className="text-center pt-4 pb-6">
              <button type="button" onDoubleClick={() => setAdminOpen(true)} className="font-script gold-text text-4xl">
                {weddingConfig.couple.hashtag}
              </button>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-light/60 mt-1">
                {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
              </p>
            </footer>
          </section>
        </main>

        {lightbox && (
          <div
            onClick={() => setLightbox(null)}
            className="absolute inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-5"
          >
            <img src={lightbox.src} alt={lightbox.label} className="max-h-[75dvh] rounded-2xl border border-gold-light/40" />
            <p className="font-cormorant text-xl text-gold-light mt-3">{lightbox.label}</p>
          </div>
        )}

        <HostInviteStudio open={adminOpen} onClose={() => setAdminOpen(false)} />
      </div>
    </div>
  );
}
