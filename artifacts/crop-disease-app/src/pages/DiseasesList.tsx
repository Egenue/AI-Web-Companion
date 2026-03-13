import React, { useState } from "react";
import { Link } from "wouter";
import { useDiseases } from "@/hooks/use-diseases";
import { Search, Loader2, Info, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function DiseasesList() {
  const { data: diseases, isLoading } = useDiseases();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDiseases = diseases?.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.cropTypes.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Disease Database</h1>
          <p className="text-muted-foreground mt-1">Browse known crop diseases and treatment protocols.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text"
            placeholder="Search diseases or crops..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-border bg-card text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : filteredDiseases.length === 0 ? (
        <div className="bg-card rounded-2xl p-12 text-center border border-border/50">
          <Info className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-bold text-foreground">No diseases found</h3>
          <p className="text-muted-foreground mt-2">Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiseases.map((disease, i) => (
            <motion.div
              key={disease.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/diseases/${disease.id}`} className="block h-full">
                <div className="bg-card h-full rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col overflow-hidden group">
                  {disease.imageUrl ? (
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={disease.imageUrl} 
                        alt={disease.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-32 bg-muted flex items-center justify-center border-b border-border/50">
                      <span className="text-4xl">🌱</span>
                    </div>
                  )}
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-2">
                      <span className="inline-block px-2.5 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-md uppercase tracking-wider">
                        {disease.cropTypes}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">{disease.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1">
                      {disease.description}
                    </p>
                    <div className="flex items-center text-primary font-semibold text-sm mt-auto">
                      View Details <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
