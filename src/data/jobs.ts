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
  // ---- PREVIEW ONLY: made-up samples below, never merge ----
  {
    slug: 'sample-executive-sous-chef-kreuzfahrt',
    sample: true,
    de: {
      "title": "Executive Sous-Chef, Kreuzfahrt",
      "place": "Mittelmeer & Karibik",
      "type": "Vertrag 6 Monate",
      "start": "ab März 2027",
      "summary": "Luxus-Kreuzfahrtschiff mit rund 600 Gästen. Führt die Hauptküche mit, Brigade von 40.",
      "house": [
        "Eine Luxus-Reederei mit kleinen Schiffen und rund 600 Gästen an Bord, unterwegs im Mittelmeer und in der Karibik."
      ],
      "role": [
        "Sie führen die Hauptküche zusammen mit dem Executive Chef: Produktion für Restaurants und Bankett, Hygiene an Bord, Einsatzplanung und Ausbildung einer Brigade von 40."
      ],
      "profile": [
        "Kaderstufe in einer Hotel- oder Schiffsküche der gehobenen Klasse",
        "Erfahrung mit grossen Brigaden und hohem Volumen",
        "Kennt HACCP und die Hygienestandards auf See (USPH von Vorteil)",
        "Belastbar bei langen Einsätzen und wechselnden Häfen",
        "Englisch fliessend"
      ],
      "notes": [
        "Kost und Logis an Bord sind inbegriffen, Flüge zum Einschiffungshafen werden bezahlt."
      ]
    },
    en: {
      "title": "Executive sous chef, cruise",
      "place": "Mediterranean & Caribbean",
      "type": "6-month contract",
      "start": "from March 2027",
      "summary": "Luxury cruise ship with around 600 guests. Co-leads the main galley, brigade of 40.",
      "house": [
        "A luxury cruise line with small ships and around 600 guests on board, sailing the Mediterranean and the Caribbean."
      ],
      "role": [
        "You run the main galley together with the Executive Chef: production for restaurants and banquets, hygiene on board, rostering and training a brigade of 40."
      ],
      "profile": [
        "Head-of experience in an upscale hotel or ship kitchen",
        "Experience with large brigades and high volume",
        "Knows HACCP and hygiene standards at sea (USPH an advantage)",
        "Resilient through long contracts and changing ports",
        "Fluent English"
      ],
      "notes": [
        "Board and lodging on board are included; flights to the embarkation port are paid."
      ]
    },
  },
  {
    slug: 'sample-restaurant-manager-kreuzfahrt',
    sample: true,
    de: {
      "title": "Restaurant Manager, Kreuzfahrt",
      "place": "Nordeuropa",
      "type": "Vertrag 6 Monate",
      "start": "ab April 2027",
      "summary": "Spezialitätenrestaurant an Bord, Team von 25, Weinbegleitung.",
      "house": [
        "Ein Expeditions-Kreuzfahrtschiff in Nordeuropa mit Fokus auf Küche und Wein."
      ],
      "role": [
        "Sie leiten das Spezialitätenrestaurant an Bord: Service, Weinbegleitung, Reservationen und ein Team von 25."
      ],
      "profile": [
        "Restaurantleitung in einem gehobenen Haus",
        "Gute Weinkenntnisse, Sommelier-Ausbildung von Vorteil",
        "Führt internationale Teams",
        "Englisch fliessend, weitere Sprache von Vorteil"
      ],
      "notes": [
        "Kost und Logis an Bord sind inbegriffen."
      ]
    },
    en: {
      "title": "Restaurant manager, cruise",
      "place": "Northern Europe",
      "type": "6-month contract",
      "start": "from April 2027",
      "summary": "Specialty restaurant on board, team of 25, wine pairing.",
      "house": [
        "An expedition cruise ship in Northern Europe with a focus on food and wine."
      ],
      "role": [
        "You run the specialty restaurant on board: service, wine pairing, reservations and a team of 25."
      ],
      "profile": [
        "Restaurant management in an upscale house",
        "Good wine knowledge, sommelier training an advantage",
        "Leads international teams",
        "Fluent English, another language an advantage"
      ],
      "notes": [
        "Board and lodging on board are included."
      ]
    },
  },
  {
    slug: 'sample-guest-services-manager-kreuzfahrt',
    sample: true,
    de: {
      "title": "Guest Services Manager, Kreuzfahrt",
      "place": "Weltreise",
      "type": "Vertrag 8 Monate",
      "start": "ab Januar 2027",
      "summary": "Rezeption an Bord: Check-in in den Häfen, Beschwerden, Concierge.",
      "house": [
        "Ein Luxusschiff auf Weltreise, rund 700 Gäste, viele davon für mehrere Monate an Bord."
      ],
      "role": [
        "Sie führen die Rezeption an Bord: Check-in in den Häfen, Anliegen und Beschwerden, Concierge und Ausflüge, ein Team von zwölf."
      ],
      "profile": [
        "Front-Office-Leitung in einem Hotel der gehobenen Klasse",
        "Ruhig und souverän mit anspruchsvollen Gästen",
        "Erfahrung mit Opera oder vergleichbarem System",
        "Englisch fliessend, Deutsch oder Französisch von Vorteil"
      ],
      "notes": [
        "Kost und Logis an Bord sind inbegriffen."
      ]
    },
    en: {
      "title": "Guest services manager, cruise",
      "place": "World cruise",
      "type": "8-month contract",
      "start": "from January 2027",
      "summary": "Reception on board: port check-ins, complaints, concierge.",
      "house": [
        "A luxury ship on a world cruise, around 700 guests, many of them on board for several months."
      ],
      "role": [
        "You run reception on board: port check-ins, requests and complaints, concierge and excursions, a team of twelve."
      ],
      "profile": [
        "Front office management in an upscale hotel",
        "Calm and assured with demanding guests",
        "Experience with Opera or a similar system",
        "Fluent English, German or French an advantage"
      ],
      "notes": [
        "Board and lodging on board are included."
      ]
    },
  },
  {
    slug: 'sample-chef-de-partie-patisserie-kreuzfahrt',
    sample: true,
    de: {
      "title": "Chef de Partie Patisserie, Kreuzfahrt",
      "place": "Mittelmeer",
      "type": "Vertrag 6 Monate",
      "start": "ab Mai 2027",
      "summary": "Desserts und Viennoiserie für Restaurant und Bankett.",
      "house": [
        "Ein Luxus-Kreuzfahrtschiff im Mittelmeer mit drei Restaurants."
      ],
      "role": [
        "Sie verantworten einen Posten in der Patisserie: Desserts für Restaurant und Bankett, Viennoiserie für das Frühstück."
      ],
      "profile": [
        "Gelernte Konditorin oder gelernter Konditor",
        "Erfahrung in einem gehobenen Haus",
        "Sauber, schnell und präzise",
        "Englisch gut"
      ],
      "notes": [
        "Kost und Logis an Bord sind inbegriffen."
      ]
    },
    en: {
      "title": "Chef de partie pastry, cruise",
      "place": "Mediterranean",
      "type": "6-month contract",
      "start": "from May 2027",
      "summary": "Desserts and viennoiserie for restaurant and banquets.",
      "house": [
        "A luxury cruise ship in the Mediterranean with three restaurants."
      ],
      "role": [
        "You run a pastry section: desserts for restaurant and banquets, viennoiserie for breakfast."
      ],
      "profile": [
        "Trained pastry chef",
        "Experience in an upscale house",
        "Clean, fast and precise",
        "Good English"
      ],
      "notes": [
        "Board and lodging on board are included."
      ]
    },
  },
  {
    slug: 'sample-chief-stewardess-privatyacht',
    sample: true,
    de: {
      "title": "Chief Stewardess, Privatyacht",
      "place": "Côte d'Azur & Karibik",
      "type": "Festanstellung, Rotation",
      "start": "ab Februar 2027",
      "summary": "Interior-Team einer 60-Meter-Privatyacht: Service, Housekeeping, Gästebetreuung.",
      "house": [
        "Eine 60-Meter-Privatyacht mit wechselnden Gästen, im Sommer an der Côte d'Azur, im Winter in der Karibik."
      ],
      "role": [
        "Sie führen das Interior-Team von fünf: Service bei Tisch, Housekeeping, Wäsche, Blumen und die Betreuung von Eigner und Gästen."
      ],
      "profile": [
        "Erfahrung auf Yachten über 50 Meter",
        "STCW-Zertifikat",
        "Service auf höchstem Niveau, Weinkenntnisse",
        "Diskret und souverän",
        "Englisch fliessend"
      ],
      "notes": [
        "Rotation nach Absprache. Absolute Diskretion ist Voraussetzung."
      ]
    },
    en: {
      "title": "Chief stewardess, private yacht",
      "place": "Côte d'Azur & Caribbean",
      "type": "Permanent, rotation",
      "start": "from February 2027",
      "summary": "Interior team of a 60-metre private yacht: service, housekeeping, guest care.",
      "house": [
        "A 60-metre private yacht with changing guests, the Côte d'Azur in summer and the Caribbean in winter."
      ],
      "role": [
        "You lead an interior team of five: table service, housekeeping, laundry, flowers and care for owner and guests."
      ],
      "profile": [
        "Experience on yachts over 50 metres",
        "STCW certificate",
        "Service at the highest level, wine knowledge",
        "Discreet and assured",
        "Fluent English"
      ],
      "notes": [
        "Rotation by arrangement. Absolute discretion is a must."
      ]
    },
  },
  {
    slug: 'sample-yacht-chef',
    sample: true,
    de: {
      "title": "Yacht Chef",
      "place": "Mittelmeer",
      "type": "Saison",
      "start": "ab April 2027",
      "summary": "Kocht für Eigner und Gäste an Bord, oft mehrere Gänge täglich.",
      "house": [
        "Eine Privatyacht mit bis zu zwölf Gästen, die Saison über im Mittelmeer."
      ],
      "role": [
        "Sie kochen allein für Eigner, Gäste und Crew: Frühstück bis Degustationsmenü, Einkauf in den Häfen, Rücksicht auf Allergien und Vorlieben."
      ],
      "profile": [
        "Erfahrung in der gehobenen Küche",
        "Arbeitet selbständig und planvoll auf engem Raum",
        "STCW erwünscht",
        "Englisch gut"
      ],
      "notes": [
        "Saisonvertrag von April bis Oktober."
      ]
    },
    en: {
      "title": "Yacht chef",
      "place": "Mediterranean",
      "type": "Seasonal",
      "start": "from April 2027",
      "summary": "Cooks for owner and guests on board, often several courses a day.",
      "house": [
        "A private yacht with up to twelve guests, in the Mediterranean for the season."
      ],
      "role": [
        "You cook alone for owner, guests and crew: breakfast to tasting menu, shopping in port, around allergies and preferences."
      ],
      "profile": [
        "Fine-dining experience",
        "Works independently and methodically in a small space",
        "STCW preferred",
        "Good English"
      ],
      "notes": [
        "Seasonal contract from April to October."
      ]
    },
  },
  {
    slug: 'sample-privatkoch-zuerichsee',
    sample: true,
    de: {
      "title": "Privatkoch / Privatköchin",
      "place": "Zürichsee",
      "type": "Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Für eine Familie mit Residenz am Zürichsee: tägliche Küche, Gästeessen, Einkauf.",
      "house": [
        "Eine Familie mit Residenz am Zürichsee und regelmässigen Gästen."
      ],
      "role": [
        "Sie kochen täglich für die Familie, planen und richten Gästeessen aus und kaufen selbst ein. Gelegentlich begleiten Sie die Familie ins Feriendomizil."
      ],
      "profile": [
        "Kochausbildung und Erfahrung in der gehobenen Küche",
        "Vielseitig, von Familienküche bis Gästemenü",
        "Absolute Diskretion",
        "Fahrausweis"
      ],
      "notes": [
        "Die Familie wird erst im Gespräch genannt."
      ]
    },
    en: {
      "title": "Private chef",
      "place": "Lake Zurich",
      "type": "Permanent",
      "start": "by arrangement",
      "summary": "For a family with a residence on Lake Zurich: daily cooking, guest dinners, shopping.",
      "house": [
        "A family with a residence on Lake Zurich and regular guests."
      ],
      "role": [
        "You cook daily for the family, plan and host guest dinners and do the shopping yourself. Occasionally you travel with the family to their holiday home."
      ],
      "profile": [
        "Culinary training and fine-dining experience",
        "Versatile, from family cooking to guest menus",
        "Absolute discretion",
        "Driving licence"
      ],
      "notes": [
        "The family is named only in conversation."
      ]
    },
  },
  {
    slug: 'sample-house-manager-gstaad',
    sample: true,
    de: {
      "title": "House Manager",
      "place": "Gstaad",
      "type": "Festanstellung",
      "start": "ab Dezember 2026",
      "summary": "Privater Haushalt mit Chalet und Personal von fünf.",
      "house": [
        "Ein privater Haushalt mit Chalet in Gstaad, im Winter und Sommer bewohnt."
      ],
      "role": [
        "Sie führen den Haushalt und das Personal von fünf: Organisation, Lieferanten, Gäste, Technik und Unterhalt des Chalets."
      ],
      "profile": [
        "Erfahrung im Hotel-Management oder in einem Privathaushalt",
        "Organisiert, ruhig und diskret",
        "Deutsch und Englisch fliessend, Französisch von Vorteil",
        "Fahrausweis"
      ],
      "notes": [
        "Unterkunft vor Ort möglich."
      ]
    },
    en: {
      "title": "House manager",
      "place": "Gstaad",
      "type": "Permanent",
      "start": "from December 2026",
      "summary": "Private household with a chalet and a staff of five.",
      "house": [
        "A private household with a chalet in Gstaad, lived in winter and summer."
      ],
      "role": [
        "You run the household and a staff of five: organisation, suppliers, guests, maintenance and upkeep of the chalet."
      ],
      "profile": [
        "Hotel management or private household experience",
        "Organised, calm and discreet",
        "Fluent German and English, French an advantage",
        "Driving licence"
      ],
      "notes": [
        "Accommodation on site possible."
      ]
    },
  },
  {
    slug: 'sample-chef-de-cuisine-zermatt',
    sample: true,
    de: {
      "title": "Chef de Cuisine",
      "place": "Zermatt",
      "type": "Wintersaison",
      "start": "ab Dezember 2026",
      "summary": "Gourmetrestaurant mit 40 Plätzen und einem Michelin-Stern in einem Fünf-Sterne-Berghotel.",
      "house": [
        "Ein Fünf-Sterne-Berghotel in Zermatt mit einem Gourmetrestaurant, 40 Plätze, ein Michelin-Stern."
      ],
      "role": [
        "Sie führen das Gourmetrestaurant und eine Brigade von zwölf, entwickeln das Menü mit dem Executive Chef und halten den Stern."
      ],
      "profile": [
        "Erfahrung in der Sterneküche auf Kaderstufe",
        "Saisonerfahrung in der Bergsaison",
        "Führt und bildet aus",
        "Deutsch oder Englisch fliessend"
      ],
      "notes": [
        "Unterkunft im Personalhaus, Saison Dezember bis April."
      ]
    },
    en: {
      "title": "Chef de cuisine",
      "place": "Zermatt",
      "type": "Winter season",
      "start": "from December 2026",
      "summary": "Gourmet restaurant with 40 covers and one Michelin star in a five-star mountain hotel.",
      "house": [
        "A five-star mountain hotel in Zermatt with a gourmet restaurant, 40 covers, one Michelin star."
      ],
      "role": [
        "You run the gourmet restaurant and a brigade of twelve, develop the menu with the Executive Chef and keep the star."
      ],
      "profile": [
        "Head-of experience in Michelin-starred cooking",
        "Mountain season experience",
        "Leads and trains",
        "Fluent German or English"
      ],
      "notes": [
        "Staff accommodation, season December to April."
      ]
    },
  },
  {
    slug: 'sample-front-office-manager-st-moritz',
    sample: true,
    de: {
      "title": "Front Office Manager",
      "place": "St. Moritz",
      "type": "Festanstellung",
      "start": "ab Februar 2027",
      "summary": "Traditionsreiches Grandhotel mit 150 Zimmern.",
      "house": [
        "Ein traditionsreiches Grandhotel in St. Moritz mit 150 Zimmern und Suiten."
      ],
      "role": [
        "Sie führen Rezeption, Concierge und Reservation, ein Team von 18, und sind die erste Ansprechperson für Stammgäste."
      ],
      "profile": [
        "Front-Office-Leitung in einem Fünf-Sterne-Haus",
        "Erfahrung mit Opera",
        "Deutsch und Englisch fliessend, Italienisch von Vorteil",
        "Gastgeber mit Gedächtnis für Namen"
      ],
      "notes": [
        "Ganzjahresstelle."
      ]
    },
    en: {
      "title": "Front office manager",
      "place": "St. Moritz",
      "type": "Permanent",
      "start": "from February 2027",
      "summary": "Historic grand hotel with 150 rooms.",
      "house": [
        "A historic grand hotel in St. Moritz with 150 rooms and suites."
      ],
      "role": [
        "You lead reception, concierge and reservations, a team of 18, and are the first contact for regular guests."
      ],
      "profile": [
        "Front office management in a five-star house",
        "Experience with Opera",
        "Fluent German and English, Italian an advantage",
        "A host who remembers names"
      ],
      "notes": [
        "Year-round position."
      ]
    },
  },
  {
    slug: 'sample-sous-chef-zuerich',
    sample: true,
    de: {
      "title": "Sous-Chef",
      "place": "Zürich",
      "type": "Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Gehobenes Stadtrestaurant mit Bar, rund 120 Gedecke am Abend.",
      "house": [
        "Ein gehobenes Stadtrestaurant mit Bar in Zürich, rund 120 Gedecke am Abend."
      ],
      "role": [
        "Sie sind die rechte Hand des Küchenchefs: Service führen, Produktion planen, Lernende betreuen."
      ],
      "profile": [
        "Erfahrung als Sous-Chef oder starker Chef de Partie",
        "Sicher im À-la-carte-Service mit hohem Volumen",
        "Bildet gerne aus",
        "Deutsch gut"
      ],
      "notes": [
        "Fünf-Tage-Woche, Sonntag und Montag geschlossen."
      ]
    },
    en: {
      "title": "Sous chef",
      "place": "Zurich",
      "type": "Permanent",
      "start": "by arrangement",
      "summary": "Upscale city restaurant with a bar, around 120 covers a night.",
      "house": [
        "An upscale city restaurant with a bar in Zurich, around 120 covers a night."
      ],
      "role": [
        "You are the head chef's right hand: running service, planning production, supervising apprentices."
      ],
      "profile": [
        "Experience as sous chef or a strong chef de partie",
        "Confident in high-volume à la carte service",
        "Enjoys training",
        "Good German"
      ],
      "notes": [
        "Five-day week, closed Sunday and Monday."
      ]
    },
  },
  {
    slug: 'sample-director-food-beverage-wien',
    sample: true,
    de: {
      "title": "Director of Food & Beverage",
      "place": "Wien, Österreich",
      "type": "Festanstellung",
      "start": "ab März 2027",
      "summary": "Luxushotel mit drei Restaurants, Bar und Bankett für bis zu 300 Gäste.",
      "house": [
        "Ein Luxushotel in der Wiener Innenstadt mit drei Restaurants, einer Bar und Bankett für bis zu 300 Gäste."
      ],
      "role": [
        "Sie verantworten Food & Beverage im ganzen Haus: Konzepte, Umsatz, Kosten und ein Team von rund 90. Sie berichten an den General Manager."
      ],
      "profile": [
        "Erfahrung als Director of F&B in einem Fünf-Sterne-Haus",
        "Stark in Kalkulation und Budget",
        "Führt grosse Teams",
        "Deutsch und Englisch fliessend"
      ]
    },
    en: {
      "title": "Director of Food & Beverage",
      "place": "Vienna, Austria",
      "type": "Permanent",
      "start": "from March 2027",
      "summary": "Luxury hotel with three restaurants, a bar and banquets for up to 300 guests.",
      "house": [
        "A luxury hotel in central Vienna with three restaurants, a bar and banquets for up to 300 guests."
      ],
      "role": [
        "You are responsible for food and beverage across the house: concepts, revenue, cost and a team of around 90. You report to the General Manager."
      ],
      "profile": [
        "Experience as Director of F&B in a five-star house",
        "Strong in costing and budgeting",
        "Leads large teams",
        "Fluent German and English"
      ]
    },
  },
  {
    slug: 'sample-executive-housekeeper-london',
    sample: true,
    de: {
      "title": "Executive Housekeeper",
      "place": "London, UK",
      "type": "Festanstellung",
      "start": "ab Januar 2027",
      "summary": "Fünf-Sterne-Haus mit 200 Zimmern und Suiten, Team von 60.",
      "house": [
        "Ein Fünf-Sterne-Hotel in Mayfair mit 200 Zimmern und Suiten."
      ],
      "role": [
        "Sie führen das Housekeeping mit einem Team von 60: Zimmer, öffentliche Bereiche, Wäsche und Lieferanten."
      ],
      "profile": [
        "Erfahrung als Executive oder Assistant Executive Housekeeper in der Luxushotellerie",
        "Stark in Planung, Standards und Kontrolle",
        "Führt grosse Teams",
        "Englisch fliessend"
      ],
      "notes": [
        "Arbeitsbewilligung für das Vereinigte Königreich erforderlich."
      ]
    },
    en: {
      "title": "Executive housekeeper",
      "place": "London, UK",
      "type": "Permanent",
      "start": "from January 2027",
      "summary": "Five-star house with 200 rooms and suites, team of 60.",
      "house": [
        "A five-star hotel in Mayfair with 200 rooms and suites."
      ],
      "role": [
        "You lead housekeeping with a team of 60: rooms, public areas, laundry and suppliers."
      ],
      "profile": [
        "Experience as Executive or Assistant Executive Housekeeper in luxury hotels",
        "Strong in planning, standards and checks",
        "Leads large teams",
        "Fluent English"
      ],
      "notes": [
        "UK right to work required."
      ]
    },
  },
  {
    slug: 'sample-restaurant-manager-mallorca',
    sample: true,
    de: {
      "title": "Restaurant Manager",
      "place": "Mallorca, Spanien",
      "type": "Sommersaison",
      "start": "ab April 2027",
      "summary": "Beach-Club-Restaurant eines Boutique-Resorts, 180 Plätze.",
      "house": [
        "Ein Boutique-Resort an der Nordküste Mallorcas mit Beach Club und Restaurant für 180 Gäste."
      ],
      "role": [
        "Sie leiten das Restaurant im Beach Club: Service von Mittag bis Sonnenuntergang, Reservationen, ein Team von 30."
      ],
      "profile": [
        "Restaurantleitung mit hohem Volumen",
        "Gastgeber mit Gespür für Stimmung",
        "Englisch und Spanisch, Deutsch von Vorteil"
      ],
      "notes": [
        "Saison April bis Oktober, Unterkunft möglich."
      ]
    },
    en: {
      "title": "Restaurant manager",
      "place": "Mallorca, Spain",
      "type": "Summer season",
      "start": "from April 2027",
      "summary": "Beach-club restaurant of a boutique resort, 180 covers.",
      "house": [
        "A boutique resort on the north coast of Mallorca with a beach club and a restaurant for 180 guests."
      ],
      "role": [
        "You run the beach-club restaurant: service from lunch to sunset, reservations, a team of 30."
      ],
      "profile": [
        "High-volume restaurant management",
        "A host with a feel for atmosphere",
        "English and Spanish, German an advantage"
      ],
      "notes": [
        "Season April to October, accommodation possible."
      ]
    },
  },
];
