<template>
    <div >
      <div class="fin-header-text">Manage cash book, petty cash, and cash advances</div>
      <div class="flex-sb mb10">
        <div class="fin-tabs" id="finTabs">
          <div class="fin-tab" :class="{active: activeTab === 'cash-book'}" @click="activeTab = 'cash-book'">Cash Book</div>
          <div class="fin-tab" :class="{active: activeTab === 'petty-cash'}" @click="activeTab = 'petty-cash'">Petty Cash</div>
          <div class="fin-tab" :class="{active: activeTab === 'cash-advances'}" @click="activeTab = 'cash-advances'">Cash Advances</div>
        </div>
        <div class="flex-g8">
          <button class="action-btn btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export
          </button>
          <button class="action-btn green btn-solid">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> New Entry
          </button>
        </div>
      </div>
      <div class="fin-toolbar">
        <div class="fin-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search Transactions....">
        </div>
        <div class="fin-tool-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>
          Filter
        </div>
        <div class="fin-tool-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Date Range
        </div>
      </div>

      <div class="fin-balance-card" id="finBalance" v-show="activeTab === 'cash-book'">
        <div>
          <div class="fin-balance-label">Current Balance</div>
          <div class="fin-balance-amount" v-html="currentData.balance"></div>
        </div>
        <div class="fin-balance-right">
          <div class="fin-balance-label">Last Reconciled</div>
          <div id="finLastReconciled" style="font-size:14.67px" v-text="currentData.reconciled"></div>
        </div>
      </div>

      <div id="finSummaryCards" style="gap:16px;margin-top:16px" v-show="activeTab === 'petty-cash'" :style="{display: activeTab === 'petty-cash' ? 'flex' : 'none'}">
        <div class="summary-stat">
          <div class="stat-label">Total Imprest</div>
          <div style="font-size:33.79px;font-weight:700;color:#000" id="sumTotalImprest" v-html="currentData.totalImprest"></div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Spent This Month</div>
          <div style="font-size:33.79px;font-weight:700;color:#228b22" id="sumSpent" v-html="currentData.spentThisMonth"></div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Remaining Balance</div>
          <div style="font-size:33.79px;font-weight:700;color:#313eb2" id="sumRemaining" v-html="currentData.remainingBalance"></div>
        </div>
      </div>

      <div id="finAdvancesCards" style="gap:16px;margin-top:16px" v-show="activeTab === 'cash-advances'" :style="{display: activeTab === 'cash-advances' ? 'flex' : 'none'}">
        <div class="summary-stat">
          <div class="stat-label">Total Outstanding</div>
          <div style="font-size:33.79px;font-weight:700;color:#000" id="advTotalOutstanding" v-html="currentData.totalOutstanding"></div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Pending Approval</div>
          <div style="font-size:33.79px;font-weight:700;color:#fd4f00" id="advPendingApproval" v-html="currentData.pendingApproval"></div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Overdue</div>
          <div style="font-size:33.79px;font-weight:700;color:#e50303" id="advOverdue" v-html="currentData.overdue"></div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Liquidated This Month</div>
          <div style="font-size:33.79px;font-weight:700;color:#228b22" id="advLiquidated" v-html="currentData.liquidated"></div>
        </div>
      </div>

      <div class="fin-table-wrap">
        <table class="fin-table">
          <thead>
            <tr>
              <th v-for="col in currentData.columns" :key="col" v-html="col"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in currentData.rows" :key="index">
              <template v-for="(colName, i) in currentData.columns" :key="i">
                <td v-if="colName === 'Status'">
                  <span v-if="advColors[row[i]]" class="fin-status" :style="{background: advColors[row[i]] + '20', color: advColors[row[i]]}">{{ row[i] }}</span>
                  <span v-else :class="'fin-status ' + row[i]">
                    <span v-html="statusIcons[row[i]]"></span>
                    {{ row[i].charAt(0).toUpperCase() + row[i].slice(1) }}
                  </span>
                </td>
                <td v-else-if="colName === 'Receipt'">
                  <span v-if="row[i]" v-html="receiptIcon"></span>
                </td>
                <td v-else-if="colName === 'Progress'">
                  <div style="display:flex;align-items:center;gap:6px">
                    <div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px">
                      <div :style="{width: parseInt(row[i]) + '%', height: '7px', background: '#00b454', borderRadius: '10px'}"></div>
                    </div>
                    <span>{{ row[i] }}</span>
                  </div>
                </td>
                <td v-else v-html="row[i]"></td>
              </template>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('cash-book')

