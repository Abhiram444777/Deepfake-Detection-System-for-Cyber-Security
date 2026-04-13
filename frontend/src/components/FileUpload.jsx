import React, { useState, useRef } from 'react';
import { Upload, FileVideo, FileImage, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FileUpload({ onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 50 * 1024 * 1024) { // 50MB limit
        setError("File size exceeds 50MB limit.");
        return;
      }
      setFile(selectedFile);
      setError(null);
    }
  };

  const clearFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/detect', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed. Please check if backend is running.');
      }

      const data = await response.json();
      onUploadComplete(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="glass-card relative">
        <div className="space-y-6 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Media Analysis</h2>
            <p className="text-white/50">Upload or drop video/image files for rapid deepfake detection.</p>
          </div>

          {!file ? (
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => fileInputRef.current.click()}
              className="border-2 border-dashed border-white/10 rounded-3xl p-12 hover:border-primary/50 hover:bg-white/5 transition-all cursor-pointer group"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,video/*"
                className="hidden"
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Click to select files</p>
                  <p className="text-xs text-white/30 uppercase tracking-widest">MP4, PNG, JPG (Max 50MB)</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 rounded-2xl p-6 flex items-center gap-4 border border-white/10"
            >
              <div className="p-3 bg-secondary/20 rounded-xl">
                {file.type.startsWith('video') ? <FileVideo className="text-secondary" /> : <FileImage className="text-secondary" />}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="font-medium truncate">{file.name}</p>
                <p className="text-sm text-white/40">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
              {!isUploading && (
                <button onClick={clearFile} className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
            >
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </motion.div>
          )}

          <button
            disabled={!file || isUploading}
            onClick={handleUpload}
            className="btn-primary w-full disabled:opacity-40"
          >
            {isUploading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing Forensic Markers...</span>
              </div>
            ) : (
              <span>Start Analysis</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
