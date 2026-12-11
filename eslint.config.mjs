// Flat config for ESLint 9+/10 (the old `eslint --ext` + .eslintrc setup stopped working).
// Used by `yarn lint` in sdk/ and cli/.
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
  { ignores: ["**/dist/**", "**/node_modules/**"] },
  ...tsPlugin.configs["flat/recommended"],
  {
    rules: {
      // Existing code uses these on purpose in a few places; flag them without failing CI.
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-require-imports": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { caughtErrors: "none", argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
];
