import React, { useState } from "react";
import { useAlerts, useDismissAlert } from "@/hooks/use-alerts";
import { SeverityBadge } from "@/components/SeverityBadge";
import { format } from "date-fns";
import { BellRing, CheckCircle, Loader2, ShieldCheck, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AlertsList() {
  const { data: alerts, isLoading } = useAlerts();
  const { mutate: dismissAlert } = useDismissAlert();

  const [activeTab, setActiveTab] = useState<'active' | 'dismissed'>('active');

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeAlerts = alerts?.filter(a => a.isActive) || [];
  const dismissedAlerts = alerts?.filter(a => !a.isActive) || [];
  
  const displayAlerts = activeTab === 'active' ? activeAlerts : dismissedAlerts;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-3">
          <BellRing className="w-8 h-8 text-primary" />
          Regional Alerts
        </h1>
        <p className="text-muted-foreground mt-2">Stay informed about disease outbreaks in your area.</p>
      </div>

      <div className="flex bg-muted/50 p-1 rounded-xl w-fit border border-border/50">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'active' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Active ({activeAlerts.length})
        </button>
        <button
          onClick={() => setActiveTab('dismissed')}
          className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'dismissed' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Dismissed ({dismissedAlerts.length})
        </button>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {displayAlerts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-card border border-border/50 rounded-3xl p-12 text-center flex flex-col items-center shadow-sm"
            >
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground">No {activeTab} alerts</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Your region is clear. We'll notify you if any disease outbreaks are reported nearby.
              </p>
            </motion.div>
          ) : (
            displayAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className={`bg-card rounded-2xl p-6 border shadow-sm transition-all ${
                  alert.isActive ? 'border-l-4 border-l-red-500 border-border/50' : 'border-border/50 opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <SeverityBadge severity={alert.severity} />
                      <span className="text-sm font-medium text-muted-foreground">
                        {format(new Date(alert.createdAt), 'MMM d, yyyy')}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground">{alert.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{alert.message}</p>
                    
                    <div className="flex flex-wrap gap-4 pt-2">
                      {alert.diseaseName && (
                        <div className="flex items-center gap-1.5 text-sm font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-lg">
                          <span>Disease:</span> {alert.diseaseName}
                        </div>
                      )}
                      {alert.region && (
                        <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-lg">
                          <MapPin className="w-4 h-4" />
                          {alert.region}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {alert.isActive && (
                    <div className="shrink-0 flex items-start sm:justify-end">
                      <button
                        onClick={() => dismissAlert({ id: alert.id })}
                        className="flex items-center gap-2 px-4 py-2.5 bg-background border border-border hover:bg-muted text-foreground rounded-xl text-sm font-semibold transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
