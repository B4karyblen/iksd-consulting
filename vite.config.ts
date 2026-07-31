import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    optimizeDeps: {
      // The hero canvas is behind a dynamic import, so Vite would otherwise
      // only discover these mid-session and trigger an incremental
      // re-optimization that reloads the page. Dev-only: optimizeDeps has no
      // effect on the production build.
      // use-sync-external-store is CJS (reached via r3f -> zustand) and is
      // otherwise served raw, which breaks its `default` import. The `a > b`
      // syntax targets it as a nested dependency.
      include: [
        "three",
        "@react-three/fiber",
        "@react-three/fiber > zustand",
        "@react-three/fiber > zustand > use-sync-external-store/shim/with-selector",
      ],
    },
  },
});
