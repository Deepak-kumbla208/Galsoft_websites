import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "apps/**"] },
  {
    rules: {
      // Security: API data must never be injected as raw HTML.
      "react/no-danger": "error",
      // `_`-prefixed names are fields deliberately dropped from a response (e.g. internal columns).
      "@typescript-eslint/no-unused-vars": ["warn", { varsIgnorePattern: "^_", argsIgnorePattern: "^_", ignoreRestSiblings: true }],
    },
  },
];

export default config;
