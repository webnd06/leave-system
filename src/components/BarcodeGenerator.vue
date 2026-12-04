<template>
  <div class="space-y-6 max-w-xl mx-auto bg-white p-6 rounded-lg shadow">
    <h2 class="text-xl font-bold text-blue-600">條碼產生器</h2>

    <!-- 條碼格式選擇 -->
    <div class="space-y-2">
      <label class="block text-sm font-medium text-gray-700">選擇條碼格式</label>
      <select v-model="format" class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
        <option value="CODE39">Code 39</option>
        <option value="CODE128">Code 128</option>
        <option value="EAN13">EAN-13</option>
      </select>
    </div>

    <!-- 條碼輸入與預覽 -->
    <div class="space-y-4">
      <div
        v-for="(text, index) in texts"
        :key="index"
        class="space-y-2 border rounded p-4 bg-gray-50 shadow-sm"
      >
        <input
          v-model="texts[index]"
          class="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          :placeholder="`輸入條碼 ${index + 1} 內容`"
        />
        <svg :ref="el => barcodeRefs[index] = el as SVGSVGElement" class="w-full h-16" />
        <button
          @click="downloadBarcode(index)"
          class="text-sm text-blue-600 hover:underline btn-44"
        >
          下載條碼
        </button>
        <button
          @click="downloadBarcodeAsPng(index)"
          class="text-sm text-indigo-600 hover:underline btn-37"
        >
          下載 PNG
        </button>
      </div>
    </div>

    <!-- 操作按鈕 -->
    <div class="flex justify-end space-x-2">
      <button
        @click="generateBarcodes"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        產生條碼
      </button>
      <button
        @click="clearBarcodes"
        class="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition btn-danger"
      >
        清除
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import JsBarcode from 'jsbarcode'
import { useHistoryStore } from '@/stores/history'

const format = ref('CODE39')
const texts = ref(['', '', ''])
const barcodeRefs = ref<(SVGSVGElement | null)[]>([])
const store = useHistoryStore()

const generateBarcodes = () => {
  texts.value.forEach((text, index) => {
    const el = barcodeRefs.value[index]
    if (el && text.trim()) {
      JsBarcode(el, text, { format: format.value })
    }
  })

  store.addHistory({
    type: 'barcode',
    data: {
      format: format.value,
      texts: [...texts.value],
    },
  })
}

const clearBarcodes = () => {
  texts.value = ['', '', '']
  barcodeRefs.value.forEach(el => {
    if (el) el.innerHTML = ''
  })
}

const downloadBarcode = (index: number) => {
  const el = barcodeRefs.value[index]
  if (!el) return

  const svgData = new XMLSerializer().serializeToString(el)
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
  const url = URL.createObjectURL(svgBlob)

  const link = document.createElement('a')
  link.href = url
  link.download = `barcode-${index + 1}.svg`
  link.click()

  URL.revokeObjectURL(url)
}

const downloadBarcodeAsPng = (index: number) => {
  const el = barcodeRefs.value[index]
  if (!el) return

  const svgData = new XMLSerializer().serializeToString(el)
  const canvas = document.createElement('canvas')
  const img = new Image()

  img.onload = () => {
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(img, 0, 0)
      const pngUrl = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.href = pngUrl
      link.download = `barcode-${index + 1}.png`
      link.click()
    }
  }

  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
}

</script>
