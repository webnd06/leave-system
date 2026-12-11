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
        redirect: '/tools'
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
    },
    {
        path: '/food',
        name: 'food-dashboard',
        component: () =>
            import('@/views/FoodDashboard.vue')
    },
    {
        path:'/food/list',
        name:'food-list',
        component:()=>
            import('@/views/FoodInventoryView.vue')
    },
    {
        path:'/food/add',
        name:'food-add',
        component:()=>
            import('@/views/FoodAddView.vue')
    },
    {
        path:'/food/summary',
        name:'food-summary',
        component:()=>
            import('@/views/FoodSummaryView.vue')
    },
    {
        path:'/food/detail/:foodId',
        name:'food-detail',
        component:()=>
            import('@/views/FoodDetailView.vue')
    },
    {
        path:'/food/edit/:invId',
        name:'food-edit',
        component:() =>
            import('@/views/FoodEditView.vue')
    },
    {
        path:'/food/master',
        name:'food-master',
        component:()=>
            import(
                '@/views/FoodMasterView.vue'
                )
    },
    {
        path:'/food/master/edit/:foodId',
        name:'food-master-edit',
        component:() =>
            import('@/views/FoodMasterEditView.vue')
    }

]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router