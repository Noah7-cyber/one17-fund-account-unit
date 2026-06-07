<template>
    <div >
      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M12 6v6l4 2"/></svg>
            </div>
            <div class="kpi-badge up"><svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg> + 5 %</div>
          </div>
          <div class="kpi-value">87%<br><span class="kpi-sub">Petty Cash Liquidation</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(243,157,28,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#f39d1c" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <div class="kpi-badge down"><svg viewBox="0 0 24 24" fill="none" stroke="#e50303" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg> - 8 %</div>
          </div>
          <div class="kpi-value">$2.4M<br><span class="kpi-sub">12 Items</span><span class="kpi-sub">Outstanding Advances</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
            </div>
            <div class="kpi-badge up"><svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg> + 2 days</div>
          </div>
          <div class="kpi-value">28<br><span class="kpi-sub">Days</span><span class="kpi-sub">Days Payable Outstanding</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(243,157,28,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#f39d1c" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <div class="kpi-badge down"><svg viewBox="0 0 24 24" fill="none" stroke="#e50303" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg> - 3 days</div>
          </div>
          <div class="kpi-value">35<br><span class="kpi-sub">Days</span><span class="kpi-sub">Days Payable Outstanding</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
            </div>
            <div class="kpi-badge up"><svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg> On track</div>
          </div>
          <div class="kpi-value">72%<br><span class="kpi-sub">YTD</span><span class="kpi-sub">Budget Utilization</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
            </div>
            <div class="kpi-badge up"><svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg> + 12 %</div>
          </div>
          <div class="kpi-value">65%<br><span class="kpi-sub">CAPEX Implementation</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
            </div>
            <div class="kpi-badge up">Perfect</div>
          </div>
          <div class="kpi-value">100%<br><span class="kpi-sub">Tax Filing Timeliness</span></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:rgba(0,180,84,0.4)">
              <svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
            </div>
            <div class="kpi-badge up"><svg viewBox="0 0 24 24" fill="none" stroke="#00b454" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg> + 0.3 %</div>
          </div>
          <div class="kpi-value">8.4<br><span class="kpi-sub">/10</span><span class="kpi-sub">Financial Health Index</span></div>
        </div>
      </div>

      <div class="action-bar">
        <button class="action-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Log Petty Cash</button>
        <button class="action-btn blue"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M12 6v6l4 2"/></svg> Request Advance</button>
        <button class="action-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M3 3h18v18H3z"/><path d="M3 9h18"/><path d="M9 3v18"/></svg> Submit CAPEX</button>
        <button class="action-btn blue"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg> Record Invoice</button>
        <button class="action-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Upload Budget</button>
        <button class="action-btn gray"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Generate Report</button>
      </div>

      <div class="charts-row">
        <div class="chart-card">
          <div class="chart-title">Budget vs Actual<br>By Department (&#8358; Millions)</div>
          <div class="chart-body-wrap">
            <div class="chart-y-axis"><span>&#8358;10M</span><span>&#8358;7.5M</span><span>&#8358;5M</span><span>&#8358;2.5M</span><span>&#8358;0M</span></div>
            <div class="bar-chart">
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:153px"></div><div class="bar blue" style="height:128px"></div></div><div class="chart-x-label">HR</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:222px"></div><div class="bar blue" style="height:266px"></div></div><div class="chart-x-label">IT</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:192px"></div><div class="bar blue" style="height:178px"></div></div><div class="chart-x-label">Sales</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:210px"></div><div class="bar blue" style="height:200px"></div></div><div class="chart-x-label">Ops</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:75px"></div><div class="bar blue" style="height:84px"></div></div><div class="chart-x-label">Finance</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar green" style="height:122px"></div><div class="bar blue" style="height:112px"></div></div><div class="chart-x-label">Marketing</div></div>
            </div>
          </div>
          <div class="chart-legend"><div class="legend-item"><div class="legend-swatch" style="background:#228b22"></div> Budget</div><div class="legend-item"><div class="legend-swatch" style="background:#313eb2"></div> Actual</div></div>
        </div>
        <div class="chart-card">
          <div class="chart-title">Payables vs Receivables<br>Aging Analysis</div>
          <div class="chart-body-wrap">
            <div class="chart-y-axis"><span>&#8358;8M</span><span>&#8358;6M</span><span>&#8358;4M</span><span>&#8358;2M</span><span>&#8358;0M</span></div>
            <div class="bar-chart">
              <div class="bar-col"><div class="bar-group"><div class="bar red" style="height:153px"></div><div class="bar green-bright" style="height:128px"></div></div><div class="chart-x-label">0-30 days</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar red" style="height:222px"></div><div class="bar green-bright" style="height:266px"></div></div><div class="chart-x-label">31-60 days</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar red" style="height:210px"></div><div class="bar green-bright" style="height:200px"></div></div><div class="chart-x-label">61-90 days</div></div>
              <div class="bar-col"><div class="bar-group"><div class="bar red" style="height:122px"></div><div class="bar green-bright" style="height:112px"></div></div><div class="chart-x-label">&gt;90 days</div></div>
            </div>
          </div>
          <div class="chart-legend"><div class="legend-item"><div class="legend-swatch" style="background:#e50303"></div> Payables</div><div class="legend-item"><div class="legend-swatch" style="background:#00b454"></div> Receivables</div></div>
        </div>
      </div>

      <div class="bottom-row">
        <div class="chart-card">
          <div class="chart-title">Expense Trend<br>Petty Cash vs Cash Advances (6 months)</div>
          <svg style="width:100%;height:280px;display:block" viewBox="0 0 566 310" preserveAspectRatio="xMidYMid meet">
            <text x="0" y="25" font-size="12.24px" font-weight="300" fill="#000">&#8358;1000K</text>
            <text x="0" y="95" font-size="12.24px" font-weight="300" fill="#000">&#8358;750K</text>
            <text x="0" y="165" font-size="12.24px" font-weight="300" fill="#000">&#8358;500K</text>
            <text x="0" y="235" font-size="12.24px" font-weight="300" fill="#000">&#8358;250K</text>
            <text x="0" y="280" font-size="12.24px" font-weight="300" fill="#000">&#8358;0M</text>
            <line x1="60" y1="20" x2="550" y2="20" stroke="#eee" stroke-dasharray="4"/>
            <line x1="60" y1="90" x2="550" y2="90" stroke="#eee" stroke-dasharray="4"/>
            <line x1="60" y1="160" x2="550" y2="160" stroke="#eee" stroke-dasharray="4"/>
            <line x1="60" y1="230" x2="550" y2="230" stroke="#eee" stroke-dasharray="4"/>
            <line x1="60" y1="278" x2="550" y2="278" stroke="#eee"/>
            <polyline points="130,230 205,190 280,165 355,100 430,130 505,55" fill="none" stroke="#228b22" stroke-width="3"/>
            <polyline points="130,240 205,210 280,175 355,125 430,105 505,85" fill="none" stroke="#313eb2" stroke-width="3" stroke-dasharray="6,3"/>
            <text x="130" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">Jan</text>
            <text x="205" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">Feb</text>
            <text x="280" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">Mar</text>
            <text x="355" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">Apr</text>
            <text x="430" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">May</text>
            <text x="505" y="295" font-size="12.24px" font-family="Inter,sans-serif" text-anchor="middle">June</text>
            <rect x="300" y="80" width="130" height="60" rx="10" fill="#fff" stroke="#ddd" stroke-width="1"/>
            <text x="310" y="100" font-size="11px" fill="#000">Apr</text>
            <text x="310" y="118" font-size="11px" fill="#228b22">Petty Cash: &#8358;490M</text>
            <text x="310" y="134" font-size="11px" fill="#313eb2">Cash Advances: &#8358;510M</text>
          </svg>
          <div class="chart-legend"><div class="legend-item"><div class="legend-swatch" style="background:#228b22"></div> Petty Cash</div><div class="legend-item"><div class="legend-swatch" style="background:#313eb2"></div> Cash Advances</div></div>
        </div>
        <div class="chart-card">
          <div class="chart-title">Compliance Status<br>Overall completion rate</div>
          <div class="donut-section">
            <svg width="260" height="260" viewBox="0 0 260 260">
              <circle cx="130" cy="130" r="100" fill="none" stroke="#f39d1c" stroke-width="38"/>
              <circle cx="130" cy="130" r="100" fill="none" stroke="#00b454" stroke-width="38" stroke-dasharray="534 94" stroke-linecap="butt" transform="rotate(-90,130,130)"/>
              <circle cx="130" cy="130" r="78" fill="#fff"/>
              <text x="130" y="137" text-anchor="middle" font-size="18px" font-weight="700" fill="#000" font-family="Source Sans Pro,sans-serif">Pending 15</text>
            </svg>
            <div class="donut-value">85%<br>Compliance Rate</div>
            <div class="donut-legend"><div class="legend-item"><div class="legend-swatch" style="background:#228b22"></div> Completed</div><div class="legend-item"><div class="legend-swatch" style="background:#f39d1c"></div> Pending</div></div>
          </div>
        </div>
      </div>

      <div class="priority-alerts">
        <div class="priority-header">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M12 7v6M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>
          <span>Priority Alerts</span>
        </div>
        <div class="alerts-grid">
          <div class="alert-card red"><div class="alert-dot"></div><div>3 overdue advances &gt;30 days (&#8358;450K)<br><span class="alert-tag">Expenses</span></div></div>
          <div class="alert-card amber"><div class="alert-dot"></div><div>Budget overspend in IT Department (+12%)<br><span class="alert-tag">Budget</span></div></div>
          <div class="alert-card red"><div class="alert-dot"></div><div>VAT filing due in 2 days<br><span class="alert-tag">Tax</span></div></div>
          <div class="alert-card amber"><div class="alert-dot"></div><div>High DSO &mdash; ABC Customer (67 days)<br><span class="alert-tag">Receivables</span></div></div>
          <div class="alert-card green"><div class="alert-dot"></div><div>100% petty cash liquidated this week<br><span class="alert-tag">Expenses</span></div></div>
        </div>
      </div>
    </div>

</template>
