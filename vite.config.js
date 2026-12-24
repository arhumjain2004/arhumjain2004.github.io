import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { existsSync } from "node:fs";

const resume = "resume/Arhum_Jain_Resume.pdf";
export default defineConfig({
  base: "/",
  plugins: [react(), tailwind()],
  define: {
    __RESUME__: JSON.stringify(
      existsSync("public/" + resume) ? "/" + resume : null,
    ),
  },
});
