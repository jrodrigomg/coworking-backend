import prettier from "eslint-config-prettier";

export default [
  {
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: true
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "prettier/prettier": "error"
    },
    plugins: {
      prettier: prettier
    }
  }
];