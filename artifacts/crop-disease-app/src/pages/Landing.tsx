import React from "react";
import { useAuth } from "@workspace/replit-auth-web";
import { Sprout, ShieldCheck, Zap, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="py-6 px-6 md:px-12 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Sprout className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-2xl text-foreground tracking-tight">AgriDetect</span>
        </div>
        <button
          onClick={() => login()}
          className="px-6 py-2.5 rounded-full font-semibold text-sm bg-card border border-border/50 text-foreground shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200"
        >
          Sign In
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative z-10 py-12 md:py-20">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              <Zap className="w-4 h-4" />
              <span>Powered by advanced AI</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1]">
              Protect Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Harvest</span> Before It's Too Late.
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Instantly identify crop diseases with your smartphone camera. Get actionable treatment recommendations and protect your yield with our AI-powered agricultural assistant.
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => login()}
                className="px-8 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
              >
                Get Started Free
              </button>
            </div>

            <div className="flex items-center gap-6 pt-8 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>99% Accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-accent" />
                <span>50+ Crop Types</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square max-w-md mx-auto lg:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[3rem] -rotate-6 scale-105 blur-lg"></div>
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
              alt="Agricultural technology" 
              className="relative z-10 w-full h-full object-cover rounded-[2.5rem] shadow-2xl border-4 border-card"
            />
            
            {/* Floating UI Elements */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 z-20 bg-card p-4 rounded-2xl shadow-xl border border-border flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Late Blight Detected</p>
                <p className="text-xs text-muted-foreground">Confidence: 98.4%</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
