<template>

  <div class="master-page">

    <h1 class="page-title">
      🏷 食品主檔
    </h1>

    <input
        v-model="keyword"
        placeholder="搜尋食品名稱或條碼"
        class="search-input"
    >

    <div
        v-for="food in filteredList"
        :key="food.foodId"
        class="master-card"
    >

      <div class="food-name">

        {{ food.foodName }}

      </div>

      <div class="food-info">

        📂 分類：

        {{ food.category }}

      </div>

      <div class="food-info">

        📏 預設單位：

        {{ food.defaultUnit }}

      </div>

      <div class="food-info">

        🔖 條碼：

        {{ food.barcode }}

      </div>

      <div class="food-info">

        🆔

        {{ food.foodId }}

      </div>

      <div
          class="action-group"
      >
        <button
            class="edit-btn"
            @click="editFood(food)"
        >

          ✏️ 編輯

        </button>
      </div>

    </div>

  </div>

</template>

<script setup>

import {
  ref,
  computed,
  onMounted
}
  from 'vue'

import axios from 'axios'

import {
  GAS_URL
}
  from '@/config'
import {
  useRouter
}
  from 'vue-router'

const router =
    useRouter()

const editFood =
    (food)=>{
      router.push(
          `/food/master/edit/${food.foodId}`
      )
    }

const foodList =
    ref([])

const keyword =
    ref('')

//載入資料
const loadData =
    async()=>{

      const res =
          await axios.get(
              GAS_URL,
              {
                params:{
                  action:
                      'getFoodMasterList'
                }
              }
          )

      foodList.value =
          res.data

    }
//搜尋
const filteredList =
    computed(()=>{

      if(
          !keyword.value
      ){

        return foodList.value

      }

      return foodList.value.filter(
          item=>

              item.foodName
                  .includes(
                      keyword.value
                  )

              ||

              String(
                  item.barcode || ''
              ).includes(
                  keyword.value
              )

      )

    })
onMounted(()=>{

  loadData()

})
</script>

<style scoped>
.master-page{

  max-width:800px;

  margin:auto;

  padding:20px;

}
.search-input{

  width:100%;

  padding:12px;

  border-radius:10px;

  margin-bottom:20px;

}
.master-card{

  background:#1f2937;

  border-radius:18px;

  padding:20px;

  margin-bottom:16px;

}
.food-name{

  font-size:24px;

  font-weight:bold;

  color:white;

  margin-bottom:10px;

}
.food-info{

  color:#d1d5db;

  margin-bottom:6px;

}
.action-group{

  margin-top:15px;

}
.edit-btn{

  width:100%;

  border:none;

  padding:12px;

  border-radius:10px;

  background:#2563eb;

  color:white;

}
</style>