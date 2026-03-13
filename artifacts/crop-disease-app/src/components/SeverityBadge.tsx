import React from "react";
import { cn } from "@/lib/utils";

interface SeverityBadgeProps {
  severity: "low" | "moderate" | "high" | "critical" | "info" | "warning" | string | null | undefined;
  className?: string;
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  if (!severity) return null;

  const normalizedSeverity = severity.toLowerCase();

  const colors: Record<string, string> = {
    low: "bg-green-100 text-green-800 border-green-200",
    info: "bg-blue-100 text-blue-800 border-blue-200",
    moderate: "bg-yellow-100 text-yellow-800 border-yellow-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    high: "bg-orange-100 text-orange-800 border-orange-200",
    critical: "bg-red-100 text-red-800 border-red-200",
  };

  const defaultColor = "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <span
      className={cn(
        "px-2.5 py-1 text-xs font-bold rounded-full border shadow-sm capitalize",
        colors[normalizedSeverity] || defaultColor,
        className
      )}
    >
      {severity}
    </span>
  );
}
