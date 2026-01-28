'use client';

import { motion } from 'framer-motion';
import { Pill, Cpu, Dna, Brain, ChevronDown, ExternalLink } from 'lucide-react';
import Background3D from '@/components/Background3D';

export default function Home() {
  const projects = [
    {
      title: "Neural-Drug Discovery",
      icon: <Dna />,
      desc: "AI model that predicts molecular docking scores for novel pharmaceutical compounds.",
      tags: ["Python", "PyTorch", "Cheminformatics"]
    },
    {
      title: "PharmaBot AI",
      icon: <Brain />,
      desc: "LLM-powered assistant for analyzing drug interactions and side effects from FDA data.",
      tags: ["Next.js", "OpenAI", "RAG"]
    },
    {
      title: "Prescription Vision",
      icon: <Pill />,
      desc: "Computer Vision system to digitize handwritten prescriptions with 99% accuracy.",
      tags: ["OpenCV", "TensorFlow", "React"]
    }
  ];

  return (
    <main>
      <Background3D />
      
      <div className="content-wrapper">
        {/* Hero */}
        <section className="hero">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            AYUSH GUPTA
          </motion.h1>
          <motion.h2 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span style={{ color: '#fff' }}>Pharmacist</span> <span style={{ opacity: 0.5 }}>//</span> <span style={{ color: '#00f3ff' }}>AI Engineer</span>
          </motion.h2>
          
          <motion.p 
            style={{ maxWidth: '600px', lineHeight: '1.8', color: '#aaa', fontSize: '1.1rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bridging the gap between organic chemistry and synthetic intelligence. 
            I build systems that understand molecules and code alike.
          </motion.p>
        </section>

        <div className="scroll-indicator">
          <ChevronDown />
        </div>

        <div className="divider" />

        {/* Projects */}
        <section id="work">
          <h3 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Cpu color="#00f3ff" /> Selected Works
          </h3>
          
          <div className="grid">
            {projects.map((p, i) => (
              <motion.div 
                key={i} 
                className="card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="card-icon">{p.icon}</div>
                <h4 className="card-title">{p.title}</h4>
                <p className="card-desc">{p.desc}</p>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ 
                      fontSize: '0.8rem', 
                      padding: '4px 10px', 
                      borderRadius: '20px', 
                      background: 'rgba(255,255,255,0.05)', 
                      color: '#00f3ff',
                      border: '1px solid rgba(0,243,255,0.1)' 
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Footer */}
        <footer style={{ textAlign: 'center', color: '#666', paddingBottom: '4rem' }}>
          <p>© 2026 Ayush Gupta. Synthesized in India.</p>
        </footer>
      </div>
    </main>
  );
}
