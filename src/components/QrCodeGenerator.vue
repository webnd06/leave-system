<template>
  <div class="max-w-xl mx-auto space-y-6 bg-white p-6 rounded-lg shadow">
    <h2 class="text-xl font-bold text-blue-600 flex items-center space-x-2">
      <span>🔗 QRCode 產生器</span>
    </h2>

    <!-- 網址輸入 -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">輸入網址</label>
      <input
        v-model="url"
        class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="例如：https://example.com"
      />
    </div>

    <!-- 尺寸選擇 -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">選擇尺寸</label>
      <div class="flex space-x-2">
        <button
          v-for="s in sizes"
          :key="s"
          @click="size = s"
          :class="[
            'px-4 py-2 rounded border transition ',
            size === s ? 'bg-blue-600 text-white border-blue-600 btn-success' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 btn-44'
          ]"
        >
          {{ s }} px
        </button>
      </div>
    </div>

    <!-- 操作按鈕 -->
    <div class="flex justify-end space-x-2">
      <button
        @click="generateQr"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        產生 QRCode
      </button>
      <button
        @click="clearQr"
        class="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition btn-danger"
      >
        清除
      </button>
    </div>

    <!-- 錯誤訊息 -->
    <p v-if="error" class="text-red-600 text-sm bg-red-50 p-2 rounded shadow">
      ⚠️ {{ error }}
    </p>

    <!-- QRCode 預覽與下載 -->
    <div v-if="showQr" class="mt-4 flex flex-col items-center space-y-2 bg-gray-50 p-4 rounded shadow">
      <qrcode-vue :value="url" :size="size" tag="canvas" />
      <p class="text-sm text-gray-500 break-all">{{ url }}</p>
      <button
        @click="downloadQr"
        class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
      >
        下載 QRCode
      </button>
      <p class="text-xs text-gray-400">📱 長按圖片可儲存到手機</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import QrcodeVue from 'qrcode.vue'
import { useHistoryStore } from '@/stores/history'

const url = ref('')
const showQr = ref(false)
const size = ref(200)
const error = ref('')
const sizes = [150, 200, 250, 300]
const canvasRef = ref<InstanceType<typeof QrcodeVue> | null>(null)
const store = useHistoryStore()

const generateQr = () => {
  error.value = ''
  showQr.value = false
  if (url.value.startsWith('http')) {
    showQr.value = true

    store.addHistory({
      type: 'qrcode',
      data: {
        url: url.value,
        size: size.value,
      },
    })
  } else {
    error.value = '請輸入合法網址（需以 http 或 https 開頭）'
  }
}

const clearQr = () => {
  url.value = ''
  showQr.value = false
  error.value = ''
}

const downloadQr = () => {
  const canvas = document.querySelector('canvas')
  if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
    alert('無法取得 QRCode 圖片')
    return
  }

  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = 'qrcode.png'
  link.click()
}

</script>
