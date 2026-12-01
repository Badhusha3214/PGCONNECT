import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import { apiGet } from "../../../lib/serverApi";
import { pageMetadata, SITE_URL, jsonLd } from "../../../lib/site";
import { CITIES, cityPath } from "../../../lib/cities";
import { CAMPUSES, CAMPUS_MIN_LISTINGS, campusBySlug, campusPath, campusesInCity } from "../../../lib/campuses";

// One page per major campus ("PG near CUSAT"), server-rendered and refreshed
// every 10 minutes. Noindex until the city has enough live PGs to be useful.
export const revalidate = 600;
export const dynamicParams = false;
export const generateStaticParams = () => CAMPUSES.map((c) => ({ campus: c.slug }));

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80";
const GENDER_LABEL = { Boys: "Boys PG", Girls: "Girls PG", "Co-ed": "Co-ed PG" };
const formatCurrency = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const distanceKm = (a, b) => {
  if (a.lat == null || a.lng == null || b.lat == null || b.lng == null) return Infinity;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
};

async function getCampusListings(campus) {
  const data = await apiGet(`/api/properties?city=${encodeURIComponent(campus.city)}&limit=100`, { revalidate: 600 });
  const all = Array.isArray(data?.properties) ? data.properties : [];
  // Closest first; PGs without coordinates keep their order at the end.
  const properties = all
    .map((p) => ({ p, d: distanceKm(campus, { lat: p.lat != null ? Number(p.lat) : null, lng: p.lng != null ? Number(p.lng) : null }) }))
    .sort((x, y) => x.d - y.d)
    .map((x) => x.p)
    .slice(0, 24);
  const prices = all.map((p) => Number(p.starting_price)).filter((n) => n > 0);
  return {
    properties,
    total: all.length,
    minPrice: prices.length ? Math.min(...prices) : null,
    girls: all.filter((p) => p.gender === "Girls").length,
  };
}

export async function generateMetadata({ params }) {
  const campus = campusBySlug((await params).campus);
  if (!campus) return {};
  const { total, minPrice } = await getCampusListings(campus);
  const priceBit = minPrice ? ` from ${formatCurrency(minPrice)}/month` : "";
  const meta = pageMetadata({
    absoluteTitle: [
      `PG near ${campus.short}, ${campus.area}${priceBit} | PGCON Kerala`,
      `PG near ${campus.short}, ${campus.area} | PGCON Kerala`,
      `PG near ${campus.short} | PGCON Kerala`,
    ].find((t) => t.length <= 65) || `PG near ${campus.short} | PGCON Kerala`,
    description:
      `Verified PGs and hostels near ${campus.name} in ${campus.areas.slice(0, 3).join(", ")}. ` +
      "Boys, girls & co-ed rooms with live bed availability and transparent rent.",
    path: campusPath(campus),
  });
  // Too few PGs to be useful yet: keep it out of search, but let crawlers follow its links.
  return total < CAMPUS_MIN_LISTINGS ? { ...meta, robots: { index: false, follow: true } } : meta;
}

function buildFaq(campus, { total, minPrice, girls }) {
  return [
    {
      q: `Where do students stay near ${campus.short}?`,
      a: `Most people choose ${campus.areas.slice(0, -1).join(", ")} or ${campus.areas[campus.areas.length - 1]}. PGs on this page are sorted closest to ${campus.short} first.`,
    },
    {
      q: `How much is a PG near ${campus.short}?`,
      a: minPrice
        ? `Verified PGs in ${campus.city} on PGCON start from ${formatCurrency(minPrice)} per bed per month. Each listing shows the exact rent for single, double and shared rooms.`
        : `Rent is set by each owner and shown per bed per month on every listing. Verified PGs near ${campus.short} are being added now.`,
    },
    {
      q: `Are there girls' PGs near ${campus.short}?`,
      a: girls > 0
        ? `Yes, ${girls} of the verified PGs in ${campus.city} are for girls only, and co-ed options are listed too.`
        : `Every listing is marked Boys, Girls or Co-ed, so you can filter for girls-only PGs as they're verified and added.`,
    },
    {
      q: `Is every PG near ${campus.short} on PGCON verified?`,
      a: `Yes. Our team checks every PG before it goes live, owners verify their identity, and bed availability is live${total ? "" : " once listings go live"}.`,
    },
  ];
}

