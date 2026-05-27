import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-af684750/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== APPLICATIONS (Zgłoszenia rekrutacyjne) ====================

// POST - Create new application
app.post("/make-server-af684750/applications", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, housing, socks, experience, specialization, terms } = body;

    // Validation
    if (!name || !email || !housing || !specialization || !terms) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    if (!email.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i)) {
      return c.json({ error: "Invalid email format" }, 400);
    }

    // Create application object
    const application = {
      id: Date.now().toString(),
      name,
      email,
      housing,
      socks: socks || "0",
      experience: experience || "0",
      specialization,
      terms,
      date: new Date().toISOString(),
      status: "pending",
    };

    // Save to database
    await kv.set(`application:${application.id}`, application);

    console.log(`Application created: ${application.id}`);
    return c.json({ success: true, application }, 201);
  } catch (error) {
    console.error("Error creating application:", error);
    return c.json({ error: "Failed to create application", details: error.message }, 500);
  }
});

// GET - Retrieve all applications
app.get("/make-server-af684750/applications", async (c) => {
  try {
    const applications = await kv.getByPrefix("application:");

    // Sort by date (newest first)
    const sortedApplications = applications.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return c.json({ success: true, applications: sortedApplications });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return c.json({ error: "Failed to fetch applications", details: error.message }, 500);
  }
});

// GET - Retrieve single application by ID
app.get("/make-server-af684750/applications/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const application = await kv.get(`application:${id}`);

    if (!application) {
      return c.json({ error: "Application not found" }, 404);
    }

    return c.json({ success: true, application });
  } catch (error) {
    console.error("Error fetching application:", error);
    return c.json({ error: "Failed to fetch application", details: error.message }, 500);
  }
});

// DELETE - Delete application
app.delete("/make-server-af684750/applications/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`application:${id}`);

    console.log(`Application deleted: ${id}`);
    return c.json({ success: true, message: "Application deleted" });
  } catch (error) {
    console.error("Error deleting application:", error);
    return c.json({ error: "Failed to delete application", details: error.message }, 500);
  }
});

// ==================== MESSAGES (Wiadomości kontaktowe) ====================

// POST - Create new message
app.post("/make-server-af684750/messages", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || !email || !subject || !message) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    if (!email.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i)) {
      return c.json({ error: "Invalid email format" }, 400);
    }

    // Create message object
    const messageObj = {
      id: Date.now().toString(),
      name,
      email,
      subject,
      message,
      date: new Date().toISOString(),
      status: "unread",
    };

    // Save to database
    await kv.set(`message:${messageObj.id}`, messageObj);

    console.log(`Message created: ${messageObj.id}`);
    return c.json({ success: true, message: messageObj }, 201);
  } catch (error) {
    console.error("Error creating message:", error);
    return c.json({ error: "Failed to create message", details: error.message }, 500);
  }
});

// GET - Retrieve all messages
app.get("/make-server-af684750/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("message:");

    // Sort by date (newest first)
    const sortedMessages = messages.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return c.json({ success: true, messages: sortedMessages });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return c.json({ error: "Failed to fetch messages", details: error.message }, 500);
  }
});

// GET - Retrieve single message by ID
app.get("/make-server-af684750/messages/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const message = await kv.get(`message:${id}`);

    if (!message) {
      return c.json({ error: "Message not found" }, 404);
    }

    return c.json({ success: true, message });
  } catch (error) {
    console.error("Error fetching message:", error);
    return c.json({ error: "Failed to fetch message", details: error.message }, 500);
  }
});

// DELETE - Delete message
app.delete("/make-server-af684750/messages/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`message:${id}`);

    console.log(`Message deleted: ${id}`);
    return c.json({ success: true, message: "Message deleted" });
  } catch (error) {
    console.error("Error deleting message:", error);
    return c.json({ error: "Failed to delete message", details: error.message }, 500);
  }
});

// ==================== STATISTICS ====================

// GET - Retrieve statistics
app.get("/make-server-af684750/stats", async (c) => {
  try {
    const applications = await kv.getByPrefix("application:");
    const messages = await kv.getByPrefix("message:");

    const stats = {
      totalApplications: applications.length,
      pendingApplications: applications.filter(a => a.status === "pending").length,
      approvedApplications: applications.filter(a => a.status === "approved").length,
      totalMessages: messages.length,
      unreadMessages: messages.filter(m => m.status === "unread").length,
    };

    return c.json({ success: true, stats });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return c.json({ error: "Failed to fetch statistics", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);