import React, { useState } from 'react';
import Header from './components/Header';
import Background from './components/Background';
import FileUpload from './components/FileUpload';
import ResultCard from './components/ResultCard';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleUploadComplete = async (result) => {
    setAnalysisResult(result);
    
    // Persist result to Firebase
    try {
      await addDoc(collection(db, "analysis_results"), {
        ...result,
        timestamp: serverTimestamp(),
      });
      console.log("Analysis saved to cloud registry.");
    } catch (e) {
      console.error("Error archiving result:", e);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen selection:bg-primary/30">
      <Background />
      <Header />
      
      <main className="pt-32 pb-20 px-6 container mx-auto">
        <div className="flex flex-col items-center text-center mb-16 space-y-6">
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          >
            Media Authenticity <span className="text-primary">Analyzer</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            A tool for verifying the integrity of video and image files using forensic neural analysis.
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {!analysisResult ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <FileUpload onUploadComplete={handleUploadComplete} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ResultCard result={analysisResult} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Features Footer */}
        <div className="mt-32 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Neural Networks", desc: "Multi-layered CNN approach for face swapping detection." },
            { title: "Forensic Detail", desc: "Analyzes lighting, pixel consistency, and noise patterns." },
            { title: "Instant Analysis", desc: "Enterprise-grade processing speeds for ultra-fast results." }
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <h4 className="font-bold text-lg mb-2">{f.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-white/20 text-xs uppercase tracking-[0.3em]">
        &copy; 2026 Sentinel Systems &bull; All Forensic Data Authenticated
      </footer>
    </div>
  );
}

export default App;
