import React from "react";
import { useParams, Link } from "wouter";
import { useDisease } from "@/hooks/use-diseases";
import { ArrowLeft, Loader2, FlaskConical, ShieldAlert, Sprout, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function DiseaseDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);
  
  const { data: disease, isLoading } = useDisease(id);

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!disease) return null;

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'chemical': return <FlaskConical className="w-5 h-5 text-red-500" />;
      case 'biological': return <Sprout className="w-5 h-5 text-green-500" />;
      case 'cultural': return <ShieldAlert className="w-5 h-5 text-yellow-500" />;
      case 'preventive': return <ShieldCheck className="w-5 h-5 text-blue-500" />;
      default: return <Sprout className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <Link href="/diseases" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Database
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-lg"
      >
        {disease.imageUrl && (
          <div className="h-64 sm:h-80 w-full relative">
            <img src={disease.imageUrl} alt={disease.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-lg uppercase tracking-wider mb-3">
                Affects: {disease.cropTypes}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold">{disease.name}</h1>
            </div>
          </div>
        )}

        <div className="p-6 md:p-10 space-y-10">
          {!disease.imageUrl && (
            <div>
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-lg uppercase tracking-wider mb-3">
                Affects: {disease.cropTypes}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground">{disease.name}</h1>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">📝</span>
                Description
              </h3>
              <p className="text-muted-foreground leading-relaxed">{disease.description}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">🔍</span>
                Symptoms
              </h3>
              <p className="text-muted-foreground leading-relaxed">{disease.symptoms}</p>
            </div>
          </div>

          <div className="pt-8 border-t border-border/50">
            <h2 className="text-2xl font-bold text-foreground mb-6">Treatment Protocols</h2>
            
            {disease.treatments && disease.treatments.length > 0 ? (
              <div className="grid gap-4">
                {disease.treatments.map((treatment, idx) => (
                  <motion.div 
                    key={treatment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-5 rounded-2xl border border-border/50 bg-background hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5"
                  >
                    <div className="shrink-0 pt-1">
                      <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center shadow-sm">
                        {getTypeIcon(treatment.type)}
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-lg text-foreground">{treatment.name || "Treatment Protocol"}</h4>
                        <span className="px-2 py-0.5 text-xs font-bold rounded-md bg-muted text-muted-foreground uppercase">
                          {treatment.type}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{treatment.description}</p>
                      
                      <div className="grid sm:grid-cols-2 gap-4 mt-4 p-4 bg-card rounded-xl border border-border/50">
                        <div>
                          <p className="text-xs font-bold text-foreground uppercase tracking-wider mb-1">Method</p>
                          <p className="text-sm text-muted-foreground">{treatment.applicationMethod}</p>
                        </div>
                        {treatment.timing && (
                          <div>
                            <p className="text-xs font-bold text-foreground uppercase tracking-wider mb-1">Timing</p>
                            <p className="text-sm text-muted-foreground">{treatment.timing}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground italic bg-muted/50 p-6 rounded-xl text-center">
                No specific treatments recorded for this disease.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
