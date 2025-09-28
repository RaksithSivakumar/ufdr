'use client'

import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import dynamic from 'next/dynamic'

// Dynamically import the map component to avoid SSR issues
const MapComponent = dynamic(() => import('./MapComponent'), { 
  ssr: false,
  loading: () => <div className="map-loading">Loading map...</div>
})

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('graph')
  const [graphData, setGraphData] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Check for dark mode preference
  useEffect(() => {
    const checkDarkMode = () => {
      const darkMode = document.documentElement.classList.contains('dark') || 
                      window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDarkMode(darkMode)
    }
    
    checkDarkMode()
    
    // Listen for theme changes
    const observer = new MutationObserver(checkDarkMode)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', checkDarkMode)
    
    return () => {
      observer.disconnect()
      mediaQuery.removeEventListener('change', checkDarkMode)
    }
  }, [])

  // Simulate graph data
  useEffect(() => {
    const mockGraphData = {
      nodes: [
        { id: 'person1', label: 'John Doe', group: 'person', size: 20 },
        { id: 'person2', label: 'Jane Smith', group: 'person', size: 15 },
        { id: 'person3', label: 'Mike Johnson', group: 'person', size: 18 },
        { id: 'person4', label: 'Sarah Wilson', group: 'person', size: 16 },
        { id: 'person5', label: 'Alex Brown', group: 'person', size: 14 },
        { id: 'phone1', label: '+1-555-0123', group: 'device', size: 12 },
        { id: 'phone2', label: '+1-555-0456', group: 'device', size: 10 },
        { id: 'phone3', label: '+1-555-0789', group: 'device', size: 11 },
        { id: 'email1', label: 'john@email.com', group: 'contact', size: 8 },
        { id: 'email2', label: 'jane@email.com', group: 'contact', size: 8 },
        { id: 'email3', label: 'mike@email.com', group: 'contact', size: 7 },
        { id: 'location1', label: 'Downtown Office', group: 'location', size: 14 },
        { id: 'location2', label: 'Residential Area', group: 'location', size: 12 },
        { id: 'location3', label: 'Shopping Mall', group: 'location', size: 10 },
        { id: 'financial1', label: 'Bank Account', group: 'financial', size: 9 },
        { id: 'financial2', label: 'Crypto Wallet', group: 'financial', size: 8 }
      ],
      edges: [
        { from: 'person1', to: 'phone1', label: 'owns', width: 3 },
        { from: 'person2', to: 'phone2', label: 'owns', width: 2 },
        { from: 'person3', to: 'phone3', label: 'owns', width: 2 },
        { from: 'person1', to: 'email1', label: 'uses', width: 2 },
        { from: 'person2', to: 'email2', label: 'uses', width: 2 },
        { from: 'person3', to: 'email3', label: 'uses', width: 2 },
        { from: 'person1', to: 'person2', label: 'calls', width: 5 },
        { from: 'person1', to: 'person3', label: 'texts', width: 3 },
        { from: 'person2', to: 'person4', label: 'emails', width: 2 },
        { from: 'person3', to: 'person5', label: 'calls', width: 4 },
        { from: 'person1', to: 'location1', label: 'visited', width: 4 },
        { from: 'person2', to: 'location2', label: 'visited', width: 3 },
        { from: 'person3', to: 'location3', label: 'visited', width: 2 },
        { from: 'phone1', to: 'phone2', label: 'connected', width: 2 },
        { from: 'person1', to: 'financial1', label: 'owns', width: 3 },
        { from: 'person2', to: 'financial2', label: 'owns', width: 2 }
      ]
    }
    setGraphData(mockGraphData)
  }, [])

  const getThemeColors = () => {
    if (isDarkMode) {
      return {
        background: '#1e293b',
        gridColor: '#334155',
        textColor: '#e2e8f0',
        person: '#3b82f6',
        personStroke: '#2563eb',
        device: '#10b981',
        deviceStroke: '#059669',
        contact: '#06b6d4',
        contactStroke: '#0891b2',
        location: '#6366f1',
        locationStroke: '#4f46e5',
        financial: '#f59e0b',
        financialStroke: '#d97706',
        connection: '#64748b'
      }
    } else {
      return {
        background: '#f8fafc',
        gridColor: '#e2e8f0',
        textColor: '#1e293b',
        person: '#2563eb',
        personStroke: '#1d4ed8',
        device: '#059669',
        deviceStroke: '#047857',
        contact: '#0891b2',
        contactStroke: '#0e7490',
        location: '#4f46e5',
        locationStroke: '#4338ca',
        financial: '#d97706',
        financialStroke: '#b45309',
        connection: '#475569'
      }
    }
  }

  const colors = getThemeColors()

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <main className="content-area">
          <div className="page-header">
            <h1 className="page-title">Analytics</h1>
            <p className="page-subtitle">Advanced data analysis and visualization</p>
          </div>

          <div className="analytics-tabs">
            <button 
              className={`tab ${activeTab === 'graph' ? 'active' : ''}`}
              onClick={() => setActiveTab('graph')}
            >
              🔗 Link Graph
            </button>
            <button 
              className={`tab ${activeTab === 'anomalies' ? 'active' : ''}`}
              onClick={() => setActiveTab('anomalies')}
            >
              ⚠️ Anomalies
            </button>
          </div>

          {activeTab === 'graph' && (
            <div className="analytics-content">
              <div className="graph-container">
                <div className="graph-header">
                  <h3>Relationship Network Graph</h3>
                  <div className="graph-stats">
                    <span className="stat-item">
                      <span className="stat-number">17</span>
                      <span className="stat-label">Nodes</span>
                    </span>
                    <span className="stat-item">
                      <span className="stat-number">16</span>
                      <span className="stat-label">Connections</span>
                    </span>
                  </div>
                </div>
                <div className="graph-visualization">
                  <svg width="100%" height="700" viewBox="0 0 1200 700">
                    {/* Background */}
                    <rect width="1200" height="700" fill={colors.background} rx="8"/>
                    
                    {/* Grid pattern */}
                    <defs>
                      <pattern id={`grid-${isDarkMode ? 'dark' : 'light'}`} width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke={colors.gridColor} strokeWidth="0.5" opacity="0.3"/>
                      </pattern>
                      
                      {/* Gradient definitions */}
                      <radialGradient id="personGradient">
                        <stop offset="0%" stopColor={colors.person}/>
                        <stop offset="100%" stopColor={colors.personStroke}/>
                      </radialGradient>
                      <radialGradient id="deviceGradient">
                        <stop offset="0%" stopColor={colors.device}/>
                        <stop offset="100%" stopColor={colors.deviceStroke}/>
                      </radialGradient>
                      <radialGradient id="contactGradient">
                        <stop offset="0%" stopColor={colors.contact}/>
                        <stop offset="100%" stopColor={colors.contactStroke}/>
                      </radialGradient>
                      <radialGradient id="locationGradient">
                        <stop offset="0%" stopColor={colors.location}/>
                        <stop offset="100%" stopColor={colors.locationStroke}/>
                      </radialGradient>
                      <radialGradient id="financialGradient">
                        <stop offset="0%" stopColor={colors.financial}/>
                        <stop offset="100%" stopColor={colors.financialStroke}/>
                      </radialGradient>
                    </defs>
                    
                    <rect width="1200" height="700" fill={`url(#grid-${isDarkMode ? 'dark' : 'light'})`}/>
                    
                    {/* Connection lines with improved positioning */}
                    <g className="connections" opacity="0.7">
                      {/* Person to Person connections */}
                      <line x1="300" y1="250" x2="450" y2="180" stroke={colors.person} strokeWidth="4" strokeDasharray="5,5">
                        <animate attributeName="stroke-dashoffset" values="0;10" dur="2s" repeatCount="indefinite"/>
                      </line>
                      <line x1="300" y1="250" x2="450" y2="320" stroke={colors.person} strokeWidth="3"/>
                      <line x1="450" y1="180" x2="600" y2="250" stroke={colors.person} strokeWidth="2"/>
                      <line x1="450" y1="320" x2="750" y2="200" stroke={colors.person} strokeWidth="3"/>
                      <line x1="600" y1="250" x2="750" y2="350" stroke={colors.person} strokeWidth="2"/>
                      
                      {/* Person to Device connections */}
                      <line x1="300" y1="250" x2="500" y2="400" stroke={colors.device} strokeWidth="3"/>
                      <line x1="450" y1="180" x2="650" y2="380" stroke={colors.device} strokeWidth="2"/>
                      <line x1="450" y1="320" x2="800" y2="400" stroke={colors.device} strokeWidth="2"/>
                      
                      {/* Person to Contact connections */}
                      <line x1="300" y1="250" x2="200" y2="350" stroke={colors.contact} strokeWidth="2"/>
                      <line x1="450" y1="180" x2="250" y2="450" stroke={colors.contact} strokeWidth="2"/>
                      <line x1="450" y1="320" x2="350" y2="500" stroke={colors.contact} strokeWidth="2"/>
                      
                      {/* Person to Location connections */}
                      <line x1="300" y1="250" x2="900" y2="150" stroke={colors.location} strokeWidth="3"/>
                      <line x1="450" y1="180" x2="950" y2="250" stroke={colors.location} strokeWidth="2"/>
                      <line x1="600" y1="250" x2="1000" y2="350" stroke={colors.location} strokeWidth="2"/>
                      
                      {/* Financial connections */}
                      <line x1="300" y1="250" x2="150" y2="150" stroke={colors.financial} strokeWidth="3"/>
                      <line x1="450" y1="180" x2="100" y2="250" stroke={colors.financial} strokeWidth="2"/>
                    </g>
                    
                    {/* Nodes with improved positioning and animations */}
                    <g className="nodes">
                      {/* People - Central cluster */}
                      <circle cx="300" cy="250" r="30" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="3">
                        <animate attributeName="r" values="30;35;30" dur="4s" repeatCount="indefinite"/>
                      </circle>
                      <text x="300" y="255" textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">John</text>
                      <text x="300" y="295" textAnchor="middle" fontSize="10" fill={colors.textColor} fontWeight="500">Primary Subject</text>
                      
                      <circle cx="450" cy="180" r="25" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="2">
                        <animate attributeName="r" values="25;30;25" dur="3.5s" repeatCount="indefinite"/>
                      </circle>
                      <text x="450" y="185" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">Jane</text>
                      
                      <circle cx="450" cy="320" r="27" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="2">
                        <animate attributeName="r" values="27;32;27" dur="3.8s" repeatCount="indefinite"/>
                      </circle>
                      <text x="450" y="325" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold">Mike</text>
                      
                      <circle cx="600" cy="250" r="23" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="2">
                        <animate attributeName="r" values="23;28;23" dur="3.2s" repeatCount="indefinite"/>
                      </circle>
                      <text x="600" y="255" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">Sarah</text>
                      
                      <circle cx="750" cy="200" r="21" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="2">
                        <animate attributeName="r" values="21;26;21" dur="3.6s" repeatCount="indefinite"/>
                      </circle>
                      <text x="750" y="205" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold">Alex</text>
                      
                      <circle cx="750" cy="350" r="19" fill="url(#personGradient)" stroke={colors.personStroke} strokeWidth="2">
                        <animate attributeName="r" values="19;24;19" dur="3.3s" repeatCount="indefinite"/>
                      </circle>
                      <text x="750" y="355" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">Emma</text>
                      
                      {/* Devices */}
                      <circle cx="500" cy="400" r="20" fill="url(#deviceGradient)" stroke={colors.deviceStroke} strokeWidth="2">
                        <animate attributeName="r" values="20;25;20" dur="2.8s" repeatCount="indefinite"/>
                      </circle>
                      <text x="500" y="405" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">📱 Phone</text>
                      
                      <circle cx="650" cy="380" r="18" fill="url(#deviceGradient)" stroke={colors.deviceStroke} strokeWidth="2">
                        <animate attributeName="r" values="18;23;18" dur="2.5s" repeatCount="indefinite"/>
                      </circle>
                      <text x="650" y="385" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">💻 Laptop</text>
                      
                      <circle cx="800" cy="400" r="16" fill="url(#deviceGradient)" stroke={colors.deviceStroke} strokeWidth="2">
                        <animate attributeName="r" values="16;21;16" dur="2.6s" repeatCount="indefinite"/>
                      </circle>
                      <text x="800" y="405" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">📱 Mobile</text>
                      
                      {/* Contact methods */}
                      <circle cx="200" cy="350" r="16" fill="url(#contactGradient)" stroke={colors.contactStroke} strokeWidth="2">
                        <animate attributeName="r" values="16;21;16" dur="2.4s" repeatCount="indefinite"/>
                      </circle>
                      <text x="200" y="355" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">📧 Email</text>
                      
                      <circle cx="250" cy="450" r="14" fill="url(#contactGradient)" stroke={colors.contactStroke} strokeWidth="2">
                        <animate attributeName="r" values="14;19;14" dur="2.7s" repeatCount="indefinite"/>
                      </circle>
                      <text x="250" y="455" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">💬 SMS</text>
                      
                      <circle cx="350" cy="500" r="12" fill="url(#contactGradient)" stroke={colors.contactStroke} strokeWidth="2">
                        <animate attributeName="r" values="12;17;12" dur="2.3s" repeatCount="indefinite"/>
                      </circle>
                      <text x="350" y="505" textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">📞 Call</text>
                      
                      {/* Locations */}
                      <circle cx="900" cy="150" r="18" fill="url(#locationGradient)" stroke={colors.locationStroke} strokeWidth="2">
                        <animate attributeName="r" values="18;23;18" dur="3.1s" repeatCount="indefinite"/>
                      </circle>
                      <text x="900" y="155" textAnchor="middle" fontSize="9" fill="white" fontWeight="bold">🏢 Office</text>
                      
                      <circle cx="950" cy="250" r="16" fill="url(#locationGradient)" stroke={colors.locationStroke} strokeWidth="2">
                        <animate attributeName="r" values="16;21;16" dur="3.4s" repeatCount="indefinite"/>
                      </circle>
                      <text x="950" y="255" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">🏠 Home</text>
                      
                      <circle cx="1000" cy="350" r="14" fill="url(#locationGradient)" stroke={colors.locationStroke} strokeWidth="2">
                        <animate attributeName="r" values="14;19;14" dur="2.9s" repeatCount="indefinite"/>
                      </circle>
                      <text x="1000" y="355" textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">🛍️ Mall</text>
                      
                      {/* Financial */}
                      <circle cx="150" cy="150" r="16" fill="url(#financialGradient)" stroke={colors.financialStroke} strokeWidth="2">
                        <animate attributeName="r" values="16;21;16" dur="2.8s" repeatCount="indefinite"/>
                      </circle>
                      <text x="150" y="155" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">🏦 Bank</text>
                      
                      <circle cx="100" cy="250" r="14" fill="url(#financialGradient)" stroke={colors.financialStroke} strokeWidth="2">
                        <animate attributeName="r" values="14;19;14" dur="2.6s" repeatCount="indefinite"/>
                      </circle>
                      <text x="100" y="255" textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">₿ Crypto</text>
                    </g>
                  </svg>
                </div>
                <div className="graph-legend">
                  <div className="legend-item">
                    <div className="legend-color" style={{backgroundColor: colors.person}}></div>
                    <span>People (6)</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{backgroundColor: colors.device}}></div>
                    <span>Devices (3)</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{backgroundColor: colors.contact}}></div>
                    <span>Communications (3)</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{backgroundColor: colors.location}}></div>
                    <span>Locations (3)</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color" style={{backgroundColor: colors.financial}}></div>
                    <span>Financial (2)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'anomalies' && (
            <div className="analytics-content">
              <div className="anomalies-header">
                <h3>Detected Anomalies</h3>
                <div className="anomaly-summary">
                  <span className="summary-item high">
                    <span className="summary-count">3</span>
                    <span className="summary-label">High Risk</span>
                  </span>
                  <span className="summary-item medium">
                    <span className="summary-count">5</span>
                    <span className="summary-label">Medium Risk</span>
                  </span>
                  <span className="summary-item low">
                    <span className="summary-count">7</span>
                    <span className="summary-label">Low Risk</span>
                  </span>
                </div>
              </div>
              
              <div className="anomalies-list">
                <div className="anomaly-item high">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">🚨</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">2 hours ago</span>
                      <span className="anomaly-category">Communication</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Suspicious Communication Pattern</h4>
                    <p>Multiple encrypted calls to unknown international numbers detected between 2-4 AM. Pattern suggests coordinated activity.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">📞 15 calls</span>
                      <span className="detail-item">🌍 7 countries</span>
                      <span className="detail-item">⏰ 2-hour window</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score high">Risk Score: 95%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
                
                <div className="anomaly-item high">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">🗺️</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">4 hours ago</span>
                      <span className="anomaly-category">Location</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Impossible Location Changes</h4>
                    <p>Device location shows rapid transitions across multiple cities within impossible timeframes.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">📍 8 locations</span>
                      <span className="detail-item">⚡ 15 minutes</span>
                      <span className="detail-item">🚗 500+ miles</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score high">Risk Score: 92%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
                
                <div className="anomaly-item high">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">💰</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">6 hours ago</span>
                      <span className="anomaly-category">Financial</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Unusual Financial Activity</h4>
                    <p>Large cryptocurrency transfers to multiple wallets with no previous transaction history.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">₿ 15.7 BTC</span>
                      <span className="detail-item">🔄 12 transfers</span>
                      <span className="detail-item">👛 New wallets</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score high">Risk Score: 89%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
                
                <div className="anomaly-item medium">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">⚠️</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">8 hours ago</span>
                      <span className="anomaly-category">Behavior</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Abnormal App Usage Pattern</h4>
                    <p>Significant increase in usage of privacy-focused applications during unusual hours.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">📱 5 apps</span>
                      <span className="detail-item">📈 300% increase</span>
                      <span className="detail-item">🌙 Night hours</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score medium">Risk Score: 74%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
                
                <div className="anomaly-item medium">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">🔐</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">12 hours ago</span>
                      <span className="anomaly-category">Security</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Multiple VPN Connections</h4>
                    <p>Rapid switching between VPN servers in different countries within short time periods.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">🌐 12 servers</span>
                      <span className="detail-item">🏳️ 8 countries</span>
                      <span className="detail-item">⏱️ 1 hour</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score medium">Risk Score: 68%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
                
                <div className="anomaly-item low">
                  <div className="anomaly-header">
                    <div className="anomaly-icon">📊</div>
                    <div className="anomaly-meta">
                      <span className="anomaly-time">1 day ago</span>
                      <span className="anomaly-category">Data</span>
                    </div>
                  </div>
                  <div className="anomaly-content">
                    <h4>Unusual Data Usage Spike</h4>
                    <p>Significant increase in data consumption during typically low-usage hours.</p>
                    <div className="anomaly-details">
                      <span className="detail-item">📶 5.2 GB</span>
                      <span className="detail-item">📈 400% above avg</span>
                      <span className="detail-item">🕐 3-5 AM</span>
                    </div>
                    <div className="anomaly-footer">
                      <span className="anomaly-score low">Risk Score: 45%</span>
                      <button className="investigate-btn">Investigate</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}