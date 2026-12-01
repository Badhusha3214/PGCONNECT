import { pageMetadata } from "../../lib/site";
import LegalPage from "../components/LegalPage";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Which cookies PGCON uses and how you can control them.",
  path: "/cookie-policy",
});

const SECTIONS = [
  {
    heading: "What Are Cookies",
    body: [
      "Cookies are small text files stored on your device that help websites remember information about your visit, like whether you're signed in.",
    ],
  },
  {
    heading: "How We Use Cookies",
    body: [
      "PGCON uses essential cookies to keep you signed in between visits and to remember basic preferences, such as filters you've applied while browsing listings.",
    ],
  },
  {
    heading: "Types of Cookies We Use",
    body: [
      "Essential cookies: required for core functionality like authentication — these can't be turned off if you want to use the platform.",
      "Functional cookies: remember preferences like your last search filters, to save you time on return visits.",
      "Analytics cookies: we use Google Analytics (cookies named _ga and _ga_*) to count visits and see which pages people use, so we can improve the site. These record things like pages viewed, the device and browser you use and your approximate location (city level). They don't tell us who you are, and we don't use them for advertising.",
    ],
  },
  {
    heading: "Google Analytics",
    body: [
      "Google processes this data on our behalf under its own privacy policy (policies.google.com/privacy). You can opt out of Google Analytics on every site by installing Google's opt-out browser add-on (tools.google.com/dlpage/gaoptout), or by blocking or deleting cookies in your browser. Blocking analytics cookies doesn't affect how PGCON works for you.",
    ],
  },
  {
    heading: "Managing Cookies",
    body: [
      "Most browsers let you block or delete cookies through their settings. Blocking essential cookies may prevent you from staying signed in or using parts of the site that require an account.",
    ],
  },
  {
    heading: "Changes to This Policy",
    body: [
      "We may update this policy as the platform evolves. Material changes will be reflected by an updated \"Last updated\" date on this page.",
    ],
  },
  {
    heading: "Contact",
    body: [
      "Questions about our use of cookies? Reach out via our Contact page.",
    ],
  },
];

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" updated="December 2026" sections={SECTIONS} />;
}
