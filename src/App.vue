<script setup>
import { onMounted } from 'vue'

import {
  RouterLink,
  RouterView
} from 'vue-router'

import {
  useLiff,
  initLiff
} from '@/composables/useLiff'

import LoadingOverlay
  from '@/components/LoadingOverlay.vue'

const {
  name,
  userId,
  role
} = useLiff()

onMounted(async () => {

  await initLiff()

})
</script>

<template>
  <LoadingOverlay />

  <span v-if="role">

    <h2>
      LINE請假系統
    </h2>

    <div>
      姓名：{{ name }}
    </div>

    <div>
      LINE ID：{{ userId }}
    </div>

    <div>
      角色：{{ role }}
    </div>

    <hr>
  </span>

  <div class="menu">
    <span v-if="role">
      <RouterLink to="/apply">請假申請</RouterLink>
      <RouterLink to="/history">我的紀錄</RouterLink>
    </span>
    <span v-if="role==='ADMIN'">
      <RouterLink to="/pending">審核</RouterLink>
    </span>
    <span id="t"><RouterLink to="/tools">條碼工具</RouterLink></span>
  </div>
  <hr>

  <RouterView />

</template>
