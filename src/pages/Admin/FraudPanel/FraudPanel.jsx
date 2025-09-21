import React, { useState, useEffect } from 'react';
import './FraudPanel.css';

const FraudPanel = () => {
  const [fraudStats, setFraudStats] = useState({
    totalAlerts: 47,
    highRiskAlerts: 12,
    mediumRiskAlerts: 23,
    lowRiskAlerts: 12,
    blockedTransactions: 8,
    flaggedUsers: 15,
    suspiciousPatterns: 6,
    falsePositives: 3
  });

  const [recentAlerts, setRecentAlerts] = useState([]);
  const [fraudRules, setFraudRules] = useState([]);
  const [suspiciousUsers, setSuspiciousUsers] = useState([]);
  const [transactionPatterns, setTransactionPatterns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('alerts');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Simulate loading fraud data
    const loadFraudData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock recent fraud alerts
      setRecentAlerts([
        {
          id: 'FA001',
          type: 'Suspicious Payment',
          severity: 'high',
          status: 'active',
          user: 'john.doe@email.com',
          vendor: 'QuickFix Plumbers',
          amount: 1500,
          description: 'Unusually high payment amount for service type',
          timestamp: '2025-09-20T15:30:00Z',
          riskScore: 85,
          location: 'New York, NY',
          ipAddress: '192.168.1.100',
          paymentMethod: 'Credit Card ending in 4532'
        },
        {
          id: 'FA002',
          type: 'Multiple Account Creation',
          severity: 'medium',
          status: 'investigating',
          user: 'suspicious.user@email.com',
          vendor: null,
          amount: null,
          description: '5 accounts created from same IP in 10 minutes',
          timestamp: '2025-09-20T14:15:00Z',
          riskScore: 72,
          location: 'Brooklyn, NY',
          ipAddress: '192.168.1.150',
          paymentMethod: null
        },
        {
          id: 'FA003',
          type: 'Velocity Fraud',
          severity: 'high',
          status: 'blocked',
          user: 'rapid.booker@email.com',
          vendor: 'CleanPro Services',
          amount: 450,
          description: '15 bookings in 30 minutes from same user',
          timestamp: '2025-09-20T13:45:00Z',
          riskScore: 92,
          location: 'Queens, NY',
          ipAddress: '10.0.0.25',
          paymentMethod: 'Multiple cards used'
        },
        {
          id: 'FA004',
          type: 'Geo-location Anomaly',
          severity: 'medium',
          status: 'resolved',
          user: 'travel.user@email.com',
          vendor: 'HomeRepair Pro',
          amount: 280,
          description: 'User location changed by 500+ miles in 2 hours',
          timestamp: '2025-09-20T12:20:00Z',
          riskScore: 68,
          location: 'Miami, FL',
          ipAddress: '172.16.0.45',
          paymentMethod: 'Credit Card ending in 7890'
        },
        {
          id: 'FA005',
          type: 'Fake Vendor Account',
          severity: 'critical',
          status: 'blocked',
          user: null,
          vendor: 'Fake Cleaning Co.',
          amount: null,
          description: 'Vendor using stolen business documents',
          timestamp: '2025-09-20T11:00:00Z',
          riskScore: 98,
          location: 'Unknown',
          ipAddress: '203.0.113.0',
          paymentMethod: null
        }
      ]);

      // Mock fraud detection rules
      setFraudRules([
        {
          id: 'FR001',
          name: 'High Amount Transaction',
          description: 'Flag transactions above $1000',
          status: 'active',
          threshold: 1000,
          type: 'amount',
          lastTriggered: '2025-09-20T15:30:00Z',
          triggers: 5
        },
        {
          id: 'FR002',
          name: 'Velocity Check',
          description: 'Flag users with >10 bookings per hour',
          status: 'active',
          threshold: 10,
          type: 'velocity',
          lastTriggered: '2025-09-20T13:45:00Z',
          triggers: 12
        },
        {
          id: 'FR003',
          name: 'Multiple Account Detection',
          description: 'Flag multiple accounts from same IP',
          status: 'active',
          threshold: 3,
          type: 'account',
          lastTriggered: '2025-09-20T14:15:00Z',
          triggers: 8
        },
        {
          id: 'FR004',
          name: 'Geo-location Anomaly',
          description: 'Flag rapid location changes',
          status: 'paused',
          threshold: 300,
          type: 'location',
          lastTriggered: '2025-09-19T16:30:00Z',
          triggers: 3
        }
      ]);

      // Mock suspicious users
      setSuspiciousUsers([
        {
          id: 1,
          name: 'John Suspicious',
          email: 'john.suspicious@email.com',
          riskScore: 85,
          alerts: 4,
          lastActivity: '2025-09-20T15:30:00Z',
          status: 'flagged',
          reason: 'Multiple high-value transactions'
        },
        {
          id: 2,
          name: 'Bot Account',
          email: 'bot.account@email.com',
          riskScore: 92,
          alerts: 7,
          lastActivity: '2025-09-20T13:45:00Z',
          status: 'blocked',
          reason: 'Automated booking patterns'
        },
        {
          id: 3,
          name: 'Fake Vendor',
          email: 'fake.vendor@email.com',
          riskScore: 98,
          alerts: 12,
          lastActivity: '2025-09-20T11:00:00Z',
          status: 'banned',
          reason: 'Identity fraud detected'
        }
      ]);

      // Mock transaction patterns
      setTransactionPatterns([
        {
          id: 'TP001',
          pattern: 'Card Testing',
          description: 'Small amounts tested on multiple cards',
          occurrences: 23,
          severity: 'high',
          trend: 'increasing'
        },
        {
          id: 'TP002',
          pattern: 'Account Takeover',
          description: 'Sudden change in user behavior',
          occurrences: 8,
          severity: 'critical',
          trend: 'stable'
        },
        {
          id: 'TP003',
          pattern: 'Fake Reviews',
          description: 'Artificial rating manipulation',
          occurrences: 15,
          severity: 'medium',
          trend: 'decreasing'
        }
      ]);

      setIsLoading(false);
    };

    loadFraudData();
  }, []);

  const getSeverityConfig = (severity) => {
    const configs = {
      'critical': { class: 'severity-critical', text: 'Critical', icon: '🚨' },
      'high': { class: 'severity-high', text: 'High', icon: '⚠️' },
      'medium': { class: 'severity-medium', text: 'Medium', icon: '⚡' },
      'low': { class: 'severity-low', text: 'Low', icon: 'ℹ️' }
    };
    return configs[severity] || configs['low'];
  };

  const getStatusConfig = (status) => {
    const configs = {
      'active': { class: 'status-active', text: 'Active', icon: '🔴' },
      'investigating': { class: 'status-investigating', text: 'Investigating', icon: '🔍' },
      'resolved': { class: 'status-resolved', text: 'Resolved', icon: '✅' },
      'blocked': { class: 'status-blocked', text: 'Blocked', icon: '🚫' }
    };
    return configs[status] || configs['active'];
  };

  const getRiskScoreColor = (score) => {
    if (score >= 90) return 'risk-critical';
    if (score >= 70) return 'risk-high';
    if (score >= 50) return 'risk-medium';
    return 'risk-low';
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const handleAlertAction = async (alertId, action) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedAlerts = recentAlerts.map(alert => {
        if (alert.id === alertId) {
          switch (action) {
            case 'resolve':
              return { ...alert, status: 'resolved' };
            case 'block':
              return { ...alert, status: 'blocked' };
            case 'investigate':
              return { ...alert, status: 'investigating' };
            default:
              return alert;
          }
        }
        return alert;
      });
      
      setRecentAlerts(updatedAlerts);
      console.log(`Alert ${alertId} ${action} completed`);
    } catch (error) {
      console.error(`Error ${action}ing alert:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRuleToggle = async (ruleId) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedRules = fraudRules.map(rule => {
        if (rule.id === ruleId) {
          return { ...rule, status: rule.status === 'active' ? 'paused' : 'active' };
        }
        return rule;
      });
      
      setFraudRules(updatedRules);
      console.log(`Rule ${ruleId} toggled`);
    } catch (error) {
      console.error('Error toggling rule:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const openAlertModal = (alert) => {
    setSelectedAlert(alert);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAlert(null);
  };

  const filteredAlerts = recentAlerts.filter(alert => {
    const severityMatch = filterSeverity === 'all' || alert.severity === filterSeverity;
    const statusMatch = filterStatus === 'all' || alert.status === filterStatus;
    return severityMatch && statusMatch;
  });

  if (isLoading && recentAlerts.length === 0) {
    return (
      <div className="fraud-panel loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading fraud detection data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fraud-panel">
      {/* Header */}
      <div className="fraud-header">
        <div className="header-content">
          <h1>Fraud Detection Panel</h1>
          <p>Monitor and manage security threats in real-time</p>
          <div className="alert-status">
            <span className="status-indicator critical">🚨</span>
            <span>{fraudStats.highRiskAlerts} High Risk Alerts Active</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="fraud-stats">
        <div className="stat-card critical">
          <div className="stat-icon">🚨</div>
          <div className="stat-info">
            <h3>{fraudStats.totalAlerts}</h3>
            <p>Total Alerts</p>
          </div>
        </div>
        
        <div className="stat-card high">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <h3>{fraudStats.highRiskAlerts}</h3>
            <p>High Risk</p>
          </div>
        </div>
        
        <div className="stat-card medium">
          <div className="stat-icon">⚡</div>
          <div className="stat-info">
            <h3>{fraudStats.mediumRiskAlerts}</h3>
            <p>Medium Risk</p>
          </div>
        </div>
        
        <div className="stat-card blocked">
          <div className="stat-icon">🚫</div>
          <div className="stat-info">
            <h3>{fraudStats.blockedTransactions}</h3>
            <p>Blocked</p>
          </div>
        </div>
        
        <div className="stat-card flagged">
          <div className="stat-icon">🏴</div>
          <div className="stat-info">
            <h3>{fraudStats.flaggedUsers}</h3>
            <p>Flagged Users</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="fraud-tabs">
        <button
          className={`tab ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          🚨 Active Alerts ({recentAlerts.filter(a => a.status === 'active').length})
        </button>
        <button
          className={`tab ${activeTab === 'rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('rules')}
        >
          ⚙️ Detection Rules ({fraudRules.filter(r => r.status === 'active').length})
        </button>
        <button
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Suspicious Users ({suspiciousUsers.length})
        </button>
        <button
          className={`tab ${activeTab === 'patterns' ? 'active' : ''}`}
          onClick={() => setActiveTab('patterns')}
        >
          📊 Fraud Patterns ({transactionPatterns.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="fraud-content">
        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="tab-content">
            <div className="content-header">
              <h2>Fraud Alerts</h2>
              <div className="filters">
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="investigating">Investigating</option>
                  <option value="resolved">Resolved</option>
                  <option value="blocked">Blocked</option>
                </select>
              </div>
            </div>

            <div className="alerts-list">
              {filteredAlerts.map(alert => {
                const severityConfig = getSeverityConfig(alert.severity);
                const statusConfig = getStatusConfig(alert.status);
                
                return (
                  <div key={alert.id} className={`alert-card ${alert.severity}`}>
                    <div className="alert-header">
                      <div className="alert-info">
                        <div className="alert-type">
                          <span className="type-icon">{severityConfig.icon}</span>
                          <h3>{alert.type}</h3>
                        </div>
                        <div className="alert-meta">
                          <span className="alert-id">#{alert.id}</span>
                          <span className="alert-time">{formatDateTime(alert.timestamp)}</span>
                        </div>
                      </div>
                      <div className="alert-status">
                        <span className={`severity-badge ${severityConfig.class}`}>
                          {severityConfig.text}
                        </span>
                        <span className={`status-badge ${statusConfig.class}`}>
                          <span className="status-icon">{statusConfig.icon}</span>
                          {statusConfig.text}
                        </span>
                      </div>
                    </div>

                    <div className="alert-details">
                      <p className="alert-description">{alert.description}</p>
                      
                      <div className="alert-data">
                        {alert.user && (
                          <div className="data-item">
                            <span className="label">👤 User:</span>
                            <span className="value">{alert.user}</span>
                          </div>
                        )}
                        {alert.vendor && (
                          <div className="data-item">
                            <span className="label">🏢 Vendor:</span>
                            <span className="value">{alert.vendor}</span>
                          </div>
                        )}
                        {alert.amount && (
                          <div className="data-item">
                            <span className="label">💰 Amount:</span>
                            <span className="value">${alert.amount}</span>
                          </div>
                        )}
                        <div className="data-item">
                          <span className="label">🎯 Risk Score:</span>
                          <span className={`value risk-score ${getRiskScoreColor(alert.riskScore)}`}>
                            {alert.riskScore}/100
                          </span>
                        </div>
                        <div className="data-item">
                          <span className="label">📍 Location:</span>
                          <span className="value">{alert.location}</span>
                        </div>
                        <div className="data-item">
                          <span className="label">🌐 IP Address:</span>
                          <span className="value">{alert.ipAddress}</span>
                        </div>
                      </div>
                    </div>

                    <div className="alert-actions">
                      <button
                        className="btn-action view"
                        onClick={() => openAlertModal(alert)}
                      >
                        View Details
                      </button>
                      
                      {alert.status === 'active' && (
                        <>
                          <button
                            className="btn-action investigate"
                            onClick={() => handleAlertAction(alert.id, 'investigate')}
                            disabled={isLoading}
                          >
                            Investigate
                          </button>
                          <button
                            className="btn-action resolve"
                            onClick={() => handleAlertAction(alert.id, 'resolve')}
                            disabled={isLoading}
                          >
                            Resolve
                          </button>
                          <button
                            className="btn-action block"
                            onClick={() => handleAlertAction(alert.id, 'block')}
                            disabled={isLoading}
                          >
                            Block
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Rules Tab */}
        {activeTab === 'rules' && (
          <div className="tab-content">
            <div className="content-header">
              <h2>Fraud Detection Rules</h2>
              <button className="btn-primary-fr">Add New Rule</button>
            </div>

            <div className="rules-grid">
              {fraudRules.map(rule => (
                <div key={rule.id} className={`rule-card ${rule.status}`}>
                  <div className="rule-header">
                    <h3>{rule.name}</h3>
                    <div className="rule-toggle">
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={rule.status === 'active'}
                          onChange={() => handleRuleToggle(rule.id)}
                          disabled={isLoading}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                      <span className={`rule-status ${rule.status}`}>
                        {rule.status === 'active' ? 'Active' : 'Paused'}
                      </span>
                    </div>
                  </div>
                  
                  <p className="rule-description">{rule.description}</p>
                  
                  <div className="rule-stats">
                    <div className="stat">
                      <span className="stat-label">Threshold:</span>
                      <span className="stat-value">{rule.threshold}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Triggers:</span>
                      <span className="stat-value">{rule.triggers}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Last Triggered:</span>
                      <span className="stat-value">{formatDateTime(rule.lastTriggered)}</span>
                    </div>
                  </div>
                  
                  <div className="rule-actions">
                    <button className="btn-action edit">Edit Rule</button>
                    <button className="btn-action delete">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suspicious Users Tab */}
        {activeTab === 'users' && (
          <div className="tab-content">
            <div className="content-header">
              <h2>Suspicious Users</h2>
            </div>

            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Risk Score</th>
                    <th>Alerts</th>
                    <th>Status</th>
                    <th>Last Activity</th>
                    <th>Reason</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {suspiciousUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div className="user-info">
                          <div className="user-avatar">
                            {user.name.charAt(0)}
                          </div>
                          <div className="user-details">
                            <div className="user-name">{user.name}</div>
                            <div className="user-email">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`risk-score ${getRiskScoreColor(user.riskScore)}`}>
                          {user.riskScore}/100
                        </span>
                      </td>
                      <td>
                        <span className="alert-count">{user.alerts}</span>
                      </td>
                      <td>
                        <span className={`user-status ${user.status}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td>{formatDateTime(user.lastActivity)}</td>
                      <td>{user.reason}</td>
                      <td>
                        <div className="table-actions">
                          <button className="btn-action view">View</button>
                          <button className="btn-action block">Block</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Patterns Tab */}
        {activeTab === 'patterns' && (
          <div className="tab-content">
            <div className="content-header">
              <h2>Fraud Patterns</h2>
            </div>

            <div className="patterns-grid">
              {transactionPatterns.map(pattern => (
                <div key={pattern.id} className={`pattern-card ${pattern.severity}`}>
                  <div className="pattern-header">
                    <h3>{pattern.pattern}</h3>
                    <span className={`severity-badge severity-${pattern.severity}`}>
                      {pattern.severity.charAt(0).toUpperCase() + pattern.severity.slice(1)}
                    </span>
                  </div>
                  
                  <p className="pattern-description">{pattern.description}</p>
                  
                  <div className="pattern-stats">
                    <div className="stat">
                      <span className="stat-label">Occurrences:</span>
                      <span className="stat-value">{pattern.occurrences}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Trend:</span>
                      <span className={`stat-value trend-${pattern.trend}`}>
                        {pattern.trend === 'increasing' && '📈'}
                        {pattern.trend === 'decreasing' && '📉'}
                        {pattern.trend === 'stable' && '➡️'}
                        {pattern.trend}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Alert Details Modal */}
      {showModal && selectedAlert && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Alert Details - {selectedAlert.id}</h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="alert-detail-sections">
                <div className="detail-section">
                  <h3>Alert Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Type:</strong>
                      <span>{selectedAlert.type}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Severity:</strong>
                      <span className={`severity-badge ${getSeverityConfig(selectedAlert.severity).class}`}>
                        {getSeverityConfig(selectedAlert.severity).text}
                      </span>
                    </div>
                    <div className="detail-item">
                      <strong>Status:</strong>
                      <span className={`status-badge ${getStatusConfig(selectedAlert.status).class}`}>
                        {getStatusConfig(selectedAlert.status).text}
                      </span>
                    </div>
                    <div className="detail-item">
                      <strong>Risk Score:</strong>
                      <span className={`risk-score ${getRiskScoreColor(selectedAlert.riskScore)}`}>
                        {selectedAlert.riskScore}/100
                      </span>
                    </div>
                    <div className="detail-item">
                      <strong>Timestamp:</strong>
                      <span>{new Date(selectedAlert.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Transaction Details</h3>
                  <div className="detail-grid">
                    {selectedAlert.user && (
                      <div className="detail-item">
                        <strong>User:</strong>
                        <span>{selectedAlert.user}</span>
                      </div>
                    )}
                    {selectedAlert.vendor && (
                      <div className="detail-item">
                        <strong>Vendor:</strong>
                        <span>{selectedAlert.vendor}</span>
                      </div>
                    )}
                    {selectedAlert.amount && (
                      <div className="detail-item">
                        <strong>Amount:</strong>
                        <span>${selectedAlert.amount}</span>
                      </div>
                    )}
                    {selectedAlert.paymentMethod && (
                      <div className="detail-item">
                        <strong>Payment Method:</strong>
                        <span>{selectedAlert.paymentMethod}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Location & Network</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <strong>Location:</strong>
                      <span>{selectedAlert.location}</span>
                    </div>
                    <div className="detail-item">
                      <strong>IP Address:</strong>
                      <span>{selectedAlert.ipAddress}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Description</h3>
                  <p className="alert-description-full">{selectedAlert.description}</p>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeModal}>
                Close
              </button>
              {selectedAlert.status === 'active' && (
                <div className="modal-actions">
                  <button
                    className="btn-action investigate"
                    onClick={() => {
                      handleAlertAction(selectedAlert.id, 'investigate');
                      closeModal();
                    }}
                  >
                    Investigate
                  </button>
                  <button
                    className="btn-action resolve"
                    onClick={() => {
                      handleAlertAction(selectedAlert.id, 'resolve');
                      closeModal();
                    }}
                  >
                    Resolve
                  </button>
                  <button
                    className="btn-action block"
                    onClick={() => {
                      handleAlertAction(selectedAlert.id, 'block');
                      closeModal();
                    }}
                  >
                    Block
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudPanel;
