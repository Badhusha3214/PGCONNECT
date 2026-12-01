import Link from "next/link";
import { cityHref } from "../../lib/cities";
import { FAQ_GROUPS } from "../help/faqs";
import { reviewerName } from "./data";

// Landing sections reproduced from the design. Copy and visuals follow the
// mockup; anything that is data (cities, PG photos, reviews, FAQ answers)
// comes from our live data instead of the mockup's samples.

const H2 = ({ children, size = "clamp(38px, 4.6vw, 66px)", className = "", style }) => (
  <h2 className={`display m-0 font-extrabold ${className}`} style={{ fontSize: size, lineHeight: 1, letterSpacing: "-0.04em", ...style }}>{children}</h2>
);

const Check = ({ color = "#1F6B4A", size = 18 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const Arrow = ({ bg, stroke, size = 44, icon = 18 }) => (
  <span className="arrow flex-none rounded-full grid place-items-center" aria-hidden="true" style={{ width: size, height: size, background: bg }}>
    <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

const search = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return `/propertys${q ? `?${q}` : ""}`;
};

/* ── Marquee: "PG in <city>" for cities with live listings ────────────────── */
export function CityMarquee({ cities }) {
  const names = (cities.length ? cities : ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kottayam"]).map((c) => `PG in ${c}`);
  const one = Array.from({ length: Math.max(1, Math.ceil(5 / names.length)) }, () => names).flat();
  const track = [...one, ...one];
  return (
    <div className="marquee pt-1 pb-11">
      <span className="sr">Cities covered: {cities.join(", ")}</span>
      <div className="mq-track" aria-hidden="true">
        {track.map((n, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            <span className="display font-extrabold whitespace-nowrap" style={{ fontSize: "clamp(32px, 4vw, 56px)", letterSpacing: "-0.04em", ...(i % 2 ? { color: "transparent", WebkitTextStroke: "1.5px #10231F" } : { color: "#10231F" }) }}>
              {n}
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 1C13 9 15 11 23 12C15 13 13 15 12 23C11 15 9 13 1 12C9 11 11 9 12 1Z" fill="#C99A2E" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Quick searches: each tile is a filter the search page really applies ─── */
const QUICK = [
  { title: "Girls' PGs", line: "Women-only PGs and hostels", params: { gender: "Girls" }, bg: "#0F3B33", fg: "#F5F3EE", sub: "rgba(245,243,238,.75)", arrow: ["#FFC447", "#2A1C00"] },
  { title: "Boys' PGs", line: "Men-only PGs and hostels", params: { gender: "Boys" }, bg: "#F3D9CC", fg: "#10231F", sub: "#5A3A2C", arrow: ["#10231F", "#FFFFFF"] },
  { title: "Under ₹6,000", line: "Rent per bed, per month", params: { price: "Under ₹6k" }, bg: "#FFC447", fg: "#2A1C00", sub: "#5A4300", arrow: ["#2A1C00", "#FFC447"] },
  { title: "Co-ed PGs", line: "Open to everyone", params: { gender: "Co-ed" }, bg: "#FFFFFF", fg: "#10231F", sub: "#5B6762", arrow: ["#B4461F", "#FFFFFF"] },
];

export function Collections() {
  return (
    <section id="collections" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-28">
      <div className="reveal flex flex-wrap justify-between items-end gap-6 mb-10">
        <H2 className="max-w-[720px]">Start with the basics.</H2>
        <Link href="/propertys" className="inline-flex items-center gap-2 text-[#10231F] no-underline font-bold text-base min-h-11">
          View All
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </div>
      {/* Fixed 1 / 2 / 4 columns so a tile never sits alone on its own row. */}
      <div className="grid gap-[18px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK.map((t) => (
          <Link key={t.title} href={search(t.params)} className="coll lift reveal" style={{ background: t.bg, color: t.fg, minHeight: 168, justifyContent: "flex-end" }}>
            <div className="flex justify-between items-end gap-3">
              <div className="flex flex-col gap-1">
                <span className="display text-[26px] font-bold tracking-[-0.03em]">{t.title}</span>
                <span className="text-[15px]" style={{ color: t.sub }}>{t.line}</span>
              </div>
              <Arrow bg={t.arrow[0]} stroke={t.arrow[1]} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── How it works ─────────────────────────────────────────────────────────── */
const STEPS = [
  ["Pick a PG near your college", "Filter by town, rent and boys, girls or co-ed. Every listing shows the rent per bed and how many beds are free."],
  ["Go and see it", "Message the owner from the listing and visit before you pay. Ask about food, gate timings and the Wi-Fi."],
  ["Pay the deposit and move in", "Pay the bed deposit through Razorpay and get a receipt. The bed is then marked as taken."],
];

export function HowItWorks() {
  return (
    <section id="how" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-28 pb-[120px]">
      <div className="reveal flex flex-wrap justify-between items-end gap-6 mb-14">
        <H2 className="max-w-[680px]">How it works.</H2>
        <div className="flex items-center gap-3.5 bg-white rounded-[22px] py-3.5 pl-3.5 pr-5" style={{ boxShadow: "0 18px 40px -26px rgba(16,35,31,.35)" }}>
          <span aria-hidden="true" className="w-11 h-11 rounded-[14px] grid place-items-center" style={{ background: "#E9F5EE" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
          </span>
          <span className="flex flex-col gap-0.5"><span className="font-bold text-base">Verified Status</span><span className="text-sm" style={{ color: "#5B6762" }}>Checked by our team</span></span>
        </div>
      </div>
      <ol className="list-none m-0 p-0 grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
        {STEPS.map(([title, text], i) => {
          const dark = i === STEPS.length - 1;
          return (
            <li key={title} className="reveal lift rounded-[30px] p-8 flex flex-col gap-2" style={dark ? { background: "#0F3B33", color: "#F5F3EE" } : { background: "#fff" }}>
              <h3 className="display m-0 text-[28px] font-bold tracking-[-0.03em]">{title}</h3>
              <p className="m-0 text-base" style={{ lineHeight: 1.55, color: dark ? "rgba(245,243,238,.8)" : "var(--pg-text-secondary)" }}>{text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ── Browse by city (real cities; photo from a live PG in that city) ──────── */
const ML = {
  Kochi: "കൊച്ചി", Ernakulam: "എറണാകുളം", Thiruvananthapuram: "തിരുവനന്തപുരം", Kozhikode: "കോഴിക്കോട്",
  Thrissur: "തൃശ്ശൂർ", Kottayam: "കോട്ടയം", Alappuzha: "ആലപ്പുഴ", Kollam: "കൊല്ലം", Wayanad: "വയനാട്",
  Kannur: "കണ്ണൂർ", Palakkad: "പാലക്കാട്", Malappuram: "മലപ്പുറം", Pathanamthitta: "പത്തനംതിട്ട",
  Idukki: "ഇടുക്കി", Kasaragod: "കാസർഗോഡ്",
};
const TONES = [["#2F5D53", "#8EC2B4"], ["#8C5A3C", "#E0A77A"], ["#3B5A78", "#93B6D6"], ["#9A7420", "#E8C77E"], ["#5C4A7A", "#B3A1CF"]];

export function BrowseByCity({ cities, pgs }) {
  const list = cities.slice(0, 5);
  if (!list.length) return null;
  return (
    <section id="cities" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-32">
      <div className="reveal flex flex-wrap justify-between items-end gap-6 mb-10">
        <H2>Browse PGs by town.</H2>
        <p className="m-0 text-lg text-[var(--pg-text-secondary)] max-w-[380px]" style={{ lineHeight: 1.55 }}>Towns with PGs on PGCON right now. Every listing is checked by our team before it goes live.</p>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))" }}>
        {list.map((c, i) => {
          const [dark, light] = TONES[i % TONES.length];
          const photo = pgs.find((p) => p.city === c && p.photo)?.photo;
          const bg = photo
            ? { backgroundImage: `url("${photo}")` }
            : { background: `linear-gradient(160deg, ${light} 0%, ${dark} 100%)` };
          return (
            <Link key={c} href={cityHref(c)} className="city lift reveal" aria-label={`PGs in ${c}`}>
              <span className="zoom" style={bg} />
              <span aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(8,20,17,.72) 100%)" }} />
              {ML[c] && <span className="ml relative text-[15px]" style={{ color: "#FFD27A" }} lang="ml">{ML[c]}</span>}
              <span className="relative flex justify-between items-center gap-2.5">
                <span className="display text-[28px] font-extrabold tracking-[-0.03em] min-w-0 truncate">{c}</span>
                <Arrow bg="rgba(255,255,255,.92)" stroke="#10231F" size={40} icon={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ── For parents ──────────────────────────────────────────────────────────── */
// What the admin review actually checks (see /how-it-works#verification).
const CHECKS = ["Full address of the PG", "Rent for every room type", "Photos of the actual rooms", "Boys, girls or co-ed", "Amenities on offer", "Owner ID, for the Verified Owner badge"];

export function ForParents() {
  return (
    <section id="parents" className="max-w-[1280px] mx-auto px-4 sm:px-6 py-32">
      <div className="grid gap-16 items-start" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))" }}>
        <div className="reveal flex flex-col gap-[22px] lg:sticky lg:top-[110px]">
          <span className="eyebrow">For parents</span>
          <H2 size="clamp(38px, 4.6vw, 64px)">What we check before a PG goes live.</H2>
          <p className="m-0 text-lg leading-relaxed text-[var(--pg-text-secondary)] max-w-[460px]">Sending your child to a new town is a big decision. Our team reviews every listing before students can see it, and we always suggest visiting the PG before you pay.</p>
          {/* Restore once in-person visits and visit reports exist (after 350 PGs):
              "…and you can read the full visit report before a single rupee changes hands." */}
        </div>
        <div className="flex flex-col gap-[18px]">
          <div className="reveal bg-white rounded-[30px] p-[30px] flex flex-col gap-[18px]" style={{ boxShadow: "0 24px 50px -32px rgba(16,35,31,.3)" }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <span aria-hidden="true" className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: "#E9F5EE" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="display m-0 text-[22px] font-bold tracking-[-0.02em]">Checked on every listing</h3>
                  {/* Visit reports not built yet (after 350 PGs).
                  <span className="text-[13px]" style={{ color: "#5B6762" }}>Visit report · Meenachil House</span> */}
                </div>
              </div>
            </div>
            <ul className="list-none m-0 p-0 grid gap-x-5 gap-y-2.5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))" }}>
              {CHECKS.map((c) => <li key={c} className="flex items-center gap-2.5 text-[15px] font-medium"><Check />{c}</li>)}
            </ul>
          </div>
          <div className="grid gap-[18px]" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
            <div className="reveal bg-white rounded-[30px] p-7 flex flex-col gap-3.5">
              <span aria-hidden="true" className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: "#FCEDE6" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B4461F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
              </span>
              <h3 className="display m-0 text-[22px] font-bold tracking-[-0.02em]">Secure Razorpay payments</h3>
              <p className="m-0 text-[15px] leading-relaxed text-[var(--pg-text-secondary)]">Deposits and rent go through Razorpay with UPI, cards or net banking. You get a receipt for every payment, and the refund terms are shown before you pay: <Link href="/terms">see our terms</Link>.</p>
            </div>
            <div className="reveal bg-white rounded-[30px] p-7 flex flex-col gap-3.5">
              <span aria-hidden="true" className="w-12 h-12 rounded-2xl grid place-items-center" style={{ background: "#FFF4D6" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A6A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" /></svg>
              </span>
              <h3 className="display m-0 text-[22px] font-bold tracking-[-0.02em]">Reviews from real residents</h3>
              <p className="m-0 text-[15px] leading-relaxed text-[var(--pg-text-secondary)]">Only students who booked and stayed through PGCON can leave a review. Owners can reply, but they can&apos;t edit or remove one.</p>
            </div>
          </div>
          {/* Parent share link not built yet (after 350 PGs).
          <div className="reveal rounded-[30px] px-7 py-[26px] flex flex-wrap items-center justify-between gap-[18px]" style={{ background: "#0F3B33", color: "#F5F3EE" }}>
            <div className="flex flex-col gap-1 max-w-[420px]">
              <span className="display text-xl font-bold">Share the bed with home before booking.</span>
              <span className="text-sm" style={{ color: "rgba(245,243,238,.75)" }}>Send a parent link with the floor plan, visit report and owner contact, no login needed.</span>
            </div>
            <Link href="/propertys" className="inline-flex items-center min-h-12 px-[22px] rounded-full font-bold text-[15px] no-underline" style={{ background: "#FFC447", color: "#2A1C00" }}>Send to a parent</Link>
          </div>
          */}
        </div>
      </div>
    </section>
  );
}

/* ── For owners ───────────────────────────────────────────────────────────── */
const OWNER_BEDS = [1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 1, 1, 0, 1, 1, 1, 1, 0, 2, 1];
const badge = (bg, fg) => ({ fontSize: 12, fontWeight: 700, padding: "5px 10px", borderRadius: 999, background: bg, color: fg });
const RENT_ROWS = [
  ["Bed 1A", "Paid 2 Oct", "Paid", badge("#E9F5EE", "#1F6B4A")],
  ["Bed 2A", "Due 5 Oct", "Due", badge("#FFF4D6", "#7A5300")],
  ["Bed 4C", "Due 5 Oct", "Overdue", badge("#FCEDE6", "#8E3415")],
];

export function ForOwners() {
  return (
    <section id="owners" className="px-4 sm:px-6 pb-32">
      <div className="reveal max-w-[1280px] mx-auto rounded-[44px] grid gap-14 items-center relative overflow-hidden text-white" style={{ background: "#B4461F", padding: "clamp(32px, 5vw, 72px)", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))" }}>
        <div aria-hidden="true" className="absolute rounded-full" style={{ right: -120, top: -120, width: 380, height: 380, border: "2px solid rgba(255,255,255,.12)" }} />
        <div aria-hidden="true" className="absolute rounded-full" style={{ right: -60, top: -60, width: 260, height: 260, border: "2px solid rgba(255,255,255,.12)" }} />
        <div className="flex flex-col gap-[22px] relative">
          <span className="mono text-[13px] tracking-[.14em]" style={{ color: "#FFE1CF" }}>FOR PG OWNERS</span>
          <H2 size="clamp(38px, 4.6vw, 64px)">List your property and reach students across Kerala.</H2>
          <p className="m-0 text-lg leading-relaxed max-w-[480px]" style={{ color: "#FFEDE4" }}>
            Put your PG in front of students looking in your town. Then keep track of beds, rent and enquiries from one dashboard.
          </p>
          <ul className="list-none m-0 p-0 flex flex-col gap-3 text-base font-medium">
            {/* Not built yet (after 350 PGs): rent reminders; "Resident records, agreements and parent contacts in one place". */}
            {["Live bed board that updates your listing automatically", "Rent tracking and Razorpay collection"].map((t) => (
              <li key={t} className="flex gap-3 items-center"><Check color="#FFC447" size={20} />{t}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-1.5">
            <Link href="/listProperty" className="inline-flex items-center min-h-[52px] px-[26px] rounded-full font-bold text-base no-underline bg-white" style={{ color: "#8E3415" }}>List your PG</Link>
            <Link href="/contact" className="inline-flex items-center min-h-[52px] px-[22px] rounded-full font-bold text-base no-underline text-white" style={{ border: "1.5px solid rgba(255,255,255,.6)" }}>Talk to us</Link>
          </div>
        </div>
        <div role="img" aria-label="Example of the owner dashboard, with sample numbers" className="relative bg-white text-[#10231F] rounded-[28px] p-[22px] flex flex-col gap-[18px]" style={{ boxShadow: "0 40px 80px -30px rgba(60,15,0,.55)" }}>
          <div className="flex justify-between items-center gap-3">
            <span className="display font-bold text-lg">Owner dashboard</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "#F5F3EE", color: "#5B6762" }}>Example</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[["Beds filled", "17 / 20"], ["Rent due", "4"], ["New enquiries", "6"]].map(([k, v]) => (
              <div key={k} className="rounded-2xl p-3.5 flex flex-col gap-1" style={{ background: "#F5F3EE" }}><span className="text-xs" style={{ color: "#5B6762" }}>{k}</span><span className="display text-2xl font-extrabold">{v}</span></div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-bold" style={{ color: "#3E4E49" }}>Bed board · Floor 2</span>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(10, minmax(0, 1fr))" }}>
              {OWNER_BEDS.map((v, i) => (
                <span key={i} className="h-[26px] rounded-md" style={v === 1 ? { background: "#0F3B33" } : v === 2 ? { background: "#FFC447" } : { background: "#fff", border: "1.5px dashed #A9A396" }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col" style={{ borderTop: "1px solid #ECE8DE" }}>
            {RENT_ROWS.map(([b, w, s, st]) => (
              <div key={b} className="flex justify-between items-center gap-3 py-[11px] text-sm" style={{ borderBottom: "1px solid #ECE8DE" }}>
                <span className="font-semibold">{b}</span><span style={{ color: "#5B6762" }}>{w}</span><span style={st}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials: real approved reviews only (hidden when there are none) ── */
const AVATARS = ["#D7E7E1", "#FFC447", "#F3D9CC"];

export function Testimonials({ reviews }) {
  if (!reviews.length) return null;
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-32">
      <div className="reveal mb-12">
        <H2>What residents say.</H2>
      </div>
      <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))" }}>
        {reviews.slice(0, 3).map((r, i) => {
          const dark = i === 1;
          return (
            <figure key={r.id} className="reveal m-0 rounded-[30px] p-8 flex flex-col justify-between gap-7 min-h-[300px]" style={dark ? { background: "#0F3B33", color: "#F5F3EE" } : { background: "#fff" }}>
              <blockquote className="display m-0 text-2xl tracking-[-0.02em] font-semibold" style={{ lineHeight: 1.3 }}>“{r.comment}”</blockquote>
              <figcaption className="flex items-center gap-3">
                <span aria-hidden="true" className="w-11 h-11 rounded-full shrink-0" style={{ background: AVATARS[i % 3] }} />
                <span className="flex flex-col gap-0.5">
                  <span className="font-bold">{reviewerName(r)}</span>
                  <span className="text-[13px]" style={{ color: dark ? "rgba(245,243,238,.7)" : "#5B6762" }}>
                    {[r.property?.name, r.property?.city].filter(Boolean).join(" · ") || "PGCON resident"}
                  </span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

/* ── FAQ: design layout, answers from the Help Center (accurate policies) ── */
export function Faq() {
  const items = FAQ_GROUPS.flatMap((g) => g.items).slice(0, 6);
  return (
    <section id="faq" className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-32">
      <div className="grid gap-14 items-start" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))" }}>
        <div className="reveal flex flex-col gap-4">
          <H2 size="clamp(38px, 4.6vw, 60px)">Questions we hear every June.</H2>
          <p className="m-0 text-[17px] leading-relaxed text-[var(--pg-text-secondary)]">Still unsure? <Link href="/contact">Contact us</Link> and we&apos;ll help.</p>
        </div>
        <div className="flex flex-col gap-2.5">
          {items.map((q) => (
            <details key={q.q} className="reveal bg-white rounded-[22px] px-6">
              <summary className="flex justify-between items-center gap-4 py-[22px] text-lg font-bold min-h-11">
                {q.q}
                <span className="faq-plus flex-none w-[34px] h-[34px] rounded-full grid place-items-center transition-transform" style={{ background: "#F5F3EE" }} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10231F" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="m-0 pb-[22px] text-base leading-relaxed text-[var(--pg-text-secondary)] max-w-[620px]">{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ────────────────────────────────────────────────────────────── */
export function FinalCta() {
  return (
    <section className="px-4 sm:px-6 pb-24">
      <div className="reveal max-w-[1280px] mx-auto rounded-[44px] relative overflow-hidden flex flex-col items-start gap-7" style={{ background: "#10231F", color: "#F5F3EE", padding: "clamp(40px, 7vw, 104px) clamp(24px, 6vw, 88px)" }}>
        <div aria-hidden="true" className="absolute pointer-events-none rounded-[30px]" style={{ inset: 18, borderTop: "2px solid rgba(201,154,46,.55)", borderBottom: "1px solid rgba(201,154,46,.55)" }} />
        {/* Decorative beds: hidden on phones, where they'd sit on top of the buttons. */}
        <div aria-hidden="true" className="absolute hidden md:flex gap-3.5 opacity-90" style={{ right: "clamp(-40px, 2vw, 60px)", bottom: 40 }}>
          {["s1", "s2", "s3"].map((s) => <span key={s} className={`seq ${s} w-[54px] h-[120px] rounded-xl`} style={{ border: "1.5px solid rgba(255,255,255,.2)" }} />)}
        </div>
        <h2 className="display m-0 font-extrabold relative max-w-[820px]" style={{ fontSize: "clamp(44px, 6.4vw, 96px)", lineHeight: 0.95, letterSpacing: "-0.045em" }}>
          Admissions are open.<br /><span style={{ color: "#FFC447" }}>The good beds go first.</span>
        </h2>
        <p className="m-0 text-[19px] max-w-[520px] relative" style={{ lineHeight: 1.55, color: "rgba(245,243,238,.78)" }}>Pick your town and see which beds are free today.</p>
        <div className="flex flex-wrap gap-3 relative">
          <Link href="/propertys" className="btn-shine inline-flex items-center min-h-14 px-[30px] rounded-full font-bold text-[17px] text-white no-underline" style={{ background: "#B4461F" }}>Find my bed</Link>
          <Link href="/listProperty" className="inline-flex items-center min-h-14 px-[26px] rounded-full font-bold text-[17px] no-underline" style={{ color: "#F5F3EE", border: "1.5px solid rgba(245,243,238,.45)" }}>I own a PG</Link>
        </div>
      </div>
    </section>
  );
}
