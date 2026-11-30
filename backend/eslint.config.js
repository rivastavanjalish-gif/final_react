import tseslint from "typescript-eslint";
export default tseslint.config(
  { ignores: ["node_modules/**", "dist/**", "src/generated/**"] },
  ...tseslint.configs.recommended,
  { files:["src/**/*.ts"], rules:{"no-restricted-imports":["error",{patterns:["frontend/*","**/frontend/**","next","next/*","next-auth","next-auth/*"]}]} }
);
