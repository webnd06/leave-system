<template>

  <div class="max-w-3xl mx-auto p-4">

    <div class="flex justify-between mb-4">

      <h2 class="text-2xl font-bold">
        冰箱食物管理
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
        class="border rounded p-4 mb-3 shadow"
        :class="cardColor(item)"
    >

      <div class="text-xl font-bold">
        {{ item.foodName }}
      </div>

      <div>
        {{ item.qty }} {{ item.unit }}
      </div>

      <div>
        到期日：
        {{ formatDate(item.expireDate) }}
      </div>

      <div
          class="font-bold mt-2"
          :class="textColor(item)"
      >
        {{ remainText(item) }}
      </div>

      <button
          class="mt-3 bg-red-500 text-white px-3 py-1 rounded"
          @click="deleteFood(item.invId)"
      >
        刪除
      </button>

    </div>

  </div>

</template>

<script setup>

import { ref,onMounted } from 'vue'
import axios from 'axios'
import { GAS_URL } from '@/config'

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

  const res =
      await axios.get(API_URL,{

        params:{
          action:'getFoodList'
        }

      })

  foodList.value =
      res.data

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
const deleteFood = async(invId)=>{

  if(!confirm('確定刪除?')){
    return
  }

  await axios.get(API_URL,{

    params:{
      action:'deleteFood',
      invId
    }

  })

  loadFoodList()

}
onMounted(()=>{

  loadFoodList()

})
</script>