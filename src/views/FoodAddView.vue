<template>
  <div class="max-w-xl mx-auto p-4 space-y-4">

    <h2 class="text-2xl font-bold">
      冰箱食物管理
    </h2>

    <!-- 條碼 -->

    <div>
      <label class="font-bold">
        條碼
      </label>

      <div class="flex gap-2 mt-1">

        <input
            v-model="form.barcode"
            class="border rounded p-2 flex-1"
            readonly
        >

        <button
            class="bg-blue-500 text-white px-4 rounded"
            @click="scanBarcode"
        >
          掃描
        </button>

      </div>
      <div
          v-show="showScanner"
          class="scanner-panel"
      >

        <div
            id="food-reader"
            style="width:100%; height:300px;"
        ></div>

        <button
            @click="closeScanner"
        >
          關閉掃描器
        </button>

      </div>
    </div>

    <!-- 商品名稱 -->

    <div>
      <label class="font-bold">
        商品名稱
      </label>

      <input
          v-model="form.foodName"
          class="border rounded p-2 w-full"
      >
    </div>

    <!-- 商品分類 -->
    <div>

      <label class="font-bold">
        分類
      </label>

      <select
          v-model="form.category"
          class="border rounded p-2 w-full"
      >
        <option value="乳製品">
          🥛 乳製品
        </option>

        <option value="飲料">
          🥤 飲料
        </option>

        <option value="水果">
          🍎 水果
        </option>

        <option value="蔬菜">
          🥬 蔬菜
        </option>

        <option value="肉品">
          🥩 肉品
        </option>

        <option value="熟食">
          🍱 熟食
        </option>

        <option value="零食">
          🍪 零食
        </option>

        <option value="其他">
          📦 其他
        </option>

      </select>

    </div>
    <!-- 數量 -->

    <div>
      <label class="font-bold">
        數量
      </label>

      <input
          type="number"
          v-model.number="form.qty"
          class="border rounded p-2 w-full"
      >
    </div>

    <!-- 單位 -->

    <div>
      <label class="font-bold">
        單位
      </label>

      <select
          v-model="form.unit"
          class="border rounded p-2 w-full"
      >
        <option>個</option>
        <option>瓶</option>
        <option>包</option>
        <option>盒</option>
        <option>罐</option>
        <option>袋</option>
      </select>
    </div>

    <!-- 保存日期 -->

    <div>
      <label class="font-bold">
        保存日期
      </label>

      <input
          type="datetime-local"
          v-model="form.expireDate"
          class="border rounded p-2 w-full"
      >
    </div>

    <button
        class="bg-green-600 text-white px-6 py-2 rounded"
        @click="saveFood"
    >
      儲存
    </button>

  </div>

</template>

<script setup>

import { ref,reactive } from 'vue'
import axios from 'axios'
import { GAS_URL } from '@/config'
import { useBarcodeScanner} from '@/composables/useBarcodeScanner'
import {
  useLoading
} from '@/composables/useLoading'

const {
  showLoading,
  hideLoading,
  loading
} = useLoading()

const showScanner = ref(false)
const {
  startBarcodeScan,
  stopScan
} = useBarcodeScanner()

const API_URL = GAS_URL

const form = reactive({

  barcode:'',

  foodId:'',

  foodName:'',

  category:'乳製品',

  qty:1,

  unit:'個',

  expireDate:''

})

//掃描條碼
// const scanBarcode = async () => {
//   form.foodId=''
//   form.foodName=''
//
//   const barcode = prompt('模擬掃描')
//
//   if(!barcode){
//     return
//   }
//
//   form.barcode = barcode
//
//   await findFood(barcode)
//
// }
const scanBarcode = async () => {
      form.foodId = ''
      form.foodName = ''
      showScanner.value = true
      await startBarcodeScan(
          'food-reader',
          async ( barcode ) => {
            showScanner.value = false
            form.barcode = barcode
            await findFood(  barcode )
          }
      )
    }
//關閉掃描器
const closeScanner =
    async () => {
      await stopScan()
      showScanner.value = false
    }

//查詢商品
const findFood = async(barcode)=>{
  form.foodId = ''
  form.foodName = ''

  const res = await axios.get(API_URL,{

    params:{
      action:'findFood',
      barcode
    }

  })

  if(res.data.success){

    form.foodId =
        res.data.foodId

    form.foodName =
        res.data.foodName

    form.category =
        res.data.category
  }else{

    alert('找不到商品，請自行輸入')

    form.foodName=''

    form.foodId=''

  }

}

//儲存
const saveFood = async () => {

  if(loading.value){
    return
  }

  try {

    let foodId = form.foodId
    showLoading(
        '儲存中...'
    )


    // FoodMaster不存在
    if (!foodId) {

      const masterRes = await fetch(
          API_URL,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'text/plain'
            },
            body: JSON.stringify({
              action: 'addFoodMaster',
              barcode: form.barcode,
              foodName: form.foodName,
              category: form.category
            })
          }
      )

      const masterData =
          await masterRes.json()

      foodId =
          masterData.foodId

      form.foodId =
          foodId
    }

    const invRes = await fetch(
        API_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain'
          },
          body: JSON.stringify({
            action: 'addInventory',
            foodId: foodId,
            barcode: form.barcode,
            foodName: form.foodName,
            qty: form.qty,
            unit: form.unit,
            expireDate: form.expireDate
          })
        }
    )

    const invData =
        await invRes.json()

    if (invData.success) {

      alert('新增成功')

    }

  } catch (err) {

    console.error(err)

    alert('存檔失敗')

  }
  finally{
    hideLoading()
  }
}
</script>
