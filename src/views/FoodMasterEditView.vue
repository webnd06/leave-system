<template>

  <div class="master-edit">

    <h1 class="page-title">

      ✏️ 編輯食品主檔

    </h1>

    <label>
      條碼
    </label>

    <input
        v-model="form.barcode"
        disabled
    >

    <label>
      商品名稱
    </label>

    <input
        v-model="form.foodName"
    >

    <label>
      分類
    </label>

    <select
        v-model="form.category"
    >

      <option
          v-for="c in categoryOptions"
          :key="c"
      >
        {{ c }}
      </option>

    </select>

    <label>
      預設單位
    </label>

    <select
        v-model="form.defaultUnit"
    >

      <option
          v-for="u in unitOptions"
          :key="u"
      >
        {{ u }}
      </option>

    </select>

    <button
        @click="save"
    >

      💾 儲存

    </button>

  </div>

</template>


<script setup>

import {
  ref,
  reactive,
  onMounted
}
  from 'vue'

import {
  useRoute,
  useRouter
}
  from 'vue-router'

import axios from 'axios'

import {
  GAS_URL
}
  from '@/config'
import {
  useLoading
} from '@/composables/useLoading'

const {
  showLoading,
  hideLoading,
  loading
} = useLoading()

const route =
    useRoute()

const router =
    useRouter()

const foodId =
    route.params.foodId

const unitOptions = [

  '個',
  '瓶',
  '盒',
  '包',
  '罐',
  '袋',
  '條',
  '片',
  '顆',
  '杯'

]

const categoryOptions = [

  '乳製品',
  '飲料',
  '水果',
  '蔬菜',
  '肉品',
  '熟食',
  '零食',
  '其他'

]

const form =
    reactive({

      foodId:'',

      barcode:'',

      foodName:'',

      category:'其他',

      defaultUnit:'個'

    })

const loadData =
    async()=>{

      const res =
          await axios.get(
              GAS_URL,
              {
                params:{
                  action:
                      'getFoodMasterById',

                  foodId
                }
              }
          )

      Object.assign(
          form,
          res.data
      )

    }
//儲存
const save =
    async()=>{
      if(loading.value){
        return
      }
      try{
        showLoading(
            '儲存中...'
        )
        await fetch(
            GAS_URL,
            {
              method:'POST',

              headers:{
                'Content-Type':
                    'text/plain'
              },

              body:
                  JSON.stringify({

                    action:
                        'updateFoodMasterInfo',

                    ...form

                  })

            }
        )

        hideLoading()
        alert(
            '儲存成功'
        )
        router.back()

      }
      catch(err){

        console.error(err)

      }

    }

onMounted(()=>{

  loadData()

})
</script>
<style scoped>

</style>