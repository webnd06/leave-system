<script setup>
import { ref, onMounted } from 'vue'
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

const { name, userId } = useLiff()

const leaveType = ref('')
const startDate = ref('')
const endDate = ref('')

const startTime = ref('09:00')
const endTime = ref('18:00')

const reason = ref('')
const deputy = ref('')

const leaveHours = ref(0)
const leaveDays = ref(0)

const attachment = ref(null)
const fileInfo = ref(null)

const employees = ref([])

const balance = ref({
  totalHours: 0,
  usedHours: 0,
  remainHours: 0
})

const timeOptions = []

for(let h=9; h<=18; h++){

  timeOptions.push(
      `${String(h).padStart(2,'0')}:00`
  )

  if(h!==18){

    timeOptions.push(
        `${String(h).padStart(2,'0')}:30`
    )

  }
}

onMounted(async()=>{

  await loadBalance()
  await loadEmployees()

})

async function loadBalance(){

  const response =
      await fetch(
          `${GAS_URL}?action=balance&userId=${userId.value}`
      )

  balance.value =
      await response.json()
}

async function loadEmployees(){

  const response =
      await fetch(
          `${GAS_URL}?action=employees&userId=${userId.value}`
      )

  employees.value =
      await response.json()
}

function handleFile(event){

  attachment.value =
      event.target.files[0]

  fileInfo.value =
      event.target.files[0]
}

function fileToBase64(file){

  return new Promise(
      (resolve,reject)=>{

        const reader =
            new FileReader()

        reader.onload =
            ()=>resolve(reader.result)

        reader.onerror =
            reject

        reader.readAsDataURL(file)

      }
  )
}

async function submitLeave(){

  if(loading.value){
    return
  }

  if(
      leaveType.value==='病假'
      &&
      !attachment.value
  ){
    alert('病假需上傳證明')
    return
  }

  showLoading(
      '送出請假單中...'
  )

  try{

    let attachmentData = null

    if(attachment.value){

      const base64 =
          await fileToBase64(
              attachment.value
          )

      attachmentData = {

        name:
        attachment.value.name,

        type:
        attachment.value.type,

        content:
            base64.split(',')[1]
      }

    }

    const payload = {

      userId:userId.value,
      name:name.value,

      leaveType:leaveType.value,

      startDate:startDate.value,
      startTime:startTime.value,

      endDate:endDate.value,
      endTime:endTime.value,

      leaveHours:leaveHours.value,
      leaveDays:leaveDays.value,

      deputy:deputy.value,

      reason:reason.value,

      attachment:attachmentData

    }

    const response =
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

    const result =
        await response.json()

    // alert(JSON.stringify(result))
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

function calculateLeaveHours(){

  if(
      !startDate.value ||
      !endDate.value
  ){
    leaveHours.value=0
    leaveDays.value=0
    return
  }

  leaveHours.value = 8
  leaveDays.value =
      leaveHours.value / 8
}
</script>

<template>

  <h3>特休資訊</h3>

  <div>剩餘：{{ balance.remainHours }} 小時</div>

  <hr>

    <div>

      <label>假別</label>

      <select v-model="leaveType">

        <option value="">
          請選擇
        </option>

        <option value="特休">
          特休
        </option>

        <option value="事假">
          事假
        </option>

        <option value="病假">
          病假
        </option>

      </select>

    </div>

    <br>

    <div>

      <label>開始日期</label>

      <input
          type="date"
          v-model="startDate"
          @change="calculateLeaveHours"
      />

    </div>

    <br>

    <div>
      <label>開始時間</label>
      <select
          v-model="startTime"
          @change="calculateLeaveHours">

        <option
            v-for="time in timeOptions"
            :key="time"
            :value="time">

          {{ time }}

        </option>

      </select>
    </div>

    <br>
    <div>
      <label>結束日期</label>
      <input
          type="date"
          v-model="endDate"
          @change="calculateLeaveHours"
      />
    </div>

    <br>
    <div>

      <label>結束時間</label>
      <select
          v-model="endTime"
          @change="calculateLeaveHours">

        <option
            v-for="time in timeOptions"
            :key="time"
            :value="time">

          {{ time }}

        </option>

      </select>

    </div>

    <br>

    <div>

      請假時數：

      <b>{{ leaveHours }}</b>

      小時

    </div>

    <div>

      請假天數：

      <b>{{ leaveDays }}</b>

      天

    </div>
    <br>
    <div>

      <label>
        代理人
      </label>

      <select
          v-model="deputy"
      >

        <option value="">
          請選擇代理人
        </option>

        <option
            v-for="emp in employees"
            :key="emp.userId"
            :value="emp.name"
        >

          {{ emp.name }}

        </option>

      </select>

    </div>

    <br>

    <div>

      <label>請假原因</label>

      <textarea
          rows="4"
          cols="30"
          v-model="reason">
  </textarea>

    </div>

    <div>

      <label>

        附件

      </label>

      <!-- 不加 accept 與 multiple，確保系統不反灰任何檔案 -->
      <input
          type="file"
          @change="handleFile"
      />

      <div v-if="fileInfo" style="margin-top: 15px;">
        <p>檔名：{{ fileInfo.name }}</p>
        <p>大小：{{ (fileInfo.size / 1024).toFixed(2) }} KB</p>
        <p>類型：{{ fileInfo.type || '未知 (空字串)' }}</p>
      </div>
    </div>

    <br>

    <button @click="submitLeave">
      送出請假單
    </button>

</template>