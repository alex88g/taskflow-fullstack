import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import istanbul from "vite-plugin-istanbul";

export default defineConfig(({ mode }) => {
  const enableCoverage =
    process.env.VITE_COVERAGE === "true" ||
    process.env.COVERAGE === "true" ||
    mode === "test";

  return {
    plugins: [
      react(),

      istanbul({
        include: "src/**/*",
        exclude: ["node_modules", "cypress", "backend"],
        extension: [".ts", ".tsx"],
        requireEnv: false,
        cypress: true,
        forceBuildInstrument: enableCoverage,
      }),
    ],

    build: {
      sourcemap: true,
    },

    server: {
      port: 5173,
      host: true,
    },
  };
});
