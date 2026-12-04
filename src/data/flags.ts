// Site-wide switches.
// RECRUITING_LIVE = false: every /recruiting* page (overview, Besetzung,
// Vertretung, Privat, Offene Stellen + each job page, DE + EN) serves the
// "Demnächst / Coming soon" page with noindex, stays out of the sitemap, and
// every link to it is shown as a non-link marked "Demnächst" / "Coming soon".
// Flip to true to bring Recruiting back; nothing else needs to change.
export const RECRUITING_LIVE = false;

export const isRecruitingPath = (p: string) => /^(\/en)?\/recruiting(\/|$)/.test(p);
export const soonLabel = (lang: string) => (lang === 'en' ? 'Coming soon' : 'Demnächst');
