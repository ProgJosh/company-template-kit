// Everything that changes from client to client lives here and in src/content.
export const site = {
  name: 'Aranda Group',
  url: 'https://company-template-kit.joshua27emmanuel30.workers.dev',
  brand: '#1A3FD0', // must reach 4.5:1 contrast against white
  // Logo mark, drawn in the brand color in the header and in white in the footer
  logo: { viewBox: '0 0 30 30', path: 'M0 30V0h30v30H19V15a4 4 0 0 0-8 0v15z' },
  headline: 'We plan, build and run workplaces.',
  intro:
    'One company from the first site visit to the maintenance contract. Offices, warehouses, clinics and civic buildings across the Philippines since 2009.',
  action: { label: 'Request a proposal', href: '/contact' },
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ],
  contact: {
    phone: '+63 2 8555 0142',
    email: 'projects@arandagroup.example',
    address: '8F Tessera Tower, Ortigas Center, Pasig City 1605',
    offices: [
      { name: 'Pasig, head office', address: '8F Tessera Tower, Ortigas Center, Pasig City 1605', phone: '+63 2 8555 0142' },
      { name: 'Clark', address: 'Unit 12 Norte Industrial Park, Mabalacat, Pampanga', phone: '+63 45 555 0117' },
      { name: 'Iloilo', address: '2F San Telmo Hall Annex, Iloilo City 5000', phone: '+63 33 555 0168' },
    ],
    hours:
      'Open Monday to Friday, 8 am to 6 pm. For urgent repairs at a building we maintain, call the helpdesk number on your contract.',
  },
  formEndpoint: '', // URL of the form service that emails submissions

  services: [
    {
      id: 'design',
      title: 'Design and engineering',
      summary:
        'Architects, structural and MEP engineers on one drawing set, so the price you approve is the building you get.',
      includes: [
        'Site study and feasibility',
        'Architectural, structural and MEP drawings',
        'Cost plan with maintenance estimate',
        'Building and occupancy permits',
      ],
      duration: '6 to 14 weeks',
      project: 'laurel-training-centre', // id of the project whose photo heads the section
    },
    {
      id: 'construction',
      title: 'Construction',
      summary:
        'We manage the trades, the permits and the site, and send you a written progress report every Friday.',
      includes: [
        'General contracting',
        'Structural and civil works',
        'Facade repair and recladding',
        'Friday progress reports with photos',
      ],
      duration: '4 to 18 months',
      project: 'tessera-tower',
    },
    {
      id: 'fitout',
      title: 'Fit-out and relocation',
      summary:
        'Office, clinic and retail interiors built around your lease dates, with weekend moves when you stay open.',
      includes: [
        'Space planning and furniture',
        'Partitions, ceilings, lighting',
        'Server rooms and cabling',
        'Weekend and overnight moves',
      ],
      duration: '6 to 16 weeks',
      project: 'habi-headquarters',
    },
    {
      id: 'facilities',
      title: 'Facilities operations',
      summary:
        'After handover the same people keep the building running: maintenance, cleaning, energy and repairs.',
      includes: [
        'Preventive maintenance schedule',
        '24-hour helpdesk, two-hour response',
        'Energy monitoring',
        'Cleaning and waste contracts',
      ],
      duration: 'Yearly contract',
      project: 'norte-distribution-centre',
    },
  ],

  servicesPage: {
    headline: 'Hire us for one stage or for the whole building.',
    durationLabel: 'Usual duration',
  },

  contactPage: {
    headline: 'Request a proposal',
    serviceLegend: 'What do you need?',
    addressPlaceholder: 'Street, city, province',
    messagePlaceholder: 'Lease end date, landlord rules, existing drawings',
    submit: 'Send request',
    replyNote: 'We reply within two working days.',
    sending: 'Sending…',
    sentHeading: 'Request sent',
    sent: 'Thank you. Your request is with our estimators, and one of them will reply within two working days.',
    failed: 'Your request could not be sent. Please try again, or call or email us. What you typed is still here.',
    officesHeading: 'Offices',
  },

  about: {
    headline: 'A contractor that stays after the ribbon is cut.',
    // Photo beside the quote: the id of a project, and how to crop its photo
    photo: { project: 'san-telmo-hall', position: '50% 70%' },
    quote: {
      text: 'If my crew has to fix it at two in the morning, my engineers will draw it properly the first time.',
      name: 'Corazon Aranda',
      role: 'Founder and chief executive',
    },
    stepsHeading: 'How a project runs',
    steps: [
      { title: 'Visit', text: 'We walk the site with you, check the title, the soil and the power supply, and tell you early if it won’t work.' },
      { title: 'Price', text: 'You get one cost plan with a ceiling. Changes after that need your signature.' },
      { title: 'Build', text: 'One site manager, one phone number, one report every Friday.' },
      { title: 'Run', text: 'The crew that commissioned the building stays on to maintain it.' },
    ],
    peopleHeading: 'Who is responsible',
    people: [
      { name: 'Corazon Aranda', role: 'Founder and chief executive', licence: 'Civil engineer', joined: 2009 },
      { name: 'Ramon Villaluz', role: 'Director, construction', licence: 'Civil engineer', joined: 2011 },
      { name: 'Ines Katigbak', role: 'Director, design', licence: 'Architect', joined: 2014 },
      { name: 'Paolo Serrano', role: 'Director, facilities', licence: 'Mechanical engineer', joined: 2016 },
      { name: 'Liza Mangubat', role: 'Finance director', licence: 'Certified public accountant', joined: 2019 },
    ],
    historyHeading: 'Seventeen years, briefly',
    history: [
      { year: 2009, text: 'Three engineers open an office above a hardware shop in Pasig.' },
      { year: 2014, text: 'First full design-and-build contract: a 900 sqm clinic in Cainta.' },
      { year: 2018, text: 'Facilities division starts with eleven buildings.' },
      { year: 2022, text: 'Iloilo office opens for work in the Visayas.' },
      { year: 2025, text: 'Tessera Tower recladding completed with tenants still inside.' },
    ],
  },

  home: {
    projectsLink: { label: 'See our projects', href: '/projects' },
    servicesHeading: 'Four services, one contract, one number to call.',
    servicesLinkLabel: 'See what’s included',
    // Grey band. `project` is the id of the project whose photo it shows.
    band: {
      project: 'luna-street-offices',
      heading: 'The people who price your building also look after it.',
      body: 'Most problems in a building start on paper. Because our maintenance crew inherits every project we finish, our engineers design with the next ten years in mind: reachable valves, spare parts sold locally, and drawings that match what is inside the walls.',
      facts: [
        { value: '118', label: 'projects handed over since 2009' },
        { value: '46', label: 'buildings we maintain today' },
        { value: 'PCAB AAA', label: 'contractor licence, renewed yearly' },
      ],
      link: { label: 'About the company', href: '/about' },
    },
    newsHeading: 'Latest news',
  },

  news: [
    { date: '2026-12-04', title: 'Second phase of Norte Distribution Centre breaks ground in Clark' },
    { date: '2026-11-18', title: 'Why we now publish the maintenance cost of every design option' },
    { date: '2026-10-02', title: 'Aranda takes over facilities at three Iloilo civic buildings' },
  ],

  footer: {
    heading: 'Tell us what you need built, moved or kept running.',
    body: 'Send the address, the floor area and your target date. An estimator replies within two working days.',
    note: 'Sample content for a website template.',
  },
} as const;
