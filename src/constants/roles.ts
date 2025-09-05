export const roles = Object.freeze({
  owner: 'owner',
  planner: 'planner',
  assistant: 'assistant',
  vendor_guest: 'vendor_guest',
});

export type Role = keyof typeof roles;
