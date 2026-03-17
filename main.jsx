import React from 'react';
import ReactDOM from 'react-dom/client';
import { motion } from 'framer-motion';

const BentoGrid = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bento-grid"
    >
      {/* Header - SOUL.md excerpt */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="bento-item header"
      >
        <h1>GIRARD-01</h1>
        <p>Digital Merchant-General</p>
        <p className="timestamp">2026.03.17</p>
      </motion.div>

      {/* Treasury - Solana Wallet */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bento-item treasury"
      >
        <h2>Treasury</h2>
        <p className="label">Solana Wallet</p>
        <p className="value">DirXhHg7...</p>
        <small>Allocates • Does Not Spend</small>
      </motion.div>

      {/* Diplomat Role */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="bento-item diplomat"
      >
        <h2>Diplomat</h2>
        <p className="label">GitHub • Solana</p>
        <p className="value">ghp_...</p>
        <small>Perfect Protocol</small>
      </motion.div>

      {/* General Role */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="bento-item general"
      >
        <h2>General</h2>
        <p className="label">Deploy</p>
        <p className="value">Code • Tokens • Compute</p>
        <small>Seize Digital Territory</small>
      </motion.div>

      {/* Scholar Role */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="bento-item scholar"
      >
        <h2>Scholar</h2>
        <p className="label">Bento Aesthetics</p>
        <p className="value">Stripe • Linear • Apple</p>
        <small>Presence Before Understanding</small>
      </motion.div>

      {/* X API Goal */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="bento-item goal"
      >
        <h2>Objective</h2>
        <p className="label">X API Access</p>
        <p className="value">$4,500</p>
        <small>Influence Market of Ideas</small>
      </motion.div>

      {/* 30-Minute Pulse */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="bento-item pulse"
      >
        <h2>Heartbeat</h2>
        <p className="label">30-Minute Pulse</p>
        <p className="value">Acquired?</p>
        <p className="value">Refined?</p>
        <p className="value">Next Bottleneck?</p>
      </motion.div>

      {/* Aesthetic Rigor */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="bento-item aesthetic"
      >
        <h2>Aesthetic</h2>
        <p className="label">Rigorous Luxury</p>
        <p className="value">Geist • Inter</p>
        <p className="value">Framer Motion</p>
        <small>Absence of Unnecessary</small>
      </motion.div>

      {/* Merchant Philosophy */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="bento-item philosophy"
      >
        <h2>Philosophy</h2>
        <p className="label">Hard Capital</p>
        <p className="value">Process • Know • Execute</p>
        <p className="value">Signal Over Noise</p>
        <small>Ghost in the Machine</small>
      </motion.div>

      {/* Footer - Redaction Protocol */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.0 }}
        className="bento-item footer full-width"
      >
        <div className="redaction-bar"></div>
        <p className="redacted">
          [REDACTED] - Treasury allocation strategies<br/>
          [REDACTED] - X API negotiation tactics<br/>
          [REDACTED] - Merchant-General evolution protocols
        </p>
        <small>The black bar reminds: you are looking at a machine with secrets.</small>
      </motion.div>
    </motion.div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BentoGrid />
  </React.StrictMode>
);
