<script setup>
import {
  ref,
  watch
} from 'vue'

import { useRoute }
  from 'vue-router'

import { GAS_URL }
  from '@/config'

import { useLiff }
  from '@/composables/useLiff'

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

const leaveId = route.params.leaveId

const {
  name,
  userId
} = useLiff()

const pendingList =
    ref([])

watch(
    userId,
    async (newUserId)=>{

      if(!newUserId){
        return
      }

      await loadPending(
          route.params.leaveId
      )

    },
    {
      immediate:true
    }
)

//主管相關
async function loadPending(
    leaveId=''
){
  if(loading.value){
    return
  }

  showLoading(
      '載入待審核資料...'
  )

  try{

    const response =
        await fetch(
            `${GAS_URL}?action=pending&userId=${userId.value}&leaveId=${leaveId}`
        )

    pendingList.value =
        await response.json()

  }
  finally{

    hideLoading()

  }

}
async function approveLeave(
    leaveId,
    userId
){
  if(loading.value){
    return
  }

  showLoading(
      '核准中...'
  )

  try {
   await fetch(
      GAS_URL,
      {
        method:'POST',
        headers:{
          'Content-Type':'text/plain'
        },
        body:
            JSON.stringify({

              action:'approve',

              leaveId,

              userId,

              approver:
              name.value

            })
      }
  )
    hideLoading()
    await loadPending()
  }
  finally{

    hideLoading()

  }

}

async function rejectLeave(
    leaveId,
    userId
){

  if(loading.value){
    return
  }

  showLoading(
      '退回中...'
  )

  try {
  const rejectReason =
      prompt(
          '請輸入退回原因'
      )

  if(!rejectReason){
    return
  }

  await fetch(
      GAS_URL,
      {
        method:'POST',
        headers:{
          'Content-Type':'text/plain'
        },
        body:
            JSON.stringify({

              action:'reject',

              leaveId,

              userId,

              rejectReason,

              approver:
              name.value

            })
      }
  )
    hideLoading()
    await loadPending()
  }
  finally{
    hideLoading()
  }
}
</script>

<template>

    <button @click="loadPending()">
      載入待審核
    </button>

    <!-- pendingList -->
    <div
        v-for="item in pendingList"
        :key="item.leaveId" class="leave-card"
    >

      <hr>

      <div>
        員工：
        {{ item.userName }}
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

        {{ Number(item.leaveHours).toFixed(1)  }}
        小時

      </div>
      <div>

        請假天數：

        {{ Number(item.leaveDays).toFixed(1)  }}
        天

      </div>
      <div>
        代理人：
        {{ item.deputy }}
      </div>
      <div>
        原因：
        {{ item.reason }}
      </div>
      <div
          v-if="item.fileUrl"
      >

        附件：

        <a
            :href="item.fileUrl"
            target="_blank"
        >

          查看附件

        </a>

      </div>
      <button
          @click="approveLeave(item.leaveId , item.userId)"
      >
        ✅ 核准
      </button>

      <button class="btn-chocolate"
          @click="rejectLeave(item.leaveId , item.userId)"
      >
        ❌ 退回
      </button>

    </div>

</template>