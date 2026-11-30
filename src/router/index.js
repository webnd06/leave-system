import {
    createRouter,
    createWebHistory
} from 'vue-router'

import ApplyView from '@/views/ApplyView.vue'
import HistoryView from '@/views/HistoryView.vue'
import ApproveView from '@/views/ApproveView.vue'

const routes = [

    {
        path: '/',
        redirect: '/apply'
    },

    {
        path: '/apply',
        name: 'Apply',
        component: ApplyView
    },

    {
        path: '/history',
        name: 'History',
        component: HistoryView
    },

    {
        path: '/history/:leaveId',
        name: 'HistoryDetail',
        component: HistoryView,
        props: true
    },

    {
        path: '/approve',
        name: 'Approve',
        component: ApproveView
    },

    {
        path: '/approve/:leaveId',
        name: 'ApproveDetail',
        component: ApproveView,
        props: true
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router