const receiptIcon = '<svg class="fin-receipt" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>'

const statusIcons = {
  posted: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
  pending: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
  reconciled: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>'
}

const advColors = { Released: '#313eb2', Approved: '#228b22', Pending: '#f39d1c', Overdue: '#e50303' }

const finData = {
  'cash-book': {
    layout: 'balance',
    columns: ['Date','Description','Account Code','Debit','Credit','Balance','Status','Receipt'],
    balance: '&#8358;3,227,500.00',
    reconciled: 'Jan 13, 2024',
    rows: [
      ['2024-01-15','Office Supplies Purchase','6100-001','-','&#8358;45,000','&#8358;2,450,000','posted',1],
      ['2024-01-15','Client Payment - ABC Ltd','4100-001','&#8358;500,000','-','&#8358;2,950,000','posted',1],
      ['2024-01-14','Utility Bills - Electricity','6200-001','-','&#8358;125,000','&#8358;2,450,000','posted',1],
      ['2024-01-14','Staff Advance - John Doe','1300-001','&#8358;100,000','-','&#8358;2,575,000','pending',0],
      ['2024-01-13','Vendor Payment - XYZ Supplies','2100-001','-','&#8358;750,000','&#8358;2,475,000','reconciled',1],
      ['2024-01-13','Bank Charges','6300-001','-','&#8358;2,500','&#8358;3,225,000','posted',1],
      ['2024-01-12','Sales Revenue','4100-001','&#8358;800,000','-','&#8358;3,227,500','posted',1],
      ['2024-01-12','Petty Cash Replenishment','1100-002','-','&#8358;100,000','&#8358;2,427,500','reconciled',1]
    ]
  },
  'petty-cash': {
    layout: 'summary',
    columns: ['Date','Category','Description','Amount','Receipt','Approved By'],
    totalImprest: '&#8358;500,000',
    spentThisMonth: '&#8358;94,500',
    remainingBalance: '&#8358;405,500',
    rows: [
      ['2024-01-15','Transportation','Taxi fare for client meeting','&#8358;12,500',1,'Jane Smith'],
      ['2024-01-15','Stationery','Printer paper and ink','&#8358;28,500',1,'Jane Smith'],
      ['2024-01-14','Refreshments','Team meeting snacks','&#8358;15,000',1,'-Mike Johnson'],
      ['2024-01-14','Courier','Document delivery','&#8358;3,500',1,'Jane Smith'],
      ['2024-01-13','Maintenance','AC repair','&#8358;45,000',1,'Mike Johnson']
    ]
  },
  'cash-advances': {
    layout: 'advances',
    columns: ['Requested By','Amount','Description','Date','Status','Days Open','Progress'],
    totalOutstanding: '&#8358;2,450,000',
    pendingApproval: '3',
    overdue: '1',
    liquidated: '87%',
    rows: [
      ['Sarah Williams','&#8358;75,000','Client Entertainment','2024-01-12','Released','3','100%'],
      ['Michael Brown','&#8358;200,000','Conference Registration','2024-01-08','Approved','7','0%'],
      ['Emily Davis','&#8358;50,000','Office Supplies','2024-01-05','Pending','10','0%'],
      ['Robert Wilson','&#8358;300,000','Site Inspection','2023-12-20','Overdue','35','25%']
    ]
  }
}

const currentData = computed(() => finData[activeTab.value])

</script>
