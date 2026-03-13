import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useCreateScan } from "@/hooks/use-scans";
import { useLocation } from "wouter";
import { UploadCloud, Image as ImageIcon, X, Loader2, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ScanNew() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [cropType, setCropType] = useState("");
  const [, setLocation] = useLocation();
  
  const { mutate: createScan, isPending, error } = useCreateScan();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'image/webp': []
    },
    maxFiles: 1,
    multiple: false
  });

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  };

  const handleUpload = () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    if (cropType.trim()) {
      formData.append("cropType", cropType.trim());
    }

    createScan(formData, {
      onSuccess: (data) => {
        // Navigate to the result page on success
        setLocation(`/scans/${data.id}`);
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-6">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 shadow-inner">
          <ScanLine className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-display font-bold text-foreground">New AI Scan</h1>
        <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
          Upload a clear photo of the affected crop leaf. Our AI will analyze it instantly and identify potential diseases.
        </p>
      </div>

      <div className="bg-card rounded-3xl p-6 md:p-8 shadow-xl shadow-black/5 border border-border/50">
        
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">{error.message}</p>
          </div>
        )}

        <div className="space-y-6">
          {/* Dropzone */}
          <div 
            {...getRootProps()} 
            className={cn(
              "relative overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-200 ease-out cursor-pointer group",
              isDragActive ? "border-primary bg-primary/5 scale-[0.98]" : "border-border hover:border-primary/50 hover:bg-muted/50",
              preview ? "border-transparent p-0" : "p-12"
            )}
          >
            <input {...getInputProps()} />
            
            <AnimatePresence mode="wait">
              {!preview ? (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-background border flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground mt-1">JPEG, PNG or WEBP (max. 10MB)</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative aspect-video w-full group/preview"
                >
                  <img 
                    src={preview} 
                    alt="Upload preview" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/preview:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                    <p className="text-white font-medium flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" /> Change Image
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearFile}
                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Metadata Form */}
          <div className="space-y-3">
            <label htmlFor="cropType" className="block text-sm font-semibold text-foreground">
              Crop Type (Optional)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Leaf className="w-5 h-5 text-muted-foreground" />
              </div>
              <input
                id="cropType"
                type="text"
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                placeholder="e.g. Tomato, Potato, Wheat..."
                className="w-full pl-11 pr-4 py-3 bg-background border-2 border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleUpload}
            disabled={!file || isPending}
            className={cn(
              "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300",
              !file || isPending
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
            )}
          >
            {isPending ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Analyzing Image...
              </>
            ) : (
              <>
                <ScanLine className="w-6 h-6" />
                Analyze Crop
              </>
            )}
          </button>
          
          {isPending && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="text-center mt-4"
            >
              <p className="text-sm text-muted-foreground animate-pulse">Our AI is processing the image patterns and matching against our disease database...</p>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}

import { ScanLine, AlertCircle } from "lucide-react";
