export interface ProcessStep { step: number; title: string; description: string; }

export interface ServiceDetail { type?: 'event' | 'apparel';
  slug: string; title: string; heroSubtitle: string;
  overview: string; offerings: string[]; process: ProcessStep[];
  tags: string[]; icon: string; iconBg: string; iconColor: string;
}

export const EVENT_DETAILS: Record<string, ServiceDetail> = {
  'corporate-events': {
    slug: 'corporate-events', title: 'Corporate Events', type: 'event' as const,
    icon: 'bi-briefcase', iconBg: 'rgba(255,107,43,0.12)', iconColor: '#FF6B2B',
    tags: ['Conferences','Product Launches','Award Ceremonies','Team Building','Employee Engagement'],
    heroSubtitle: 'End-to-end planning and execution — from concept to flawless delivery.',
    overview: 'We partner with HR teams, administrators, and corporate leadership to design events that reflect your brand and genuinely engage your people — from intimate team offsites to large-scale conferences for thousands.',
    offerings: ['Annual Day Events','Conferences & Seminars','Product Launches','Team Building Activities','Employee Engagement Programs','Award Ceremonies','Corporate Celebrations & Galas'],
    process: [
      { step:1, title:'Requirement Gathering', description:'Understanding your goals, audience size, and budget.' },
      { step:2, title:'Concept & Planning', description:'Detailed event concept, vendor coordination, and scheduling.' },
      { step:3, title:'Design & Setup', description:'Stage, decor, AV, and branding setup tailored to your brand.' },
      { step:4, title:'Event Execution', description:'On-ground management ensuring seamless delivery.' },
      { step:5, title:'Post Event Support', description:'Feedback, reporting, photos/videos, and wrap-up.' },
    ],
  },
  'school-events': {
    slug: 'school-events', title: 'School Events', type: 'event' as const,
    icon: 'bi-mortarboard', iconBg: 'rgba(59,130,246,0.12)', iconColor: '#3B82F6',
    tags: ['Annual Day','Sports Day','Cultural Programs','Prize Distribution','Competitions'],
    heroSubtitle: 'Celebrating student achievement with professionalism and care.',
    overview: 'We work closely with school management and faculty to plan and run events that celebrate student achievement. Our team understands the safety standards and operational care that educational institutions require.',
    offerings: ['Annual Day Celebrations','Sports Day Management','Cultural Programs','Inter-School Competitions','Prize Distribution Events','Educational Exhibitions'],
    process: [
      { step:1, title:'Requirement Gathering', description:'Coordinating with school management on scope and dates.' },
      { step:2, title:'Planning', description:'Scheduling, logistics, and safety planning for student audiences.' },
      { step:3, title:'Design & Setup', description:'Stage, sound, and decor suited to the school\'s theme.' },
      { step:4, title:'Event Execution', description:'Smooth coordination across performances and ceremonies.' },
      { step:5, title:'Post Event Support', description:'Documentation, photos/videos, and feedback collection.' },
    ],
  },
  'school-uniforms': {
    slug: 'school-uniforms', title: 'School Uniforms', type: 'apparel' as const,
    icon: 'bi-bag', iconBg: 'rgba(16,185,129,0.12)', iconColor: '#10B981',
    tags: ['Uniforms','Sports Kits','Caps','Shoes','Bulk Orders'],
    heroSubtitle: 'Quality uniforms, custom branding, reliable bulk supply.',
    overview: 'We supply quality, durable school uniforms and accessories at scale, with custom branding options and dependable bulk order fulfillment so procurement teams can plan with full confidence.',
    offerings: ['School Uniforms (all grades)','Sports Kits & Jerseys','School Shoes','Caps & Hats','House T-Shirts','Custom School Merchandise'],
    process: [
      { step:1, title:'Requirement Gathering', description:'Understanding sizing, quantities, and branding needs.' },
      { step:2, title:'Sampling', description:'Sample production and approval before bulk order.' },
      { step:3, title:'Production', description:'Bulk manufacturing with quality checks at each stage.' },
      { step:4, title:'Delivery', description:'Timely delivery with packaging as per school requirements.' },
      { step:5, title:'After-Sales', description:'Support for replacements, reorders, and feedback.' },
    ],
  },
  'sports-apparel': {
    slug: 'sports-apparel', title: 'Sports Apparel', type: 'apparel' as const,
    icon: 'bi-person-badge', iconBg: 'rgba(139,92,246,0.12)', iconColor: '#8B5CF6',
    tags: ['House T-Shirts','Sportswear','Custom Merch','Jerseys'],
    heroSubtitle: 'Custom sportswear and merchandise for schools and academies.',
    overview: 'From house T-shirts and team jerseys to fully custom school merchandise, we design and supply sportswear that builds team identity and school pride.',
    offerings: ['House T-Shirts','Team Jerseys','Track Suits','Custom Printed Merchandise','Sports Bags','Academy Kits'],
    process: [
      { step:1, title:'Design Consultation', description:'Understanding colour schemes, logos, and requirements.' },
      { step:2, title:'Sampling', description:'Sample garment production and approval.' },
      { step:3, title:'Production', description:'Bulk manufacturing with strict quality control.' },
      { step:4, title:'Delivery', description:'Timely packaged delivery to your institution.' },
      { step:5, title:'After-Sales', description:'Reorder support and warranty on defects.' },
    ],
  },
};