export default async function CampusPage({ params }) {
  const campus = campusBySlug((await params).campus);
  if (!campus) notFound();

  const stats = await getCampusListings(campus);
  const { properties, total } = stats;
  const city = CITIES.find((c) => c.name === campus.city);
  const faq = buildFaq(campus, stats);
  const url = `${SITE_URL}${campusPath(campus)}`;
  const siblings = campusesInCity(campus.city).filter((c) => c.slug !== campus.slug);
  const others = CAMPUSES.filter((c) => c.city !== campus.city);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        ...(city ? [{ "@type": "ListItem", position: 2, name: `PGs in ${city.name}`, item: `${SITE_URL}${cityPath(city)}` }] : []),
        { "@type": "ListItem", position: city ? 3 : 2, name: `PGs near ${campus.short}`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    ...(properties.length
      ? [{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `PGs near ${campus.name}`,
          numberOfItems: properties.length,
          itemListElement: properties.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/property/${p.id}`, name: p.name })),
        }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[var(--pg-bg)] text-[var(--pg-text)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Navbar />

      <main id="main-content">
        <nav aria-label="Breadcrumb" className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8">
          <ol className="mono flex flex-wrap items-center gap-2 text-[12px] tracking-[.08em] uppercase text-[var(--pg-text-tertiary)] list-none m-0 p-0">
            <li><Link href="/" className="text-[var(--pg-text-tertiary)] no-underline hover:text-[var(--pg-terracotta)]">Home</Link></li>
            {city && (
              <>
                <li aria-hidden="true">/</li>
                <li><Link href={cityPath(city)} className="text-[var(--pg-text-tertiary)] no-underline hover:text-[var(--pg-terracotta)]">PGs in {city.name}</Link></li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--pg-ink)]">Near {campus.short}</li>
          </ol>
        </nav>

        <PageHero eyebrow={`${campus.area} · ${campus.city}`} title="PGs near" accent={`${campus.short}.`} intro={campus.blurb}>
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            <span className="rounded-full bg-white px-3.5 py-2">{total > 0 ? `${total} verified PG${total === 1 ? "" : "s"} in ${campus.city}` : "Verified PGs coming soon"}</span>
            {stats.minPrice && <span className="rounded-full bg-white px-3.5 py-2">From {formatCurrency(stats.minPrice)}/month</span>}
          </div>
        </PageHero>

        <section aria-labelledby="listings-heading" className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-16">
          <h2 id="listings-heading" className="display m-0 mb-2 font-extrabold text-[clamp(28px,3vw,40px)] tracking-[-0.03em]">Verified PGs closest to {campus.short}</h2>
          <p className="m-0 mb-6 text-[var(--pg-text-secondary)]">Sorted nearest first.</p>
          {properties.length > 0 ? (
            <ul className="list-none m-0 p-0 grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" }}>
              {properties.map((p) => (
                <li key={p.id}>
                  <Link href={`/property/${p.id}`} className="lift no-underline text-[var(--pg-ink)] bg-white rounded-[30px] p-2.5 flex flex-col h-full">
                    <div className="relative h-[200px] rounded-[22px] overflow-hidden" style={{ background: "linear-gradient(160deg, #D59A6A 0%, #8C5A3C 100%)" }}>
                      <img src={p.property_images?.[0]?.image_url || FALLBACK_IMAGE} alt={`${p.name}, ${GENDER_LABEL[p.gender] || "PG"} near ${campus.short}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                      <span className="absolute top-3.5 left-3.5 text-xs font-bold px-[11px] py-1.5 rounded-full" style={{ background: "rgba(255,255,255,.92)" }}>{GENDER_LABEL[p.gender] || "PG"}</span>
                      {Number(p.available_beds) > 0 && (
                        <span className="absolute bottom-3.5 left-3.5 text-xs font-bold px-[11px] py-1.5 rounded-full text-white" style={{ background: "var(--pg-ink)" }}>{p.available_beds} beds left</span>
                      )}
                    </div>
                    <div className="px-3.5 pt-4 pb-3 flex justify-between items-start gap-3">
                      <div className="min-w-0">
                        <h3 className="display m-0 text-xl font-bold truncate">{p.name}</h3>
                        <span className="block text-sm truncate text-[var(--pg-text-tertiary)]">{[p.landmark, p.address].filter(Boolean)[0] || campus.city}</span>
                      </div>
                      <span className="display text-xl font-extrabold whitespace-nowrap">{formatCurrency(p.starting_price)}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="bg-white rounded-[30px] p-8 flex flex-col gap-3 max-w-[760px]">
              <p className="m-0 text-lg font-semibold">We&apos;re verifying PGs near {campus.short} right now.</p>
              <p className="m-0 text-[var(--pg-text-secondary)]">
                Own a PG in {campus.areas[0]}? <Link href="/listProperty" className="font-bold">List it on PGCON</Link>.
                {city && <>{" "}Or <Link href={cityPath(city)} className="font-bold">see all PGs in {city.name}</Link>.</>}
              </p>
            </div>
          )}
        </section>

        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-16">
          <div className="bg-white rounded-[30px] p-7">
            <h2 className="display m-0 mb-4 text-2xl font-bold">Areas near {campus.short}</h2>
            <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
              {campus.areas.map((a) => <li key={a} className="rounded-full bg-[var(--pg-bg)] px-3.5 py-2 text-sm font-semibold">{a}</li>)}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-16">
          <h2 id="faq-heading" className="display m-0 mb-6 font-extrabold text-[clamp(28px,3vw,40px)] tracking-[-0.03em]">PG near {campus.short}: common questions</h2>
          <div className="flex flex-col gap-3 max-w-[860px]">
            {faq.map((f) => (
              <details key={f.q} className="bg-white rounded-[22px] px-6 py-5 group">
                <summary className="cursor-pointer font-bold text-lg list-none flex justify-between gap-4">
                  {f.q}<span aria-hidden="true" className="text-[var(--pg-terracotta)] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="m-0 mt-3 text-[var(--pg-text-secondary)] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="more-campuses" className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-24">
          <h2 id="more-campuses" className="display m-0 mb-5 text-2xl font-bold">PGs near other campuses</h2>
          <ul className="list-none m-0 p-0 flex flex-wrap gap-2.5">
            {[...siblings, ...others].map((c) => (
              <li key={c.slug}>
                <Link href={campusPath(c)} className="inline-flex items-center min-h-11 px-4 rounded-full bg-white font-semibold no-underline text-[var(--pg-ink)] border border-[rgba(16,35,31,.12)] hover:border-[var(--pg-ink)]">
                  PG near {c.short}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
