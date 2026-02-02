import { Hono } from "hono";
import { cors } from "hono/cors";
import { AppType } from "./types";
import breads from "./routes/breads";

const app = new Hono<AppType>();

// Enable CORS for all routes
app.use("/*", cors());

// Root endpoint
app.get("/", (c) => {
  return c.json({
    name: "Bread API",
    version: "1.0.0",
    description: "API serving information about world-famous breads",
    endpoints: {
      breads: "/breads",
      breadById: "/breads/:id",
    },
    documentation: "https://github.com/meitrix8208/bread-api",
  });
});

// Mount bread routes
app.route("/breads", breads);

// 404 handler
app.notFound((c) => {
  return c.json(
    {
      error: "Not Found",
      message: "The requested endpoint does not exist",
    },
    404
  );
});

// Error handler
app.onError((err, c) => {
  console.error("Unhandled error:", err);
  return c.json(
    {
      error: "Internal Server Error",
      message: err.message,
    },
    500
  );
});

export default app;
