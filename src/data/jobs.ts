// Open positions on /recruiting/stellen (DE) and /en/recruiting/stellen (EN).
// Each entry becomes a row in the list and its own page at
// /recruiting/stellen/<slug>. Plain text everywhere: write "&", never "&amp;".
//
// Positions marked `via: 'Global Expat'` are listed with Global Expat
// Recruiting's consent; applications come to Triarc and are passed on.
// Confidential mandates (private households, yachts) carry `confidential: true`:
// they are tagged "Vertraulich" and the employer is named only in conversation.

export type JobText = {
  title: string;
  place: string;
  type: string;       // contract / who can apply
  start: string;
  summary: string;    // one or two lines for the list
  house: string[];    // about the employer
  role: string[];     // the job itself
  tasks?: string[];   // concrete duties
  profile: string[];  // what the candidate brings
  notes?: string[];   // conditions worth knowing up front
};

export type Job = {
  slug: string;
  ref?: string;        // partner reference, e.g. Global Expat position id
  via?: string;
  onHold?: boolean;    // paused by the client, applications still welcome
  sample?: boolean;    // preview branch only
  confidential?: boolean; // confidential mandate: employer named only in conversation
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
  // ---- Confidential mandates: private households and yachts ----
  {
    slug: 'vertraulich-chief-stewardess-privatyacht',
    confidential: true,
    de: {
      "title": "Chief Stewardess",
      "place": "Privatyacht, Mittelmeer & Karibik",
      "type": "Festanstellung, Rotation",
      "start": "nach Vereinbarung",
      "summary": "Führt das Interior-Team einer Privatyacht ab 50 Metern: Service, Housekeeping, Gästebetreuung.",
      "house": [
        "Privatyachten ab 50 Metern, im Sommer im Mittelmeer, im Winter in der Karibik. Eigner und Gäste erwarten Service auf dem Niveau eines Fünf-Sterne-Hauses, auf engem Raum und rund um die Uhr."
      ],
      "role": [
        "Sie führen das Interior-Department und berichten an den Kapitän. Sie sind verantwortlich dafür, dass Kabinen, Salons und Service an Bord jederzeit dem Standard des Eigners entsprechen."
      ],
      "tasks": [
        "Führung, Einsatzplanung und Ausbildung des Interior-Teams (typisch drei bis sechs Personen)",
        "Service bei Tisch, von Frühstück bis formellem Dinner, inklusive Weinservice",
        "Housekeeping, Wäsche und Pflege hochwertiger Materialien",
        "Gästeprofile, Vorlieben und Allergien führen, Abläufe mit Küche und Deck abstimmen",
        "Inventar, Budget und Einkauf für das Interior",
        "Blumen, Tischdekoration und besondere Anlässe an Bord"
      ],
      "profile": [
        "Mindestens zwei Saisons als Chief oder Second Stewardess auf Yachten ab 40 Metern",
        "STCW-Grundausbildung und ENG1-Gesundheitszeugnis",
        "Service auf Fünf-Sterne-Niveau, gute Weinkenntnisse",
        "Führungserfahrung, ruhig unter Druck",
        "Absolute Diskretion",
        "Englisch fliessend, weitere Sprache von Vorteil",
        "Gültiges Visum B1/B2 für Karibik und USA von Vorteil"
      ],
      "notes": [
        "Kost und Logis an Bord, Rotation nach Absprache.",
        "Eigner und Yacht werden erst im persönlichen Gespräch genannt."
      ]
    },
    en: {
      "title": "Chief stewardess",
      "place": "Private yacht, Mediterranean & Caribbean",
      "type": "Permanent, rotation",
      "start": "by arrangement",
      "summary": "Leads the interior team of a private yacht of 50 metres and more: service, housekeeping, guest care.",
      "house": [
        "Private yachts of 50 metres and more, in the Mediterranean in summer and the Caribbean in winter. Owners and guests expect five-star service in a small space, around the clock."
      ],
      "role": [
        "You lead the interior department and report to the captain. You are responsible for cabins, saloons and service on board meeting the owner's standard at all times."
      ],
      "tasks": [
        "Leading, rostering and training the interior team (typically three to six people)",
        "Table service from breakfast to formal dinner, including wine service",
        "Housekeeping, laundry and care of high-end materials",
        "Keeping guest profiles, preferences and allergies; coordinating with galley and deck",
        "Interior inventory, budget and purchasing",
        "Flowers, table styling and special occasions on board"
      ],
      "profile": [
        "At least two seasons as chief or second stewardess on yachts of 40 metres and more",
        "STCW basic training and ENG1 medical",
        "Five-star service, good wine knowledge",
        "Leadership experience, calm under pressure",
        "Absolute discretion",
        "Fluent English, another language an advantage",
        "Valid B1/B2 visa for the Caribbean and the US an advantage"
      ],
      "notes": [
        "Board and lodging on board, rotation by arrangement.",
        "Owner and yacht are named only in a personal conversation."
      ]
    },
  },
  {
    slug: 'vertraulich-yacht-chef',
    confidential: true,
    de: {
      "title": "Yacht Chef",
      "place": "Privatyacht, Mittelmeer",
      "type": "Saison oder Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Kocht allein für Eigner, Gäste und Crew auf einer Privatyacht von 40 bis 55 Metern.",
      "house": [
        "Privatyachten von 40 bis 55 Metern mit bis zu zwölf Gästen und einer Crew von acht bis zwölf Personen."
      ],
      "role": [
        "Sie führen die Bordküche allein, von der Menüplanung bis zum Einkauf in den Häfen. Sie berichten an den Kapitän und stimmen sich eng mit der Chief Stewardess ab."
      ],
      "tasks": [
        "Tägliche Küche für Eigner und Gäste, vom Frühstück bis zum mehrgängigen Dinner",
        "Crew-Verpflegung",
        "Menüplanung nach Vorlieben, Diäten und Allergien der Gäste",
        "Einkauf und Lagerhaltung, oft in wechselnden Häfen",
        "Hygiene und Ordnung in der Bordküche nach HACCP"
      ],
      "profile": [
        "Kochausbildung und Erfahrung in der gehobenen Küche",
        "Erfahrung als alleiniger Koch oder Sous-Chef auf Yachten von Vorteil",
        "Vielseitig: mediterran, asiatisch, gesund, Patisserie",
        "Arbeitet selbständig und planvoll auf engem Raum",
        "STCW-Grundausbildung und ENG1-Gesundheitszeugnis",
        "Englisch gut"
      ],
      "notes": [
        "Kost und Logis an Bord.",
        "Eigner und Yacht werden erst im persönlichen Gespräch genannt."
      ]
    },
    en: {
      "title": "Yacht chef",
      "place": "Private yacht, Mediterranean",
      "type": "Seasonal or permanent",
      "start": "by arrangement",
      "summary": "Cooks alone for owner, guests and crew on a private yacht of 40 to 55 metres.",
      "house": [
        "Private yachts of 40 to 55 metres with up to twelve guests and a crew of eight to twelve."
      ],
      "role": [
        "You run the galley alone, from menu planning to shopping in port. You report to the captain and work closely with the chief stewardess."
      ],
      "tasks": [
        "Daily cooking for owner and guests, from breakfast to multi-course dinner",
        "Crew meals",
        "Menu planning around guest preferences, diets and allergies",
        "Purchasing and stock, often in changing ports",
        "Hygiene and order in the galley to HACCP standards"
      ],
      "profile": [
        "Culinary training and fine-dining experience",
        "Experience as sole chef or sous chef on yachts an advantage",
        "Versatile: Mediterranean, Asian, healthy, pastry",
        "Works independently and methodically in a small space",
        "STCW basic training and ENG1 medical",
        "Good English"
      ],
      "notes": [
        "Board and lodging on board.",
        "Owner and yacht are named only in a personal conversation."
      ]
    },
  },
  {
    slug: 'vertraulich-second-stewardess-privatyacht',
    confidential: true,
    de: {
      "title": "Second Stewardess",
      "place": "Privatyacht, Mittelmeer & Karibik",
      "type": "Festanstellung, Rotation",
      "start": "nach Vereinbarung",
      "summary": "Service und Housekeeping an Bord einer Privatyacht, rechte Hand der Chief Stewardess.",
      "house": [
        "Privatyachten ab 45 Metern, im Sommer im Mittelmeer, im Winter in der Karibik."
      ],
      "role": [
        "Sie unterstützen die Chief Stewardess in Service und Housekeeping und vertreten sie bei Abwesenheit."
      ],
      "tasks": [
        "Service bei Tisch und an der Bar",
        "Housekeeping der Gästekabinen und Salons",
        "Wäsche und Pflege der Materialien",
        "Mithilfe bei Inventar und Einkauf"
      ],
      "profile": [
        "Erfahrung im gehobenen Hotel- oder Restaurantservice, Yachterfahrung von Vorteil",
        "STCW-Grundausbildung und ENG1-Gesundheitszeugnis",
        "Genau, belastbar und diskret",
        "Englisch gut"
      ],
      "notes": [
        "Kost und Logis an Bord, Rotation nach Absprache."
      ]
    },
    en: {
      "title": "Second stewardess",
      "place": "Private yacht, Mediterranean & Caribbean",
      "type": "Permanent, rotation",
      "start": "by arrangement",
      "summary": "Service and housekeeping on board a private yacht, the chief stewardess's right hand.",
      "house": [
        "Private yachts of 45 metres and more, in the Mediterranean in summer and the Caribbean in winter."
      ],
      "role": [
        "You support the chief stewardess in service and housekeeping and stand in for her when she is away."
      ],
      "tasks": [
        "Table and bar service",
        "Housekeeping of guest cabins and saloons",
        "Laundry and care of materials",
        "Help with inventory and purchasing"
      ],
      "profile": [
        "Experience in upscale hotel or restaurant service, yacht experience an advantage",
        "STCW basic training and ENG1 medical",
        "Precise, resilient and discreet",
        "Good English"
      ],
      "notes": [
        "Board and lodging on board, rotation by arrangement."
      ]
    },
  },
  {
    slug: 'vertraulich-privatkoch-residenz',
    confidential: true,
    de: {
      "title": "Privatkoch / Privatköchin",
      "place": "Residenz, Raum Zürich",
      "type": "Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Für eine Familie mit Residenz: tägliche Küche, Gästeessen, Einkauf, gelegentlich Reisen.",
      "house": [
        "Eine Familie mit Residenz im Raum Zürich, regelmässig mit Gästen, im Sommer und über die Festtage im Feriendomizil."
      ],
      "role": [
        "Sie verantworten die Küche des Hauses selbständig und berichten direkt an die Familie oder den House Manager."
      ],
      "tasks": [
        "Tägliche Küche für die Familie, abgestimmt auf Vorlieben und Ernährung",
        "Planung und Ausrichtung von Gästeessen, auch für grössere Runden",
        "Einkauf, Lieferanten und Vorratshaltung",
        "Ordnung und Hygiene in der Küche",
        "Begleitung der Familie ins Feriendomizil nach Absprache"
      ],
      "profile": [
        "Kochausbildung und Erfahrung in der gehobenen Küche oder in Privathaushalten",
        "Vielseitig, von Familienküche bis Gästemenü",
        "Selbständig, flexibel und absolut diskret",
        "Deutsch oder Englisch fliessend",
        "Fahrausweis"
      ],
      "notes": [
        "Die Familie wird erst im persönlichen Gespräch genannt."
      ]
    },
    en: {
      "title": "Private chef",
      "place": "Residence, Zurich area",
      "type": "Permanent",
      "start": "by arrangement",
      "summary": "For a family with a residence: daily cooking, guest dinners, shopping, occasional travel.",
      "house": [
        "A family with a residence in the Zurich area, regularly hosting guests, in their holiday home in summer and over the holidays."
      ],
      "role": [
        "You run the household kitchen independently and report directly to the family or the house manager."
      ],
      "tasks": [
        "Daily cooking for the family, matched to preferences and diet",
        "Planning and hosting guest dinners, including larger parties",
        "Shopping, suppliers and stock",
        "Order and hygiene in the kitchen",
        "Travelling with the family to their holiday home by arrangement"
      ],
      "profile": [
        "Culinary training and experience in fine dining or private households",
        "Versatile, from family cooking to guest menus",
        "Independent, flexible and absolutely discreet",
        "Fluent German or English",
        "Driving licence"
      ],
      "notes": [
        "The family is named only in a personal conversation."
      ]
    },
  },
  {
    slug: 'vertraulich-house-manager-chalet',
    confidential: true,
    de: {
      "title": "House Manager",
      "place": "Chalet, Berner Oberland",
      "type": "Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Führt einen privaten Haushalt mit Chalet und Personal: Organisation, Gäste, Unterhalt.",
      "house": [
        "Ein privates Chalet in den Berner Alpen, im Winter und Sommer bewohnt, mit einem Personal von vier bis sechs."
      ],
      "role": [
        "Sie führen das Haus und das Personal und sind die zentrale Ansprechperson für die Familie, ihre Gäste und alle Dienstleister."
      ],
      "tasks": [
        "Führung und Einsatzplanung des Personals",
        "Vorbereitung von Aufenthalten der Familie und ihrer Gäste",
        "Lieferanten, Handwerker und Unterhalt des Hauses",
        "Budget, Rechnungen und Inventar",
        "Sicherheit und Ordnung, wenn die Familie abwesend ist"
      ],
      "profile": [
        "Erfahrung im Hotel-Management oder als House Manager in einem Privathaushalt",
        "Organisiert, vorausschauend und ruhig",
        "Absolute Diskretion",
        "Deutsch und Englisch fliessend, Französisch von Vorteil",
        "Fahrausweis"
      ],
      "notes": [
        "Unterkunft vor Ort möglich.",
        "Die Familie wird erst im persönlichen Gespräch genannt."
      ]
    },
    en: {
      "title": "House manager",
      "place": "Chalet, Bernese Oberland",
      "type": "Permanent",
      "start": "by arrangement",
      "summary": "Runs a private household with a chalet and staff: organisation, guests, maintenance.",
      "house": [
        "A private chalet in the Bernese Alps, lived in winter and summer, with a staff of four to six."
      ],
      "role": [
        "You run the house and the staff and are the central contact for the family, their guests and all service providers."
      ],
      "tasks": [
        "Leading and rostering the staff",
        "Preparing stays for the family and their guests",
        "Suppliers, tradespeople and upkeep of the house",
        "Budget, invoices and inventory",
        "Security and order while the family is away"
      ],
      "profile": [
        "Hotel management or house manager experience in a private household",
        "Organised, forward-looking and calm",
        "Absolute discretion",
        "Fluent German and English, French an advantage",
        "Driving licence"
      ],
      "notes": [
        "Accommodation on site possible.",
        "The family is named only in a personal conversation."
      ]
    },
  },
  {
    slug: 'vertraulich-butler',
    confidential: true,
    de: {
      "title": "Butler",
      "place": "Privathaushalt, Genf",
      "type": "Festanstellung",
      "start": "nach Vereinbarung",
      "summary": "Persönlicher Service für eine Familie: Tisch, Garderobe, Gäste, Abläufe im Haus.",
      "house": [
        "Ein Privathaushalt in Genf mit regelmässigen Empfängen und internationalen Gästen."
      ],
      "role": [
        "Sie sind für den persönlichen Service der Familie verantwortlich und arbeiten eng mit dem House Manager und der Küche zusammen."
      ],
      "tasks": [
        "Service bei Tisch und bei Empfängen",
        "Garderobe, Packen und Vorbereiten von Reisen",
        "Empfang der Gäste und Betreuung während ihres Aufenthalts",
        "Pflege von Silber, Porzellan und Kristall",
        "Tägliche Abläufe im Haus koordinieren"
      ],
      "profile": [
        "Erfahrung als Butler oder im Service eines Fünf-Sterne-Hauses",
        "Butler-Ausbildung von Vorteil",
        "Tadellose Umgangsformen und absolute Diskretion",
        "Französisch und Englisch fliessend",
        "Fahrausweis"
      ],
      "notes": [
        "Die Familie wird erst im persönlichen Gespräch genannt."
      ]
    },
    en: {
      "title": "Butler",
      "place": "Private household, Geneva",
      "type": "Permanent",
      "start": "by arrangement",
      "summary": "Personal service for a family: table, wardrobe, guests, the running of the house.",
      "house": [
        "A private household in Geneva with regular receptions and international guests."
      ],
      "role": [
        "You are responsible for the family's personal service and work closely with the house manager and the kitchen."
      ],
      "tasks": [
        "Table service and service at receptions",
        "Wardrobe, packing and preparing for travel",
        "Welcoming guests and looking after them during their stay",
        "Care of silver, porcelain and crystal",
        "Coordinating the daily running of the house"
      ],
      "profile": [
        "Experience as a butler or in the service of a five-star house",
        "Butler training an advantage",
        "Impeccable manners and absolute discretion",
        "Fluent French and English",
        "Driving licence"
      ],
      "notes": [
        "The family is named only in a personal conversation."
      ]
    },
  },
];
