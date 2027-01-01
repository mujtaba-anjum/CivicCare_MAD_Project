// Fixed app constants used across screens (categories, statuses, departments).
// These are part of the app's design, not demo data — users and reports live in Supabase.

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
