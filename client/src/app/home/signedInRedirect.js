// Signed-in people skip the marketing homepage: owners and agents go to their
// dashboards, admins to the admin panel, students straight to the listings.
// Runs as an inline script before first paint (see app/page.js), so the
// homepage never flashes. It needs both a Supabase session cookie
// (sb-<ref>-auth-token, set by lib/supabase.js) and the role the Navbar caches
// in localStorage ("pg-nav-user"); logged-out visitors and crawlers have
// neither and see the homepage as usual.
export const HOME_PATH_BY_ROLE = {
  owner: "/ownersDashboard",
  agent: "/agentDashboard",
  admin: "/admin",
  student: "/propertys",
};

export const SIGNED_IN_REDIRECT_SCRIPT = `try{if(/(?:^|;\\s*)sb-[^=]*-auth-token(?:\\.0)?=/.test(document.cookie)){var u=JSON.parse(localStorage.getItem('pg-nav-user')||'null'),p=u&&${JSON.stringify(HOME_PATH_BY_ROLE)}[u.role];if(p){document.documentElement.style.visibility='hidden';location.replace(p)}}}catch(e){}`;
