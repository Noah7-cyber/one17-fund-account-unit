import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/financial-records',
    name: 'FinancialRecords',
    component: () => import('../views/FinancialRecords.vue')
  },
  {
    path: '/capex',
    name: 'Capex',
    component: () => import('../views/Capex.vue')
  },
  {
    path: '/payables-receivables',
    name: 'PayablesReceivables',
    component: () => import('../views/PayablesReceivables.vue')
  },
  {
    path: '/budget-tracker',
    name: 'BudgetTracker',
    component: () => import('../views/BudgetTracker.vue')
  },
  {
    path: '/tax-compliance',
    name: 'TaxCompliance',
    component: () => import('../views/TaxCompliance.vue')
  },
  {
    path: '/audit-support',
    name: 'AuditSupport',
    component: () => import('../views/AuditSupport.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
