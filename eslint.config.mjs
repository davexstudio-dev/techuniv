import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { plugin as shadcn } from "@shadcn/lint";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // @shadcn/lint : plugin enregistré, aucune règle activée. Les règles se choisissent ici
  // (voir https://github.com/shadcn-ui/lint#rules), par ex. "shadcn/no-arbitrary-values": "error".
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { shadcn },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // Code importé tel quel depuis le registre @react-bits : on ne le modifie pas,
  // on désactive seulement les deux règles React strictes qu'il enfreint.
  {
    files: ["src/components/molecules/BlurText.tsx"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
