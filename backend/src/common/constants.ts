export const ROLES = ['customer', 'consultant', 'admin'] as const;
export type Role = (typeof ROLES)[number];

export const STATUSES = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'] as const;
export type Status = (typeof STATUSES)[number];

// A slot stays taken in every status except "cancelled"
export const SLOT_TAKEN: string[] = ['pending', 'confirmed', 'in-progress', 'completed'];
// "Active" patient = has a booking in one of these statuses
export const OPEN_STATUSES: string[] = ['pending', 'confirmed', 'in-progress'];

export const DEFAULT_SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
