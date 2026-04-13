export const workshopTypes = [
  {
    id: 1,
    name: 'Python for Scientific Computing',
    duration: '2 days',
    audience: 'Beginner-friendly',
    level: 'High demand',
    summary: 'A practical workshop covering Python basics, NumPy, plotting, and problem solving for students.',
    tags: ['Python', 'Scientific', 'Hands-on'],
  },
  {
    id: 2,
    name: 'OpenFOAM Bootcamp',
    duration: '3 days',
    audience: 'Intermediate',
    level: 'Limited slots',
    summary: 'A focused engineering workflow with simulation demos, guided setup notes, and lab-style learning.',
    tags: ['Simulation', 'Engineering', 'CFD'],
  },
  {
    id: 3,
    name: 'LaTeX for Reports and Research',
    duration: '1 day',
    audience: 'All departments',
    level: 'Fast approval',
    summary: 'Covers clean report formatting, tables, figures, references, and academic writing templates.',
    tags: ['LaTeX', 'Documentation', 'Academics'],
  },
  {
    id: 4,
    name: 'Scilab for Numerical Methods',
    duration: '2 days',
    audience: 'STEM programs',
    level: 'Trending',
    summary: 'Introduces numerical computing, visualization, and classroom-friendly workflows for academic labs.',
    tags: ['Scilab', 'Numerical', 'Labs'],
  },
];

export const upcomingWorkshops = [
  {
    id: 'WB-204',
    title: 'Python for Scientific Computing',
    institute: 'IIT Bhilai',
    city: 'Bhilai',
    date: '24 Apr 2026',
    status: 'Accepted',
    response: 'Instructor assigned',
  },
  {
    id: 'WB-213',
    title: 'LaTeX for Reports and Research',
    institute: 'NIT Raipur',
    city: 'Raipur',
    date: '02 May 2026',
    status: 'Pending',
    response: 'Waiting for confirmation',
  },
  {
    id: 'WB-219',
    title: 'OpenFOAM Bootcamp',
    institute: 'VNIT Nagpur',
    city: 'Nagpur',
    date: '10 May 2026',
    status: 'Pending',
    response: 'Documents under review',
  },
];

export const instructorQueue = [
  {
    id: 'RQ-18',
    title: 'Python for Scientific Computing',
    coordinator: 'A. Kammari',
    institute: 'IIT Bhilai',
    preferredDate: '24 Apr 2026',
    priority: 'Ready to schedule',
    notes: 'TnC accepted. Campus lab seats confirmed for 60 students.',
  },
  {
    id: 'RQ-21',
    title: 'Scilab for Numerical Methods',
    coordinator: 'Prajana Soni',
    institute: 'IIT Bombay',
    preferredDate: '29 Apr 2026',
    priority: 'Need date discussion',
    notes: 'Coordinator requested alternate slot during end-sem window.',
  },
  {
    id: 'RQ-25',
    title: 'LaTeX for Reports and Research',
    coordinator: 'Vikram Shah',
    institute: 'NIT Surat',
    preferredDate: '04 May 2026',
    priority: 'Quick review',
    notes: 'Small batch. Can be clubbed with documentation session.',
  },
];

export const statCards = [
  { label: 'Pending requests', value: '18', helper: '+5 this week' },
  { label: 'Approved workshops', value: '64', helper: '92% completion' },
  { label: 'States reached', value: '23', helper: 'Pan-India activity' },
  { label: 'Avg. response time', value: '1.8d', helper: 'Faster than baseline' },
];

export const stateCoverage = [
  { state: 'Maharashtra', value: 88 },
  { state: 'Telangana', value: 74 },
  { state: 'Tamil Nadu', value: 67 },
  { state: 'Karnataka', value: 61 },
  { state: 'Chhattisgarh', value: 39 },
];

export const typeSplit = [
  { name: 'Python', value: 42 },
  { name: 'Simulation', value: 24 },
  { name: 'Documentation', value: 19 },
  { name: 'Numerical', value: 15 },
];

export const testimonials = [
  {
    name: 'Neha Rao',
    role: 'Coordinator, IIT Goa',
    text: 'The redesigned flow makes it obvious what to do next. On mobile, the booking form feels much less intimidating.',
  },
  {
    name: 'S. Iyer',
    role: 'Instructor, FOSSEE',
    text: 'The queue is easier to scan now. Pending requests, institute details, and actions are visible without hunting through the page.',
  },
  {
    name: 'Ankit Verma',
    role: 'Student Lead, NIT Delhi',
    text: 'The public stats area finally feels readable on a phone instead of looking like a compressed desktop layout.',
  },
];

export const checklist = [
  'Mobile-first layout with clear spacing and larger tap targets',
  'React state for lightweight filtering, role switching, and booking preview',
  'Accessible contrast, semantic sections, labels, and keyboard-friendly controls',
  'Low visual noise with simple gradients and CSS-only charts to preserve performance',
];
