// cypress.config.ts
import codeCoverage from "@cypress/code-coverage/task";
import { defineConfig } from "cypress";
import fs from "fs";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    supportFile: "./cypress/support/e2e.ts",

    setupNodeEvents(on, config) {
      codeCoverage(on, config);

      on("after:run", () => {
        const file = ".nyc_output/out.json";

        if (fs.existsSync(file)) {
          let data = fs.readFileSync(file, "utf8");

          data = data.replace(
            /C:\\\\Users\\\\[A-Za-z0-9 _-]+\\\\Desktop\\\\taskflow\\\\/g,
            ""
          );

          data = data.replace(/\\\\/g, "/");

          fs.writeFileSync(file, data);
          console.log("✔ Coverage paths normalized for CI");
        }
      });

      return config;
    },

    env: { VITE_COVERAGE: "true" },
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
    supportFile: "./cypress/support/component.ts",
    indexHtmlFile: "./cypress/support/component-index.html",

    setupNodeEvents(on, config) {
      codeCoverage(on, config);

      on("after:run", () => {
        const file = ".nyc_output/out.json";

        if (fs.existsSync(file)) {
          let data = fs.readFileSync(file, "utf8");

          data = data.replace(
            /C:\\\\Users\\\\[A-Za-z0-9 _-]+\\\\Desktop\\\\taskflow\\\\/g,
            ""
          );

          data = data.replace(/\\\\/g, "/");

          fs.writeFileSync(file, data);
          console.log("✔ Coverage paths normalized for CI (component)");
        }
      });

      return config;
    },

    env: { VITE_COVERAGE: "true" },
  },
});
