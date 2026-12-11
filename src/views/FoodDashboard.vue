<template>

  <div class="max-w-5xl mx-auto p-4">

    <h1 class="text-3xl font-bold mb-6 page-title">
      🧊 冰箱食物管理
    </h1>

    <div class="food-menu">

      <RouterLink
          class="food-button"
          to="/food"
      >
        📊 Dashboard
      </RouterLink>

      <RouterLink
          class="food-button"
          to="/food/summary"
      >
        📦 庫存總覽
      </RouterLink>

      <RouterLink
          class="food-button"
          to="/food/add"
      >
        ➕ 新增食品
      </RouterLink>

      <RouterLink
          class="food-button"
          to="/food/list"
      >
        📋 食品清單
      </RouterLink>

      <RouterLink
          class="food-button"
          to="/food/master"
      >
        🏷 食品主檔
      </RouterLink>
    </div>

    <div class="stats-grid">

      <div class="stat-card primary clickable"
           @click="openFoodList('all')"
      >

        <div class="stat-title">
          食品總數
        </div>

        <div class="stat-value">
          {{ summary.total }}
        </div>

      </div>

      <div
          class="stat-card warning clickable"
          @click="openFoodList('warning')"
      >
        <div class="stat-title">
          即將到期
        </div>

        <div class="stat-value">
          {{ summary.warning }}
        </div>

      </div>

      <div
          class="stat-card danger clickable"
          @click="openFoodList('expired')"
      >

        <div class="stat-title">
          已過期
        </div>

        <div class="stat-value">
          {{ summary.expired }}
        </div>

      </div>

    </div>

    <div class="mt-6 flex gap-2">

      <RouterLink
          to="/food/add"
          class="bg-green-600 text-white px-4 py-2 rounded"
      >
        ➕ 新增食品
      </RouterLink>

      <RouterLink
          to="/food/list"
          class="bg-blue-600 text-white px-4 py-2 rounded"
      >
        📋 食品清單
      </RouterLink>

    </div>

    <div
        class="dashboard-card"
    >

      <h3>
        ⚠ 即將到期食品
      </h3>

      <div
          v-for="(food,index) in topFoods"
          :key="food.foodId +food.expireDate"
          @click="goFoodDetail(food)"
      >

        <div class="expire-row">

         <span>

          #{{ index+1 }}

          {{ food.foodName }}

         </span>

         <span>

          {{ remainText(food) }}

         </span>

        </div>

      </div>

    </div>

    <div class="category-card">

      <h3>
        📊 食品分類
      </h3>

      <div
          v-for="item in categorySummary"
          :key="item.category"
      >

        {{ FOOD_CATEGORIES_ICONS[item.category] }} {{ item.category }}

        ：

        {{ item.count }}

      </div>

    </div>
  </div>

</template>

<script setup>

import { ref,onMounted } from 'vue'
import axios from 'axios'
import { GAS_URL } from '@/config'
import { useRouter } from 'vue-router'
import {
  FOOD_CATEGORIES_ICONS
}
  from '@/constants/food'

const router = useRouter()

const goFoodDetail = (food) => {
  router.push(
      `/food/detail/${food.foodId}`
  )
}

const openFoodList =
    (status)=>{
      router.push({
        path:'/food/list',
        query:{
          status
        }
      })
    }

const API_URL = GAS_URL

const WARNING_HOURS = 48

const summary = ref({

  total:0,

  warning:0,

  expired:0

})


//即將到期清單
const warningFoods = ref([])

//取得資料
const loadDashboard = async()=>{

  const res =
      await axios.get(API_URL,{
        params:{
          action:'getFoodDashboard'
        }
      })

  summary.value = {

    total:res.data.total,

    warning:res.data.warning,

    expired:res.data.expired

  }

  warningFoods.value =
      res.data.warningFoods

}
//顯示剩餘時間
const remainText = (food)=>{

  if(food.diffHour < 0){

    return `已過期 ${Math.abs(food.diffHour)} 小時`
  }

  if(food.diffHour < 24){

    return `剩餘 ${food.diffHour} 小時`
  }

  return `剩餘 ${Math.floor(food.diffHour/24)} 天`
}

function getFoodDashboard() {

  const data =
      FOOD_INVENTORY
          .getDataRange()
          .getValues()

  const now = new Date()

  let total = 0
  let warning = 0
  let expired = 0

  const warningFoods = []

  for (let i = 1; i < data.length; i++) {

    total++

    const expireDate =
        new Date(data[i][6])

    const diffHour =
        (expireDate - now) / 3600000

    if (diffHour < 0) {

      expired++

    }
    else if (diffHour <= 48) {

      warning++

      warningFoods.push({

        invId: data[i][0],
        foodName: data[i][3],
        diffHour: Math.floor(diffHour)

      })
    }
  }

  return {

    total,
    warning,
    expired,

    warningFoods

  }
}

const topFoods = ref([])
const loadTopFoods = async()=>{
  const res =
      await axios.get(
          GAS_URL,
          {
            params:{
              action:
                  'getTopExpireFoods'
            }
          }
      )
  topFoods.value =res.data
}

const categorySummary = ref([])
const loadCategorySummary =
    async()=>{
      const res =
          await axios.get(
              GAS_URL,
              {
                params:{
                  action:
                      'getCategorySummary'
                }
              }
          )
      categorySummary.value =
          res.data
    }
onMounted(()=>{
  loadDashboard()
  loadTopFoods()
  loadCategorySummary()
})
</script>
<style scoped>

.food-menu{

  display:flex;

  flex-wrap:wrap;

  gap:10px;

  margin-bottom:20px;

}

.food-button{

  padding:10px 16px;

  background:#1f2937;

  color:white;

  border-radius:10px;

  text-decoration:none;

}

.food-button.router-link-active{

  background:#22c55e;

}
.stats-grid{

  display:grid;

  grid-template-columns:
   repeat(3,1fr);

  gap:12px;

  margin:20px 0;

}

.stat-card{

  text-align:center;

  border-radius:16px;

  padding:20px;

  color:white;

}

.primary{

  background:#2563eb;

}

.warning{

  background:#f59e0b;

}

.danger{

  background:#ef4444;

}

.stat-value{

  font-size:36px;

  font-weight:bold;

}


.clickable{

  cursor:pointer;

  transition:all .2s;

}

.clickable:hover{

  transform:
      translateY(-3px);

}
</style>
