import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan, 
  BarChart, 
  Database, 
  Settings, 
  Upload, 
  ShieldAlert, 
  Activity,
  User,
  CheckCircle,
  AlertOctagon,
  Radar
} from 'lucide-react';
import './App.css';

// --- Sub-components ---

const StatCard = ({ label, value, color, icon: Icon }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="card"
    style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ color: 'var(--text-dim)', fontSize: '12px', fontWeight: '600', letterSpacing: '1px' }}>{label}</div>
      {Icon && <Icon size={18} color={color || 'var(--primary)'} style={{ opacity: 0.6 }} />}
    </div>
    <div style={{ fontSize: '28px', fontWeight: '800', color: color || 'var(--text-main)', fontFamily: 'Outfit' }}>{value}</div>
  </motion.div>
);

const ArchiveView = () => {
  const history = [
    { id: 'SCN-8821', date: '2026-03-24 14:20', type: 'Container', status: 'CLEAR', risk: 12 },
    { id: 'SCN-8822', date: '2026-03-24 15:05', type: 'Pallet', status: 'FLAGGED', risk: 64 },
    { id: 'SCN-8823', date: '2026-03-24 16:45', type: 'Container', status: 'CRITICAL', risk: 92 },
    { id: 'SCN-8824', date: '2026-03-25 09:12', type: 'Crate', status: 'CLEAR', risk: 0.4 },
    { id: 'SCN-8825', date: '2026-03-25 10:30', type: 'Container', status: 'CLEAR', risk: 5 },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontFamily: 'Outfit', fontSize: '24px' }}>Scan Archive</h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text" 
              placeholder="Search by ID or Date..." 
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-light)', padding: '10px 16px', borderRadius: '8px', color: '#fff', width: '280px' }}
            />
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>FILTER</button>
          </div>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)', color: 'var(--text-dim)', fontSize: '12px' }}>
              <th style={{ padding: '16px' }}>SCAN_ID</th>
              <th style={{ padding: '16px' }}>TIMESTAMP</th>
              <th style={{ padding: '16px' }}>CARGO_TYPE</th>
              <th style={{ padding: '16px' }}>RISK_INDEX</th>
              <th style={{ padding: '16px' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {history.map(item => (
              <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', fontSize: '14px', transition: 'var(--transition)' }} className="table-row-hover">
                <td style={{ padding: '20px', fontWeight: '700', color: 'var(--primary)' }}>{item.id}</td>
                <td style={{ padding: '20px', color: 'var(--text-dim)' }}>{item.date}</td>
                <td style={{ padding: '20px' }}>{item.type}</td>
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ height: '4px', width: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                      <div style={{ height: '100%', width: `${item.risk}%`, background: item.risk > 70 ? 'var(--danger)' : 'var(--primary)', borderRadius: '2px' }}></div>
                    </div>
                    {item.risk}%
                  </div>
                </td>
                <td style={{ padding: '20px' }}>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '6px', 
                    fontSize: '11px', 
                    fontWeight: '800', 
                    background: item.status === 'CLEAR' ? 'rgba(16, 185, 129, 0.1)' : item.status === 'FLAGGED' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: item.status === 'CLEAR' ? 'var(--secondary)' : item.status === 'FLAGGED' ? 'var(--accent)' : 'var(--danger)'
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

const AnalyticsView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="dashboard-grid">
    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '24px' }}>
      <StatCard label="MONTHLY_SCANS" value="1,284" icon={Scan} />
      <StatCard label="THREATS_DETECTED" value="42" color="var(--danger)" icon={ShieldAlert} />
      <StatCard label="AVG_CONFIDENCE" value="98.4%" color="var(--secondary)" icon={Activity} />
      <StatCard label="SYSTEM_UPTIME" value="99.98%" icon={Database} />
    </div>
    
    <div className="card">
      <h3 style={{ fontSize: '14px', marginBottom: '24px', letterSpacing: '1px' }}>THREAT_DISTRIBUTION</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {[
          { label: 'Organic Matter', value: 45, color: '#10b981' },
          { label: 'Metallic Dense', value: 30, color: '#3b82f6' },
          { label: 'Shielded Electronics', value: 15, color: '#f59e0b' },
          { label: 'Biohazard', value: 10, color: '#ef4444' },
        ].map(item => (
          <div key={item.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
              <span>{item.label}</span>
              <span style={{ fontWeight: '800' }}>{item.value}%</span>
            </div>
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${item.value}%` }} style={{ height: '100%', background: item.color, borderRadius: '4px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="card">
      <h3 style={{ fontSize: '14px', marginBottom: '24px', letterSpacing: '1px' }}>REGIONAL_ALERT_LEVELS</h3>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
        <div style={{ position: 'relative', width: '150px', height: '150px' }}>
          <svg viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
            <motion.circle 
              initial={{ strokeDasharray: '0 100' }}
              animate={{ strokeDasharray: '75 100' }}
              cx="18" cy="18" r="16" fill="none" stroke="var(--primary)" strokeWidth="3" 
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800' }}>75%</div>
            <div style={{ fontSize: '10px', color: 'var(--text-dim)' }}>GLOBAL_AVG</div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const ProtocolView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="dashboard-grid">
    <div className="card" style={{ gridColumn: 'span 2' }}>
      <h2 style={{ fontFamily: 'Outfit', fontSize: '24px', marginBottom: '32px' }}>System Configuration</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div>
          <h3 style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '16px', textTransform: 'uppercase' }}>AI ENGINE SETTINGS</h3>
          <div className="nav-item active" style={{ justifyContent: 'space-between', marginBottom: '12px' }}>
            <span>Model V2.4 (Production)</span>
            <div style={{ background: 'var(--secondary)', width: '10px', height: '100%', position: 'absolute', left: 0 }}></div>
            <span style={{ fontSize: '10px', opacity: 0.6 }}>ACTIVE</span>
          </div>
          <div className="nav-item" style={{ justifyContent: 'space-between' }}>
            <span>Model V2.5-Beta (Neural)</span>
            <span style={{ fontSize: '10px', opacity: 0.6 }}>UPGRADE_READY</span>
          </div>
        </div>
        
        <div>
          <h3 style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '16px', textTransform: 'uppercase' }}>NETWORK PROTOCOLS</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <span>Satellite Link</span>
              <span style={{ color: 'var(--secondary)' }}>ENCRYPTED</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <span>Quantum Tunneling</span>
              <span style={{ color: 'var(--primary)' }}>STABLE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div className="card" style={{ border: '1px solid var(--danger)' }}>
      <h3 style={{ fontSize: '12px', color: 'var(--danger)', marginBottom: '12px' }}>EMERGENCY OVERRIDE</h3>
      <p style={{ fontSize: '13px', color: 'var(--text-dim)', marginBottom: '20px' }}>Caution: Overriding protocols will bypass AI verification. Authorization required.</p>
      <button className="btn-action danger">DEACTIVATE_SECURITY_WALL</button>
    </div>
  </motion.div>
);

function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [image, setImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [risk, setRisk] = useState(0);
  const [anomaly, setAnomaly] = useState(0);
  const [detections, setDetections] = useState([]);
  const [phase, setPhase] = useState('Standby');
  
  const fileInputRef = useRef(null);

  const startScan = () => {
    setScanning(true);
    setRisk(0);
    setAnomaly(0);
    setDetections([]);
    setPhase('INITIALIZING_QUANTUM_SCAN...');

    setTimeout(() => {
      setPhase('ANALYZING_MOLECULAR_DENSITY...');
      setAnomaly(68);
    }, 1500);

    setTimeout(() => {
      setPhase('TIER_1_AI_DETECTION...');
    }, 3000);
    
    setTimeout(() => {
      setScanning(false);
      setPhase('ANALYSIS_COMPLETE');
      const finalRisk = Math.floor(Math.random() * 40) + 60; 
      setRisk(finalRisk);
      setDetections([{ label: 'CONCEALED_HAZARD', conf: 94.2, id: 1 }]);
    }, 5000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        startScan();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-section" style={{ cursor: 'pointer' }} onClick={() => window.location.reload()}>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="logo-icon"
          >
            <Radar size={24} color="#fff" />
          </motion.div>
          <h1>CARGO AI</h1>
        </div>
        
        <nav style={{ flex: 1 }}>
          {[
            { id: 'scan', label: 'Monitor', icon: Scan },
            { id: 'data', label: 'Archive', icon: Database },
            { id: 'stats', label: 'Analytics', icon: BarChart },
            { id: 'settings', label: 'Protocol', icon: Settings },
          ].map(item => (
            <div 
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="card" style={{ padding: '20px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <div className="status-indicator online"></div>
            <span style={{ fontSize: '11px', color: 'var(--text-highlight)', fontWeight: '700' }}>ENCRYPTED_LINK</span>
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-dim)' }}>
            Node: XC-99 | Port: 443
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          {activeTab === 'scan' && (
            <motion.div 
              key="scan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <section className="hero-section">
                <div className="hero-content">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 style={{ maxWidth: '600px' }}>Precision Intelligence for Global Security</h2>
                    <p style={{ color: 'var(--text-dim)', fontSize: '18px', maxWidth: '500px', marginBottom: '32px' }}>
                      Advanced AI-powered cargo scanning with real-time anomaly detection and threat assessment.
                    </p>
                    
                    {!image && (
                      <button className="btn-primary" onClick={() => fileInputRef.current.click()}>
                        START NEW SESSION
                      </button>
                    )}
                  </motion.div>

                  <div className="hero-stats">
                    <div className="hero-stat-item">
                      <span className="hero-stat-value">14.2K</span>
                      <span className="hero-stat-label">Scans Processed</span>
                    </div>
                    <div className="hero-stat-item">
                      <span className="hero-stat-value">0.02%</span>
                      <span className="hero-stat-label">False Positive Rate</span>
                    </div>
                    <div className="hero-stat-item">
                      <span className="hero-stat-value">100%</span>
                      <span className="hero-stat-label">Stock Authenticated</span>
                    </div>
                  </div>
                </div>
              </section>

              <div className="dashboard-grid">
                {/* Main Monitor */}
                <section className="scanner-section">
                  <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                    <div style={{ padding: '20px 28px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '1px', color: 'var(--text-dim)' }}>LIVE_FEED_01</div>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ fontSize: '11px', color: 'var(--text-highlight)' }}>● REC</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{phase}</div>
                      </div>
                    </div>

                    <div className="viewport-container" style={{ margin: '20px' }}>
                      <div className="viewport-bg"></div>
                      <div className="viewport-content">
                        {!image ? (
                          <div style={{ textAlign: 'center' }}>
                            <Upload size={48} color="var(--primary)" style={{ marginBottom: '20px', opacity: 0.5 }} />
                            <div style={{ color: 'var(--text-dim)', fontSize: '14px' }}>WAITING_FOR_DATA_STREAM</div>
                            <input ref={fileInputRef} type="file" hidden onChange={handleFileUpload} />
                          </div>
                        ) : (
                          <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={image} className="scan-image" alt="Cargo" />
                            
                            <AnimatePresence>
                              {scanning && (
                                <motion.div 
                                  className="scan-beam"
                                  initial={{ left: '-10% '}}
                                  animate={{ left: '110%' }}
                                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                />
                              )}
                            </AnimatePresence>

                            {detections.map(det => (
                              <motion.div 
                                key={det.id}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="detection-box"
                                style={{ position: 'absolute', top: '35%', left: '25%', width: '150px', height: '120px', border: '2px solid var(--danger)', boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)' }}
                              >
                                <div style={{ position: 'absolute', top: '-28px', left: '-2px', background: 'var(--danger)', color: '#fff', padding: '4px 12px', fontSize: '11px', fontWeight: '900', fontFamily: 'Outfit' }}>
                                  {det.label} | {det.conf}%
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Side Intelligence */}
                <aside className="analysis-panel" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '24px', letterSpacing: '2px' }}>THREAT_PROBABILITY</h3>
                    <div className="risk-ring">
                      <div style={{ position: 'absolute', inset: '0', borderRadius: '50%', border: '4px solid', borderColor: risk > 70 ? 'var(--danger)' : 'var(--primary)', opacity: 0.2 }}></div>
                      <div className="risk-value" style={{ color: risk > 70 ? 'var(--danger)' : 'var(--text-main)' }}>{risk}%</div>
                    </div>
                    <div style={{ marginTop: '24px', fontSize: '16px', fontWeight: '800', color: risk > 70 ? 'var(--danger)' : risk > 0 ? 'var(--secondary)' : 'var(--text-dim)' }}>
                      {risk > 70 ? 'CRITICAL_SECURITY_ALERT' : risk > 0 ? 'CLEARANCE_PENDING' : 'IDLE'}
                    </div>
                  </div>

                  <div className="card">
                    <h3 style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '20px', letterSpacing: '1px' }}>ANOMALY_INDEX</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Activity size={20} color="var(--primary)" />
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700' }}>Pattern Deviation</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Structural Integrity</div>
                      </div>
                      <div style={{ marginLeft: 'auto', fontSize: '18px', fontWeight: '900', color: 'var(--primary)' }}>{anomaly}%</div>
                    </div>
                    <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                      <motion.div animate={{ width: `${anomaly}%` }} style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }} />
                    </div>
                  </div>

                  <div className="card" style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '20px', letterSpacing: '1px' }}>SECURITY_PROTOCOL</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <button className="btn-action success">
                        <CheckCircle size={18} /> AUTHORIZE_PASSAGE
                      </button>
                      <button className="btn-action danger">
                        <AlertOctagon size={18} /> INITIATE_LOCKDOWN
                      </button>
                    </div>
                    
                    <div style={{ marginTop: '32px', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
                      <div style={{ fontSize: '10px', color: 'var(--text-dim)', marginBottom: '12px', letterSpacing: '1px' }}>CONSOLE_LOG</div>
                      <div style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text-highlight)', opacity: 0.8, lineHeight: '1.6' }}>
                        &gt; LINK_ESTABLISHED<br />
                        &gt; BUFFER_CLEAR<br />
                        &gt; AI_MODEL_V2.4_READY
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </motion.div>
          )}

          {activeTab === 'data' && (
            <motion.div 
              key="data"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{ padding: '40px 80px' }}
            >
              <ArchiveView />
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div 
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{ padding: '40px 80px' }}
            >
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontFamily: 'Outfit', fontSize: '32px', marginBottom: '8px' }}>Security Analytics</h2>
                <p style={{ color: 'var(--text-dim)' }}>Global threat intelligence and system performance metrics.</p>
              </div>
              <AnalyticsView />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{ padding: '40px 80px' }}
            >
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontFamily: 'Outfit', fontSize: '32px', marginBottom: '8px' }}>System Protocol</h2>
                <p style={{ color: 'var(--text-dim)' }}>Configure AI models, security thresholds, and network nodes.</p>
              </div>
              <ProtocolView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
