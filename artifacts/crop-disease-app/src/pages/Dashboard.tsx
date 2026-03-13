import React from "react";
import { Link } from "wouter";
import { useScans } from "@/hooks/use-scans";
import { useAlerts } from "@/hooks/use-alerts";
import { format } from "date-fns";
import { 
  ScanLine, 
  AlertTriangle, 
  Activity,
  ArrowRight,
  Loader2,
  Leaf
} from "lucide-react";
import { SeverityBadge } from "@/components/SeverityBadge";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: scans, isLoading: scansLoading } = useScans();
  const { data: alerts, isLoading: alertsLoading } = useAlerts();

  const recentScans = scans?.slice(0, 4) || [];
  const activeAlerts = alerts?.filter(a => a.isActive).slice(0, 3) || [];
  
  const diseasedCount = scans?.filter(s => s.diseaseId && s.diseaseId !== 0).length || 0;
  const criticalCount = scans?.filter(s => s.severity === "critical" || s.severity === "high").length || 0;

  if (scansLoading || alertsLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const StatCard = ({ title, value, icon: Icon, colorClass, delay }: any) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
    >
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-150 ${colorClass}`}></div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <p className="text-sm font-semibold text-muted-foreground">{title}</p>
        <div className={`p-2 rounded-xl ${colorClass.replace('bg-', 'bg-opacity-20 text-').replace('text-', '')} bg-opacity-20`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <h3 className="font-display text-4xl font-bold text-foreground relative z-10">{value}</h3>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Welcome back</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your crops today.</p>
        </div>
        <Link 
          href="/scan" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <ScanLine className="w-5 h-5" />
          New Scan
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Scans" 
          value={scans?.length || 0} 
          icon={ScanLine} 
          colorClass="bg-blue-500 text-blue-600"
          delay={0.1}
        />
        <StatCard 
          title="Diseases Detected" 
          value={diseasedCount} 
          icon={Activity} 
          colorClass="bg-orange-500 text-orange-600"
          delay={0.2}
        />
        <StatCard 
          title="Active Alerts" 
          value={alerts?.filter(a => a.isActive).length || 0} 
          icon={AlertTriangle} 
          colorClass="bg-red-500 text-red-600"
          delay={0.3}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Recent Scans</h2>
            <Link href="/history" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {recentScans.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Leaf className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">No scans yet</h3>
                <p className="text-muted-foreground mt-1 max-w-sm">Start scanning your crops to detect diseases early and get treatment recommendations.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {recentScans.map((scan) => (
                  <Link 
                    key={scan.id} 
                    href={`/scans/${scan.id}`}
                    className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-colors block"
                  >
                    <img 
                      src={scan.imageUrl} 
                      alt="Crop scan" 
                      className="w-16 h-16 rounded-xl object-cover border border-border"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">
                        {scan.diseaseName || 'Healthy Crop'}
                      </h4>
                      <p className="text-sm text-muted-foreground truncate">
                        {scan.cropType || 'Unknown crop'} • {format(new Date(scan.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <SeverityBadge severity={scan.severity || 'info'} />
                      <span className="text-xs font-medium text-muted-foreground">
                        {scan.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Active Alerts</h2>
            <Link href="/alerts" className="text-sm font-medium text-primary hover:underline">
              Manage
            </Link>
          </div>

          <div className="space-y-4">
            {activeAlerts.length === 0 ? (
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <p className="font-medium text-foreground">All clear</p>
                <p className="text-sm text-muted-foreground mt-1">No active disease alerts in your area.</p>
              </div>
            ) : (
              activeAlerts.map(alert => (
                <div key={alert.id} className="bg-card rounded-2xl p-5 border border-border/50 shadow-sm hover:border-red-200 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <SeverityBadge severity={alert.severity} />
                    <span className="text-xs text-muted-foreground">{format(new Date(alert.createdAt), 'MMM d')}</span>
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{alert.message}</p>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Ensure ShieldCheck is available, importing it at top
import { ShieldCheck } from "lucide-react";
