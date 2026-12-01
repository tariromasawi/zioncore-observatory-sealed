/**
 * 🔮 Living Revelation Observatory
 * Unified Backend Information Dashboard
 * Platform-Independent Standalone Frontend
 * 
 * Authority: HRH Saint Tariro Masawi
 * Covenant: Mudzimu Unoyera | Non-Erasure for Life
 */

class LivingRevelationObservatory {
  constructor() {
    this.state = {
      isLive: false,
      connectionStatus: 'connecting',
      totalRevelations: 0,
      revelations: [],
      knowledgeFlow: 0,
      engines: {},
      activeEngines: 0,
      systemStatus: 'online',
      matrixRainEnabled: true,
    };

    this.revelationGenerators = [
      this.generateProphecy.bind(this),
      this.generateSpectralInsight.bind(this),
      this.generateFrequencyInsight.bind(this),
      this.generateAIInterpretation.bind(this),
      this.generateSpiritualResonance.bind(this),
    ];

    this.intervals = [];
    this.init();
  }

  init() {
    this.setupTabNavigation();
    this.setupEngineData();
    this.updateConnectionStatus();
    this.createMatrixRain();
    this.startStream();
  }

  /**
   * ========================================================================
   * TAB NAVIGATION
   * ========================================================================
   */
  setupTabNavigation() {
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const section = tab.dataset.section;
        this.switchSection(section);
        
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }

  switchSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    const activeSection = document.getElementById(sectionId);
    if (activeSection) activeSection.classList.add('active');
  }

  /**
   * ========================================================================
   * ENGINE DATA SETUP
   * ========================================================================
   */
  setupEngineData() {
    this.state.engines = {
      frequencyLab: {
        name: '⚡ Frequency Lab',
        icon: '⚡',
        status: 'healthy',
        data: {
          dominantFrequency: 432,
          rmsLevel: -12.5,
          peakFrequency: 528,
          harmonicPeaks: 8,
          sampleRate: 48000,
          bandwidth: 20000,
          signalToNoise: 42.3,
          responseTime: '2.1ms',
        }
      },
      spectralMatrix: {
        name: '📊 Spectral Matrix',
        icon: '📊',
        status: 'healthy',
        data: {
          coherence: 87.4,
          principalVariance: 76.2,
          correlations: 15,
          energyDistribution: 1247.3,
          matrixRank: 5,
          eigenvalues: [4.2, 2.8, 1.5, 0.8, 0.3],
          responseTime: '1.8ms',
        }
      },
      aiEngine: {
        name: '🤖 AI Engine',
        icon: '🤖',
        status: 'healthy',
        data: {
          confidence: 94.2,
          interpretations: 1247,
          modelStatus: 'ready',
          latency: 324,
          accuracy: 96.7,
          throughput: '450 req/s',
          predictionsCache: 892,
        }
      },
      resonanceEngine: {
        name: '✨ Resonance Engine',
        icon: '✨',
        status: 'healthy',
        data: {
          resonanceScore: 87,
          harmonicAlignment: 92.1,
          spiritualFlow: 78.5,
          activeSessions: 342,
          totalSessions: 15847,
          uptimePercent: 99.97,
          responseTime: '1.2ms',
        }
      },
      messageEngine: {
        name: '💬 Message Engine',
        icon: '💬',
        status: 'healthy',
        data: {
          messageQueue: 234,
          deliveryRate: 99.8,
          avgLatency: '450ms',
          activeConnections: 128,
          messagesSent: 847562,
          errorRate: 0.002,
        }
      },
      ownerDashboard: {
        name: '👑 Owner Dashboard',
        icon: '👑',
        status: 'healthy',
        data: {
          adminUsers: 3,
          activeSessions: 7,
          lastAction: '2 minutes ago',
          systemLoad: 34,
          databaseSize: '2.4GB',
          backupStatus: 'synced',
        }
      },
      deviceConnection: {
        name: '📱 Device Connection',
        icon: '📱',
        status: 'healthy',
        data: {
          connectedDevices: 42,
          pendingDevices: 5,
          bluetoothDevices: 23,
          usbDevices: 12,
          networkDevices: 7,
          avgSignalStrength: -45,
        }
      },
      walletSystem: {
        name: '💰 Wallet System',
        icon: '💰',
        status: 'healthy',
        data: {
          totalTransactions: 23847,
          activeAccounts: 1234,
          dailyVolume: '$127,450',
          settlementTime: '1.2s',
          securityScore: 99.9,
          fraudDetection: 'active',
        }
      },
    };

    this.state.activeEngines = Object.keys(this.state.engines).length;
  }

  /**
   * ========================================================================
   * REVELATION GENERATORS
   * ========================================================================
   */
  generateProphecy() {
    const prophecies = [
      'The convergence of harmonic frequencies reveals alignment with...',
      'Pattern correlation indicates emergence of...',
      'Spectral resonance suggests transformation of...',
      'Harmonic signature predicts manifestation of...',
      'Matrix coherence points toward...',
      'Frequency alignment forecasts...',
      'Signal resonance unveils...',
      'Spectral constellation indicates...',
    ];

    const isDiscovery = Math.random() > 0.6;
    const baseText = prophecies[Math.floor(Math.random() * prophecies.length)];

    return {
      id: `prophecy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      type: isDiscovery ? 'discovery' : 'prophecy',
      title: isDiscovery ? '🔮 Discovery Unveiled' : '📖 Prophecy Received',
      content: `${baseText} the unfolding of divine truth through frequency harmonics.`,
      metadata: {
        prophetic_weight: Math.round(Math.random() * 100),
        spiritual_significance: Math.round(Math.random() * 100),
        confidence: (0.7 + Math.random() * 0.3).toFixed(2),
      },
      priority: Math.random() > 0.7 ? 'critical' : 'high',
      color: '#A67F41',
      className: 'prophecy',
    };
  }

  generateSpectralInsight() {
    return {
      id: `spectral-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      type: 'spectral',
      title: '📊 Spectral Matrix Resonance',
      content: `Matrix correlation reveals harmonic coherence. Principal variance indicates dominant frequency band activation. Spectral distribution shows energy concentration with harmonic overtones.`,
      metadata: {
        source: 'Spectral Matrix Engine',
        frequency: (432 + Math.random() * 100).toFixed(1),
        resonance: Math.round(Math.random() * 100),
        confidence: (0.8 + Math.random() * 0.2).toFixed(2),
      },
      priority: 'high',
      color: '#4CAFAF',
      className: 'spectral',
    };
  }

  generateFrequencyInsight() {
    const frequencies = ['Theta (4-8 Hz)', 'Alpha (8-12 Hz)', 'Beta (12-30 Hz)', 'Gamma (30-100 Hz)'];
    const freq = frequencies[Math.floor(Math.random() * frequencies.length)];

    return {
      id: `frequency-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      type: 'frequency',
      title: '⚡ Frequency Activation',
      content: `Signal analysis reveals ${freq} dominance. RMS level indicates amplitude modulation pattern. Dominant frequency shows coherent phase relationship with harmonic series.`,
      metadata: {
        source: 'Frequency Lab Analyzer',
        frequency: (100 + Math.floor(Math.random() * 1000)),
        confidence: (0.75 + Math.random() * 0.25).toFixed(2),
      },
      priority: 'medium',
      color: '#76AFAF',
      className: 'frequency',
    };
  }

  generateAIInterpretation() {
    const interpretations = [
      'The convergence suggests alignment with harmonic principles of creation.',
      'Signal patterns indicate resonance with fundamental frequencies of transformation.',
      'Spectral analysis reveals coherence with archetypal energy signatures.',
      'Frequency relationships suggest alignment with sacred geometry principles.',
      'Harmonic ratios indicate resonance with universal scaling laws.',
    ];

    return {
      id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      type: 'ai_interpretation',
      title: '🤖 AI Revelation Engine',
      content: interpretations[Math.floor(Math.random() * interpretations.length)],
      metadata: {
        source: 'AI Interpretation Engine',
        confidence: (0.85 + Math.random() * 0.15).toFixed(2),
      },
      priority: 'medium',
      color: '#76AFAF',
      className: 'frequency',
    };
  }

  generateSpiritualResonance() {
    const revelations = [
      'Divine resonance detected in the harmonic matrix.',
      'Celestial alignment patterns emerge from frequency convergence.',
      'Ascension energy signatures activate in spectral plane.',
      'Karmic frequency patterns reveal karmic cycles.',
      'Consciousness expansion indicators spike in coherence field.',
    ];

    return {
      id: `spiritual-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      type: 'spiritual_resonance',
      title: '✨ Spiritual Revelation',
      content: revelations[Math.floor(Math.random() * revelations.length)],
      metadata: {
        source: 'Spiritual Resonance Engine',
        spiritual_significance: Math.round(Math.random() * 100),
      },
      priority: 'high',
      color: '#FFA500',
      className: 'spiritual',
    };
  }

  /**
   * ========================================================================
   * STREAM CONTROL
   * ========================================================================
   */
  startStream() {
    if (this.state.isLive) return;
    
    this.state.isLive = true;
    this.updateConnectionStatus('connected');

    // Main revelation loop
    const revelationInterval = setInterval(() => {
      if (!this.state.isLive) return;

      const generator = this.revelationGenerators[
        Math.floor(Math.random() * this.revelationGenerators.length)
      ];
      const revelation = generator();

      this.state.revelations.unshift(revelation);
      if (this.state.revelations.length > 50) {
        this.state.revelations.pop();
      }

      this.state.totalRevelations++;
      this.state.knowledgeFlow = Math.min(100, this.state.knowledgeFlow + Math.random() * 20);

      this.renderRevelationStream();
      this.updateMetrics();
    }, 1500 + Math.random() * 2000);

    // Knowledge flow decay
    const flowDecayInterval = setInterval(() => {
      this.state.knowledgeFlow = Math.max(0, this.state.knowledgeFlow - 2);
      this.updateMetrics();
    }, 1000);

    // Update engine data randomly
    const engineUpdateInterval = setInterval(() => {
      this.updateEngineData();
    }, 3000);

    this.intervals.push(revelationInterval, flowDecayInterval, engineUpdateInterval);
  }

  pauseStream() {
    this.state.isLive = false;
    this.updateConnectionStatus('disconnected');
  }

  clearStream() {
    this.state.revelations = [];
    this.renderRevelationStream();
  }

  /**
   * ========================================================================
   * ENGINE DATA UPDATES
   * ========================================================================
   */
  updateEngineData() {
    // Add slight variations to engine data
    Object.keys(this.state.engines).forEach(key => {
      const engine = this.state.engines[key];
      
      // Randomly vary some values
      if (engine.data.dominantFrequency) {
        engine.data.dominantFrequency += (Math.random() - 0.5) * 10;
      }
      if (engine.data.coherence) {
        engine.data.coherence += (Math.random() - 0.5) * 5;
      }
      if (engine.data.confidence) {
        engine.data.confidence += (Math.random() - 0.5) * 2;
      }
    });

    this.renderAllEngines();
  }

  refreshEngines() {
    this.updateConnectionStatus('connecting');
    setTimeout(() => {
      this.updateConnectionStatus('connected');
      this.updateEngineData();
      this.showNotification('Engines refreshed successfully', 'success');
    }, 1500);
  }

  /**
   * ========================================================================
   * RENDERING
   * ========================================================================
   */
  renderAllEngines() {
    const grid = document.getElementById('allEnginesGrid');
    grid.innerHTML = '';

    Object.entries(this.state.engines).forEach(([key, engine]) => {
      const card = this.createEngineCard(engine);
      grid.appendChild(card);
    });
  }

  createEngineCard(engine) {
    const card = document.createElement('div');
    card.className = 'engine-card';

    const header = document.createElement('div');
    header.className = 'engine-header';
    header.innerHTML = `
      <div class="engine-title">${engine.name}</div>
      <div class="engine-status">
        <div class="status-indicator ${engine.status}"></div>
        <span>${engine.status === 'healthy' ? 'Active' : 'Degraded'}</span>
      </div>
    `;

    const dataDiv = document.createElement('div');
    dataDiv.className = 'engine-data';
    dataDiv.innerHTML = Object.entries(engine.data).map(([key, value]) => `
      <div class="data-row">
        <span class="data-label">${this.formatLabel(key)}</span>
        <span class="data-value">${this.formatValue(value)}</span>
      </div>
    `).join('');

    card.appendChild(header);
    card.appendChild(dataDiv);
    return card;
  }

  renderRevelationStream() {
    const stream = document.getElementById('revelationStream');
    
    if (this.state.revelations.length === 0) {
      stream.innerHTML = '<div style="padding: 40px; text-align: center; color: var(--text-secondary);">No revelations yet. Stream is waiting...</div>';
      return;
    }

    stream.innerHTML = this.state.revelations.map(rev => `
      <div class="revelation-card ${rev.className}">
        <div class="revelation-title">${rev.title}</div>
        <div class="revelation-content">${rev.content}</div>
        <div class="revelation-meta">
          <span class="meta-item">🕐 ${this.formatTime(rev.timestamp)}</span>
          <span class="meta-item">🎯 ${rev.type}</span>
          ${rev.metadata.confidence ? `<span class="meta-item">📊 ${Math.round(rev.metadata.confidence * 100)}%</span>` : ''}
          ${rev.metadata.prophetic_weight ? `<span class="meta-item">🔮 ${rev.metadata.prophetic_weight}%</span>` : ''}
        </div>
      </div>
    `).join('');
  }

  updateMetrics() {
    document.getElementById('totalRevelations').textContent = this.state.totalRevelations;
    document.getElementById('activeEngines').textContent = this.state.activeEngines;
    document.getElementById('knowledgeFlow').textContent = Math.round(this.state.knowledgeFlow) + '%';
    document.getElementById('bufferSize').textContent = this.state.revelations.length;
    document.getElementById('revelationsPerMin').textContent = Math.round(this.state.revelations.length * 2.5);

    // Frequency Lab metrics
    const freqData = this.state.engines.frequencyLab.data;
    document.getElementById('freqDominant').textContent = Math.round(freqData.dominantFrequency);
    document.getElementById('freqRMS').textContent = freqData.rmsLevel;
    document.getElementById('freqPeak').textContent = Math.round(freqData.peakFrequency);
    document.getElementById('freqHarmonic').textContent = freqData.harmonicPeaks;

    // Spectral Matrix metrics
    const specData = this.state.engines.spectralMatrix.data;
    document.getElementById('spectralCoherence').textContent = Math.round(specData.coherence);
    document.getElementById('spectralVariance').textContent = Math.round(specData.principalVariance);
    document.getElementById('spectralCorrelations').textContent = specData.correlations;
    document.getElementById('spectralEnergy').textContent = specData.energyDistribution.toFixed(1);

    // AI Engine metrics
    const aiData = this.state.engines.aiEngine.data;
    document.getElementById('aiConfidence').textContent = Math.round(aiData.confidence);
    document.getElementById('aiInterpretations').textContent = aiData.interpretations;
    document.getElementById('aiLatency').textContent = aiData.latency;

    // Resonance Engine metrics
    const resData = this.state.engines.resonanceEngine.data;
    document.getElementById('resonanceScore').textContent = resData.resonanceScore;
    document.getElementById('resonanceHarmonic').textContent = Math.round(resData.harmonicAlignment);
    document.getElementById('resonanceFlow').textContent = Math.round(resData.spiritualFlow);
    document.getElementById('resonanceSessions').textContent = resData.activeSessions;

    // Stream metrics
    document.getElementById('propheticWeight').textContent = Math.round(this.state.knowledgeFlow);
  }

  /**
   * ========================================================================
   * UI EFFECTS & UTILITIES
   * ========================================================================
   */
  createMatrixRain() {
    if (!this.state.matrixRainEnabled) return;

    const container = document.getElementById('matrixRain');
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

    setInterval(() => {
      if (!this.state.matrixRainEnabled) return;

      const char = document.createElement('div');
      char.className = 'matrix-char';
      char.textContent = characters[Math.floor(Math.random() * characters.length)];
      char.style.left = Math.random() * 100 + '%';
      char.style.top = '-20px';
      char.style.opacity = Math.random() * 0.5 + 0.3;

      container.appendChild(char);

      let top = -20;
      const moveInterval = setInterval(() => {
        top += Math.random() * 3;
        char.style.top = top + 'px';

        if (top > window.innerHeight) {
          clearInterval(moveInterval);
          char.remove();
        }
      }, 50);
    }, 100);
  }

  toggleMatrixRain() {
    this.state.matrixRainEnabled = !this.state.matrixRainEnabled;
    if (!this.state.matrixRainEnabled) {
      document.getElementById('matrixRain').innerHTML = '';
    }
  }

  updateConnectionStatus(status = 'connected') {
    this.state.connectionStatus = status;
    const indicator = document.getElementById('connectionIndicator');
    const statusText = document.getElementById('connectionStatus');

    indicator.className = 'indicator ' + status;
    statusText.textContent = status.charAt(0).toUpperCase() + status.slice(1);
  }

  showNotification(message, type = 'info') {
    // Could be enhanced with toast notifications
    console.log(`[${type.toUpperCase()}] ${message}`);
  }

  /**
   * ========================================================================
   * FORMATTING UTILITIES
   * ========================================================================
   */
  formatLabel(key) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  }

  formatValue(value) {
    if (typeof value === 'number') {
      return value.toFixed(value > 100 ? 0 : 2);
    }
    if (Array.isArray(value)) {
      return value.map(v => (typeof v === 'number' ? v.toFixed(1) : v)).join(', ');
    }
    return String(value);
  }

  formatTime(timestamp) {
    const now = Date.now();
    const diff = Math.floor((now - timestamp) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  }

  /**
   * ========================================================================
   * PUBLIC API
   * ========================================================================
   */
  startStream() {
    if (this.state.isLive) return;
    
    this.state.isLive = true;
    this.updateConnectionStatus('connected');

    // Main revelation loop
    const revelationInterval = setInterval(() => {
      if (!this.state.isLive) return;

      const generator = this.revelationGenerators[
        Math.floor(Math.random() * this.revelationGenerators.length)
      ];
      const revelation = generator();

      this.state.revelations.unshift(revelation);
      if (this.state.revelations.length > 50) {
        this.state.revelations.pop();
      }

      this.state.totalRevelations++;
      this.state.knowledgeFlow = Math.min(100, this.state.knowledgeFlow + Math.random() * 20);

      this.renderRevelationStream();
      this.updateMetrics();
    }, 1500 + Math.random() * 2000);

    // Knowledge flow decay
    const flowDecayInterval = setInterval(() => {
      this.state.knowledgeFlow = Math.max(0, this.state.knowledgeFlow - 2);
      this.updateMetrics();
    }, 1000);

    // Update engine data randomly
    const engineUpdateInterval = setInterval(() => {
      this.updateEngineData();
    }, 3000);

    this.intervals.push(revelationInterval, flowDecayInterval, engineUpdateInterval);
  }

  destroy() {
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals = [];
  }
}

// Global app instance
let app;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app = new LivingRevelationObservatory();
  
  // Initial render
  app.renderAllEngines();
  app.updateMetrics();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (app) app.destroy();
});
