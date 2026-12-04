export const ADMIN_EMAIL = 'admin@civiccare.demo';

export const CATEGORIES = [
  { key: 'garbage', label: 'Garbage', icon: '🗑️' },
  { key: 'pothole', label: 'Pothole', icon: '🕳️' },
  { key: 'streetlight', label: 'Streetlight', icon: '💡' },
  { key: 'sewerage', label: 'Sewerage', icon: '🚰' },
  { key: 'water', label: 'Water Leakage', icon: '💧' },
  { key: 'tree', label: 'Damaged Tree', icon: '🌳' },
];

export const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export const DEPARTMENTS = [
  { name: 'Sanitation', lead: 'Ali Raza', handles: 'Garbage' },
  { name: 'Roads', lead: 'Usman Khan', handles: 'Potholes' },
  { name: 'Electrical', lead: 'Bilal Ahmed', handles: 'Streetlights' },
  { name: 'Water & Sewerage', lead: 'Hamza Tariq', handles: 'Sewerage and water leaks' },
  { name: 'Parks & Trees', lead: 'Farhan Iqbal', handles: 'Trees and parks' },
];

export const SAMPLE_USERS = {
  resident: { id: 'u1', name: 'Sara Malik', role: 'resident' },
  admin: { id: 'admin', name: 'Society Office', role: 'admin' },
};

export const SAMPLE_REPORTS = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Sara Malik',
    category: 'Garbage',
    description: 'Garbage has not been collected from the corner of Street 4 for three days.',
    location: 'Block C, Street 4',
    createdAt: '2026-11-26',
    status: 'Resolved',
    department: 'Sanitation',
    adminNote: 'Cleaned on 28 Nov. Thank you for reporting.',
  },
  {
    id: 'r2',
    userId: 'u1',
    userName: 'Sara Malik',
    category: 'Pothole',
    description: 'Large pothole near the park gate. Bikes are at risk.',
    location: 'Block B, Park Gate',
    createdAt: '2026-11-29',
    status: 'In Progress',
    department: 'Roads',
    adminNote: 'Material ordered. Work on Monday.',
  },
  {
    id: 'r3',
    userId: 'u1',
    userName: 'Sara Malik',
    category: 'Streetlight',
    description: 'Streetlight outside house 12 has been off for a week.',
    location: 'Block A, House 12',
    createdAt: '2026-12-01',
    status: 'Pending',
    department: null,
    adminNote: '',
  },
  {
    id: 'r4',
    userId: 'u2',
    userName: 'Ahmed Noor',
    category: 'Sewerage',
    description: 'Sewer smell and overflow near the mosque lane.',
    location: 'Block D, Mosque Lane',
    createdAt: '2026-11-30',
    status: 'Pending',
    department: null,
    adminNote: '',
  },
  {
    id: 'r5',
    userId: 'u2',
    userName: 'Ahmed Noor',
    category: 'Water Leakage',
    description: 'Water pipe leaking on the footpath. Water is being wasted.',
    location: 'Block A, Main Road',
    createdAt: '2026-11-24',
    status: 'Rejected',
    department: null,
    adminNote: 'Pipe belongs to the water board. Reported to them.',
  },
  {
    id: 'r6',
    userId: 'u3',
    userName: 'Zainab Iqbal',
    category: 'Damaged Tree',
    description: 'A dry branch is hanging over the walkway.',
    location: 'Block C, Walkway',
    createdAt: '2026-11-27',
    status: 'In Progress',
    department: 'Parks & Trees',
    adminNote: 'Scheduled for pruning.',
  },
];

// Used by the "Use my location" button in the demo.
export const DEMO_LOCATION = 'Block C, Street 4';
