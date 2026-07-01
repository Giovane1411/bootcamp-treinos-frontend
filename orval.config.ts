import { defineConfig } from "orval";
import * as dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  bootcamp: {
    input: {
      target: `${process.env.NEXT_PUBLIC_API_URL}/swagger.json`,
    },
    output: {
      mode: "single",
      target: "./app/_lib/api/fetch-generated/index.ts",
      client: "fetch",
      tsconfig: {
        compilerOptions: {
          target: "esnext",
        },
      },
      override: {
        mutator: {
          path: "./app/_lib/api/fetch.ts",
          name: "customFetch",
        },
      },
    },
  },
});
