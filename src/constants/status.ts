export const status = Object.freeze({
  draft: 'draft',
  published: 'published',
  archived: 'archived',
});

export type Status = keyof typeof status;
