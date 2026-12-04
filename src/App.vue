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

  <div class="menu">

    <RouterLink to="/apply">
      請假申請
    </RouterLink>

    |

    <RouterLink to="/history">
      我的紀錄
    </RouterLink>

    |

    <RouterLink
        v-if="role==='ADMIN'"
        to="/pending"
    >
      主管審核
    </RouterLink>

    |

    <RouterLink to="/tools">
      條碼與QRCode工具
    </RouterLink>

  </div>

  <hr>

  <RouterView />

</template>
