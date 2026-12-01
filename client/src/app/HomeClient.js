"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { HOME_PATH_BY_ROLE } from "./home/signedInRedirect";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import IntroLoader from "./home/IntroLoader";
import Hero from "./home/Hero";
// Hidden until built (planned after 350 live PGs; see "PG Connect" note in Obsidian):
// import Features from "./home/Features";
import FeaturedPGs from "./home/FeaturedPGs";
import { CityMarquee, Collections, HowItWorks, BrowseByCity, ForParents, ForOwners, Testimonials, Faq, FinalCta } from "./home/Sections";
import { toPg, citiesFrom } from "./home/data";

const DEFAULT_CITIES = ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kottayam"];

// Landing page — "Landing page · 1440" design, reproduced section for section.
// Listings, cities, city photos and reviews are live data (fetched in page.js).
export default function HomeClient({ initialProperties = [], stats = null, reviews = [] }) {
  const router = useRouter();

  // The inline script in page.js only runs on a full page load. Coming back to
  // "/" through an in-app link (the logo, say) is a client navigation, so the
  // same signed-in check runs here too.
  useEffect(() => {
    let cancelled = false;
    let role;
    try { role = JSON.parse(localStorage.getItem("pg-nav-user") || "null")?.role; } catch { /* storage blocked */ }
    const target = HOME_PATH_BY_ROLE[role];
    if (!target) return;
    supabase.auth.getSession()
      .then(({ data }) => { if (!cancelled && data?.session) router.replace(target); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [router]);

  const pgs = initialProperties.map(toPg);
  const live = citiesFrom(stats, pgs);
  const cities = live.length ? live : DEFAULT_CITIES;

  return (
    <div className="intro-on min-h-screen" style={{ background: "#F5F3EE", overflowX: "clip" }}>
      <div className="progress" aria-hidden="true" />
      <IntroLoader />
      <Navbar />
      <main id="main-content">
        <Hero cities={cities} />
        <CityMarquee cities={cities} />
        <div className="rule-draw max-w-[1232px] mx-auto" aria-hidden="true" style={{ height: 7, borderTop: "2px solid #C99A2E", borderBottom: "1px solid #C99A2E", opacity: 0.7 }} />
        <Collections />
        <HowItWorks />
        {/* Bed picker, commute rings, vibe tags, day-in-the-life: not built yet. */}
        {/* <Features /> */}
        <FeaturedPGs pgs={pgs} cities={cities} />
        <BrowseByCity cities={cities} pgs={pgs} />
        <ForParents />
        <ForOwners />
        <Testimonials reviews={reviews} />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
