import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Mock backend API plugin for local testing
const mockApiPlugin = () => ({
  name: "mock-backend-api",
  configureServer(server) {
    const memoryRegistrations = [];
    const memoryLeads = [];

    server.middlewares.use((req, res, next) => {
      // 1. Registrations
      if (req.url === "/api/registrations" && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });
        req.on("end", () => {
          try {
            const data = JSON.parse(body || "{}");
            const record = {
              id: "reg_" + Date.now(),
              ...data,
              created_at: new Date().toISOString(),
            };
            memoryRegistrations.unshift(record);
            res.setHeader("Content-Type", "application/json");
            res.statusCode = 201;
            res.end(JSON.stringify({ status: "success", data: record }));
          } catch (e) {
            res.statusCode = 400;
            res.end(JSON.stringify({ detail: [{ msg: "Invalid JSON body" }] }));
          }
        });
        return;
      }

      if (req.url === "/api/registrations" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ status: "success", data: memoryRegistrations }));
        return;
      }

      // 2. Leads (Komunitas Gratis)
      if (req.url === "/api/leads" && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });
        req.on("end", () => {
          try {
            const data = JSON.parse(body || "{}");
            const record = {
              id: "lead_" + Date.now(),
              date: new Date().toISOString().slice(0, 10),
              time: new Date().toTimeString().slice(0, 8),
              name: data.name || "",
              whatsapp: data.whatsapp || "",
              email: data.email || "-",
              interest: data.interest || "Umum",
              created_at: new Date().toISOString(),
            };
            memoryLeads.unshift(record);
            res.setHeader("Content-Type", "application/json");
            res.statusCode = 201;
            res.end(JSON.stringify({ status: "success", data: record }));
          } catch (e) {
            res.statusCode = 400;
            res.end(JSON.stringify({ detail: [{ msg: "Invalid JSON body" }] }));
          }
        });
        return;
      }

      if (req.url === "/api/leads" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ status: "success", data: memoryLeads }));
        return;
      }

      next();
    });
  },
});

export default defineConfig({
  plugins: [react(), mockApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: false,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          motion: ["framer-motion"],
          icons: ["lucide-react"],
        },
      },
    },
  },
});
