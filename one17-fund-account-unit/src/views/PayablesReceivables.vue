<template>
    <div >
      <div class="fin-header-text">Working capital management and aging analysis</div>
      <div class="flex-sb mb10">
        <div class="pr-tabs">
          <div class="pr-tab" :class="{active: activeTab === 'overview'}" @click="activeTab = 'overview'">Overview</div>
          <div class="pr-tab" :class="{active: activeTab === 'payables'}" @click="activeTab = 'payables'">Payables</div>
          <div class="pr-tab" :class="{active: activeTab === 'receivables'}" @click="activeTab = 'receivables'">Receivables</div>
        </div>
        <div class="flex-g8">
          <button class="action-btn btn-outline"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export</button>
          <button class="action-btn green btn-solid" @click="openInvoiceModal"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Record Invoice</button>
        </div>
      </div>
      <div class="pr-cards">
        <div class="pr-card orange">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><path d="M3 17h18M3 7h18M7 17v-2M12 17v-2M17 17v-2M7 7v2M12 7v2M17 7v2"/></svg>
          <div class="pr-card-label">Total Payables</div>
          <div class="pr-card-value">&#8358;12.5M</div>
          <div class="pr-card-sub">DPO: 28 days</div>
        </div>
        <div class="pr-card green">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><path d="M3 17h18M3 7h18M7 17v-2M12 17v-2M17 17v-2M7 7v2M12 7v2M17 7v2" transform="rotate(180,12,12)"/></svg>
          <div class="pr-card-label">Total Receivables</div>
          <div class="pr-card-value">&#8358;18.2M</div>
          <div class="pr-card-sub">DSO: 35 days</div>
        </div>
        <div class="pr-card purple">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          <div class="pr-card-label">Net Working Capital</div>
          <div class="pr-card-value">&#8358;5.7M</div>
          <div class="pr-card-sub">Positive position</div>
        </div>
        <div class="pr-card yellow">
          <svg class="pr-card-icon" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
          <div class="pr-card-label">Current Ratio</div>
          <div class="pr-card-value">1.46</div>
          <div class="pr-card-sub">Healthy liquidity</div>
        </div>
      </div>

      <div id="pr-overview" v-show="activeTab === 'overview'">
        <div class="pr-charts">
          <div class="pr-chart-panel">
            <div class="pr-chart-title">Aging Analysis</div>
            <div class="pr-chart-body">
              <div class="pr-bar-chart">
                <div class="pr-bar-y"><span>&#8358;8M</span><span>&#8358;6M</span><span>&#8358;4M</span><span>&#8358;2M</span><span>&#8358;0M</span></div>
                <div class="pr-bars">
                  <div class="pr-bar-group"><div class="pr-bar-label">0-30 days</div><div class="pr-bar-track"><div class="pr-bar red" style="height:40%"></div><div class="pr-bar green" style="height:35%"></div></div></div>
                  <div class="pr-bar-group"><div class="pr-bar-label">31-60 days</div><div class="pr-bar-track"><div class="pr-bar red" style="height:60%"></div><div class="pr-bar green" style="height:70%"></div></div></div>
                  <div class="pr-bar-group"><div class="pr-bar-label">61-90 days</div><div class="pr-bar-track"><div class="pr-bar red" style="height:55%"></div><div class="pr-bar green" style="height:52%"></div></div></div>
                  <div class="pr-bar-group"><div class="pr-bar-label">&gt;90 days</div><div class="pr-bar-track"><div class="pr-bar red" style="height:30%"></div><div class="pr-bar green" style="height:28%"></div></div></div>
                </div>
              </div>
              <div class="pr-chart-legend"><span class="pr-legend-dot red"></span>Payables <span class="pr-legend-dot green" style="margin-left:16px"></span>Receivables</div>
            </div>
          </div>
          <div class="pr-chart-panel">
            <div class="pr-chart-title">Receivable Distribution</div>
            <div class="pr-chart-body" style="align-items:center">
              <div class="pr-donut">
                <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#00b454" stroke-width="10" stroke-dasharray="100 360" stroke-dashoffset="0"/><circle cx="50" cy="50" r="40" fill="none" stroke="#228b22" stroke-width="10" stroke-dasharray="70 360" stroke-dashoffset="-100" transform="rotate(-90,50,50)"/><circle cx="50" cy="50" r="40" fill="none" stroke="#f39d1c" stroke-width="10" stroke-dasharray="50 360" stroke-dashoffset="-170" transform="rotate(-90,50,50)"/><circle cx="50" cy="50" r="40" fill="none" stroke="#e50303" stroke-width="10" stroke-dasharray="40 360" stroke-dashoffset="-220" transform="rotate(-90,50,50)"/></svg>
                <div class="pr-donut-center">37%</div>
              </div>
              <div class="pr-donut-labels"><span><span class="pr-dot" style="background:#00b454"></span>Current (0-30)</span><span><span class="pr-dot" style="background:#228b22"></span>31-60 days</span><span><span class="pr-dot" style="background:#f39d1c"></span>61-90 days</span><span><span class="pr-dot" style="background:#e50303"></span>&gt;90 days</span></div>
            </div>
          </div>
        </div>
        <div class="pr-alerts">
          <div class="pr-alert-card red"><div class="pr-alert-icon"><svg viewBox="0 0 24 24" fill="#e50303"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></div><div class="pr-alert-val">&#8358;2.0M</div><div class="pr-alert-title">Overdue Payables</div><div class="pr-alert-detail">3 invoices need attention</div></div>
          <div class="pr-alert-card amber"><div class="pr-alert-icon"><svg viewBox="0 0 24 24" fill="#f39d1c"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></div><div class="pr-alert-val">&#8358;2.0M</div><div class="pr-alert-title">Overdue Payables</div><div class="pr-alert-detail">3 invoices need attention</div></div>
          <div class="pr-alert-card green2"><div class="pr-alert-icon"><svg viewBox="0 0 24 24" fill="#228b22"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></div><div class="pr-alert-val">&#8358;2.0M</div><div class="pr-alert-title">Overdue Payables</div><div class="pr-alert-detail">3 invoices need attention</div></div>
        </div>
      </div>

      <div id="pr-payables" v-show="activeTab === 'payables'">
        <div class="pr-toolbar">
          <div class="pr-search-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input class="pr-search-input" placeholder="Search vendor or invoice number..."></div>
          <button class="pr-toolbar-btn" style="border:1px solid #e5e5e5;background:#fff;color:#000"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg> Filter</button>
          <div style="position:relative" @click.stop="isStatusPayablesOpen = !isStatusPayablesOpen">
            <button class="pr-toolbar-btn" style="border:1px solid #e5e5e5;background:#fff;color:#000">Status {{ statusPayables }} <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" width="12" height="12"><polyline points="6 9 12 15 18 9"/></svg></button>
            <div class="pr-dd" :style="{ display: isStatusPayablesOpen ? 'block' : 'none' }">
              <div class="pr-dd-header">Status</div>
              <div class="pr-dd-item" @click="statusPayables = 'Pending'">Pending</div>
              <div class="pr-dd-item" @click="statusPayables = 'Approved'">Approved</div>
              <div class="pr-dd-item" @click="statusPayables = 'Scheduled'">Scheduled</div>
              <div class="pr-dd-item" @click="statusPayables = 'Overdue'">Overdue</div>
            </div>
          </div>
        </div>
        <div class="pr-table-wrap">
          <table class="fin-table pr-invoice-table">
            <thead><tr><th>Vendor</th><th>Invoice#</th><th>Due Date</th><th>Amount</th><th>Status</th><th>Aging</th></tr></thead>
            <tbody>
              <tr><td>ABC Supplies Ltd</td><td>INV-2024-001</td><td>2024-01-31</td><td>&#8358;3,500,000</td><td><span class="pr-badge" style="background:#228b2220;color:#228b22">pending</span></td><td>15 days</td></tr>
              <tr><td>XYZ Technologies</td><td>INV-2024-015</td><td>2024-01-15</td><td>&#8358;1,250,000</td><td><span class="pr-badge" style="background:#f39d1c20;color:#f39d1c">approved</span></td><td>32 days</td></tr>
              <tr><td>Global Logistics</td><td>INV-2024-022</td><td>2024-01-20</td><td>&#8358;8,500,000</td><td><span class="pr-badge" style="background:#313eb220;color:#313eb2">scheduled</span></td><td>27 days</td></tr>
              <tr><td>Premium Services</td><td>INV-2023-189</td><td>2023-12-30</td><td>&#8358;2,400,000</td><td><span class="pr-badge" style="background:#e5030320;color:#e50303">overdue</span></td><td>47 days</td></tr>
              <tr><td>Office Solutions</td><td>INV-2024-030</td><td>2024-02-10</td><td>&#8358;1,800,000</td><td><span class="pr-badge" style="background:#e5030320;color:#e50303">pending</span></td><td>6 days</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="pr-receivables" v-show="activeTab === 'receivables'">
        <div class="pr-toolbar">
          <div class="pr-search-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input class="pr-search-input" placeholder="Search customer or invoice number...."></div>
          <button class="pr-toolbar-btn" style="border:1px solid #e5e5e5;background:#fff;color:#000;width:42px;justify-content:center"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" width="18" height="18"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg></button>
          <div style="position:relative" @click.stop="isStatusReceivablesOpen = !isStatusReceivablesOpen">
            <button class="pr-toolbar-btn" style="border:1px solid #e5e5e5;background:#fff;color:#000">Status {{ statusReceivables }} <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" width="12" height="12"><polyline points="6 9 12 15 18 9"/></svg></button>
            <div class="pr-dd" :style="{ display: isStatusReceivablesOpen ? 'block' : 'none' }">
              <div class="pr-dd-header">Status</div>
              <div class="pr-dd-item" @click="statusReceivables = 'Outstanding'">Outstanding</div>
              <div class="pr-dd-item" @click="statusReceivables = 'Overdue'">Overdue</div>
              <div class="pr-dd-item" @click="statusReceivables = 'Partial'">Partial</div>
            </div>
          </div>
        </div>
        <div class="pr-table-wrap">
          <table class="fin-table pr-invoice-table">
            <thead><tr><th>Vendor</th><th>Invoice#</th><th>Due Date</th><th>Amount</th><th>Status</th><th>Aging</th></tr></thead>
            <tbody>
              <tr><td>Mega Corp International</td><td>INV-2024-001</td><td>2024-01-31</td><td>&#8358;3,500,000</td><td><span class="pr-badge" style="background:#f39d1c20;color:#f39d1c">outstanding</span></td><td>15 days</td></tr>
              <tr><td>TechStart Nigeria</td><td>INV-2024-015</td><td>2024-01-15</td><td>&#8358;1,250,000</td><td><span class="pr-badge" style="background:#e5030320;color:#e50303">overdue</span></td><td>32 days</td></tr>
              <tr><td>BuildRight Construction</td><td>INV-2024-022</td><td>2024-01-20</td><td>&#8358;8,500,000</td><td><span class="pr-badge" style="background:#f39d1c20;color:#f39d1c">outstanding</span></td><td>27 days</td></tr>
              <tr><td>GreenEnergy Solutions</td><td>INV-2023-189</td><td>2023-12-30</td><td>&#8358;2,400,000</td><td><span class="pr-badge" style="background:#313eb220;color:#313eb2">partial</span></td><td>47 days</td></tr>
              <tr><td>FastTrack Logistics</td><td>INV-2024-030</td><td>2024-02-10</td><td>&#8358;1,800,000</td><td><span class="pr-badge" style="background:#f39d1c20;color:#f39d1c">outstanding</span></td><td>6 days</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const activeTab = ref('overview')

const isStatusPayablesOpen = ref(false)
const statusPayables = ref('')

const isStatusReceivablesOpen = ref(false)
const statusReceivables = ref('')

const openInvoiceModal = () => {
    const event = new CustomEvent('open-invoice-modal')
    window.dispatchEvent(event)
}

const closeDropdowns = () => {
    isStatusPayablesOpen.value = false
    isStatusReceivablesOpen.value = false
}

onMounted(() => {
    document.addEventListener('click', closeDropdowns)
})

onUnmounted(() => {
    document.removeEventListener('click', closeDropdowns)
})

</script>
