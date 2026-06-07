<template>
    <div >
      <div class="fin-header-text">Audit readiness, document management, and findings tracking</div>

      <div class="as-readiness-main">
        <div class="as-gauge">
          <div class="as-gauge-bg">
            <div class="as-gauge-inner">
              <span class="as-gauge-text">87%</span>
            </div>
          </div>
        </div>
        <div class="as-readiness-info">
          <div class="as-readiness-title">Audit Readiness Score</div>
          <div class="as-readiness-sub">Based on 6 compliance categories</div>
          <div class="as-readiness-status">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>Ready for external audit</span>
          </div>
        </div>
        <div class="as-metrics">
          <div class="as-metric-card">
            <div class="as-metric-label">Approval Workflows</div>
            <div class="as-metric-value">93%</div>
            <div class="as-metric-bar"><div class="as-metric-fill" style="width:93%;background:#228b22"></div></div>
          </div>
          <div class="as-metric-card">
            <div class="as-metric-label">Tax Compliance</div>
            <div class="as-metric-value">100%</div>
            <div class="as-metric-bar"><div class="as-metric-fill" style="width:100%;background:#228b22"></div></div>
          </div>
          <div class="as-metric-card">
            <div class="as-metric-label">Receipt Validation</div>
            <div class="as-metric-value">100%</div>
            <div class="as-metric-bar"><div class="as-metric-fill" style="width:100%;background:#228b22"></div></div>
          </div>
        </div>
      </div>

      <div class="as-tabs">
        <div class="as-tab" :class="{active: activeTab === 'overview'}" @click="activeTab = 'overview'">Overview</div>
        <div class="as-tab" :class="{active: activeTab === 'vault'}" @click="activeTab = 'vault'">Document Vault</div>
        <div class="as-tab" :class="{active: activeTab === 'activity'}" @click="activeTab = 'activity'">Activity</div>
        <div class="as-tab" :class="{active: activeTab === 'findings'}" @click="activeTab = 'findings'">Findings</div>
      </div>

      <div id="as-overview" v-show="activeTab === 'overview'">
        <div class="as-compliance-grid">
          <div class="as-comp-card"><div class="as-comp-title">Receipt Validation</div><div class="as-comp-status excellent">Excellent</div><div class="as-comp-bar"><div class="as-comp-fill" style="width:100%"></div></div><div class="as-comp-pct excellent">100%</div></div>
          <div class="as-comp-card"><div class="as-comp-title">Approval Workflows</div><div class="as-comp-status excellent">Excellent</div><div class="as-comp-bar"><div class="as-comp-fill" style="width:90%"></div></div><div class="as-comp-pct excellent">90%</div></div>
          <div class="as-comp-card"><div class="as-comp-title">Tax Compliance</div><div class="as-comp-status excellent">Excellent</div><div class="as-comp-bar"><div class="as-comp-fill" style="width:100%"></div></div><div class="as-comp-pct excellent">100%</div></div>
        </div>
        <div class="as-compliance-grid">
          <div class="as-comp-card"><div class="as-comp-title">Budget Controls</div><div class="as-comp-status good">Good</div><div class="as-comp-bar"><div class="as-comp-fill warning" style="width:80%"></div></div><div class="as-comp-pct warning">80%</div></div>
          <div class="as-comp-card"><div class="as-comp-title">CAPEX Documentation</div><div class="as-comp-status excellent">Excellent</div><div class="as-comp-bar"><div class="as-comp-fill" style="width:100%"></div></div><div class="as-comp-pct excellent">100%</div></div>
          <div class="as-comp-card"><div class="as-comp-title">Audit Trail</div><div class="as-comp-status good">Good</div><div class="as-comp-bar"><div class="as-comp-fill warning" style="width:75%"></div></div><div class="as-comp-pct warning">75%</div></div>
        </div>
        <div class="as-summary-grid">
          <div class="as-summary-card green"><div class="as-summary-value">42</div><div class="as-summary-label">Documents Verified</div><div class="as-summary-detail">Out of 48 total</div></div>
          <div class="as-summary-card orange"><div class="as-summary-value">6</div><div class="as-summary-label">Pending Review</div><div class="as-summary-detail">Documents awaiting</div></div>
          <div class="as-summary-card red"><div class="as-summary-value">3</div><div class="as-summary-label">Open Findings</div><div class="as-summary-detail">Require attention</div></div>
          <div class="as-summary-card blue"><div class="as-summary-value">Dec 2023</div><div class="as-summary-label">Last Audit</div><div class="as-summary-detail">External audit</div></div>
        </div>
      </div>

      <div id="as-vault" v-show="activeTab === 'vault'">
        <div class="as-filter-bar">
          <div class="as-filter-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="M21 21l-4.35-4.35"></path></svg>
            <input type="text" placeholder="Search Document...">
          </div>
          <button class="as-filter-select" style="min-width:42px;padding:10px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg></button>
          <div class="as-filter-select"><span>All Status</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></div>
          <div class="as-filter-select"><span>All Categories</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></div>
        </div>
        <div class="as-doc-grid">
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Verified</span></div>
            <div class="as-doc-name">Q4 2023 Financial Statements.pdf</div>
            <div class="as-doc-meta"><span>2.4 MB</span><span>Financial</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Jane Smith</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Verified</span></div>
            <div class="as-doc-name">CAPEX Proposals 2023.zip</div>
            <div class="as-doc-meta"><span>5.2 MB</span><span>CAPEX</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Jane Smith</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Verified</span></div>
            <div class="as-doc-name">Annual Budget 2024.xlsx</div>
            <div class="as-doc-meta"><span>1.8 MB</span><span>Budget</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Mike Johnson</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Verified</span></div>
            <div class="as-doc-name">Expense Policy v2.0.pdf</div>
            <div class="as-doc-meta"><span>425 KB</span><span>Policy</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Jane Smith</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Pending</span></div>
            <div class="as-doc-name">VAT Returns - Dec 2023.pdf</div>
            <div class="as-doc-meta"><span>856 KB</span><span>Tax</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Jane Smith</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
          <div class="as-doc-card">
            <div class="as-doc-status"><span class="as-doc-badge pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Pending</span></div>
            <div class="as-doc-name">Bank Reconciliation - Dec 2023.pdf</div>
            <div class="as-doc-meta"><span>1.2 MB</span><span>Financial</span></div>
            <div class="as-doc-footer"><div class="as-doc-uploader"><div class="as-uploader-avatar"><svg viewBox="0 0 35 35" fill="none"><circle cx="17.5" cy="17.5" r="17.5" fill="#c4c4c4"/><circle cx="17.5" cy="13" r="6" fill="#f5d0c0"/><ellipse cx="17.5" cy="28" rx="9" ry="7" fill="#f5d0c0"/></svg></div><div><div class="as-uploader-name">Jane Smith</div><div class="as-uploader-date">2024-01-15</div></div></div><div class="as-doc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div></div>
          </div>
        </div>
      </div>

      <div id="as-activity" v-show="activeTab === 'activity'">
        <div class="as-activity-list">
          <div class="as-activity-card">
            <div class="as-activity-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg></div>
            <div class="as-activity-content">
              <div class="as-activity-meta"><div class="as-activity-user"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Jane Smith</div><div class="as-activity-time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 2 hours ago</div></div>
              <div class="as-activity-title">Document uploaded</div>
              <div class="as-activity-detail">Q4 2023 Financial Statements.pdf</div>
            </div>
          </div>
          <div class="as-activity-card">
            <div class="as-activity-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>
            <div class="as-activity-content">
              <div class="as-activity-meta"><div class="as-activity-user"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Mike Johnson</div><div class="as-activity-time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 2 hours ago</div></div>
              <div class="as-activity-title">Finding resolved</div>
              <div class="as-activity-detail">Budget variance explanation - IT Dept</div>
            </div>
          </div>
          <div class="as-activity-card">
            <div class="as-activity-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>
            <div class="as-activity-content">
              <div class="as-activity-meta"><div class="as-activity-user"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> Audit Team</div><div class="as-activity-time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 2 hours ago</div></div>
              <div class="as-activity-title">Document verified</div>
              <div class="as-activity-detail">Annual Budget 2024.xlsx</div>
            </div>
          </div>
          <div class="as-activity-card">
            <div class="as-activity-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg></div>
            <div class="as-activity-content">
              <div class="as-activity-meta"><div class="as-activity-user"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg> System</div><div class="as-activity-time"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 2 hours ago</div></div>
              <div class="as-activity-title">New finding created</div>
              <div class="as-activity-detail">Missing receipt for expense #EXP-2023-1542</div>
            </div>
          </div>
        </div>
      </div>

      <div id="as-findings" v-show="activeTab === 'findings'">
        <div class="as-filter-bar">
          <div class="as-filter-input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="M21 21l-4.35-4.35"></path></svg>
            <input type="text" placeholder="Search Findings...">
          </div>
          <button class="as-filter-select" style="min-width:42px;padding:10px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg></button>
          <div class="as-filter-select"><span>All Severity</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></div>
          <div class="as-filter-select"><span>All Status</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></div>
        </div>
        <div class="as-findings-table">
          <div class="as-fth">
            <div>Finding</div><div>Category</div><div>Assigned To</div><div>Due Date</div><div>Severity</div><div>Status</div>
          </div>
          <div class="as-ftr">
            <div class="as-finding-title">Missing receipt for expense #EXP-2023-1542</div>
            <div><span class="as-cat-badge">Receipts</span></div>
            <div>John Doe</div>
            <div>2024-01-25</div>
            <div><span class="as-sev-badge medium"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> Medium</span></div>
            <div><span class="as-stat-badge open"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Open</span></div>
          </div>
          <div class="as-ftr">
            <div class="as-finding-title">Approval signature missing on advance #ADV-2023-089</div>
            <div><span class="as-cat-badge">Approvals</span></div>
            <div>Jane Smith</div>
            <div>2024-01-20</div>
            <div><span class="as-sev-badge high"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> High</span></div>
            <div><span class="as-stat-badge in-progress"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg> In Progress</span></div>
          </div>
          <div class="as-ftr">
            <div class="as-finding-title">Budget variance explanation required - IT Dept</div>
            <div><span class="as-cat-badge">Budget</span></div>
            <div>Mike Johnson</div>
            <div>2024-01-15</div>
            <div><span class="as-sev-badge low"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Low</span></div>
            <div><span class="as-stat-badge resolved"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> Resolved</span></div>
          </div>
          <div class="as-ftr">
            <div class="as-finding-title">WHT certificate not attached to invoice #INV-2023-452</div>
            <div><span class="as-cat-badge">Tax</span></div>
            <div>Sarah Williams</div>
            <div>2024-01-22</div>
            <div><span class="as-sev-badge medium"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> Medium</span></div>
            <div><span class="as-stat-badge open"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Open</span></div>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('overview')

</script>
