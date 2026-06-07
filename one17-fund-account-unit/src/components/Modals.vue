<template>
<div>
<div id="proposalModal" class="modal-overlay" :style="{ display: isProposalModalOpen ? 'flex' : 'none' }">
  <div class="modal-box">
    <div class="modal-header">
      <span>New CAPEX Proposal</span>
      <svg class="modal-close" @click="closeProposalModal" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </div>
    <div class="modal-stepper" id="modalStepper" v-html="stepperHtml"></div>
    <div class="modal-body" id="modalBody" v-html="currentStepHtml"></div>
    <div class="modal-footer">
      <button class="modal-btn modal-btn-prev" @click="prevStep" :style="{ display: currentStep === 0 ? 'none' : 'inline-block' }">Previous</button>
      <button class="modal-btn modal-btn-next" @click="nextStep">{{ currentStep === 4 ? 'Done' : 'Next' }}</button>
    </div>
  </div>
</div>

<div id="invoiceModal" class="inv-modal" :style="{ display: isInvoiceModalOpen ? 'flex' : 'none' }">
  <div class="inv-modal-box">
    <div class="inv-modal-title">Record New Invoice</div>
    <svg class="inv-close" @click="closeInvoiceModal" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
    <div class="inv-field">
      <div class="inv-label">Type</div>
      <div class="inv-input-wrap" style="width:118px">
        <input class="inv-input" value="Select type" readonly style="cursor:pointer">
        <span class="inv-input-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><polyline points="6 9 12 15 18 9"/></svg></span>
      </div>
    </div>
    <div class="inv-field">
      <div class="inv-label">Vendor/ Customer</div>
      <input class="inv-input" placeholder="Enter name">
    </div>
    <div class="inv-field">
      <div class="inv-label">Invoice name</div>
      <input class="inv-input" placeholder="e.g., INV-2024-001">
    </div>
    <div class="inv-row">
      <div class="inv-field">
        <div class="inv-label">Invoice date</div>
        <div class="inv-input-wrap" style="width:100%">
          <input class="inv-input" value="dd/mm/yyyy" readonly style="cursor:pointer">
          <span class="inv-input-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
        </div>
      </div>
      <div class="inv-field">
        <div class="inv-label">Due date</div>
        <div class="inv-input-wrap" style="width:100%">
          <input class="inv-input" value="dd/mm/yyyy" readonly style="cursor:pointer">
          <span class="inv-input-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>
        </div>
      </div>
    </div>
    <div class="inv-field">
      <div class="inv-label">Amount</div>
      <input class="inv-input" value="0.00">
    </div>
    <div class="inv-footer">
      <button class="inv-btn inv-btn-outline" @click="closeInvoiceModal">Cancel</button>
      <button class="inv-btn inv-btn-solid">Save Invoice</button>
    </div>
  </div>
</div>
</div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const isProposalModalOpen = ref(false)
const isInvoiceModalOpen = ref(false)
const currentStep = ref(0)

const steps = [
    function(){
      return '<div class="field-label">Asset/ Project Description</div><input class="field-input" placeholder="Describe the asset or project"><div class="field-row"><div><div class="field-label">Department</div><input class="field-input" value="IT" style="width:118px"></div><div><div class="field-label">Priority</div><input class="field-input" placeholder="Select Priority" style="width:118px"></div></div><div class="field-label">Business Justification</div><textarea class="field-input" placeholder="Explain why CAPEX is needed" rows="2"></textarea>';
    },
    function(){
      return '<div class="field-row"><div><div class="field-label">Total Cost</div><input class="field-input" value="0.0" style="width:118px"></div><div><div class="field-label">Budget Code</div><input class="field-input" placeholder="Select Budget Code" style="width:133px"></div></div><div style="margin-top:12px;padding:4px 8px;background:#f5f5f5;border-radius:10px;font-size:10px;color:#228b22">Available: N5,000,000 | Required: N3,500,000</div><div class="field-label" style="margin-top:12px">Expected ROI (If applicable)</div><textarea class="field-input" placeholder="e.g., 25% in 2 years" rows="2"></textarea>';
    },
    function(){
      return '<div class="field-label">Vendor/ Supplier</div><input class="field-input" placeholder="Enter vendor name"><div class="field-label">Expected Delivery Date</div><input class="field-input" placeholder="dd/mm/yyyy"><div class="field-label">Vendor Quotes</div><div style="border:1px dashed #f5f5f5;border-radius:10px;padding:16px;text-align:center;font-size:10px;color:#000;background:#fafafa">Upload vendor quotes<br>PDF, JPG, PNG up to 10MB</div>';
    },
    function(){
      return '<div class="approver-card"><div class="approver-info"><span class="approver-role">Department Head</span><span class="approver-name">Jane Smith</span></div><span class="approver-badge" style="background:#228b2210;color:#228b22">Approved</span></div><div class="approver-card"><div class="approver-info"><span class="approver-role">Finance Manager</span><span class="approver-name">Mike Johnson</span></div><span class="approver-badge" style="background:#f39d1c10;color:#f39d1c">Pending</span></div><div class="approver-card"><div class="approver-info"><span class="approver-role">CFO</span><span class="approver-name">Robert Brown</span></div><span class="approver-badge" style="background:#313eb210;color:#313eb2">Awaiting</span></div>';
    },
    function(){
      return '<div class="modal-success-icon"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div><div style="text-align:center;font-size:18px;color:#000;margin-bottom:4px">Proposal Submitted!</div><div style="text-align:center;font-size:11px;color:#000;font-weight:300">Your CAPEX proposal has been submitted for approval.</div><div style="text-align:center;font-size:11px;color:#000;font-weight:200;margin-top:4px">Reference: CPX006</div>';
    }
  ]

const currentStepHtml = computed(() => steps[currentStep.value]())

const stepperHtml = computed(() => {
    let h = ''
    for (let i = 0; i < 5; i++) {
      if (i > 0) h += '<div class="modal-step-line' + (i <= currentStep.value ? ' done' : '') + '"></div>';
      if (i < currentStep.value) h += '<div class="modal-step done">&#10003;</div>';
      else if (i === currentStep.value) h += '<div class="modal-step active">' + (i + 1) + '</div>';
      else h += '<div class="modal-step">' + (i + 1) + '</div>';
    }
    return h
})

const nextStep = () => {
    if (currentStep.value === 4) {
      closeProposalModal()
      return
    }
    currentStep.value++
}

const prevStep = () => {
    if (currentStep.value > 0) {
      currentStep.value--
    }
}

const openProposalModal = () => {
    currentStep.value = 0
    isProposalModalOpen.value = true
}

const closeProposalModal = () => {
    isProposalModalOpen.value = false
}

const openInvoiceModal = () => {
    isInvoiceModalOpen.value = true
}

const closeInvoiceModal = () => {
    isInvoiceModalOpen.value = false
}

onMounted(() => {
    window.addEventListener('open-proposal-modal', openProposalModal)
    window.addEventListener('open-invoice-modal', openInvoiceModal)
})

onUnmounted(() => {
    window.removeEventListener('open-proposal-modal', openProposalModal)
    window.removeEventListener('open-invoice-modal', openInvoiceModal)
})

</script>
