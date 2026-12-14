export const profile = {
  name: 'Shaharia Rahman Santo',
  shortName: 'Santo',
  role: 'Web Developer for Small Business Websites and Landing Pages',
  location: 'Dhaka, Bangladesh',
  title: 'Shaharia Rahman Santo — Websites & Landing Pages',
  description: 'I build custom, mobile-friendly websites and landing pages for small businesses, founders and agencies. Explore my work and discuss your project on Contra.',
  hero: {
    heading: 'Websites and landing pages for small businesses & startups.',
    description: 'I build custom, mobile-friendly websites that explain what you do and make the next step clear.',
    note: 'For founders with a product to launch, businesses ready for a better website, and agencies that need a frontend partner.',
  },
  about: [
    'I’m Shaharia, a web developer based in Dhaka, Bangladesh, studying Computer Science and Engineering at Bangladesh University of Engineering and Technology (BUET).',
    'I bring a structured approach to the frontend: clear content, considered interactions and layouts that work on small screens. I work with small businesses, founders and agencies, from a single landing page to a complete multi-page website.',
  ],
  tools: ['HTML5', 'CSS3', 'JavaScript', 'GitHub', 'Netlify', 'Vercel'],
  assistantNote: 'I also use Claude and ChatGPT as coding assistants, with the build and testing guided by the project brief.',
};

export const links = {
  contra: 'https://contra.com/shahariar_rahman_shanto_sefupdh1/work',
  linkedin: 'https://www.linkedin.com/in/shanto0202/',
  github: 'https://github.com/shanto0202',
  // Leave null until this public profile can be independently verified.
  fiverr: null as string | null,
  fiverrHandle: '@shahariar06',
};

export const navigation = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export interface Project {
  slug: string;
  name: string;
  cardTitle: string;
  category: string;
  kind: string;
  summary: string;
  live: string;
  contra: string;
  image: string | null;
  imageAlt: string;
  detailImage?: string;
  detailAlt?: string;
  caption: string;
  brief: string;
  decisions: { title: string; text: string }[];
  tryIt: string[];
  scopeNote: string;
}

export const projects: Project[] = [
  {
    slug: 'spreadsheet-analytics',
    name: 'AI SaaS Landing Page for Spreadsheet Analytics',
    cardTitle: 'A clearer story for a software product.',
    category: 'SaaS landing page',
    kind: 'Portfolio demo',
    summary: 'I introduce a spreadsheet analytics concept through a live 3D hero, an interactive product demo and clear pricing.',
    live: 'https://astonishingmoxie.netlify.app/',
    contra: 'https://contra.com/p/EPEv3QOo-ai-saa-s-landing-page-for-spreadsheet-analytics',
    image: 'saas-hero',
    imageAlt: 'Spreadsheet analytics landing page showing the product headline and live 3D hero.',
    detailImage: 'saas-demo',
    detailAlt: 'Interactive spreadsheet analytics demo with sample data and a question interface.',
    caption: 'A product introduction that leads from the promise to a hands-on example.',
    brief: 'I explored how to explain a spreadsheet analytics product to someone seeing it for the first time. The concept needed to communicate the idea quickly, show the experience and give visitors a way to compare plans.',
    decisions: [
      { title: 'Explain the idea first.', text: 'I lead with a plain-English product message. The 3D hero adds a visual introduction while keeping the central product idea easy to find.' },
      { title: 'Show the product in use.', text: 'I give the interactive analytics demo its own space, so visitors can move from reading about the concept to trying the sample experience.' },
      { title: 'Keep the next step visible.', text: 'I follow the product explanation with a pricing section and carry the story into a responsive layout for smaller screens.' },
    ],
    tryIt: ['Explore the live 3D hero.', 'Try the spreadsheet analytics demo with its sample data.', 'Compare the plans in the pricing section.'],
    scopeNote: 'I built this as a portfolio landing-page demo for a software concept. It does not represent a launched analytics service or client results.',
  },
  {
    slug: 'plate-and-chalk',
    name: 'Plate & Chalk — Strength Gym Website',
    cardTitle: 'From finding a program to taking the first step.',
    category: 'Business website',
    kind: 'Website concept',
    summary: 'I bring training programs, a class timetable and membership comparisons together around a free-session invitation.',
    live: 'https://gymregulation.netlify.app/',
    contra: 'https://contra.com/p/sEsMvRcU-plate-and-chalk-strength-gym-website',
    image: 'gym-hero',
    imageAlt: 'Plate and Chalk strength gym homepage with a barbell illustration and free-session call to action.',
    detailImage: 'gym-programs',
    detailAlt: 'Plate and Chalk class timetable with day tabs and listed training sessions.',
    caption: 'The information a prospective member needs, with a clear invitation to try a session.',
    brief: 'I designed a strength gym website concept around the questions a prospective member brings: What can I train? When can I attend? Which membership fits? The site leads from that information to a free-session call to action.',
    decisions: [
      { title: 'Make the training offer clear.', text: 'I use distinct program descriptions to help visitors understand the gym’s training options before they compare memberships.' },
      { title: 'Put practical details within reach.', text: 'I include a class timetable and membership comparisons so a visitor can consider both their routine and the listed options.' },
      { title: 'Give the visit a next step.', text: 'I connect the information to a free-session call to action. The invitation gives prospective members a clear path through the concept.' },
    ],
    tryIt: ['Browse the strength training programs.', 'Explore the class timetable.', 'Compare memberships and follow the free-session call to action.'],
    scopeNote: 'I built this as a gym website concept. Any gym details, memberships and session flows belong to the demo; they are not a real service operated through this portfolio.',
  },
  {
    slug: 'orlo-drift',
    name: 'Orlo Drift — Interactive 3D Product Website',
    cardTitle: 'A product visitors can explore.',
    category: 'Interactive frontend',
    kind: 'Product website concept',
    summary: 'I pair an interactive running-shoe model with live color selection and a product story revealed as visitors scroll.',
    live: 'https://shoetie.netlify.app/',
    contra: 'https://contra.com/p/RvNbFYe2-orlo-drift-interactive-3-d-product-website',
    image: 'shoe-colors',
    imageAlt: 'Orlo Drift color selection interface with color swatches, size choices and a 3D running shoe.',
    detailImage: 'shoe-hero',
    detailAlt: 'Orlo Drift running shoe product introduction with a blue 3D model.',
    caption: 'Interaction gives visitors a way to examine the shoe and explore its colors.',
    brief: 'I explored a product page where interaction does part of the explaining. The running-shoe concept combines a 3D model, live color selection and a scroll-led story to help visitors get familiar with the product.',
    decisions: [
      { title: 'Let visitors inspect the product.', text: 'I place the interactive 3D shoe model at the center of the experience, giving visitors an active way to explore its form.' },
      { title: 'Make choices visible.', text: 'I connect the color controls to the model so visitors can see the selected color on the product itself.' },
      { title: 'Give the details a sequence.', text: 'I use the scroll-led product story to introduce the shoe as the visitor moves through the page.' },
    ],
    tryIt: ['Interact with the 3D running-shoe model.', 'Select different colors and watch the model update.', 'Scroll through the product story.'],
    scopeNote: 'I built this as an interactive product website concept, not a live online shop. The demo’s product and commerce content are illustrative.',
  },
  {
    slug: 'ferrovia',
    name: 'Ferrovia — Train Booking Web App Concept',
    cardTitle: 'A journey through a booking concept.',
    category: 'Web app concept',
    kind: 'Portfolio concept',
    summary: 'I explore a Bangladesh rail travel interface with train search, a seat map, tracking and digital ticket screens.',
    live: 'https://ferrovia-ten.vercel.app/',
    contra: 'https://contra.com/p/ommNAsok-ferrovia-train-booking-web-app-concept',
    image: 'rail-hero',
    imageAlt: 'Ferrovia Bangladesh rail travel concept with train search fields and a journey interface.',
    caption: 'A frontend exploration of searching for a journey and working through booking screens.',
    brief: 'I explored how a rail travel interface could bring the stages of a Bangladesh train journey together. The concept covers train search, a seat map, train tracking and digital tickets in one frontend experience.',
    decisions: [
      { title: 'Start with the journey.', text: 'I give train search a clear starting point so visitors can explore the travel options in the concept.' },
      { title: 'Make seat selection visual.', text: 'I use a seat map to show the selection step as part of the booking interface.' },
      { title: 'Consider the trip beyond booking.', text: 'I include train tracking and digital ticket screens to explore how the interface could support the rest of a journey.' },
    ],
    tryIt: ['Explore the train search interface.', 'Try the seat map in the booking concept.', 'Inspect the train tracking and digital ticket screens.'],
    scopeNote: 'I built this as a web app concept. It does not book real rail journeys, issue valid tickets or provide operational train tracking.',
  },
];

