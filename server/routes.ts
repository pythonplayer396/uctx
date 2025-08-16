import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { discordAPI } from "./discord";
import {
  requireAuth,
  requirePermission,
  loadUserMiddleware,
  AuthenticatedRequest,
} from "./auth";
import {
  insertUpdateSchema,
  updateUpdateSchema,
  insertContributionSchema,
  updateContributionSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Apply user loading middleware to all routes
  app.use(loadUserMiddleware);

  // Discord OAuth2 Routes
  app.get("/auth/discord", (req, res) => {
    const discordAuthUrl =
      "https://discord.com/oauth2/authorize?client_id=1401262869752057966&response_type=code&redirect_uri=https%3A%2F%2F4aada8ff-0152-4959-95cb-723d7dd8edd0-00-3pd4jju4md6r6.picard.replit.dev%2Fcallback&scope=identify+email";
    res.redirect(discordAuthUrl);
  });

  app.get("/callback", async (req, res) => {
    try {
      const { code } = req.query;

      if (!code || typeof code !== "string") {
        return res.status(400).json({ error: "Authorization code required" });
      }

      // Exchange code for token
      const tokens = await discordAPI.exchangeCodeForToken(code);

      // Get Discord user info
      const discordUser = await discordAPI.getDiscordUser(tokens.access_token);

      // Get guild member info (if user is in server)
      const guildMember = await discordAPI.getGuildMember(
        tokens.access_token,
        discordUser.id,
      );

      // Check if user exists in our database
      let user = await storage.getDiscordUserByDiscordId(discordUser.id);

      if (!user) {
        // Create new user
        const newUserData = discordAPI.convertDiscordUserToInsert(
          discordUser,
          tokens,
          guildMember,
        );
        user = await storage.createDiscordUser(newUserData);
      } else {
        // Update existing user
        const updateData = discordAPI.convertDiscordUserToInsert(
          discordUser,
          tokens,
          guildMember,
        );
        user = (await storage.updateDiscordUser(user.id, updateData)) || user;
      }

      // Set session
      req.session.userId = user.id;
      req.session.discordId = user.discordId;

      // Redirect to dashboard
      res.redirect("/");
    } catch (error) {
      console.error("Discord auth error:", error);
      res.status(500).json({ error: "Authentication failed" });
    }
  });

  app.post("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  // User Info Routes
  app.get("/api/user", requireAuth, async (req: AuthenticatedRequest, res) => {
    const user = await storage.getDiscordUser(req.session.userId!);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      id: user.id,
      discordId: user.discordId,
      username: user.username,
      globalName: user.globalName,
      avatar: user.avatar,
      roles: user.roles,
      isStaff: user.isStaff,
      permissions: discordAPI.getUserPermissions(user.roles || []),
    });
  });

  // Server Stats Routes
  app.get("/api/server/stats", async (req, res) => {
    try {
      const stats = await discordAPI.getServerMembers();

      // Update or create server stats in database
      await storage.updateServerStats({
        totalMembers: stats.total,
        activeMembers: stats.active,
        staffCount: stats.staff,
      });

      res.json(stats);
    } catch (error) {
      console.error("Server stats error:", error);
      res.status(500).json({ error: "Failed to fetch server stats" });
    }
  });

  // Staff Routes
  app.get("/api/staff", async (req, res) => {
    try {
      const allStaff = await storage.getAllStaff();
      const staffByRole = discordAPI.getStaffByRole(allStaff);

      res.json({
        staff: allStaff,
        byRole: staffByRole,
      });
    } catch (error) {
      console.error("Staff fetch error:", error);
      res.status(500).json({ error: "Failed to fetch staff" });
    }
  });

  // Updates Routes
  app.get("/api/updates", async (req, res) => {
    try {
      const updates = await storage.getAllUpdates();
      res.json(updates);
    } catch (error) {
      console.error("Updates fetch error:", error);
      res.status(500).json({ error: "Failed to fetch updates" });
    }
  });

  app.post(
    "/api/updates",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const validatedData = insertUpdateSchema.parse(req.body);
        const update = await storage.createUpdate({
          ...validatedData,
          authorId: req.user!.id,
        });
        res.status(201).json(update);
      } catch (error) {
        console.error("Update creation error:", error);
        res.status(400).json({ error: "Invalid update data" });
      }
    },
  );

  app.put(
    "/api/updates/:id",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const { id } = req.params;
        const validatedData = updateUpdateSchema.parse(req.body);
        const update = await storage.updateUpdate(id, validatedData);

        if (!update) {
          return res.status(404).json({ error: "Update not found" });
        }

        res.json(update);
      } catch (error) {
        console.error("Update modification error:", error);
        res.status(400).json({ error: "Invalid update data" });
      }
    },
  );

  app.delete(
    "/api/updates/:id",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const { id } = req.params;
        const deleted = await storage.deleteUpdate(id);

        if (!deleted) {
          return res.status(404).json({ error: "Update not found" });
        }

        res.json({ success: true });
      } catch (error) {
        console.error("Update deletion error:", error);
        res.status(500).json({ error: "Failed to delete update" });
      }
    },
  );

  // Contributions Routes
  app.get("/api/contributions", async (req, res) => {
    try {
      const contributions = await storage.getAllContributions();
      res.json(contributions);
    } catch (error) {
      console.error("Contributions fetch error:", error);
      res.status(500).json({ error: "Failed to fetch contributions" });
    }
  });

  app.post(
    "/api/contributions",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const validatedData = insertContributionSchema.parse(req.body);
        const contribution = await storage.createContribution({
          ...validatedData,
          authorId: req.user!.id,
        });
        res.status(201).json(contribution);
      } catch (error) {
        console.error("Contribution creation error:", error);
        res.status(400).json({ error: "Invalid contribution data" });
      }
    },
  );

  app.put(
    "/api/contributions/:id",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const { id } = req.params;
        const validatedData = updateContributionSchema.parse(req.body);
        const contribution = await storage.updateContribution(
          id,
          validatedData,
        );

        if (!contribution) {
          return res.status(404).json({ error: "Contribution not found" });
        }

        res.json(contribution);
      } catch (error) {
        console.error("Contribution modification error:", error);
        res.status(400).json({ error: "Invalid contribution data" });
      }
    },
  );

  app.delete(
    "/api/contributions/:id",
    requirePermission("edit"),
    async (req: AuthenticatedRequest, res) => {
      try {
        const { id } = req.params;
        const deleted = await storage.deleteContribution(id);

        if (!deleted) {
          return res.status(404).json({ error: "Contribution not found" });
        }

        res.json({ success: true });
      } catch (error) {
        console.error("Contribution deletion error:", error);
        res.status(500).json({ error: "Failed to delete contribution" });
      }
    },
  );

  // Check authentication status
  app.get("/api/auth/status", (req: AuthenticatedRequest, res) => {
    res.json({
      authenticated: !!req.session.userId,
      user: req.user || null,
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
