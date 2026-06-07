<template>
    <div >
      <div class="fin-header-text">Tax filings, compliance status, and audit trail management</div>
      <div class="flex-sb mb10">
        <div class="pr-tabs">
          <div class="pr-tab" :class="{active: activeTab === 'calendar'}" @click="activeTab = 'calendar'">Tax Calendar</div>
          <div class="pr-tab" :class="{active: activeTab === 'log'}" @click="activeTab = 'log'">Tax Log</div>
          <div class="pr-tab" :class="{active: activeTab === 'compliance'}" @click="activeTab = 'compliance'">Compliance</div>
          <div class="pr-tab" :class="{active: activeTab === 'audit'}" @click="activeTab = 'audit'">Audit Log</div>
        </div>
        <div class="flex-g8">
          <button class="action-btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export</button>
        </div>
      </div>

      <div class="pr-cards">
        <div class="pr-card orange">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>
          <div class="pr-card-label">Upcoming Deadlines</div>
          <div class="pr-card-value">5</div>
          <div class="pr-card-sub">Next: VAT due Apr 21</div>
        </div>
        <div class="pr-card green">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
          <div class="pr-card-label">Filed Returns</div>
          <div class="pr-card-value">12</div>
          <div class="pr-card-sub">This fiscal year</div>
        </div>
        <div class="pr-card purple">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          <div class="pr-card-label">Compliance Score</div>
          <div class="pr-card-value">94%</div>
          <div class="pr-card-sub">Good standing</div>
        </div>
        <div class="pr-card yellow">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          <div class="pr-card-label">Open Audits</div>
          <div class="pr-card-value">2</div>
          <div class="pr-card-sub">1 overdue</div>
        </div>
      </div>

      <div id="tc-calendar" v-show="activeTab === 'calendar'">
        <div class="tc-section-title">Tax Calendar 2024</div>
        <div class="pr-table-wrap">
          <table class="pr-table">
            <thead><tr><th>Tax Type</th><th>Filing Period</th><th>Due Date</th><th>Status</th><th>Amount Due</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>VAT</td><td>March 2024</td><td>Apr 21, 2024</td><td><span class="tc-stat-amber">Upcoming</span></td><td>&#8358;1,250,000</td><td><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> File</button></td></tr>
              <tr><td>CIT</td><td>Q1 2024</td><td>May 15, 2024</td><td><span class="tc-stat-amber">Upcoming</span></td><td>&#8358;4,800,000</td><td><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Prepare</button></td></tr>
              <tr><td>PAYE</td><td>March 2024</td><td>Apr 10, 2024</td><td><span class="tc-stat-red">Overdue</span></td><td>&#8358;890,000</td><td><button class="bt-view-btn red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> File Now</button></td></tr>
              <tr><td>WHT</td><td>March 2024</td><td>Apr 15, 2024</td><td><span class="tc-stat-green">Filed</span></td><td>&#8358;420,000</td><td><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Receipt</button></td></tr>
              <tr><td>NHF</td><td>March 2024</td><td>Apr 10, 2024</td><td><span class="tc-stat-green">Filed</span></td><td>&#8358;185,000</td><td><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Receipt</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="tc-log" v-show="activeTab === 'log'">
        <div class="tc-toolbar">
          <div class="fin-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" placeholder="Search tax records...">
          </div>
          <div class="fin-tool-btn"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg> Filter</div>
          <div class="fin-tool-btn"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Tax Type</div>
        </div>
        <div class="pr-table-wrap">
          <table class="pr-table">
            <thead><tr><th>Date</th><th>Tax Type</th><th>Reference</th><th>Amount</th><th>Status</th><th>Filed By</th></tr></thead>
            <tbody>
              <tr><td>Mar 28, 2024</td><td>WHT</td><td>WHT-2024-089</td><td>&#8358;420,000</td><td><span class="tc-stat-green">Filed</span></td><td>Jane Smith</td></tr>
              <tr><td>Mar 25, 2024</td><td>NHF</td><td>NHF-2024-021</td><td>&#8358;185,000</td><td><span class="tc-stat-green">Filed</span></td><td>Jane Smith</td></tr>
              <tr><td>Mar 15, 2024</td><td>CIT</td><td>CIT-Q1-2024</td><td>&#8358;4,800,000</td><td><span class="tc-stat-amber">In Progress</span></td><td>Mike Johnson</td></tr>
              <tr><td>Feb 20, 2024</td><td>VAT</td><td>VAT-2024-037</td><td>&#8358;1,120,000</td><td><span class="tc-stat-green">Filed</span></td><td>Jane Smith</td></tr>
              <tr><td>Feb 10, 2024</td><td>PAYE</td><td>PAYE-2024-044</td><td>&#8358;875,000</td><td><span class="tc-stat-green">Filed</span></td><td>Mike Johnson</td></tr>
              <tr><td>Jan 31, 2024</td><td>CIT</td><td>CIT-Q4-2023</td><td>&#8358;4,500,000</td><td><span class="tc-stat-green">Filed</span></td><td>Jane Smith</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="tc-compliance" v-show="activeTab === 'compliance'">
        <div style="font-size:16px;font-weight:700;color:#000;margin:16px 0 12px">Compliance Status</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div style="background:#fff;border-radius:10px;padding:20px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(0,180,84,0.15);display:flex;align-items:center;justify-content:center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#228b22" stroke-width="1.5" width="22" height="22"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
              </div>
              <div><div style="font-size:16px;font-weight:700;color:#000">Tax Filing</div><div style="font-size:12px;color:#666">All returns filed on time</div></div>
              <span style="margin-left:auto;background:#228b2220;color:#228b22;padding:2px 10px;border-radius:10px;font-size:12px">Compliant</span>
            </div>
            <div style="height:6px;background:#e5e5e5;border-radius:10px;overflow:hidden"><div style="width:100%;height:6px;background:#228b22;border-radius:10px"></div></div>
          </div>
          <div style="background:#fff;border-radius:10px;padding:20px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(0,180,84,0.15);display:flex;align-items:center;justify-content:center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#228b22" stroke-width="1.5" width="22" height="22"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              </div>
              <div><div style="font-size:16px;font-weight:700;color:#000">Withholding Tax</div><div style="font-size:12px;color:#666">All remittances up to date</div></div>
              <span style="margin-left:auto;background:#228b2220;color:#228b22;padding:2px 10px;border-radius:10px;font-size:12px">Compliant</span>
            </div>
            <div style="height:6px;background:#e5e5e5;border-radius:10px;overflow:hidden"><div style="width:100%;height:6px;background:#228b22;border-radius:10px"></div></div>
          </div>
          <div style="background:#fff;border-radius:10px;padding:20px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(243,157,28,0.15);display:flex;align-items:center;justify-content:center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#f39d1c" stroke-width="1.5" width="22" height="22"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
              </div>
              <div><div style="font-size:16px;font-weight:700;color:#000">PAYE Remittance</div><div style="font-size:12px;color:#666">Last remittance overdue</div></div>
              <span style="margin-left:auto;background:#f39d1c20;color:#f39d1c;padding:2px 10px;border-radius:10px;font-size:12px">Pending</span>
            </div>
            <div style="height:6px;background:#e5e5e5;border-radius:10px;overflow:hidden"><div style="width:60%;height:6px;background:#f39d1c;border-radius:10px"></div></div>
          </div>
          <div style="background:#fff;border-radius:10px;padding:20px">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="width:44px;height:44px;border-radius:50%;background:rgba(49,62,178,0.15);display:flex;align-items:center;justify-content:center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#313eb2" stroke-width="1.5" width="22" height="22"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </div>
              <div><div style="font-size:16px;font-weight:700;color:#000">Statutory Returns</div><div style="font-size:12px;color:#666">Returns submitted to regulators</div></div>
              <span style="margin-left:auto;background:#313eb220;color:#313eb2;padding:2px 10px;border-radius:10px;font-size:12px">In Review</span>
            </div>
            <div style="height:6px;background:#e5e5e5;border-radius:10px;overflow:hidden"><div style="width:75%;height:6px;background:#313eb2;border-radius:10px"></div></div>
          </div>
        </div>
      </div>

      <div id="tc-audit" v-show="activeTab === 'audit'">
        <div class="tc-toolbar">
          <div class="fin-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="text" placeholder="Search audit records...">
          </div>
          <div class="fin-tool-btn"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg> Filter</div>
          <div class="fin-tool-btn"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Status</div>
        </div>
        <div class="pr-table-wrap">
          <table class="pr-table">
            <thead><tr><th>Audit ID</th><th>Type</th><th>Period</th><th>Status</th><th>Findings</th><th>Action Date</th></tr></thead>
            <tbody>
              <tr><td>AUD-2024-001</td><td>Internal - VAT</td><td>Q1 2024</td><td><span class="tc-stat-green">Completed</span></td><td>2 minor adjustments</td><td>Mar 20, 2024</td></tr>
              <tr><td>AUD-2024-002</td><td>Internal - PAYE</td><td>Q1 2024</td><td><span class="tc-stat-blue">In Progress</span></td><td>Under review</td><td>Mar 18, 2024</td></tr>
              <tr><td>AUD-2024-003</td><td>Regulatory - FIRS</td><td>FY 2023</td><td><span class="tc-stat-amber">Scheduled</span></td><td>-</td><td>Apr 25, 2024</td></tr>
              <tr><td>AUD-2024-004</td><td>External - CIT</td><td>FY 2023</td><td><span class="tc-stat-amber">Pending</span></td><td>Awaiting documents</td><td>May 10, 2024</td></tr>
              <tr><td>AUD-2023-012</td><td>Internal - WHT</td><td>Q4 2023</td><td><span class="tc-stat-green">Completed</span></td><td>No material findings</td><td>Jan 15, 2024</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('calendar')

</script>
