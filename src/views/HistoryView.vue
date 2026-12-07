<script setup>
import { ref,watch } from 'vue'
import { useRoute } from 'vue-router'
import { GAS_URL } from '@/config'
import { useLiff } from '@/composables/useLiff'
import {
  useLoading
} from '@/composables/useLoading'

const {
  showLoading,
  hideLoading,
  loading
} = useLoading()

const route = useRoute()

const leaveId = route.params.leaveId

const { userId,name,isReady } =
    useLiff()

const histories =
    ref([])

watch(
    userId,
    async (newUserId)=>{

      if(!newUserId){
        return
      }

      await loadHistory(
          route.params.leaveId
      )

    },
    {
      immediate:true
    }
)

async function loadHistory(
    leaveId=''
){

  if(loading.value){
    return
  }

  showLoading(
      '載入請假紀錄中...'
  )

  try{

    const response =
        await fetch(
            `${GAS_URL}?action=history&userId=${userId.value}&leaveId=${leaveId}`
        )

    histories.value =
        await response.json()

  }
  finally{

    hideLoading()

  }

}

async function cancelLeave(
    leaveId
){

  if(loading.value){
    return
  }

  showLoading(
      '載入請假紀錄中...'
  )

  try{
    const payload = {

      action:'cancel',
      leaveId,
      userId: userId.value,
      approver:
      name.value

    }

    await fetch(
        GAS_URL,
        {
          method:'POST',
          headers:{
            'Content-Type':'text/plain'
          },
          body:JSON.stringify(payload)
        }
    )
    hideLoading()
    await loadHistory()
  }
  catch(e){
    alert(
        e.message
    )
  }
  finally{
    hideLoading()
  }
}
</script>

<template>

    <button @click="loadHistory()">
      重新載入
    </button>
    <h3>請假紀錄</h3>

    <div
        v-for="(item,index) in histories"
        :key="index" class="leave-card"
    >
      <div>
        <button
            v-if="item.status=='待審核'"
            @click="cancelLeave(item.leaveId)"
        >
          撤銷
        </button>
      </div>

      <div>

        申請單號：
        {{ item.leaveId }}

      </div>

      <div>

        假別：
        {{ item.leaveType }}

      </div>

      <div>

        日期時間：

        {{ item.startDate }}
        {{ item.startTime }}

        ~

        {{ item.endDate }}
        {{ item.endTime }}

      </div>

      <div>

        請假時數：

        {{ item.leaveHours }}
        小時

      </div>

      <div>

        請假天數：

        {{ item.leaveDays  }}
        天

      </div>

      <div>

        原因：
        {{ item.reason }}

      </div>

      <div>

        狀態：
        {{ item.status }}

      </div>
      <div
          v-if="item.approver"
      >

        審核人：
        {{ item.approver }}

      </div>

      <div
          v-if="
    item.approveTime
  "
      >

        審核時間：
        {{ item.approveTime }}

      </div>

      <div
          v-if="
    item.status==='已退回'
    &&
    item.rejectReason
  "
      >

        退回原因：

        {{ item.rejectReason }}

      </div>

      <hr>

      <div
          v-if="item.fileUrl"
      >

        附件：

        <a
            :href="item.fileUrl"
            target="_blank"
        >

          {{ item.fileName }}

        </a>

      </div>

    </div>

</template>

