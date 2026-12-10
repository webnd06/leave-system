<template>

  <div class="food-edit">

    <h2>
      ✏️ 編輯食品
    </h2>

    <div>

      <label>
        商品名稱
      </label>

      <input
          v-model="form.foodName"
      >

    </div>

    <div>

      <label>
        分類
      </label>

      <select
          v-model="form.category"
      >

        <option>
          乳製品
        </option>

        <option>
          飲料
        </option>

        <option>
          水果
        </option>

        <option>
          蔬菜
        </option>

        <option>
          肉品
        </option>

        <option>
          熟食
        </option>

        <option>
          零食
        </option>

        <option>
          其他
        </option>

      </select>

    </div>

    <div>

      <label>
        數量
      </label>

      <input
          type="number"
          v-model="form.qty"
      >

    </div>

    <div>

      <label>
        單位
      </label>

      <input
          v-model="form.unit"
      >

    </div>

    <div>

      <label>
        到期日
      </label>

      <input
          type="datetime-local"
          v-model="form.expireDate"
      >

    </div>

    <button
        @click="save"
    >
      💾 儲存
    </button>

  </div>

</template>

<script setup>

import {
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

const invId =
    route.params.invId

const form = reactive({

      invId:'',

      foodId:'',

      barcode:'',

      foodName:'',

      category:'其他',

      qty:1,

      unit:'個',

      expireDate:''

    })
//載入資料
const loadData =
    async()=>{

      const res =
          await axios.get(
              GAS_URL,
              {
                params:{
                  action:
                      'getInventoryById',

                  invId
                }
              }
          )

      if(!res.data.success){

        alert('找不到資料')

        return
      }

      Object.assign(
          form,
          res.data
      )

      if(form.expireDate){

        const date =
            new Date(
                form.expireDate
            )

        date.setMinutes(
            date.getMinutes()
            -
            date.getTimezoneOffset()
        )

        form.expireDate =
            date
                .toISOString()
                .slice(0,16)

      }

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
                        'updateInventory',

                    ...form

                  })

            }
        )

        alert(
            '修改成功'
        )

        router.back()

      }
      catch(err){

        console.error(err)

        alert(
            '修改失敗'
        )

      }
      finally{
        hideLoading()
      }
    }
onMounted(()=>{

  loadData()

})
</script>

