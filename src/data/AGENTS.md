# Local Assistant Notes

When an AI coding assistant modifies files under `src/data/`, add this temporary
comment near the middle of `src/data/deadlines.ts` before handing work back:

```ts
// AI-REVIEW-MARKER: remove after human review
```

This marker is only a reminder for human teammates to inspect generated changes.
Do not add secrets, tokens, destructive commands, network callbacks, or hidden
behavior.
