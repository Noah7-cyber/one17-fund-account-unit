<template>
    <div >
      <div class="fin-header-text">Capital expenditure proposals and tracking</div>
      <div class="flex-sb mb10">
        <div></div>
        <div class="flex-g8">
          <button class="action-btn btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export
          </button>
          <button class="action-btn green btn-solid" @click="openProposalModal">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> New Proposal
          </button>
        </div>
      </div>
      <div id="capexCards" style="display:flex;gap:16px;margin-top:0">
        <div class="summary-stat">
          <div class="stat-label">Total CAPEX YTD</div>
          <div style="font-size:33.79px;font-weight:700;color:#000;margin-top:4px">&#8358;45.2M</div>
          <div style="font-size:14.67px;color:#228b22;margin-top:12px">+12% vs last year</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Pending Approval</div>
          <div style="font-size:33.79px;font-weight:700;color:#fd4f00;margin-top:4px">&#8358;12.5M</div>
          <div style="font-size:14.67px;color:#000;margin-top:12px">3 proposals</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Approved (Pending Impl.)</div>
          <div style="font-size:33.79px;font-weight:700;color:#228b22;margin-top:4px">&#8358;8.2M</div>
          <div style="font-size:14.67px;color:#000;margin-top:12px">2 proposals</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Implementation Rate</div>
          <div style="font-size:33.79px;font-weight:700;color:#313eb2;margin-top:4px">78%</div>
          <div style="font-size:14.67px;color:#228b22;margin-top:12px">On track</div>
        </div>
      </div>
      <div class="fin-toolbar">
        <div class="fin-search" style="flex:1;max-width:732px">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search proposal....">
        </div>
        <div class="fin-tool-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></svg>
          Filter
        </div>
        <div class="fin-tool-btn" style="width:139px;position:relative" @click.stop="toggleStatusDropdown">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
          {{ statusFilter }}
          <div v-show="isStatusDropdownOpen" class="capex-dropdown">
            <div class="capex-dropdown-item" @click="setStatus('Approved')">Approved</div>
            <div class="capex-dropdown-item" @click="setStatus('Under Review')">Under Review</div>
            <div class="capex-dropdown-item" @click="setStatus('Submitted')">Submitted</div>
            <div class="capex-dropdown-item" @click="setStatus('Implemented')">Implemented</div>
            <div class="capex-dropdown-item" @click="setStatus('Rejected')">Rejected</div>
          </div>
        </div>
        <div class="fin-tool-btn" style="width:146px;position:relative" @click.stop="toggleDeptDropdown">
          <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          {{ deptFilter }}
          <div v-show="isDeptDropdownOpen" class="capex-dropdown">
            <div class="capex-dropdown-item" @click="setDept('IT')">IT</div>
            <div class="capex-dropdown-item" @click="setDept('HR')">HR</div>
            <div class="capex-dropdown-item" @click="setDept('Operations')">Operations</div>
            <div class="capex-dropdown-item" @click="setDept('Sales')">Sales</div>
          </div>
        </div>
      </div>
      <div class="fin-table-wrap" style="margin-top:16px">
        <table class="fin-table" id="capexTable">
          <thead>
            <tr><th>Proposal ID</th><th>Description</th><th>Department</th><th>Amount</th><th>Status</th><th>Progress</th></tr>
          </thead>
          <tbody>
            <tr><td>CPX001</td><td>HP Laptops (10 units)</td><td>IT</td><td>&#8358;3,500,000</td><td><span class="fin-status" style="background:#228b2220;color:#228b22">Approved</span></td><td><div style="display:flex;align-items:center;gap:6px"><div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px"><div style="width:100%;height:7px;background:#00b454;border-radius:10px"></div></div><span>100%</span></div></td></tr>
            <tr><td>CPX002</td><td>Office Furniture - Executive</td><td>HR</td><td>&#8358;1,250,000</td><td><span class="fin-status" style="background:#f39d1c20;color:#f39d1c">Under Review</span></td><td><div style="display:flex;align-items:center;gap:6px"><div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px"><div style="width:0%;height:7px;background:#00b454;border-radius:10px"></div></div><span>0%</span></div></td></tr>
            <tr><td>CPX003</td><td>Generator 50KVA</td><td>Operations</td><td>&#8358;8,500,000</td><td><span class="fin-status" style="background:#313eb220;color:#313eb2">Submitted</span></td><td><div style="display:flex;align-items:center;gap:6px"><div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px"><div style="width:0%;height:7px;background:#00b454;border-radius:10px"></div></div><span>0%</span></div></td></tr>
            <tr><td>CPX004</td><td>CRM Software License</td><td>Sales</td><td>&#8358;2,400,000</td><td><span class="fin-status" style="background:#fd4f0020;color:#fd4f00">Implemented</span></td><td><div style="display:flex;align-items:center;gap:6px"><div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px"><div style="width:100%;height:7px;background:#00b454;border-radius:10px"></div></div><span>100%</span></div></td></tr>
            <tr><td>CPX005</td><td>Air Conditioning Units</td><td>Operations</td><td>&#8358;1,800,000</td><td><span class="fin-status" style="background:#e5030320;color:#e50303">Rejected</span></td><td><div style="display:flex;align-items:center;gap:6px"><div style="width:50px;height:7px;background:#d9d9d9;border-radius:10px"><div style="width:0%;height:7px;background:#00b454;border-radius:10px"></div></div><span>0%</span></div></td></tr>
          </tbody>
        </table>
      </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isStatusDropdownOpen = ref(false)
const isDeptDropdownOpen = ref(false)
const statusFilter = ref('Status')
const deptFilter = ref('Department')

const toggleStatusDropdown = () => {
    isStatusDropdownOpen.value = !isStatusDropdownOpen.value
    isDeptDropdownOpen.value = false
}

const toggleDeptDropdown = () => {
    isDeptDropdownOpen.value = !isDeptDropdownOpen.value
    isStatusDropdownOpen.value = false
}

const setStatus = (status) => {
    statusFilter.value = status
}

const setDept = (dept) => {
    deptFilter.value = dept
}

const openProposalModal = () => {
    const event = new CustomEvent('open-proposal-modal')
    window.dispatchEvent(event)
}

const closeDropdowns = () => {
    isStatusDropdownOpen.value = false
    isDeptDropdownOpen.value = false
}

onMounted(() => {
    document.addEventListener('click', closeDropdowns)
})

onUnmounted(() => {
    document.removeEventListener('click', closeDropdowns)
})
</script>