export const services = [
  { title: 'Landing pages', for: 'For a launch, a campaign or one focused offer.', description: 'I turn your product or service into a clear page with a strong message, responsive sections and a direct next step.', includes: ['Content structure and page design', 'Mobile-friendly frontend build', 'Project-specific calls to action'] },
  { title: 'Business websites', for: 'For a business that needs more room to explain.', description: 'I build multi-page sites that help visitors understand your services and find the practical details they need.', includes: ['Service, about and contact pages', 'Maps or galleries where appropriate', 'Basic metadata and editing notes'] },
  { title: 'Redesigns & interactive builds', for: 'For an existing site or a more hands-on idea.', description: 'I update existing websites and build interactive product pages, portfolios and frontend experiences scoped to your brief.', includes: ['Layout and mobile improvements', 'Product interactions where useful', 'Features agreed before the build'] },
];

export const process = [
  { title: 'Brief & scope', description: 'I learn about your business, audience, content and deadline, then agree the pages, features and quote with you.' },
  { title: 'First design preview', description: 'I share the visual direction and page structure so we can align on the design before the full build.' },
  { title: 'Build & test', description: 'I build the responsive frontend and check the agreed interactions, keyboard access and screen sizes.' },
  { title: 'Revisions & handoff', description: 'I make the agreed revisions and hand over the source files with basic editing notes.' },
];

export const contact = {
  heading: 'What are you working on?',
  description: 'Tell me what you need your website to do. I’ll help define the scope and put together a quote.',
  checklist: ['Your business and audience', 'What the website needs to achieve', 'Pages, features or an existing site', 'Your ideal deadline', 'Your budget range'],
  briefTemplate: 'Business and audience:\n\nWebsite goal:\n\nPages, features or existing website:\n\nIdeal deadline:\n\nBudget range:\n',
};

// Optional packages: set showPackages to true to display the stored scopes.
// Prices, scope, estimated days and revisions are intentionally centralized here.
export const pricing = {
  showPackages: false,
  currency: 'USD',
  note: 'Timelines are estimates for the listed scope after content and requirements are ready. I quote larger projects individually. Hosting and domain costs are separate. Source files and basic editing notes are included.',
  packages: [
    { name: 'Landing Page', price: 80, scope: 'One page with up to five sections, a contact form and social links.', estimatedDays: 3, revisions: 1 },
    { name: 'Business Website', price: 140, scope: 'Up to four pages with a contact form, map and gallery.', estimatedDays: 5, revisions: 2 },
    { name: 'Complete Website', price: 240, scope: 'Up to seven pages with animations, FAQ, basic SEO and speed optimization.', estimatedDays: 7, revisions: 3 },
  ],
};
