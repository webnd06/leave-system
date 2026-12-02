import {
    createRouter,
    createWebHashHistory
} from 'vue-router'

import ApplyView from '@/views/ApplyView.vue'
import HistoryView from '@/views/HistoryView.vue'
import PendingView from '@/views/PendingView.vue'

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
        path: '/pending',
        name: 'Pending',
        component: PendingView
    },

    {
        path: '/pending/:leaveId',
        name: 'PendingDetail',
        component: PendingView,
        props: true
    }

]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router