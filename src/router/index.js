import {
    createRouter,
    createWebHashHistory
} from 'vue-router'

import ApplyView from '@/views/ApplyView.vue'
import HistoryView from '@/views/HistoryView.vue'
import PendingView from '@/views/PendingView.vue'
import ToolsView
    from '@/views/ToolsView.vue'

import BarcodeView
    from '@/views/BarcodeView.vue'

import QrcodeView
    from '@/views/QrcodeView.vue'

import ScannerView
    from '@/views/ScannerView.vue'

import ToolHistoryView
    from '@/views/ToolHistoryView.vue'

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
    },
    {
        path:'/tools',
        component:ToolsView
    },

    {
        path:'/tools/barcode',
        component:BarcodeView
    },

    {
        path:'/tools/qrcode',
        component:QrcodeView
    },

    {
        path:'/tools/scanner',
        component:ScannerView
    },

    {
        path:'/tools/history',
        component:ToolHistoryView
    }

]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router