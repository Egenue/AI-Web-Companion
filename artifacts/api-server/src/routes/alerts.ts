import { Router, type IRouter } from "express";
import { db, alertsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateAlertBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/alerts", async (_req, res): Promise<void> => {
  const alerts = await db.select().from(alertsTable).where(eq(alertsTable.isActive, "true"));
  res.json(alerts.map(a => ({
    id: a.id,
    title: a.title,
    message: a.message,
    severity: a.severity,
    diseaseName: a.diseaseName,
    region: a.region,
    isActive: a.isActive === "true",
    createdAt: a.createdAt,
  })));
});

router.post("/alerts", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parsed = CreateAlertBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { title, message, severity, diseaseName, region } = parsed.data;

  const [alert] = await db.insert(alertsTable).values({
    title,
    message,
    severity,
    diseaseName: diseaseName || null,
    region: region || null,
    isActive: "true",
    createdAt: new Date().toISOString(),
  }).returning();

  res.json({
    id: alert.id,
    title: alert.title,
    message: alert.message,
    severity: alert.severity,
    diseaseName: alert.diseaseName,
    region: alert.region,
    isActive: alert.isActive === "true",
    createdAt: alert.createdAt,
  });
});

router.post("/alerts/:id/dismiss", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid alert ID" });
    return;
  }

  const [alert] = await db.update(alertsTable)
    .set({ isActive: "false" })
    .where(eq(alertsTable.id, id))
    .returning();

  if (!alert) {
    res.status(404).json({ error: "Alert not found" });
    return;
  }

  res.json({
    id: alert.id,
    title: alert.title,
    message: alert.message,
    severity: alert.severity,
    diseaseName: alert.diseaseName,
    region: alert.region,
    isActive: alert.isActive === "true",
    createdAt: alert.createdAt,
  });
});

export default router;
