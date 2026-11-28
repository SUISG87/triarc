// Open positions on /recruiting/stellen (DE) and /en/recruiting/stellen (EN).
// Each entry becomes a row in the list and its own page at
// /recruiting/stellen/<slug>. Plain text everywhere: write "&", never "&amp;".
//
// Positions marked `via: 'Global Expat'` are listed with Global Expat
// Recruiting's consent; applications come to Triarc and are passed on.
// Never add made-up positions here — samples live only on a preview branch.

export type JobText = {
  title: string;
  place: string;
  type: string;       // contract / who can apply
  start: string;
  summary: string;    // one or two lines for the list
  house: string[];    // about the employer
  role: string[];     // the job itself
  profile: string[];  // what the candidate brings
  notes?: string[];   // conditions worth knowing up front
};

export type Job = {
  slug: string;
  ref?: string;        // partner reference, e.g. Global Expat position id
  via?: string;
  onHold?: boolean;    // paused by the client, applications still welcome
  sample?: boolean;    // preview branch only
  de: JobText;
  en: JobText;
};

export const jobs: Job[] = [
  {
    slug: 'executive-chef-suedostasien-4582',
    ref: '4582',
    via: 'Global Expat',
    de: {
      title: 'Executive Chef',
      place: 'Südostasien',
      type: 'Expats · Pre-Opening',
      start: 'Eröffnung 2027',
      summary: 'Fünf-Sterne-Resort mit rund 100 Zimmern in der Pre-Opening-Phase. Führt mehrere Küchen, berichtet an den General Manager.',
      house: [
        'Ein Fünf-Sterne-Resort mit rund 100 Zimmern in Südostasien. Das Haus ist noch in der Pre-Opening-Phase, die Eröffnung ist für 2027 geplant.',
      ],
      role: [
        'Sie bauen die Küche von Grund auf mit auf und führen danach mehrere Küchen im Betrieb: Menüs, Produktion, Einkauf, Team. Sie berichten direkt an den General Manager.',
      ],
      profile: [
        'Kochausbildung',
        'Erfahrung in einem Fünf-Sterne-Leisure-Resort',
        'Erfahrung in der Führung mehrerer Küchen',
        'Stark in Menüplanung, Entwicklung und Präsentation',
        'Sicher in Budget, Food Cost und Inventar',
        'Kennt Lebensmittelsicherheit, Hygiene und HACCP',
        'Führt und entwickelt Teams',
        'Kreativ, unternehmerisch, anpackend und belastbar',
        'Englisch fliessend in Wort und Schrift',
      ],
      notes: ['Die Stelle ist nur für Expats offen.'],
    },
    en: {
      title: 'Executive Chef',
      place: 'South-East Asia',
      type: 'Expats · pre-opening',
      start: 'opening 2027',
      summary: 'Five-star resort with around 100 rooms in pre-opening. Runs several kitchens, reports to the General Manager.',
      house: [
        'A five-star resort with around 100 rooms in South-East Asia. The property is still in pre-opening; the opening is scheduled for 2027.',
      ],
      role: [
        'You help build the kitchen from the ground up and then run several kitchens in operation: menus, production, purchasing, team. You report directly to the General Manager.',
      ],
      profile: [
        'Culinary school background',
        'Five-star leisure resort experience',
        'Experience running several kitchen operations',
        'Strong in menu planning, development and presentation',
        'Confident with budgeting, food cost and inventory',
        'Knows food safety, hygiene and HACCP',
        'Leads and develops teams',
        'Creative, commercially minded, hands-on and resilient',
        'Fluent English, written and spoken',
      ],
      notes: ['This position is open to expats only.'],
    },
  },
  {
    slug: 'executive-chef-head-chef-ubud-bali-4581',
    ref: '4581',
    via: 'Global Expat',
    de: {
      title: 'Executive Chef / Head Chef',
      place: 'Ubud, Bali',
      type: 'Expats & Einheimische',
      start: 'nach Vereinbarung',
      summary: 'Gefragtes gehobenes Restaurant mit hohem Volumen — die erste Küchenposition im Haus, berichtet an den Group Executive Chef.',
      house: [
        'Ein beliebtes gehobenes Restaurant in Ubud, bekannt für hohes Volumen. Das Konzept ist verfeinert und trotzdem zugänglich: gute Küche, aufmerksamer Service und eine lebendige Atmosphäre.',
      ],
      role: [
        'Die erste Küchenposition im Restaurant. Sie führen die Küche und das Team durch volle Services und berichten direkt an den Group Executive Chef.',
      ],
      profile: [
        'Erfahrung in vergleichbarer Position in einem eigenständigen Restaurant',
        'Erfahrung in Indonesien ist Voraussetzung',
        'Starke internationale und mediterrane Küche, gutes Verständnis für lateinamerikanische Küche',
        'Erfahrung mit hohem Volumen',
        'Führt, motiviert und entwickelt Küchenteams, auch im vollen Service',
        'Ruhig, entschlossen und lösungsorientiert unter Druck',
        'Sicher in Food Cost, Personalkosten, Budget, Einkauf und Inventar',
        'Kennt Lebensmittelsicherheit und Hygiene',
      ],
      notes: ['Expats und indonesische Staatsangehörige werden gleichermassen berücksichtigt.'],
    },
    en: {
      title: 'Executive Chef / Head Chef',
      place: 'Ubud, Bali',
      type: 'Expats & locals',
      start: 'by arrangement',
      summary: 'Popular upscale high-volume restaurant — the number-one culinary role in the house, reporting to the Group Executive Chef.',
      house: [
        'A popular upscale restaurant in Ubud, known for its high-volume operation. The concept is refined yet approachable: quality cooking, attentive service and a vibrant atmosphere.',
      ],
      role: [
        'The number-one culinary role in the restaurant. You lead the kitchen and the team through busy services and report directly to the Group Executive Chef.',
      ],
      profile: [
        'Experience in a similar position in a free-standing restaurant',
        'Indonesia experience is a must',
        'Strong international and Mediterranean cuisine, good understanding of Latin American cuisine',
        'Experience in high-volume operations',
        'Leads, motivates and develops kitchen teams, including in full service',
        'Calm, decisive and solution-oriented under pressure',
        'Confident with food cost, labour cost, budget, purchasing and inventory',
        'Knows food safety and hygiene',
      ],
      notes: ['Expats and Indonesian nationals are both considered.'],
    },
  },
  {
    slug: 'executive-pastry-chef-bali-4580',
    ref: '4580',
    via: 'Global Expat',
    de: {
      title: 'Executive Pastry Chef',
      place: 'Bali, Indonesien',
      type: 'Nur indonesische Staatsangehörige',
      start: 'nach Vereinbarung',
      summary: 'Internationales Fünf-Sterne-Hotel mit mehreren ausgezeichneten Fine-Dining-Restaurants. Berichtet an den Executive Chef.',
      house: [
        'Ein internationales Fünf-Sterne-Kettenhotel der Spitzenklasse auf Bali, mit mehreren ausgezeichneten Fine-Dining-Restaurants.',
      ],
      role: [
        'Sie führen die Patisserie für Restaurants und Bankett: Desserts, Torten, feine Confiserie, Menüs. Sie berichten direkt an den Executive Chef.',
      ],
      profile: [
        'Erfahrung in vergleichbarer Position in einem Fünf-Sterne-Luxushotel',
        'Mindestens fünf Jahre in Küchenführung oder leitender Patisserie-Position',
        'Erfahrung mit grossen Teams',
        'Stark in Patisserie, Torten, Desserts und feiner Confiserie',
        'Entwickelt kreative Menüs für Restaurant und Bankett',
        'Sicher in Rezepturen, Food Cost, Portionierung, Einkauf und Inventar',
        'Kennt Hygiene und HACCP',
        'Bildet aus, coacht und entwickelt Mitarbeitende',
      ],
      notes: ['Die Stelle ist nur für indonesische Staatsangehörige offen.'],
    },
    en: {
      title: 'Executive Pastry Chef',
      place: 'Bali, Indonesia',
      type: 'Indonesian nationals only',
      start: 'by arrangement',
      summary: 'International five-star hotel with several award-winning fine-dining restaurants. Reports to the Executive Chef.',
      house: [
        'A very high-end international five-star chain hotel in Bali, with several award-winning fine-dining restaurants.',
      ],
      role: [
        'You lead pastry for the restaurants and banquets: desserts, cakes, fine confectionery, menus. You report directly to the Executive Chef.',
      ],
      profile: [
        'Experience in a similar position in a five-star luxury hotel',
        'At least five years in kitchen management or a senior pastry leadership role',
        'Experience handling large teams',
        'Strong in pastry, cakes, desserts and fine confectionery',
        'Develops creative menus for restaurants and banquets',
        'Confident with recipe development, food cost, portion control, purchasing and inventory',
        'Knows hygiene and HACCP',
        'Trains, coaches and develops staff',
      ],
      notes: ['This position is open to Indonesian nationals only.'],
    },
  },
  {
    slug: 'executive-chef-malediven-dezember-4579',
    ref: '4579',
    via: 'Global Expat',
    onHold: true,
    de: {
      title: 'Executive Chef',
      place: 'Malediven',
      type: 'Expats',
      start: 'Dezember 2026',
      summary: 'Kleines Luxus-Boutique-Resort. Start diesen Dezember, idealerweise vor der Festtagssaison. Berichtet an den General Manager.',
      house: [
        'Ein kleines Luxus-Boutique-Resort der gehobenen Klasse auf den Malediven.',
      ],
      role: [
        'Sie führen die Küche des Resorts und berichten direkt an den General Manager. Gesucht ist jemand, der diesen Dezember anfangen kann, idealerweise vor der Festtagssaison.',
      ],
      profile: [
        'Erfahrung in einem Fünf-Sterne-Leisure-Resort und gehobenen Boutique-Betrieb',
        'Erfahrung als Executive Chef',
        'Starke Grundlage in der Luxushotellerie',
        'Erfahrung an abgelegenen Orten von Vorteil',
        'Führungsstark, organisiert, mit Blick fürs Detail',
        'Kennt HACCP, Budget und Food Cost',
        'Anpackend, belastbar und motivierend',
        'Englisch fliessend in Wort und Schrift',
      ],
      notes: [
        'Die Stelle ist nur für Expats offen.',
        'Der Kunde hat die Stelle vorübergehend pausiert. Bewerbungen sind willkommen und werden geprüft, sobald sie wieder aktiv ist.',
      ],
    },
    en: {
      title: 'Executive Chef',
      place: 'Maldives',
      type: 'Expats',
      start: 'December 2026',
      summary: 'Small luxury boutique resort. Start this December, ideally ahead of the festive season. Reports to the General Manager.',
      house: [
        'A small, high-end luxury boutique resort in the Maldives.',
      ],
      role: [
        'You run the resort kitchen and report directly to the General Manager. The client is looking for someone who can join this December, ideally ahead of the festive season.',
      ],
      profile: [
        'Five-star leisure resort and high-end boutique experience',
        'Experience as Executive Chef',
        'Strong luxury foundation',
        'Remote location experience is a plus',
        'Strong leader, well organised, with an eye for detail',
        'Knows HACCP, budgeting and food cost',
        'Hands-on, resilient and motivating',
        'Fluent English, written and spoken',
      ],
      notes: [
        'This position is open to expats only.',
        'The client has put this position on hold. Applications are welcome and will be considered once it is active again.',
      ],
    },
  },
  {
    slug: 'director-food-beverage-malediven-dezember-4578',
    ref: '4578',
    via: 'Global Expat',
    de: {
      title: 'Director of Food & Beverage',
      place: 'Malediven',
      type: 'Expats',
      start: 'Dezember 2026',
      summary: 'Kleines Luxus-Boutique-Resort. Start diesen Dezember, idealerweise vor der Festtagssaison. Berichtet an den General Manager.',
      house: [
        'Ein kleines Luxus-Boutique-Resort der gehobenen Klasse auf den Malediven.',
      ],
      role: [
        'Sie verantworten Food & Beverage im Resort, vom Gasterlebnis bis zum Umsatz, und berichten direkt an den General Manager. Gesucht ist jemand, der diesen Dezember anfangen kann, idealerweise vor der Festtagssaison.',
      ],
      profile: [
        'Erfahrung in einem Fünf-Sterne-Leisure-Resort und gehobenen Boutique-Betrieb',
        'Erfahrung als Director of Food & Beverage',
        'Starke Grundlage in der Luxushotellerie',
        'Erfahrung an abgelegenen Orten von Vorteil',
        'Passt sich der lokalen Kultur und dem Inselleben an',
        'Gastgeber mit Leidenschaft für Essen, Getränke und Gastgewerbe',
        'Sicher in Budget und Kalkulation',
        'Führungsstark, ergebnisorientiert, bildet gerne aus',
        'Englisch fliessend in Wort und Schrift',
      ],
      notes: ['Die Stelle ist nur für Expats offen.'],
    },
    en: {
      title: 'Director of Food & Beverage',
      place: 'Maldives',
      type: 'Expats',
      start: 'December 2026',
      summary: 'Small luxury boutique resort. Start this December, ideally ahead of the festive season. Reports to the General Manager.',
      house: [
        'A small, high-end luxury boutique resort in the Maldives.',
      ],
      role: [
        'You are responsible for food and beverage at the resort, from guest experience to revenue, and report directly to the General Manager. The client is looking for someone who can join this December, ideally ahead of the festive season.',
      ],
      profile: [
        'Five-star leisure resort and high-end boutique experience',
        'Experience as Director of Food & Beverage',
        'Strong luxury foundation',
        'Remote location experience is a plus',
        'Adapts to the local culture and to island life',
        'A host with a passion for food, beverage and hospitality',
        'Confident with budgeting and costing',
        'Strong, results-oriented leader who enjoys training',
        'Fluent English, written and spoken',
      ],
      notes: ['This position is open to expats only.'],
    },
  },
  {
    slug: 'executive-chef-malediven-4577',
    ref: '4577',
    via: 'Global Expat',
    onHold: true,
    de: {
      title: 'Executive Chef',
      place: 'Malediven',
      type: 'Expats',
      start: 'nach Vereinbarung',
      summary: 'Fünf-Sterne-Resort mit weniger als 100 Einheiten, Teil einer Gruppe von rund zehn Luxusresorts im Indischen Ozean.',
      house: [
        'Eine Boutique-Gruppe mit rund zehn Luxusresorts an Stränden tropischer Inseln im Indischen Ozean. Die Stelle ist für eines ihrer Fünf-Sterne-Resorts auf den Malediven, mit weniger als 100 Einheiten.',
      ],
      role: [
        'Sie führen die Küche des Resorts und berichten direkt an den General Manager. Sie kochen selbst noch, arbeiten mit lokalen Zutaten und gehen auf besondere Wünsche und Allergien der Gäste ein.',
      ],
      profile: [
        'Erfahrung in einem Fünf-Sterne-Leisure-Resort und gehobenen Boutique-Betrieb',
        'Erfahrung in vergleichbarer Position',
        'Moderne und klassische Techniken, hochwertige und lokale Zutaten',
        'Kocht gerne selbst, mit grosser Sorgfalt bei der Präsentation',
        'Kennt Hygiene und HACCP, Budget und Kalkulation',
        'Führungsstark, motivierend, ein guter Coach',
        'Sicher im Umgang mit Gästen im Luxusumfeld',
        'Englisch fliessend in Wort und Schrift',
      ],
      notes: [
        'Die Stelle ist nur für Expats offen.',
        'Wegen der abgelegenen Lage berücksichtigt der Kunde nur Bewerbende mit Einzelstatus (ohne mitreisende Familie).',
        'Der Kunde hat die Stelle vorübergehend pausiert. Bewerbungen sind willkommen und werden geprüft, sobald sie wieder aktiv ist.',
      ],
    },
    en: {
      title: 'Executive Chef',
      place: 'Maldives',
      type: 'Expats',
      start: 'by arrangement',
      summary: 'Five-star resort with fewer than 100 units, part of a group of about ten luxury resorts in the Indian Ocean.',
      house: [
        'A boutique group managing about ten luxury resorts on the beaches of tropical islands in the Indian Ocean. The role is for one of its five-star resorts in the Maldives, with fewer than 100 units.',
      ],
      role: [
        'You run the resort kitchen and report directly to the General Manager. You still cook yourself, work with local ingredients and cater to particular guest requests and allergies.',
      ],
      profile: [
        'Five-star leisure resort and high-end boutique experience',
        'Experience in a similar role',
        'Modern and classical techniques, quality and local ingredients',
        'Still loves to cook, with great attention to presentation',
        'Knows hygiene and HACCP, budgeting and costing',
        'Strong leader, motivator and coach',
        'At ease with guests in a luxury environment',
        'Fluent English, written and spoken',
      ],
      notes: [
        'This position is open to expats only.',
        'Due to the remote location, the client only considers single-status candidates.',
        'The client has put this position on hold. Applications are welcome and will be considered once it is active again.',
      ],
    },
  },
  {
    slug: 'director-food-beverage-malediven-4576',
    ref: '4576',
    via: 'Global Expat',
    de: {
      title: 'Director of Food & Beverage',
      place: 'Malediven',
      type: 'Expats',
      start: 'nach Vereinbarung',
      summary: 'Fünf-Sterne-Resort mit weniger als 100 Einheiten, Teil einer Gruppe von rund zehn Luxusresorts im Indischen Ozean.',
      house: [
        'Eine Boutique-Gruppe mit rund zehn Luxusresorts an Stränden tropischer Inseln im Indischen Ozean. Die Stelle ist für eines ihrer Fünf-Sterne-Resorts auf den Malediven, mit weniger als 100 Einheiten.',
      ],
      role: [
        'Sie verantworten Food & Beverage im Resort, vom Gasterlebnis bis zu neuen Umsatzideen, und berichten direkt an den General Manager.',
      ],
      profile: [
        'Mindestens dreijähriges Studium, Bachelor oder gleichwertig',
        'Erfahrung in einem Fünf-Sterne-Leisure-Resort und gehobenen Boutique-Betrieb',
        'Erfahrung in vergleichbarer Position',
        'Erfahrung an abgelegenen Orten von Vorteil',
        'Gastgeber mit Leidenschaft für Essen, Getränke und Gastgewerbe',
        'Sicher in Budget und Kalkulation',
        'Führungsstark, ergebnisorientiert, bildet gerne aus',
        'Englisch fliessend in Wort und Schrift',
      ],
      notes: [
        'Die Stelle ist nur für Expats offen.',
        'Wegen der abgelegenen Lage berücksichtigt der Kunde nur Bewerbende mit Einzelstatus (ohne mitreisende Familie).',
      ],
    },
    en: {
      title: 'Director of Food & Beverage',
      place: 'Maldives',
      type: 'Expats',
      start: 'by arrangement',
      summary: 'Five-star resort with fewer than 100 units, part of a group of about ten luxury resorts in the Indian Ocean.',
      house: [
        'A boutique group managing about ten luxury resorts on the beaches of tropical islands in the Indian Ocean. The role is for one of its five-star resorts in the Maldives, with fewer than 100 units.',
      ],
      role: [
        'You are responsible for food and beverage at the resort, from guest experience to new revenue ideas, and report directly to the General Manager.',
      ],
      profile: [
        'At least a three-year degree, Bachelor or equivalent',
        'Five-star leisure resort and high-end boutique experience',
        'Experience in a similar role',
        'Remote location experience is a plus',
        'A host with a passion for food, beverage and hospitality',
        'Confident with budgeting and costing',
        'Strong, results-oriented leader who enjoys training',
        'Fluent English, written and spoken',
      ],
      notes: [
        'This position is open to expats only.',
        'Due to the remote location, the client only considers single-status candidates.',
      ],
    },
  },
];
