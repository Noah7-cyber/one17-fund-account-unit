<template>
    <div >
      <div class="bt-header-row">
        <div class="bt-subtitle">Budget Tracker<small>Real-time budget monitoring and variance analysis</small></div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button class="action-btn btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" width="20" height="20"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export Report
          </button>
          <button class="action-btn green btn-solid">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" width="20" height="20"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Upload Budget
          </button>
        </div>
      </div>

      <div class="bt-body" style="padding-top:24px">
        <div class="bt-cards">
          <div class="bt-card">
            <div class="bt-card-label">Total Budget</div>
            <div class="bt-card-value">&#8358;85.0M</div>
            <div class="bt-card-sub">FY 2024</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-label">Actual Spend</div>
            <div class="bt-card-value green">&#8358;61.2M</div>
            <div class="bt-card-sub">YTD</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-label">Variance</div>
            <div class="bt-card-value green">&#8358;-23.8M</div>
            <div class="bt-card-sub">Under budget</div>
          </div>
          <div class="bt-card">
            <div class="bt-card-label">Utilization Rate</div>
            <div class="bt-card-value blue">72%</div>
            <div class="bt-card-sub"><div style="width:216px;height:7px;background:#d9d9d9;border-radius:10px;margin-top:4px"><div style="width:148px;height:7px;background:#00b454;border-radius:10px"></div></div></div>
          </div>
        </div>

        <div class="bt-section-header">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          <span>Budget Alerts</span>
        </div>
        <div class="bt-alerts">
          <div class="bt-alert-card red">
            <div class="bt-alert-badges">
              <span class="bt-alert-badge bt-alert-badge-outline" style="color:#e50303">IT</span>
              <span class="bt-alert-badge bt-alert-badge-filled" style="color:#e50303">High</span>
            </div>
            <div class="bt-alert-text">Budget overspend by 12% (&#8358;3M)</div>
          </div>
          <div class="bt-alert-card amber">
            <div class="bt-alert-badges">
              <span class="bt-alert-badge bt-alert-badge-outline" style="color:#f39d1c">Sales</span>
            </div>
            <div class="bt-alert-text">Budget under-utilized by 30%</div>
          </div>
          <div class="bt-alert-card amber">
            <div class="bt-alert-badges">
              <span class="bt-alert-badge bt-alert-badge-outline" style="color:#f39d1c">Operations</span>
            </div>
            <div class="bt-alert-text">Budget under-utilized by 22.5%</div>
          </div>
        </div>

        <div class="bt-charts">
          <div class="bt-chart-panel" style="flex:0 0 520px">
            <div class="bt-chart-title">Monthly Budget vs Actual</div>
            <svg viewBox="0 0 540 320" style="width:100%;height:auto;display:block">
              <line x1="52" y1="20" x2="52" y2="250" stroke="#e5e5e5"/>
              <line x1="52" y1="250" x2="520" y2="250" stroke="#e5e5e5"/>
              <text x="44" y="254" text-anchor="end" font-family="Inter" font-size="12" fill="#000">0</text>
              <text x="44" y="171" text-anchor="end" font-family="Inter" font-size="12" fill="#000">3</text>
              <text x="44" y="88" text-anchor="end" font-family="Inter" font-size="12" fill="#000">6</text>
              <text x="44" y="24" text-anchor="end" font-family="Inter" font-size="12" fill="#000">9</text>
              <line x1="52" y1="170" x2="520" y2="170" stroke="#00001a" stroke-opacity="0.15"/>
              <line x1="52" y1="90" x2="520" y2="90" stroke="#00001a" stroke-opacity="0.15"/>
              <line x1="52" y1="250" x2="520" y2="250" stroke="#00001a" stroke-opacity="0.3"/>

              <g font-family="Inter" font-size="12" fill="#000" text-anchor="middle">
                <text x="72" y="270">Jan</text>
                <text x="111" y="270">Feb</text>
                <text x="150" y="270">Mar</text>
                <text x="189" y="270">Apr</text>
                <text x="228" y="270">May</text>
                <text x="267" y="270">Jun</text>
                <text x="306" y="270">Jul</text>
                <text x="345" y="270">Aug</text>
                <text x="384" y="270">Sep</text>
                <text x="423" y="270">Oct</text>
                <text x="462" y="270">Nov</text>
                <text x="501" y="270">Dec</text>
              </g>

              <g>
                <rect x="65" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="104" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="143" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="182" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="221" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="260" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="299" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="338" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="377" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="416" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="455" y="55" width="14" height="195" rx="2" fill="#228b22"/>
                <rect x="494" y="55" width="14" height="195" rx="2" fill="#228b22"/>

                <rect x="83" y="95" width="14" height="155" rx="2" fill="#313eb2"/>
                <rect x="122" y="75" width="14" height="175" rx="2" fill="#313eb2"/>
                <rect x="161" y="85" width="14" height="165" rx="2" fill="#313eb2"/>
                <rect x="200" y="45" width="14" height="205" rx="2" fill="#313eb2"/>
                <rect x="239" y="120" width="14" height="130" rx="2" fill="#313eb2"/>
                <rect x="278" y="105" width="14" height="145" rx="2" fill="#313eb2"/>
                <rect x="317" y="60" width="14" height="190" rx="2" fill="#313eb2"/>
                <rect x="356" y="125" width="14" height="125" rx="2" fill="#313eb2"/>
                <rect x="395" y="70" width="14" height="180" rx="2" fill="#313eb2"/>
                <rect x="434" y="145" width="14" height="105" rx="2" fill="#313eb2"/>
                <rect x="473" y="240" width="14" height="10" rx="2" fill="#ff928a"/>
                <rect x="512" y="240" width="14" height="10" rx="2" fill="#ff928a"/>
              </g>
            </svg>
            <div style="display:flex;gap:20px;margin-top:8px;font-family:Inter;font-size:12px">
              <span style="display:flex;align-items:center;gap:4px"><span style="display:inline-block;width:12px;height:12px;background:#228b22;border:1px solid #228b22"></span>Budget</span>
              <span style="display:flex;align-items:center;gap:4px"><span style="display:inline-block;width:12px;height:12px;background:#313eb2;border:1px solid #313eb2"></span>Actual</span>
            </div>
          </div>
          <div class="bt-util-card" style="flex:1;display:flex;flex-direction:column">
            <div class="bt-chart-title">Department Utilization</div>
            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between">
              <div class="bt-util-row">
                <div class="bt-util-top"><span class="bt-util-name">Human Resources</span><span class="bt-util-pct green">90%</span></div>
                <div class="bt-util-bar"><div class="bt-util-bar-fill" style="width:90%;background:#00b454"></div></div>
              </div>
              <div class="bt-util-row">
                <div class="bt-util-top"><span class="bt-util-name">Information Technology</span><span class="bt-util-pct red">112%</span></div>
                <div class="bt-util-bar"><div class="bt-util-bar-fill" style="width:100%;background:#e50303"></div></div>
              </div>
              <div class="bt-util-row">
                <div class="bt-util-top"><span class="bt-util-name">Sales &amp; Marketing</span><span class="bt-util-pct">70%</span></div>
                <div class="bt-util-bar"><div class="bt-util-bar-fill" style="width:70%;background:#00b454"></div></div>
              </div>
              <div class="bt-util-row">
                <div class="bt-util-top"><span class="bt-util-name">Operations</span><span class="bt-util-pct">77.5%</span></div>
                <div class="bt-util-bar"><div class="bt-util-bar-fill" style="width:77.5%;background:#00b454"></div></div>
              </div>
            </div>
          </div>
        </div>

        <div class="bt-table-wrap">
          <div class="bt-table-top">
            <div class="bt-table-title">Department Budgets</div>
            <div class="bt-table-actions">
              <div class="bt-table-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5" width="20" height="20"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input placeholder="Search vendor or invoice number....">
              </div>
              <div class="bt-table-filter">
                <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" width="18" height="18"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>
              </div>
            </div>
          </div>
          <table class="bt-dept-table">
            <tr>
              <td style="width:130px"><div class="bt-dept-label">Human Resources</div><div class="bt-dept-sub">Manager: Jane Smith</div></td>
              <td style="width:100px"><div class="bt-dept-label">&#8358;8,000,000</div><div class="bt-dept-sub">Budget</div></td>
              <td style="width:100px"><div class="bt-dept-label">&#8358;7,200,000</div><div class="bt-dept-sub">Actual</div></td>
              <td style="width:100px"><div class="bt-dept-label">&#8358;-800,000</div><div class="bt-dept-sub">Variance</div></td>
              <td style="width:200px">
                <div class="bt-dept-bar-wrap">
                  <div class="bt-dept-bar"><div class="bt-dept-bar-fill" style="width:88%;background:#00b454"></div></div>
                  <span class="bt-dept-pct green">90%</span>
                </div>
              </td>
              <td style="text-align:right"><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> View</button></td>
            </tr>
            <tr>
              <td><div class="bt-dept-label">Information Technology</div><div class="bt-dept-sub">Manager: Mike Johnson</div></td>
              <td><div class="bt-dept-label">&#8358;25,000,000</div><div class="bt-dept-sub">Budget</div></td>
              <td><div class="bt-dept-label">&#8358;28,000,000</div><div class="bt-dept-sub">Actual</div></td>
              <td><div class="bt-dept-label">+&#8358;3,000,000</div><div class="bt-dept-sub">Variance</div></td>
              <td>
                <div class="bt-dept-bar-wrap">
                  <div class="bt-dept-bar"><div class="bt-dept-bar-fill" style="width:100%;background:#e50303"></div></div>
                  <span class="bt-dept-pct red">112%</span>
                </div>
              </td>
              <td style="text-align:right"><button class="bt-view-btn red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> View</button></td>
            </tr>
            <tr>
              <td><div class="bt-dept-label">Sales &amp; Marketing</div><div class="bt-dept-sub">Manager: Sarah Williams</div></td>
              <td><div class="bt-dept-label">&#8358;15,000,000</div><div class="bt-dept-sub">Budget</div></td>
              <td><div class="bt-dept-label">&#8358;10,500,000</div><div class="bt-dept-sub">Actual</div></td>
              <td><div class="bt-dept-label">&#8358;-4,500,000</div><div class="bt-dept-sub">Variance</div></td>
              <td>
                <div class="bt-dept-bar-wrap">
                  <div class="bt-dept-bar"><div class="bt-dept-bar-fill" style="width:70%;background:#00b454"></div></div>
                  <span class="bt-dept-pct">70%</span>
                </div>
              </td>
              <td style="text-align:right"><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> View</button></td>
            </tr>
            <tr>
              <td><div class="bt-dept-label">Operations</div><div class="bt-dept-sub">Manager: David Brown</div></td>
              <td><div class="bt-dept-label">&#8358;20,000,000</div><div class="bt-dept-sub">Budget</div></td>
              <td><div class="bt-dept-label">&#8358;15,500,000</div><div class="bt-dept-sub">Actual</div></td>
              <td><div class="bt-dept-label">&#8358;-4,500,000</div><div class="bt-dept-sub">Variance</div></td>
              <td>
                <div class="bt-dept-bar-wrap">
                  <div class="bt-dept-bar"><div class="bt-dept-bar-fill" style="width:77.5%;background:#00b454"></div></div>
                  <span class="bt-dept-pct">77.5%</span>
                </div>
              </td>
              <td style="text-align:right"><button class="bt-view-btn green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> View</button></td>
            </tr>
          </table>
        </div>
      </div>
    </div>
</template>

<script setup>
</script>
