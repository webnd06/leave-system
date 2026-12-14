<template>

  <div class="food-summary">

    <h2 class="page-title">
      📦 庫存總覽
    </h2>
    <input
        v-model="keyword"
        placeholder="搜尋食品..."
        class="search-input"
    />

    <div
        v-for="food in filteredList"
        :key="food.foodId"
        class="food-card"
        @click="goDetail(food)"
    >

      <div class="food-name">
        {{ food.foodName }}
      </div>

      <div class="food-info">

      <span>
        庫存
      </span>

        <strong>
          {{ food.totalQty }}
          {{ food.unit }}
        </strong>

      </div>

      <div class="food-actions">

        <button
            class="qty-btn minus"
            @click="minus(food)"
        >
          −
        </button>

        <span class="qty-value">
        {{ food.totalQty }}
      </span>

        <button
            class="qty-btn plus"
            @click="plus(food)"
        >
          +
        </button>

      </div>

      <div class="food-update">

        最後更新：
        {{ food.updateTime }}

      </div>

    </div>

  </div>

</template>
<script setup>

import { ref,onMounted,computed } from 'vue'
import axios from 'axios'
import { GAS_URL } from '@/config'
import { useRouter }
  from 'vue-router'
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

const goDetail=(food)=>{

  router.push(

      '/food/detail/' +
      food.foodId

  )

}
const keyword = ref('')
const filteredList = computed(() => {

  if (!keyword.value) {
    return foodList.value
  }

  return foodList.value.filter(food =>
      food.foodName
          .toLowerCase()
          .includes(
              keyword.value.toLowerCase()
          )
  )

})
const foodList = ref([])

const loadData = async()=>{

  const res =
      await axios.get(
          GAS_URL,
          {
            params:{
              action:'getFoodStockList'
            }
          }
      )

  foodList.value =
      res.data

}
const plus = async(food)=>{
  if(loading.value){
    return
  }

  await updateQty(
      food.foodId,
      1
  )
  hideLoading()
}

const minus = async(food)=>{
  if(loading.value){
    return
  }
  await updateQty(
      food.foodId,
      -1
  )
  hideLoading()

}

const updateQty = async(foodId,diff)=>{
      await fetch(
          GAS_URL,
          {
            method:'POST',
            headers:{
              'Content-Type':'text/plain'
            },
            body:JSON.stringify({

              action:'updateFoodQty',

              foodId,

              diff

            })
          }
      )

      loadData()

    }

const getRemainText =
    (date)=>{

      const diffHour =
          Math.floor(
              (
                  new Date(date)
                  - new Date()
              )
              /
              3600000
          )

      if(diffHour < 0){

        return `已過期 ${Math.abs(diffHour)} 小時`

      }

      if(diffHour <= 48){

        return `剩餘 ${diffHour} 小時`

      }

      return `剩餘 ${
          Math.floor(diffHour/24)
      } 天`
    }
onMounted(()=>{

  loadData()

})

</script>

<style>
.food-summary{

  max-width:700px;

  margin:auto;

  padding:20px;

}


.food-card{

  background:#1f2937;

  border-radius:16px;

  padding:20px;

  margin-bottom:16px;

  box-shadow:
      0 4px 12px
      rgba(0,0,0,.25);

}

.food-name{

  font-size:24px;

  font-weight:bold;

  margin-bottom:12px;

}

.food-info{

  display:flex;

  justify-content:space-between;

  margin-bottom:16px;

  color:#d1d5db;

}

.food-actions{

  display:flex;

  justify-content:center;

  align-items:center;

  gap:16px;

}

.qty-btn{

  width:42px;

  height:42px;

  border:none;

  border-radius:50%;

  font-size:24px;

  cursor:pointer;

  color:white;

}

.minus{

  background:#ef4444;

}

.plus{

  background:#22c55e;

}

.qty-value{

  font-size:24px;

  font-weight:bold;

  min-width:50px;

  text-align:center;

}
.search-input{

  width:100%;

  padding:12px;

  border-radius:10px;

  border:none;

  margin-bottom:20px;

}
</style>