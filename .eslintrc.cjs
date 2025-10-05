module.exports = {
  root: true,
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  env: {
    browser: true,
    commonjs: true,
    es6: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
  ],
  plugins: [
    "react",
    "react-hooks",
  ],
  settings: {
    react: {
      version: "detect",
    },
  },
  rules: {
    "react/react-in-jsx-scope": "off",
    "no-unused-vars": "warn",
  },
  overrides: [
    {
      files: ["*.config.js", "remix.config.js", "vite.config.js"],
      env: {
        node: true,
      },
      parserOptions: {
        sourceType: "module",
      },
    },
  ],
};