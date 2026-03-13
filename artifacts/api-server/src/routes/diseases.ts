import { Router, type IRouter } from "express";
import { db, diseasesTable, treatmentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/diseases", async (_req, res): Promise<void> => {
  const diseases = await db.select().from(diseasesTable);
  res.json(diseases.map(d => ({
    id: d.id,
    name: d.name,
    cropTypes: d.cropTypes,
    description: d.description,
    symptoms: d.symptoms,
    severity: d.severity,
    imageUrl: d.imageUrl,
  })));
});

router.get("/diseases/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid disease ID" });
    return;
  }

  const [disease] = await db.select().from(diseasesTable).where(eq(diseasesTable.id, id));

  if (!disease) {
    res.status(404).json({ error: "Disease not found" });
    return;
  }

  const treatments = await db.select().from(treatmentsTable).where(eq(treatmentsTable.diseaseId, id));

  res.json({
    id: disease.id,
    name: disease.name,
    cropTypes: disease.cropTypes,
    description: disease.description,
    symptoms: disease.symptoms,
    severity: disease.severity,
    imageUrl: disease.imageUrl,
    treatments: treatments.map(t => ({
      id: t.id,
      diseaseId: t.diseaseId,
      type: t.type,
      name: t.name,
      description: t.description,
      applicationMethod: t.applicationMethod,
      timing: t.timing,
    })),
  });
});

export default router;
