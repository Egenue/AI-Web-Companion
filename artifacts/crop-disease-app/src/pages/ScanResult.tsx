import React from "react";
import { useParams, Link } from "wouter";
import { useScan } from "@/hooks/use-scans";
import { formatPercent } from "@/lib/utils";
import { SeverityBadge } from "@/components/SeverityBadge";
import { 
  ArrowLeft, 
  Loader2, 
  AlertCircle, 
  Activity, 
  CheckCircle2, 
  Stethoscope, 
  Bot
} from "lucide-react";
import { motion } from "framer-motion";

export default function ScanResult() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: scan, isLoading, error } = useScan(id);

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Retrieving scan results...</p>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Scan not found</h2>
        <p className="text-muted-foreground mt-2 mb-6">We couldn't load the details for this scan.</p>
        <Link href="/history" className="text-primary font-medium hover:underline">
          Return to History
        </Link>
      </div>
    );
  }

  const isHealthy = !scan.diseaseName || scan.diseaseName.toLowerCase() === 'healthy';

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <Link href="/history" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to History
      </Link>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Left Column: Image & Status */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-xl shadow-black/5 relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
            <img 
              src={scan.imageUrl} 
              alt="Scanned crop" 
              className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
              <div>
                <SeverityBadge severity={scan.severity} className="mb-2 shadow-lg" />
                <h1 className="text-white font-display text-2xl font-bold drop-shadow-md">
                  {scan.diseaseName || "Healthy Crop"}
                </h1>
              </div>
              <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Confidence</p>
                <p className="text-white font-bold text-lg">{formatPercent(scan.confidence)}</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${isHealthy ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
              {isHealthy ? <CheckCircle2 className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
            </div>
            <div>
              <p className="font-semibold text-foreground text-lg">
                {isHealthy ? "No issues detected" : "Attention Required"}
              </p>
              <p className="text-sm text-muted-foreground">
                Scan recorded on {new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'short' }).format(new Date(scan.createdAt))}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: AI Analysis & Treatments */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* AI Analysis Card */}
          <div className="bg-card rounded-3xl p-6 border border-border/50 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-foreground">AI Analysis</h3>
            </div>
            
            <div className="prose prose-sm md:prose-base prose-green max-w-none text-muted-foreground leading-relaxed">
              {scan.aiAnalysis ? (
                <p>{scan.aiAnalysis}</p>
              ) : (
                <p className="italic">Detailed analysis is generating or unavailable for this scan.</p>
              )}
            </div>
          </div>

          {/* Recommendations Card */}
          {!isHealthy && scan.recommendations && (
            <div className="bg-gradient-to-br from-secondary/5 to-card rounded-3xl p-6 border border-secondary/20 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Recommended Action</h3>
              </div>
              
              <div className="prose prose-sm md:prose-base max-w-none text-muted-foreground">
                <p>{scan.recommendations}</p>
              </div>

              {scan.diseaseId && (
                <div className="mt-6 pt-6 border-t border-border/50">
                  <Link 
                    href={`/diseases/${scan.diseaseId}`}
                    className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-secondary text-secondary-foreground font-bold hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/20"
                  >
                    View Full Treatment Guide
                  </Link>
                </div>
              )}
            </div>
          )}

        </motion.div>

      </div>
    </div>
  );
}
