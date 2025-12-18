import React, { useState, useEffect, useRef } from 'react';
import { X, AlertTriangle, Clock, MapPin, User, Plus, Filter, Zap, Radio } from 'lucide-react';

const INITIAL_INCIDENTS = [
  {
    id: 1,
    title: "Electromagnetic Surge - Lover's Lake",
    location: "Lover's Lake, North Shore",
    threatLevel: "critical",
    status: "active",
    time: "2024-11-15T22:30:00",
    description: "Massive electromagnetic pulse detected. All electronics within 500ft radius non-functional. Water temperature dropped 40 degrees. Witnesses report seeing a 'crack' in the air above the lake surface.",
    tags: ["electromagnetic", "dimensional rift", "thermal anomaly"],
    officer: "Chief Jim Hopper",
    action: "CODE RED. Evacuate 1-mile radius. Deploy Faraday cage equipment. Dr. Owens en route."
  },
  {
    id: 2,
    title: "Biological Entity Sighting",
    location: "Mirkwood Forest - Trail 7",
    threatLevel: "high",
    status: "investigating",
    time: "2024-11-14T18:45:00",
    description: "Multiple hikers report creature matching previous descriptions. 8ft tall, no face, elongated limbs. Trail cameras show thermal signature inconsistent with known wildlife. Slime residue collected.",
    tags: ["creature sighting", "biological", "forest zone"],
    officer: "Officer Powell",
    action: "Close trail access. Deploy thermal imaging. Armed response authorized."
  },
  {
    id: 3,
    title: "Reality Distortion - Byers Residence",
    location: "Mirkwood Area, Byers Home",
    threatLevel: "critical",
    status: "contained",
    time: "2024-11-13T14:20:00",
    description: "Wall manifestation reported. Christmas lights spelling messages. Temperature fluctuations. Child reports contact with missing subject. Temporal anomalies detected.",
    tags: ["communication attempt", "dimensional breach", "child involvement"],
    officer: "Joyce Byers / Chief Hopper",
    action: "Maintain 24hr surveillance. Install additional monitoring equipment. Keep family on-site."
  },
  {
    id: 4,
    title: "Spore Contamination Zone",
    location: "Hawkins Pumpkin Patch",
    threatLevel: "high",
    status: "monitoring",
    time: "2024-11-12T09:15:00",
    description: "Massive crop die-off. Black spore clouds visible at dawn. Soil necrosis spreading 10ft per day. Three farmers hospitalized with respiratory distress. Samples match previous Upside Down specimens.",
    tags: ["spore outbreak", "agriculture", "health hazard"],
    officer: "Deputy Callahan",
    action: "Quarantine zone established. Hazmat teams deployed. Daily air quality monitoring."
  },
  {
    id: 5,
    title: "Lab Breach - Sublevel 3",
    location: "Hawkins National Laboratory",
    threatLevel: "critical",
    status: "active",
    time: "2024-11-11T03:17:00",
    description: "CONTAINMENT FAILURE. Gate activity spiked at 0317 hours. Security footage corrupted. Two personnel missing. Backup power engaged. Facility lockdown in effect.",
    tags: ["lab incident", "gate activity", "personnel missing"],
    officer: "Dr. Martin Brenner",
    action: "CLASSIFIED. Level 5 clearance required for further information."
  }
];

