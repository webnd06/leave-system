<template>

  <div class="max-w-3xl mx-auto p-4">

    <div class="flex justify-between mb-4">

      <h2 class="text-2xl font-bold food-title">
        {{ pageTitle }}
      </h2>

      <RouterLink
          to="/food/add"
          class="bg-green-600 text-white px-4 py-2 rounded"
      >
        ➕ 新增食品
      </RouterLink>

    </div>

    <div
        v-for="item in foodList"
        :key="item.invId"
        class="inventory-card"
    >

      <div class="food-name">

        {{ item.foodName }}

      </div>

      <div class="food-info">

        <span>數量</span>

        <strong>

          {{ item.qty }}
          {{ item.unit }}

        </strong>

      </div>

      <div class="food-info">

        <span>到期日</span>

        <strong>

          {{ formatDate(
            item.expireDate
        ) }}

        </strong>

      </div>

      <div
          class="remain-text"
          :class="
      remainClass(item)
    "
      >

        {{ remainText(item) }}

      </div>

      <div
          class="action-group"
      >

        <button
            class="detail-btn"
            @click="goDetail(item)"
        >

          查看

        </button>

        <button
            class="delete-btn"
            @click="deleteFood(item)"
        >

          刪除

        </button>

      </div>

    </div>
  </div>

</template>

<script setup>

import { computed,ref,onMounted } from 'vue'
import axios from 'axios'
import { GAS_URL } from '@/config'
import { useRoute,useRouter } from 'vue-router'
import {
  useLoading
} from '@/composables/useLoading'

const {
  showLoading,
  hideLoading,
  loading
} = useLoading()

const router =
    useRouter()
const route =
    useRoute()

const statusFilter =
    route.query.status

const goDetail =
    (item)=>{
      router.push(
          `/food/detail/${item.foodId}`
      )
    }

//卡片顏色
const remainClass =
    (item)=>{
      const hours = remainHours(item)
      if(hours < 0){
        return 'expired'
      }

      if(hours <= 48){
        return 'warning'
      }
      return 'normal'
    }

const pageTitle =
    computed(()=>{
      switch(
          statusFilter
          ){
        case 'warning':
          return '⚠ 即將到期食品'
        case 'expired':
          return '❌ 已過期食品'
        default:
          return '📋 全部食品'
      }
    })

const API_URL = GAS_URL

const foodList = ref([])

const warningHours = ref(
    Number(
        localStorage.getItem(
            'expireWarningHours'
        ) || 48
    )
)

//載入資料
const loadFoodList = async()=>{
  const now =  new Date()
  const WARNING_HOURS = 48

  const res =
      await axios.get(API_URL,{

        params:{
          action:'getFoodList'
        }

      })

  foodList.value = res.data

  //過濾
  if( statusFilter === 'warning' ){
    foodList.value =
        foodList.value.filter(
            item=>{
              const diffHour =
                  Math.floor(
                      (
                          new Date(item.expireDate)
                          -
                          now
                      )
                      /3600000
                  )
              return (
                  diffHour >= 0 &&
                  diffHour <= WARNING_HOURS
              )
            }
        )
  }

  //已過期
  if( statusFilter === 'expired' ){
    foodList.value =
        foodList.value.filter(
            item=>{
              const diffHour =
                  Math.floor(
                      (
                          new Date(item.expireDate )
                          -
                          now
                      )
                      /3600000
                  )
              return diffHour < 0
            }
        )
  }

}

//計算剩餘時間
const remainHours = (item)=>{

  const now = Date.now()

  const expire =
      new Date(
          item.expireDate
      ).getTime()

  return Math.floor(
      (expire-now)/3600000
  )

}

//顯示文字
const remainText = (item)=>{

  const hours =
      remainHours(item)

  if(hours < 0){

    return `❌ 已過期 ${Math.abs(hours)} 小時`

  }

  if(hours < 24){

    return `🔴 剩餘 ${hours} 小時`

  }

  return `🟢 剩餘 ${Math.floor(hours/24)} 天`

}

//顏色
const cardColor =(item)=>{

  const hours =
      remainHours(item)

  if(hours < 0){

    return 'bg-red-100'
  }

  if(hours<=warningHours.value){

    return 'bg-yellow-100'
  }

  return 'bg-white'
}

//文字顏色
const textColor =(item)=>{

  const hours=
      remainHours(item)

  if(hours<0){

    return 'text-red-700'
  }

  if(hours<=warningHours.value){

    return 'text-orange-700'
  }

  return 'text-green-700'
}

//日期格式
const formatDate=(date)=>{

  return new Date(date)
      .toLocaleString()

}

//刪除
const deleteFood =
    async(item)=>{
      if(loading.value){
        return
      }
      const ok =
          confirm(
              `確定刪除\n${item.foodName}`
          )
      if(!ok){
        return
      }
      showLoading(
          '刪除中...'
      )
      try{
        const res =
            await fetch(
                GAS_URL,
                {
                  method:'POST',

                  headers:{
                    'Content-Type':
                        'text/plain'
                  },

                  body:JSON.stringify({

                    action:
                        'deleteInventory',

                    invId:
                    item.invId

                  })

                }
            )

        const data =
            await res.json()

        console.log(
            'delete result',
            data
        )

        await loadFoodList()
        hideLoading()

      }
      catch(err){

        console.error(err)

      }

    }


onMounted(()=>{

  loadFoodList()

})
</script>
<style>
.action-group{

  display:flex;

  gap:10px;

  justify-content:center;

}

.action-group button{

  width:120px;

}
.inventory-card{

  background:#1f2937;

  border-radius:18px;

  padding:20px;

  margin-bottom:16px;

  box-shadow:
      0 4px 12px
      rgba(0,0,0,.3);

}
.food-name{

  font-size:24px;

  font-weight:bold;

  color:white;

  margin-bottom:16px;

}
.food-info{

  display:flex;

  justify-content:space-between;

  margin-bottom:10px;

  color:#d1d5db;

}
.remain-text{

  text-align:center;

  font-size:20px;

  font-weight:bold;

  margin-top:10px;

}
.expired{

  color:#ef4444;

}

.warning{

  color:#f59e0b;

}

.normal{

  color:#22c55e;

}
.action-group{

  display:flex;

  gap:12px;

  margin-top:20px;

}
.action-group button{

  flex:1;

  border:none;

  border-radius:10px;

  padding:12px;

}
.detail-btn{

  background:#2563eb;

  color:white;

}
.delete-btn{

  background:#ef4444;

  color:white;

}

</style>