import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const baseViteConfig = defineConfig((_) => {
  return {
    plugins: [
      tsconfigPaths(),
    ],
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    build: {
      lib: {
        entry: "src/index.ts",
        name: "DDD React Redux",
        formats: ["es"],
        fileName: "ddd-react-redux",
      },
      outDir: "dist",
      emptyOutDir: true,
      sourcemap: false,
      cssCodeSplit: false,
      rollupOptions: {
        external: ["ddd-react, ddd-redux"],
      },
    },
  };
});

export default baseViteConfig;