export interface SportProductDetail {
  slug: string; title: string; emoji: string;
  heroSubtitle: string; overview: string;
  variants: string[]; features: string[]; process: ProcessStep[];
}

export const SPORT_PRODUCT_DETAILS: Record<string, SportProductDetail> = {
  'artificial-turf': {
    slug: 'artificial-turf', title: 'Artificial Turf', emoji: '🏟️',
    heroSubtitle: 'FIFA-grade synthetic grass for football, hockey and multipurpose fields.',
    overview: 'Our artificial turf solutions meet international standards with premium synthetic fibres, UV stabilisation, proper drainage, and shock pad systems. Suitable for competitive play and recreational use across schools, academies, and clubs.',
    variants: ['Football Turf Grass (FIFA Quality)','Green Artificial Turf (Multipurpose)','Hockey Synthetic Turf','Landscaping & Decorative Turf'],
    features: ['UV Stabilised Fibres — colour retention for 8–10 years','In-filled & non-filled systems available','Integrated drainage layer — no waterlogging','Shock pad sub-base for injury prevention','Low maintenance vs natural grass','Available in 20mm, 30mm, 40mm, 50mm pile heights'],
    process: [
      { step:1, title:'Site Assessment', description:'Soil survey, drainage study, and area measurement.' },
      { step:2, title:'Specification', description:'Fibre type, pile height, and infill material selection.' },
      { step:3, title:'Base Preparation', description:'Compacted aggregate base and drainage layer.' },
      { step:4, title:'Turf Installation', description:'Precision laying, seaming, and infill application.' },
      { step:5, title:'Quality Check', description:'Surface performance and safety inspection.' },
      { step:6, title:'Handover', description:'Maintenance guide, warranty certificate, and care kit.' },
    ],
  },
  'epdm-rubber-flooring': {
    slug: 'epdm-rubber-flooring', title: 'EPDM Rubber Flooring', emoji: '🟢',
    heroSubtitle: 'Durable, shock-absorbing rubber surfacing for tracks, courts and kids play areas.',
    overview: 'EPDM (Ethylene Propylene Diene Monomer) rubber granules bound with polyurethane provide excellent shock absorption, anti-slip properties, and vibrant colour options. Ideal for running tracks, kids play areas, gym floors, and outdoor courts.',
    variants: ['Kids Play Area EPDM Flooring (coloured)','Running Track Surfacing','Gym Rubber Flooring','Outdoor Court EPDM','Pathway & Landscaping EPDM'],
    features: ['EN13501 Fire Classification A','EN71-3 Safety Certified (play areas)','UV & weather resistant','Anti-slip textured surface','Available in 15+ colours','Thickness range: 8mm–40mm'],
    process: [
      { step:1, title:'Site Visit', description:'Surface inspection and substrate assessment.' },
      { step:2, title:'Mix Design', description:'Colour selection and granule specification.' },
      { step:3, title:'Base Preparation', description:'Levelling and primer application.' },
      { step:4, title:'EPDM Application', description:'PU-bound rubber layer poured and levelled.' },
      { step:5, title:'Finishing', description:'Sealing, curing, and line marking if required.' },
      { step:6, title:'Handover', description:'Safety certificate and maintenance guide.' },
    ],
  },
  'basketball-post': {
    slug: 'basketball-post', title: 'Basketball Post', emoji: '🏀',
    heroSubtitle: 'Fixed and movable basketball posts in mild steel and powder-coated finish.',
    overview: 'We supply and install basketball posts for indoor and outdoor courts across schools, colleges, and sports clubs. Available in fixed ground-socket, portable base-plate, and wall-mounted configurations.',
    variants: ['Fixed Type Basketball Post (single pole)','Portable / Movable Basketball Post','Wall-Mounted Backboard System','Adjustable Height Post (school grade)'],
    features: ['Heavy-duty MS / GI pipe construction','Powder-coated finish — rust resistant','Adjustable backboard height (2.6m–3.05m)','Fibreglass & acrylic backboard options','Indoor and outdoor variants','Compliant with FIBA dimensions'],
    process: [
      { step:1, title:'Court Assessment', description:'Dimensions, surface type, and post positioning.' },
      { step:2, title:'Type Selection', description:'Fixed vs movable, indoor vs outdoor consultation.' },
      { step:3, title:'Manufacturing', description:'Steel fabrication and powder-coat finishing.' },
      { step:4, title:'Installation', description:'Foundation drilling, setting, and alignment check.' },
      { step:5, title:'Handover', description:'Usage guide and maintenance instructions.' },
    ],
  },
  'movable-tennis-pole': {
    slug: 'movable-tennis-pole', title: 'Movable Tennis Pole', emoji: '🎾',
    heroSubtitle: 'Portable, adjustable tennis poles with easy floor-socket installation.',
    overview: 'Our movable tennis poles use a floor-socket system for quick setup and removal, keeping the court surface clean when poles are stored. Perfect for multi-use courts in schools, clubs, and academies.',
    variants: ['Single Court Set (2 poles + sockets)','Multi-Court Bundle Set','Portable with Base Plate (no drilling)'],
    features: ['Floor socket system — no surface damage','Height adjustable: 91.4cm (standard net)','Mild steel with powder-coat finish','Ratchet net-tensioning mechanism','Compatible with pickleball nets','Indoor and outdoor variants'],
    process: [
      { step:1, title:'Court Assessment', description:'Measuring and marking socket positions.' },
      { step:2, title:'Socket Installation', description:'Precision drilling and socket embedding in court surface.' },
      { step:3, title:'Pole Supply', description:'Manufacturing, delivery, and fit verification.' },
      { step:4, title:'Handover', description:'Net stringing, usage demo, and storage instructions.' },
    ],
  },
  'badminton-poles': {
    slug: 'badminton-poles', title: 'Badminton Poles', emoji: '🏸',
    heroSubtitle: 'Mild steel badminton poles — fixed, movable and pickleball variants.',
    overview: 'We supply BWF-spec badminton poles for sports halls, indoor courts, and schools. Available in fixed ground-sleeve and movable floor-socket variants, with optional pickleball pole sets.',
    variants: ['Fixed Type Badminton Poles (ground sleeve)','Movable Badminton Poles (floor socket)','Pickleball Poles (portable)','Club Grade Heavy-Duty Poles'],
    features: ['BWF specification compliant','Mild steel — powder-coated finish','Adjustable net height mechanism','Floor socket keeps surface clean','Includes net tensioning rope & clips','Net sold separately or as a set'],
    process: [
      { step:1, title:'Court Layout Review', description:'Court count and pole positioning per BWF spec.' },
      { step:2, title:'Type & Quantity', description:'Fixed vs movable selection and order placement.' },
      { step:3, title:'Manufacturing', description:'Fabrication and quality inspection.' },
      { step:4, title:'Installation', description:'Socket drilling and pole fitting with alignment check.' },
      { step:5, title:'Handover', description:'Net stringing and usage guide.' },
    ],
  },
  'cricket-training-pitch': {
    slug: 'cricket-training-pitch', title: 'Cricket Training Pitch', emoji: '🏏',
    heroSubtitle: 'Movable and permanent cricket pitches for professional practice.',
    overview: 'We supply and install cricket training pitches for schools, academies, and clubs. From portable roll-on mats to permanent concrete + synthetic surface pitches, we cover all requirements.',
    variants: ['Permanent Synthetic Surface Pitch','Movable Practice Pitch (roll-on)','Turf Wicket Practice Strip','Indoor Cricket Pitch Mat'],
    features: ['True and consistent bounce','All-weather synthetic surface options','BCCI-standard dimensions','Easy relocation for movable variants','Suitable for red and white ball','Installation with side surrounds available'],
    process: [
      { step:1, title:'Requirement Analysis', description:'Pitch type, quantity, and site conditions.' },
      { step:2, title:'Base Preparation', description:'Levelling, concrete or compacted sub-base.' },
      { step:3, title:'Surface Laying', description:'Synthetic surface bonded and stretched.' },
      { step:4, title:'Side Surrounds', description:'Rubber side protection fixed around pitch.' },
      { step:5, title:'Handover', description:'Care instructions and maintenance kit.' },
    ],
  },
  'football-goal-post': {
    slug: 'football-goal-post', title: 'Football Goal Post', emoji: '⚽',
    heroSubtitle: 'Regulation football and handball goal posts in mild steel.',
    overview: 'We supply and install regulation-size football goal posts for schools, clubs, and academies. Fixed ground-socket or portable base-plate mounting available, with full FIFA dimension compliance.',
    variants: ['Standard Football Goal Post (7.32m × 2.44m)','Portable Football Goal Post','Mini Soccer Goal Post (school grade)','Handball Goal Posts (3m × 2m)','Futsal Goal Posts'],
    features: ['GI / mild steel construction','Powder-coated — weather resistant','Net clips and anchor pegs included','Ground socket or base-plate options','FIFA standard dimensions available','Lightweight variants for portability'],
    process: [
      { step:1, title:'Size Selection', description:'Goal dimensions confirmed per age group / regulation.' },
      { step:2, title:'Manufacturing', description:'Steel fabrication and quality finish.' },
      { step:3, title:'Installation', description:'Ground socket drilling and post alignment.' },
      { step:4, title:'Net Fitting', description:'Net attachment and safety anchor inspection.' },
      { step:5, title:'Handover', description:'Safety check, usage guide, and warranty card.' },
    ],
  },
  'flooring-services': {
    slug: 'flooring-services', title: 'Flooring Services', emoji: '🪵',
    heroSubtitle: 'Indoor court wooden flooring, squash floors, and EPDM play area surfaces.',
    overview: 'Our flooring services cover the full range of sports indoor surfaces — from sprung maple hardwood basketball courts to squash court wooden flooring and vibrant EPDM kids play areas. We handle supply, installation, sanding, and finishing.',
    variants: ['Indoor Basketball Court (maple hardwood)','Squash Court Wooden Flooring','Indoor Badminton Court PVC Mat','Kids Play Area EPDM','Multi-sport PU Coating'],
    features: ['FIBA & BWF spec available','Sprung sub-floor system (shock absorption)','Kiln-dried maple / engineered wood','Professional sanding and sealing','Line marking as per sport regulation','10-year warranty on wooden flooring'],
    process: [
      { step:1, title:'Site Inspection', description:'Sub-floor condition and moisture measurement.' },
      { step:2, title:'Material Selection', description:'Flooring type, thickness, and finish confirmed.' },
      { step:3, title:'Sub-Floor Work', description:'Levelling, damp-proof membrane, and sleeper system.' },
      { step:4, title:'Floor Installation', description:'Precision tongue-and-groove laying and nailing.' },
      { step:5, title:'Sanding & Sealing', description:'Three-coat polyurethane finish for durability.' },
      { step:6, title:'Line Marking & Handover', description:'Court lines painted, inspection done, warranty issued.' },
    ],
  },
};
