import { Router, type IRouter } from "express";
import multer from "multer";
import { db, scansTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";
import fs from "fs";
import path from "path";
import os from "os";

const router: IRouter = Router();

const storage = multer.diskStorage({
  destination: os.tmpdir(),
  filename: (_req, file, cb) => {
    cb(null, `scan-${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

router.post("/scans", upload.single("image"), async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (!req.file) {
    res.status(400).json({ error: "No image file uploaded" });
    return;
  }

  const cropType = req.body.cropType as string | undefined;
  const imageUrl = `/uploads/${path.basename(req.file.path)}`;

  const [scan] = await db.insert(scansTable).values({
    userId: req.user.id,
    imageUrl,
    cropType: cropType || null,
    status: "analyzing",
  }).returning();

  const filePath = req.file.path;

  (async () => {
    try {
      const imageData = fs.readFileSync(filePath);
      const base64Image = imageData.toString("base64");
      const mimeType = req.file!.mimetype;

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        max_completion_tokens: 8192,
        messages: [
          {
            role: "system",
            content: `You are an expert plant pathologist and agricultural scientist. Analyze crop images for diseases. 
            Respond ONLY with valid JSON in this exact format:
            {
              "diseaseName": "name of disease or 'Healthy' if no disease",
              "confidence": 0.95,
              "severity": "low|moderate|high|critical|none",
              "analysis": "detailed analysis of what you see",
              "recommendations": "specific treatment and prevention recommendations",
              "cropType": "identified crop type"
            }
            If the image is not a plant/crop, use diseaseName: "Not a crop image".`,
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                },
              },
              {
                type: "text",
                text: cropType
                  ? `Analyze this ${cropType} crop image for diseases.`
                  : "Analyze this crop image for diseases.",
              },
            ],
          },
        ],
      });

      const content = response.choices[0]?.message?.content || "";
      let analysisResult: {
        diseaseName?: string;
        confidence?: number;
        severity?: string;
        analysis?: string;
        recommendations?: string;
        cropType?: string;
      } = {};

      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          analysisResult = JSON.parse(jsonMatch[0]);
        }
      } catch {
        analysisResult = {
          diseaseName: "Analysis complete",
          confidence: 0.8,
          severity: "moderate",
          analysis: content,
          recommendations: "Consult a local agricultural extension officer for detailed advice.",
        };
      }

      const isHealthy = analysisResult.diseaseName?.toLowerCase() === "healthy" ||
        analysisResult.diseaseName?.toLowerCase().includes("no disease");

      await db.update(scansTable)
        .set({
          status: "completed",
          diseaseName: analysisResult.diseaseName || "Unknown",
          confidence: analysisResult.confidence || 0.5,
          severity: isHealthy ? null : (analysisResult.severity as string | null),
          aiAnalysis: analysisResult.analysis || "",
          recommendations: analysisResult.recommendations || "",
          cropType: cropType || analysisResult.cropType || null,
        })
        .where(eq(scansTable.id, scan.id));

      try { fs.unlinkSync(filePath); } catch { /* ignore */ }
    } catch (err) {
      await db.update(scansTable)
        .set({ status: "failed" })
        .where(eq(scansTable.id, scan.id));
      try { fs.unlinkSync(filePath); } catch { /* ignore */ }
    }
  })();

  res.json({
    id: scan.id,
    userId: scan.userId,
    imageUrl: scan.imageUrl,
    cropType: scan.cropType,
    status: "analyzing",
    diseaseId: null,
    diseaseName: null,
    confidence: null,
    severity: null,
    aiAnalysis: null,
    recommendations: null,
    createdAt: scan.createdAt.toISOString(),
  });
});

router.get("/scans", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const scans = await db.select()
    .from(scansTable)
    .where(eq(scansTable.userId, req.user.id))
    .orderBy(desc(scansTable.createdAt));

  res.json(scans.map(s => ({
    id: s.id,
    userId: s.userId,
    imageUrl: s.imageUrl,
    cropType: s.cropType,
    status: s.status,
    diseaseId: s.diseaseId,
    diseaseName: s.diseaseName,
    confidence: s.confidence,
    severity: s.severity,
    aiAnalysis: s.aiAnalysis,
    recommendations: s.recommendations,
    createdAt: s.createdAt.toISOString(),
  })));
});

router.get("/scans/:id", async (req, res): Promise<void> => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid scan ID" });
    return;
  }

  const [scan] = await db.select()
    .from(scansTable)
    .where(eq(scansTable.id, id));

  if (!scan || scan.userId !== req.user.id) {
    res.status(404).json({ error: "Scan not found" });
    return;
  }

  res.json({
    id: scan.id,
    userId: scan.userId,
    imageUrl: scan.imageUrl,
    cropType: scan.cropType,
    status: scan.status,
    diseaseId: scan.diseaseId,
    diseaseName: scan.diseaseName,
    confidence: scan.confidence,
    severity: scan.severity,
    aiAnalysis: scan.aiAnalysis,
    recommendations: scan.recommendations,
    createdAt: scan.createdAt.toISOString(),
  });
});

export default router;
