<template>
  <div class="max-w-xl mx-auto space-y-6 bg-white p-6 rounded-lg shadow">
    <h2 class="text-xl font-bold text-blue-600 flex items-center space-x-2">
      <span>📷 掃描器</span>
    </h2>
    <div class="scan-type">

      <button
          :class="[
      scanType==='qrcode'
      ? 'active'
      : ''
    ]"
          @click="scanType='qrcode'"
      >
        QRCode
      </button>

      <button
          :class="[
      scanType==='barcode'
      ? 'active'
      : ''
    ]"
          @click="scanType='barcode'"
      >
        條碼
      </button>

    </div>

    <div class="flex gap-2">
      <button
        @click="startScan"
        class="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        :disabled="scanning"
      >
        <span v-if="scanning" class="animate-pulse">掃描中...</span>
        <span v-else>開始掃描</span>
      </button>
      <button
        @click="stopScan"
        class="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition"
        :disabled="!scanning"
      >
        停止掃描
      </button>
    </div>

    <div
      id="reader"
      class="mt-4 border-2 border-dashed border-blue-300 rounded-lg shadow-sm"
      style="width: 100%; height: 300px"
    ></div>

    <div v-if="result" class="mt-4 space-y-2 bg-green-50 p-4 rounded shadow">
      <p class="text-green-700 font-semibold">✅ 掃描結果：</p>
      <p class="text-sm text-gray-700 break-all">{{ result }}</p>
      <button
        @click="shareResult"
        class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
      >
        分享結果
      </button>
    </div>

    <div v-if="error" class="text-red-600 text-sm bg-red-50 p-2 rounded shadow">
      ⚠️ {{ error }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode'
import { useHistoryStore } from '@/stores/history'

const props =
    defineProps({
      barcodeOnly:{
        type:Boolean,
        default:false
      }
})
const scanType = ref(

    props.barcodeOnly
        ? 'barcode'
        : 'qrcode'

)
const result = ref('')
const error = ref('')
const scanning = ref(false)
const store = useHistoryStore()

let scanner: Html5Qrcode | null = null
const emit = defineEmits([
  'scan-success'
])

const startScan = async () => {
  error.value = ''
  result.value = ''
  scanning.value = true

  try {
    if (!scanner) {
      scanner = new Html5Qrcode('reader')
    }

    const formats =

        scanType.value === 'qrcode'

            ? [
              Html5QrcodeSupportedFormats.QR_CODE
            ]

            : [
              Html5QrcodeSupportedFormats.CODE_128,

              Html5QrcodeSupportedFormats.CODE_39,

              Html5QrcodeSupportedFormats.EAN_13,

              Html5QrcodeSupportedFormats.UPC_A
            ]

    const qrbox =
        scanType.value === 'barcode'
            ? {
              width: 300,
              height: 120
            }
            : {
              width: 400,
              height: 250
            }

    await scanner.start(
  { facingMode: 'environment' },
  {
    fps: 20,
    qrbox
  } ,
  async (decodedText: string) => {
    console.log('掃描成功=', decodedText)
    result.value = decodedText
    emit(
        'scan-success',
        decodedText
    )
    await stopScan()

    store.addHistory({
      type: 'scan',
      data: { result: decodedText },
    })
  },
  (err: string) => {
    console.warn('掃描錯誤：', err)
  }
)
  } catch (e: any) {
    error.value = e.message || '無法啟動掃描器'
    scanning.value = false
  }
}

const stopScan = async () => {
  if (scanner) {
    await scanner.stop()
    await scanner.clear()

    scanner = null

    scanning.value = false
  }
}

const shareResult = () => {
  if (navigator.share) {
    navigator.share({
      title: '掃描結果',
      text: result.value,
      url: result.value.includes('http') ? result.value : undefined,
    })
  } else {
    alert('此裝置不支援分享功能')
  }
}
</script>
<style>
.scan-type{

  display:flex;

  gap:10px;

  margin-bottom:15px;
}

.scan-type button{

  flex:1;

  background:#374151;
}

.scan-type button.active{

  background:#22c55e;
}
</style>