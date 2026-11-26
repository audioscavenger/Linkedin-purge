# Selection Page is deprecated, retired 2026-11-13

*Retired:* After grill-with-docs round 1 (see issue #33 map), the selection page generator (`src/selection-page.mjs`) was deprecated: all related code was removed (Gitea issues #34–#40). The review-first flow is now handled entirely through the live dashboard SPA under `frontend/src/Dashboard.tsx`; no HTML selection pages are generated or opened automatically. Users who previously used `--input` with an HTML selection page should now use `--input` with a JSON scan envelope (e.g., `data/scan-comments.json`) and tick items on the dashboard before purging.

*Trade-off:* The old client-side static page was hard to reverse: once the README, changelog and browser-review habit assumed a static envelope and a download, adding server-side state was a breaking change. The new SPA-based flow is easier to evolve (Vite dev server, built dist, API-first) but requires the user to operate in the dashboard UI rather than a standalone page.

*Spec:* The full rationale is in issue #33 (spec: "Refactor: Split Full-Stack Architecture & Migrate UI to shadcn/ui") grill-with-docs round 1 resolutions.