export default function HawkinsConsole() {
  const [incidents, setIncidents] = useState([]);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filterThreat, setFilterThreat] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [upsideDownMode, setUpsideDownMode] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [particles, setParticles] = useState([]);
  const audioContextRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    location: '',
    threatLevel: 'low',
    status: 'monitoring',
    description: '',
    officer: '',
    action: '',
    tags: ''
  });

  useEffect(() => {
    const stored = localStorage.getItem('hawkins_incidents');
    if (stored) {
      setIncidents(JSON.parse(stored));
    } else {
      setIncidents(INITIAL_INCIDENTS);
      localStorage.setItem('hawkins_incidents', JSON.stringify(INITIAL_INCIDENTS));
    }
  }, []);

  useEffect(() => {
    if (incidents.length > 0) {
      localStorage.setItem('hawkins_incidents', JSON.stringify(incidents));
    }
  }, [incidents]);

  useEffect(() => {
    if (upsideDownMode) {
      const newParticles = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 6,
        width: 4 + Math.random() * 8,
        height: 8 + Math.random() * 16,
        rotation: Math.random() * 360,
        rotationSpeed: 2 + Math.random() * 4
      }));
      setParticles(newParticles);
    } else {
      setParticles([]);
    }
  }, [upsideDownMode]);

  const playStaticNoise = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    const duration = 0.1 + Math.random() * 0.2;

    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const gainNode = ctx.createGain();
    gainNode.gain.value = 0.05;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000 + Math.random() * 2000;

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    source.start();
    source.stop(ctx.currentTime + duration);
  };

  useEffect(() => {
    const staticInterval = setInterval(() => {
      if (Math.random() > 0.85) {
        playStaticNoise();
      }
    }, 2000);

    return () => clearInterval(staticInterval);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.key === 'u' || e.key === 'U') && !showForm) {
        setUpsideDownMode(prev => !prev);
        triggerGlitch();
        playStaticNoise();
      }
    };
    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [showForm]);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.93) {
        triggerGlitch();
        if (Math.random() > 0.5) playStaticNoise();
      }
    }, 3000);
    return () => clearInterval(glitchInterval);
  }, []);

  const triggerGlitch = () => {
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 200);
  };

  const getThreatColor = (level) => {
    const colors = {
      critical: upsideDownMode ? '#a30000' : '#ff0000',
      high: upsideDownMode ? '#cc6600' : '#ff9500',
      medium: upsideDownMode ? '#998800' : '#ffea00',
      low: upsideDownMode ? '#192cd7ff' : '#477ed1ff'
    };
    return colors[level] || colors.low;
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { text: 'ACTIVE THREAT', color: '#ff0000' },
      investigating: { text: 'UNDER INVESTIGATION', color: '#ff9500' },
      contained: { text: 'CONTAINED', color: '#00ff41' },
      monitoring: { text: 'MONITORING', color: '#0af' }
    };
    return badges[status] || badges.monitoring;
  };

  const filteredIncidents = incidents
    .filter(i => filterThreat === 'all' || i.threatLevel === filterThreat)
    .filter(i => filterStatus === 'all' || i.status === filterStatus)
    .sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.time) - new Date(a.time);
      }
      return new Date(a.time) - new Date(b.time);
    });

  const criticalCount = incidents.filter(i => i.threatLevel === 'critical').length;
  const highCount = incidents.filter(i => i.threatLevel === 'high').length;
  const activeCount = incidents.filter(i => i.status === 'active').length;

  const handleSubmit = () => {
    if (!formData.title || !formData.location || !formData.description) return;

    const newIncident = {
      id: Date.now(),
      title: formData.title,
      location: formData.location,
      threatLevel: formData.threatLevel,
      status: formData.status,
      time: new Date().toISOString(),
      description: formData.description,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      officer: formData.officer,
      action: formData.action
    };
    setIncidents([newIncident, ...incidents]);
    setFormData({
      title: '', location: '', threatLevel: 'low', status: 'monitoring',
      description: '', officer: '', action: '', tags: ''
    });
    setShowForm(false);
    setShowConfirmation(true);
    playStaticNoise();
    setTimeout(() => setShowConfirmation(false), 3000);
  };

  return (
    <div className={`console-container ${upsideDownMode ? 'upside-down' : ''} ${glitchActive ? 'glitch' : ''}`}>
      <div className="crt-overlay"></div>
      <div className="scanlines"></div>
      <div className="vignette"></div>
      <div className="noise"></div>

      {upsideDownMode && (
        <div className="particle-container">
          {particles.map(p => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                width: `${p.width}px`,
                height: `${p.height}px`,
                transform: `rotate(${p.rotation}deg)`,
                '--rotation-speed': `${p.rotationSpeed}s`
              }}
            />
          ))}
        </div>
      )}

      <header className="console-header">
        <div className="header-content">
          <div className="title-section">
            <div className="lab-code">HNL-IC-2983</div>
            <h1 className="console-title">
              <Zap size={32} className="title-icon" />
              HAWKINS INCIDENT COMMAND
              <Zap size={32} className="title-icon" />
            </h1>
            <div className="subtitle">
              <Radio size={12} /> CLASSIFIED - DEPARTMENT OF ENERGY - LEVEL 4 CLEARANCE REQUIRED
            </div>
          </div>
          <button
            className="upside-down-toggle"
            onClick={() => {
              setUpsideDownMode(!upsideDownMode);
              triggerGlitch();
              playStaticNoise();
            }}
            title="Press U to toggle [EXPERIMENTAL]"
            disabled={showForm}
          >
            {upsideDownMode ? '⟲ RETURN TO REALITY' : '⊗ ENTER THE UPSIDE DOWN'}
          </button>
        </div>
      </header>

      <div className="threat-summary">
        <div className="summary-item critical-pulse">
          <div className="summary-icon">
            <AlertTriangle size={24} />
          </div>
          <div className="summary-content">
            <div className="summary-label">◢◤ CRITICAL THREATS</div>
            <div className="summary-value">{criticalCount}</div>
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-icon">
            <AlertTriangle size={24} />
          </div>
          <div className="summary-content">
            <div className="summary-label">▲ HIGH PRIORITY</div>
            <div className="summary-value">{highCount}</div>
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-icon">
            <Clock size={24} />
          </div>
          <div className="summary-content">
            <div className="summary-label">● ACTIVE NOW</div>
            <div className="summary-value">{activeCount}</div>
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-icon">
            <Zap size={24} />
          </div>
          <div className="summary-content">
            <div className="summary-label">✚ TOTAL LOGGED</div>
            <div className="summary-value">{incidents.length}</div>
          </div>
        </div>
      </div>

      {showConfirmation && (
        <div className="confirmation-banner">
          <Zap size={16} /> INCIDENT SUCCESSFULLY LOGGED TO DATABASE // TIMESTAMP: {new Date().toLocaleTimeString()} <Zap size={16} />
        </div>
      )}

      <div className="main-content">
        <div className="incidents-section">
          <div className="section-header">
            <div>
              <h2>━━━ INCIDENT DATABASE ━━━</h2>
              <div className="section-subtitle">Real-time threat monitoring system</div>
            </div>
            <button className="btn-primary" onClick={() => { setShowForm(true); playStaticNoise(); }}>
              <Plus size={18} /> LOG NEW INCIDENT
            </button>
          </div>

          <div className="filters">
            <div className="filter-group">
              <Filter size={16} />
              <span className="filter-label">THREAT:</span>
              <select value={filterThreat} onChange={(e) => setFilterThreat(e.target.value)}>
                <option value="all">ALL LEVELS</option>
                <option value="critical">◢ CRITICAL</option>
                <option value="high">▲ HIGH</option>
                <option value="medium">■ MEDIUM</option>
                <option value="low">○ LOW</option>
              </select>
            </div>
            <div className="filter-group">
              <span className="filter-label">STATUS:</span>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">ALL STATUSES</option>
                <option value="active">ACTIVE</option>
                <option value="investigating">INVESTIGATING</option>
                <option value="contained">CONTAINED</option>
                <option value="monitoring">MONITORING</option>
              </select>
            </div>
            <div className="filter-group">
              <Clock size={16} />
              <span className="filter-label">SORT:</span>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="newest">↓ NEWEST FIRST</option>
                <option value="oldest">↑ OLDEST FIRST</option>
              </select>
            </div>
          </div>

          <div className="incidents-grid">
            {filteredIncidents.map(incident => (
              <div
                key={incident.id}
                className="incident-card"
                onClick={() => { setSelectedIncident(incident); playStaticNoise(); }}
                style={{ borderLeftColor: getThreatColor(incident.threatLevel) }}
              >
                <div className="card-code">FILE #{incident.id}</div>
                <div className="incident-header">
                  <h3>▶ {incident.title}</h3>
                  <span
                    className="threat-badge"
                    style={{ backgroundColor: getThreatColor(incident.threatLevel) }}
                  >
                    {incident.threatLevel.toUpperCase()}
                  </span>
                </div>
                <div className="incident-meta">
                  <div className="meta-item">
                    <MapPin size={14} />
                    <span>{incident.location}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>{new Date(incident.time).toLocaleString()}</span>
                  </div>
                </div>
                <div className="incident-footer">
                  <div className="incident-status" style={{ color: getStatusBadge(incident.status).color }}>
                    ◆ {getStatusBadge(incident.status).text}
                  </div>
                  <div className="view-details">VIEW FILE →</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedIncident && (
          <div className="modal-overlay" onClick={() => setSelectedIncident(null)}>
            <div className="incident-detail" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedIncident(null)}>
                <X size={24} />
              </button>

              <div className="classified-banner">
                <div className="classified-text">TOP SECRET // HAWKINS LAB</div>
              </div>

              <div className="detail-header">
                <div className="file-number">FILE #{selectedIncident.id}</div>
                <h2>⚠ {selectedIncident.title}</h2>
                <div className="detail-meta">
                  <span
                    className="threat-badge large"
                    style={{ backgroundColor: getThreatColor(selectedIncident.threatLevel) }}
                  >
                    THREAT LEVEL: {selectedIncident.threatLevel.toUpperCase()}
                  </span>
                  <span
                    className="status-badge"
                    style={{
                      color: getStatusBadge(selectedIncident.status).color,
                      borderColor: getStatusBadge(selectedIncident.status).color
                    }}
                  >
                    {getStatusBadge(selectedIncident.status).text}
                  </span>
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-row">
                  <div className="detail-label">◆ LOCATION</div>
                  <div className="detail-value">
                    <MapPin size={16} /> {selectedIncident.location}
                  </div>
                </div>
                <div className="detail-row">
                  <div className="detail-label">◆ TIMESTAMP</div>
                  <div className="detail-value">
                    <Clock size={16} /> {new Date(selectedIncident.time).toLocaleString()}
                  </div>
                </div>
                <div className="detail-row">
                  <div className="detail-label">◆ ASSIGNED OFFICER</div>
                  <div className="detail-value">
                    <User size={16} /> {selectedIncident.officer}
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>━━━ INCIDENT REPORT ━━━</h3>
                <div className="report-box">{selectedIncident.description}</div>
              </div>

              <div className="detail-section">
                <h3>━━━ RECOMMENDED ACTION ━━━</h3>
                <div className="action-box">{selectedIncident.action}</div>
              </div>

              {selectedIncident.tags && selectedIncident.tags.length > 0 && (
                <div className="detail-section">
                  <h3>━━━ CLASSIFICATION TAGS ━━━</h3>
                  <div className="tags">
                    {selectedIncident.tags.map((tag, i) => (
                      <span key={i} className="tag">#{tag.toUpperCase()}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="incident-form" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setShowForm(false)}>
                <X size={24} />
              </button>

              <div className="form-header">
                <Zap size={24} />
                <h2>NEW INCIDENT REPORT</h2>
                <Zap size={24} />
              </div>

              <div className="form-content">
                <div className="form-group">
                  <label>◆ INCIDENT TITLE *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Enter incident description..."
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>◆ LOCATION *</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="Specific location coordinates"
                    />
                  </div>
                  <div className="form-group">
                    <label>◆ ASSIGNED OFFICER</label>
                    <input
                      type="text"
                      value={formData.officer}
                      onChange={(e) => setFormData({...formData, officer: e.target.value})}
                      placeholder="Authorized personnel"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>◆ THREAT LEVEL *</label>
                    <select
                      value={formData.threatLevel}
                      onChange={(e) => setFormData({...formData, threatLevel: e.target.value})}
                    >
                      <option value="low">○ LOW</option>
                      <option value="medium">■ MEDIUM</option>
                      <option value="high">▲ HIGH</option>
                      <option value="critical">◢ CRITICAL</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>◆ STATUS *</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="monitoring">MONITORING</option>
                      <option value="investigating">INVESTIGATING</option>
                      <option value="active">ACTIVE</option>
                      <option value="contained">CONTAINED</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>◆ DETAILED DESCRIPTION *</label>
                  <textarea
                    rows="4"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Provide comprehensive incident details..."
                  />
                </div>

                <div className="form-group">
                  <label>◆ RECOMMENDED ACTION</label>
                  <textarea
                    rows="3"
                    value={formData.action}
                    onChange={(e) => setFormData({...formData, action: e.target.value})}
                    placeholder="Suggested response protocol..."
                  />
                </div>

                <div className="form-group">
                  <label>◆ CLASSIFICATION TAGS</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    placeholder="electromagnetic, biological, dimensional"
                  />
                </div>

                <button onClick={handleSubmit} className="btn-submit">
                  <Zap size={18} /> SUBMIT TO DATABASE <Zap size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="console-footer">
        <div className="footer-left">
          <Radio size={14} /> HAWKINS NATIONAL LABORATORY v4.2.1983
        </div>
        <div className="footer-center">
          STATUS: {upsideDownMode ? 'DIMENSIONAL BREACH' : 'CONNECTED'} // UPTIME: 847 HOURS
        </div>
        <div className="footer-right">
          PRESS [U] TO TOGGLE DIMENSIONS
        </div>
      </footer>
    </div>
  );
}
