'use client'

import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function Reports() {
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [reportData, setReportData] = useState({
    title: '',
    caseId: '',
    investigator: '',
    date: new Date().toISOString().split('T')[0]
  })

  const templates = [
    { id: 'standard', name: 'Standard Report', description: 'Basic forensic analysis report', icon: '📄', gradient: 'var(--gradient-primary)' },
    { id: 'detailed', name: 'Detailed Report', description: 'Comprehensive analysis with charts', icon: '📊', gradient: 'var(--gradient-info)' },
    { id: 'executive', name: 'Executive Summary', description: 'High-level overview for management', icon: '👔', gradient: 'var(--gradient-success)' },
    { id: 'technical', name: 'Technical Report', description: 'Detailed technical findings', icon: '🔧', gradient: 'var(--gradient-warning)' }
  ]

  const recentReports = [
    { id: 'RPT-001', title: 'Mobile Device Analysis - John Doe', date: '2024-01-15', status: 'completed', pages: 24, type: 'standard', priority: 'high' },
    { id: 'RPT-002', title: 'Corporate Investigation Report', date: '2024-01-10', status: 'draft', pages: 18, type: 'executive', priority: 'medium' },
    { id: 'RPT-003', title: 'Crypto Transaction Analysis', date: '2024-01-08', status: 'completed', pages: 31, type: 'technical', priority: 'high' },
    { id: 'RPT-004', title: 'Location Data Investigation', date: '2024-01-05', status: 'review', pages: 15, type: 'detailed', priority: 'low' }
  ]

  const custodyLog = [
    { time: '2024-01-15 14:30', action: 'Evidence collected by John Smith', location: 'Crime Scene - Downtown Office', user: 'John Smith', type: 'collection' },
    { time: '2024-01-15 15:45', action: 'Transferred to Lab for analysis', location: 'Forensic Lab - Building A', user: 'Sarah Chen', type: 'transfer' },
    { time: '2024-01-16 09:15', action: 'Analysis completed by AI system', location: 'Digital Forensics Lab', user: 'AI System', type: 'analysis' },
    { time: '2024-01-16 11:30', action: 'Report generated and reviewed', location: 'Analysis Room 2B', user: 'Mike Johnson', type: 'completion' }
  ]

  const generateReport = () => {
    const reportContent = `
# Forensic Analysis Report
## Case: ${reportData.caseId || 'N/A'}
## Investigator: ${reportData.investigator || 'N/A'}
## Date: ${reportData.date}

### Executive Summary
This report contains the findings from the forensic analysis of the submitted evidence.

### Key Findings
- Evidence processed successfully
- AI analysis completed
- Risk assessment performed

### Recommendations
- Continue monitoring
- Additional evidence may be required

### Conclusion
Analysis completed with high confidence level.
    `
    
    const blob = new Blob([reportContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `forensic-report-${reportData.caseId || 'new'}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'health-status good'
      case 'draft': return 'health-status processing'
      case 'review': return 'health-status alert'
      default: return 'health-status'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'priority-badge high'
      case 'medium': return 'priority-badge medium'
      case 'low': return 'priority-badge low'
      default: return 'priority-badge'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'standard': return '📄'
      case 'detailed': return '📊'
      case 'executive': return '👔'
      case 'technical': return '🔧'
      default: return '📄'
    }
  }

  const getCustodyIcon = (type: string) => {
    switch (type) {
      case 'collection': return '🔄'
      case 'transfer': return '🚚'
      case 'analysis': return '🔍'
      case 'completion': return '✅'
      default: return '📋'
    }
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        
        <main className="content-area">
          {/* Header */}
          <div className="page-header">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="page-title">Reports</h1>
                <p className="page-subtitle">Generate and manage forensic reports</p>
              </div>
              <div className="flex items-center space-x-4">
                <button className="btn btn-secondary">
                  Export All
                </button>
                <button className="btn btn-primary">
                  New Template
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="reports-grid">
            {/* Report Builder */}
            <div className="dashboard-card insights-card">
              <div className="card-header">
                <h3 className="card-title">Report Builder</h3>
                <span className="card-badge">New</span>
              </div>

              <div className="space-y-6">
                {/* Form Row 1 */}
                <div className="form-row">
                  <div className="form-group">
                    <label>Report Title</label>
                    <input
                      type="text"
                      value={reportData.title}
                      onChange={(e) => setReportData({...reportData, title: e.target.value})}
                      placeholder="Enter report title"
                      className="input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Case ID</label>
                    <input
                      type="text"
                      value={reportData.caseId}
                      onChange={(e) => setReportData({...reportData, caseId: e.target.value})}
                      placeholder="Enter case ID"
                      className="input"
                    />
                  </div>
                </div>

                {/* Form Row 2 */}
                <div className="form-row">
                  <div className="form-group">
                    <label>Investigator</label>
                    <input
                      type="text"
                      value={reportData.investigator}
                      onChange={(e) => setReportData({...reportData, investigator: e.target.value})}
                      placeholder="Enter investigator name"
                      className="input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Report Date</label>
                    <input
                      type="date"
                      value={reportData.date}
                      onChange={(e) => setReportData({...reportData, date: e.target.value})}
                      className="input"
                    />
                  </div>
                </div>

                {/* Template Selection */}
                <div className="form-group">
                  <label>Template</label>
                  <select
                    value={selectedTemplate}
                    onChange={(e) => setSelectedTemplate(e.target.value)}
                    className="input"
                  >
                    <option value="">Select template</option>
                    {templates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Template Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {templates.map(template => (
                    <div
                      key={template.id}
                      className={`quick-action ${selectedTemplate === template.id ? 'blue' : 'purple'} cursor-pointer`}
                      onClick={() => setSelectedTemplate(template.id)}
                      style={{
                        background: selectedTemplate === template.id ? 
                          'linear-gradient(135deg, rgba(37, 99, 235, 0.2) 0%, rgba(14, 165, 233, 0.2) 100%)' :
                          'linear-gradient(135deg, rgba(100, 116, 139, 0.1) 0%, rgba(71, 85, 105, 0.1) 100%)',
                        border: selectedTemplate === template.id ? 
                          '2px solid rgba(37, 99, 235, 0.3)' : 
                          '2px solid rgba(100, 116, 139, 0.3)'
                      }}
                    >
                      <div className="quick-action-icon">{template.icon}</div>
                      <div className="text-center">
                        <h4 className="quick-action-title font-semibold">{template.name}</h4>
                        <p className="text-sm opacity-80 mt-1">{template.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Generate Button */}
                <button 
                  onClick={generateReport}
                  className="btn btn-primary w-full flex items-center justify-center space-x-3 py-4"
                  disabled={!selectedTemplate}
                >
                  <span className="text-xl">📄</span>
                  <span className="text-lg">Generate Report</span>
                </button>
              </div>
            </div>

            {/* Recent Reports */}
            <div className="dashboard-card activity-card">
              <div className="card-header">
                <h3 className="card-title">Recent Reports</h3>
                <button className="card-action">
                  View All →
                </button>
              </div>

              <div className="activity-list">
                {recentReports.map((report, index) => (
                  <div key={report.id} className="activity-item">
                    <div className="activity-icon">
                      {getTypeIcon(report.type)}
                    </div>
                    <div className="activity-content">
                      <div className="activity-text">{report.title}</div>
                      <div className="activity-case">{report.id}</div>
                      <div className="flex items-center space-x-3 mt-2">
                        <span className={`${getStatusColor(report.status)} text-xs`}>
                          {report.status}
                        </span>
                        <span className={getPriorityColor(report.priority)}>
                          {report.priority} priority
                        </span>
                      </div>
                    </div>
                    <div className="activity-meta">
                      <div className="activity-time">{report.date}</div>
                      <div className="text-sm font-semibold">{report.pages} pages</div>
                      <div className="flex space-x-2 mt-2">
                        <button className="action-btn primary text-xs">
                          View
                        </button>
                        <button className="action-btn secondary text-xs">
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chain of Custody */}
          <div className="dashboard-card health-card">
            <div className="card-header">
              <h3 className="card-title">Chain of Custody</h3>
              <button className="card-action">
                Export Log
              </button>
            </div>

            <div className="insights-list">
              {custodyLog.map((entry, index) => (
                <div key={index} className="insight-item">
                  <div className="insight-icon">
                    {getCustodyIcon(entry.type)}
                  </div>
                  <div className="insight-content">
                    <div className="insight-title">{entry.action}</div>
                    <div className="insight-description">
                      <span className="flex items-center space-x-2">
                        <span>📍 {entry.location}</span>
                        <span>•</span>
                        <span>👤 {entry.user}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="activity-time">{entry.time}</div>
                    <div className="health-status good text-xs mt-1">
                      Verified
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Total Reports</div>
                <div className="card-icon">📊</div>
              </div>
              <div className="stat-value">24</div>
              <div className="stat-subtitle">This month</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Completed</div>
                <div className="card-icon">✅</div>
              </div>
              <div className="stat-value">18</div>
              <div className="stat-subtitle">75% success rate</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">In Review</div>
                <div className="card-icon">🔍</div>
              </div>
              <div className="stat-value">4</div>
              <div className="stat-subtitle">Pending approval</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Drafts</div>
                <div className="card-icon">📝</div>
              </div>
              <div className="stat-value">2</div>
              <div className="stat-subtitle">In progress</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}