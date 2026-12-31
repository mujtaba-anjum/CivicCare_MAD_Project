export const SOCIETIES = ['Green Valley', 'Gulshan Residencia', 'Askari Villas'];

export const CATEGORIES = [
  { key: 'garbage', label: 'Garbage', icon: 'trash-can', tint: 'mint' },
  { key: 'pothole', label: 'Pothole', icon: 'road-variant', tint: 'peach' },
  { key: 'streetlight', label: 'Streetlight', icon: 'lightbulb-on', tint: 'primary' },
  { key: 'sewerage', label: 'Sewerage', icon: 'pipe-leak', tint: 'accent' },
  { key: 'water', label: 'Water Leakage', icon: 'water', tint: 'primary' },
  { key: 'tree', label: 'Damaged Tree', icon: 'tree', tint: 'mint' },
];

export const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export const STATUS_FLOW = ['Pending', 'In Progress', 'Resolved'];

export const DEPARTMENTS = [
  { name: 'Sanitation', lead: 'Ali Raza' },
  { name: 'Roads', lead: 'Usman Khan' },
  { name: 'Electrical', lead: 'Bilal Ahmed' },
  { name: 'Water & Sewerage', lead: 'Hamza Tariq' },
  { name: 'Parks & Trees', lead: 'Farhan Iqbal' },
];

export function iconForCategory(label) {
  const match = CATEGORIES.find((item) => item.label === label);
  return match ? match.icon : 'alert-circle';
}

export const SAMPLE_ACCOUNTS = [
  {
    id: 'u1',
    name: 'Sara Malik',
    email: 'resident@civiccare',
    password: '1234',
    role: 'resident',
    society: 'Green Valley',
  },
  {
    id: 'admin',
    name: 'Society Office',
    email: 'office@civiccare',
    password: '1234',
    role: 'admin',
    society: 'Green Valley',
  },
];

export const SAMPLE_USERS = {
  resident: { id: 'u1', name: 'Sara Malik', role: 'resident', society: 'Green Valley' },
  admin: { id: 'admin', name: 'Society Office', role: 'admin', society: 'Green Valley' },
};

export const SAMPLE_REPORTS = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Sara Malik',
    society: 'Green Valley',
    category: 'Garbage',
    description: 'Garbage has not been collected from the corner of Street 4 for three days.',
    location: 'Block C, Street 4',
    createdAt: '2026-11-26',
    status: 'Resolved',
    department: 'Sanitation',
    adminNote: 'Cleaned on 28 Nov. Thank you for reporting.',
    hasPhoto: true,
  },
  {
    id: 'r2',
    userId: 'u1',
    userName: 'Sara Malik',
    society: 'Green Valley',
    category: 'Pothole',
    description: 'Large pothole near the park gate. Bikes are at risk.',
    location: 'Block B, Park Gate',
    createdAt: '2026-11-29',
    status: 'In Progress',
    department: 'Roads',
    adminNote: 'Material ordered. Work on Monday.',
    hasPhoto: true,
  },
  {
    id: 'r3',
    userId: 'u1',
    userName: 'Sara Malik',
    society: 'Green Valley',
    category: 'Streetlight',
    description: 'Streetlight outside house 12 has been off for a week.',
    location: 'Block A, House 12',
    createdAt: '2026-12-01',
    status: 'Pending',
    department: null,
    adminNote: '',
    hasPhoto: false,
  },
  {
    id: 'r4',
    userId: 'u2',
    userName: 'Ahmed Noor',
    society: 'Green Valley',
    category: 'Sewerage',
    description: 'Sewer smell and overflow near the mosque lane.',
    location: 'Block D, Mosque Lane',
    createdAt: '2026-11-30',
    status: 'Pending',
    department: null,
    adminNote: '',
    hasPhoto: true,
  },
  {
    id: 'r5',
    userId: 'u2',
    userName: 'Ahmed Noor',
    society: 'Green Valley',
    category: 'Water Leakage',
    description: 'Water pipe leaking on the footpath. Water is being wasted.',
    location: 'Block A, Main Road',
    createdAt: '2026-11-24',
    status: 'Rejected',
    department: null,
    adminNote: 'Pipe belongs to the water board. Reported to them.',
    hasPhoto: false,
  },
  {
    id: 'r6',
    userId: 'u3',
    userName: 'Zainab Iqbal',
    society: 'Green Valley',
    category: 'Damaged Tree',
    description: 'A dry branch is hanging over the walkway.',
    location: 'Block C, Walkway',
    createdAt: '2026-11-27',
    status: 'In Progress',
    department: 'Parks & Trees',
    adminNote: 'Scheduled for pruning.',
    hasPhoto: true,
  },
];

export const MY_LOCATION = 'Block C, Street 4';
