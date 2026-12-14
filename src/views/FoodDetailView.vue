<script setup>
import { ref } from 'vue'
import { onMounted } from 'vue'
import { useRoute,
  useRouter } from 'vue-router'
import { GAS_URL } from '@/config'
import axios from 'axios'
import {
  useLoading
} from '@/composables/useLoading'

const {
  showLoading,
  hideLoading,
  loading
} = useLoading()

const route = useRoute()
const router = useRouter()

const editItem = (item)=>{
  router.push(
      `/food/edit/${item.invId}`
  )
}

const deleteItem =
    async(item)=>{
      if(loading.value){
        return
      }
      const ok = confirm(`確定刪除批次？\n\n${item.foodName}`)
      if(!ok){
        return
      }
      showLoading(
          '刪除批次中...'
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
                      'deleteInventory',

                  invId:
                  item.invId
                })
          }
      )
      await loadData()
      hideLoading()
    }
const foodId =
    route.params.foodId

const foodName = ref('')

const detailList = ref([])

const loadData = async()=>{

  const res =
      await axios.get(
          GAS_URL,
          {
            params:{
              action:'getFoodDetail',
              foodId
            }
          }
      )

  detailList.value =
      res.data

  if(res.data.length){

    foodName.value =
        res.data[0].foodName

  }

}

const getRemainText = (date)=>{

  const now =
      new Date()

  const expire =
      new Date(date)

  const diffHour =
      Math.floor(
          (expire-now)
          /3600000
      )

  if(diffHour < 0){

    return `❌ 已過期 ${Math.abs(diffHour)} 小時`

  }

  if(diffHour < 24){

    return `🔴 剩餘 ${diffHour} 小時`

  }

  return `🟡 剩餘 ${Math.floor(diffHour/24)} 天`

}

const cardClass=(date)=>{

  const now =
      new Date()

  const expire =
      new Date(date)

  const diffHour =
      Math.floor(
          (expire-now)
          /3600000
      )

  if(diffHour < 0){

    return 'expired'

  }

  if(diffHour <= 48){

    return 'warning'

  }

  return 'normal'

}
const consume =
    async(item)=>{
      if(loading.value){
        return
      }
      const ok =
          confirm(
              `確定消耗\n${item.foodName} 1個？`
          )
      if(!ok){
        return
      }
      showLoading(
          '處理中...'
      )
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
                  'consumeInventory',

              invId:
              item.invId
            })
          }
      )
      await loadData()
      hideLoading()
    }
onMounted(()=>{

  loadData()

})
</script>

<template>

  <div class="detail-page">

    <RouterLink
        to="/food/summary"
        class="back-btn"
    >
      ← 返回庫存總覽
    </RouterLink>

    <h1 class="food-title">
      📦 {{ foodName }}
    </h1>

    <div class="summary">

      總批次：

      {{ detailList.length }}

    </div>

    <div
        v-for="item in detailList"
        :key="item.invId"
        class="batch-card"
        :class="cardClass(item.expireDate)"
    >

      <div class="batch-title">

        批次編號

      </div>

      <div>
        {{ item.invId }}
      </div>

      <div class="mt">

        到期日期

      </div>

      <div>
        {{ item.expireDate }}
      </div>

      <div class="mt">

        數量

      </div>

      <div>

        {{ item.qty }}
        {{ item.unit }}

      </div>

      <div
          class="remain"
      >
        {{ getRemainText(item.expireDate) }}
      </div>

      <div class="action-area">

        <button
            class="edit-btn"
            @click="editItem(item)"
        >
          ✏️ 編輯
        </button>
        <button
            class="consume-btn"
            @click="consume(item)"
        >
          消耗 1 個
        </button>
        <button
            class="delete-btn"
            @click="deleteItem(item)"
        >
          🗑️ 刪除批次
        </button>

      </div>
    </div>

  </div>

</template>

<style scoped>

.detail-page{

  max-width:800px;

  margin:auto;

  padding:20px;

}

.back-btn{

  display:inline-block;

  margin-bottom:20px;

  color:#60a5fa;

  text-decoration:none;

}

.summary{

  margin-bottom:20px;

  color:#9ca3af;

}

.batch-card{

  padding:20px;

  border-radius:16px;

  margin-bottom:15px;

  background:#1f2937;

}

.batch-title{

  font-weight:bold;

  font-size:18px;

}

.mt{

  margin-top:10px;

  color:#9ca3af;

}

.remain{

  margin-top:15px;

  font-weight:bold;

}

.normal{

  border-left:6px solid #22c55e;

}

.warning{

  border-left:6px solid #f59e0b;

}

.expired{

  border-left:6px solid #ef4444;

}
.consume-btn{

  background:#ef4444;

  color:white;

  border:none;

  padding:10px 16px;

  border-radius:8px;

  cursor:pointer;

  margin-top:12px;

}

</style>