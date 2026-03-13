import React, { useState } from "react";
import { Link } from "wouter";
import { useScans } from "@/hooks/use-scans";
import { SeverityBadge } from "@/components/SeverityBadge";
import { formatPercent } from "@/lib/utils";
import { format } from "date-fns";
import { Search, Loader2, ArrowRight, Filter } from "lucide-react";
import { motion } from "framer-motion";

export default function History() {
  const { data: scans, isLoading } = useScans();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredScans = scans?.filter(scan => {
    const term = searchTerm.toLowerCase();
    return (
      (scan.diseaseName?.toLowerCase() || "healthy").includes(term) ||
      (scan.cropType?.toLowerCase() || "").includes(term)
    );
  }) || [];

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Scan History</h1>
          <p className="text-muted-foreground mt-1">Review all your past crop analyses.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
            />
          </div>
          <button className="px-4 py-2.5 rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors flex items-center gap-2 font-medium">
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredScans.length === 0 ? (
          <div className="p-20 text-center text-muted-foreground">
            <p className="text-lg">No scans found.</p>
            {searchTerm && <p className="text-sm mt-1">Try adjusting your search terms.</p>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/50 text-muted-foreground border-b border-border/50 text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Image & Date</th>
                  <th className="px-6 py-4 font-semibold">Crop</th>
                  <th className="px-6 py-4 font-semibold">Diagnosis</th>
                  <th className="px-6 py-4 font-semibold">Severity</th>
                  <th className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredScans.map((scan, i) => (
                  <motion.tr 
                    key={scan.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={scan.imageUrl} 
                          alt="Scan" 
                          className="w-12 h-12 rounded-lg object-cover border border-border shadow-sm"
                        />
                        <div>
                          <p className="font-medium text-foreground">
                            {format(new Date(scan.createdAt), 'MMM d, yyyy')}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(scan.createdAt), 'h:mm a')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground">
                      {scan.cropType || "Unknown"}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">
                        {scan.diseaseName || "Healthy"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPercent(scan.confidence)} confidence
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <SeverityBadge severity={scan.severity} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/scans/${scan.id}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all shadow-sm"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
