import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "build",
    // Vite 8's default drops phones older than about 2023. Keep the wider range
    // Vite 6 used, otherwise responsive styles stop applying on those browsers.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
  },
});
