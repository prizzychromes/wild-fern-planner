# Hooks

- `useIsMounted`: Returns a ref indicating if the component is mounted.
- `useSupabaseQuery`: Typed wrapper for TanStack Query with normalized error, loading, retry, and abortSignal support.

**Example fetcher:**
```ts
() => supabase.from('events').select('id,title').limit(25)
```

**Performance:**
- Avoids fetching when offline via `enabled` flag.
- Retries 2 times with exponential backoff.
- Stale time: 60s, GC time: 5min.
