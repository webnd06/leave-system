<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold text-blue-600">歷史紀錄</h1>

    <div v-if="items.length === 0" class="text-gray-500">目前尚無紀錄。</div>

    <div v-else class="space-y-4">
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="border rounded p-4 shadow-sm bg-white space-y-2 relative"
      >
        <div class="flex justify-between items-center">
          <span class="font-semibold text-gray-700">
            {{ typeLabel(item.type) }} - {{ formatTime(item.timestamp) }}
          </span>
          <button
            @click="remove(item.id)"
            class="text-red-500 hover:underline text-sm"
          >
            刪除
          </button>
        </div>

        <!-- 條碼預覽 -->
        <div v-if="item.type === 'barcode'" class="space-y-2">
          <div
            v-for="(text, i) in item.data.texts"
            :key="i"
            class="flex flex-col items-start space-y-1"
          >
            <svg :ref="el => renderBarcode(el, text, item.data.format)" />
            <p class="text-sm text-gray-500">{{ text }}</p>
          </div>
        </div>

        <!-- QRCode 預覽 -->
        <div v-else-if="item.type === 'qrcode'" class="space-y-2">
          <qrcode-vue :value="item.data.url" :size="item.data.size" />
          <p class="text-sm text-gray-500">{{ item.data.url }}</p>
        </div>

        <!-- 掃描結果 -->
        <div v-else-if="item.type === 'scan'" class="space-y-2">
          <p class="text-green-600 font-semibold">掃描結果：{{ item.data.result }}</p>
        </div>
      </div>

      <button
        @click="clear"
        class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        清除全部紀錄
      </button>
    </div>
  </div>
</template>

<script setup>
import { useHistoryStore } from '@/stores/history'
import { computed } from 'vue'
import QrcodeVue from 'qrcode.vue'
import JsBarcode from 'jsbarcode'

const store = useHistoryStore()
const items = computed(() => store.items)

const typeLabel = (type) => {
  switch (type) {
    case 'barcode':
      return '條碼產生'
    case 'qrcode':
      return 'QRCode 產生'
    case 'scan':
      return '掃描結果'
    default:
      return '未知類型'
  }
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleString()
}

const remove = (id) => {
  store.removeHistory(id)
}

const clear = () => {
  if (confirm('確定要清除所有紀錄嗎？')) {
    store.clearHistory()
  }
}

const renderBarcode = (el, text, format) => {
  if (el && text) {
    JsBarcode(el, text, { format })
  }
}
</script>


<style scoped></style>
