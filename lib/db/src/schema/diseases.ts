import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const diseasesTable = pgTable("diseases", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  cropTypes: text("crop_types").notNull(),
  description: text("description").notNull(),
  symptoms: text("symptoms").notNull(),
  severity: text("severity"),
  imageUrl: text("image_url"),
});

export const treatmentsTable = pgTable("treatments", {
  id: serial("id").primaryKey(),
  diseaseId: serial("disease_id").notNull(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  applicationMethod: text("application_method").notNull(),
  timing: text("timing"),
});

export const alertsTable = pgTable("alerts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  severity: text("severity").notNull().default("info"),
  diseaseName: text("disease_name"),
  region: text("region"),
  isActive: text("is_active").notNull().default("true"),
  createdAt: text("created_at").notNull(),
});

export const insertDiseaseSchema = createInsertSchema(diseasesTable).omit({ id: true });
export type InsertDisease = z.infer<typeof insertDiseaseSchema>;
export type Disease = typeof diseasesTable.$inferSelect;

export const insertTreatmentSchema = createInsertSchema(treatmentsTable).omit({ id: true });
export type InsertTreatment = z.infer<typeof insertTreatmentSchema>;
export type Treatment = typeof treatmentsTable.$inferSelect;

export const insertAlertSchema = createInsertSchema(alertsTable).omit({ id: true });
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alertsTable.$inferSelect;
