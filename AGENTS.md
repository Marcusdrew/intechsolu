# Project conventions

- Use Nitro's `vercel` preset for external deployments and keep the Lovable wrapper, which overrides the preset inside its sandbox; this preserves both hosting targets.
- Keep dependency archive URLs on the public npm registry in the committed lockfile; external hosts cannot rely on Lovable's package cache.
- Deploy Vercel through Nitro's Build Output API, without a static `dist` override or SPA rewrites; server rendering and deep links require the generated functions.
- Content routes with child detail routes must render Outlet when a child is active; otherwise direct links display the parent listing instead of the requested detail.
- Vercel must rewrite only Lovable asset paths to the verified public project origin; pointer URLs otherwise target a serving endpoint absent on external hosts.