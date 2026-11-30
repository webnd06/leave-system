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
        to="/approve"
    >
      主管審核
    </RouterLink>

  </div>

  <hr>

  <RouterView />

</template>
<style>
.container{
  padding:16px;
}

.form-group{
  margin-bottom:16px;
}

label{
  display:block;
  margin-bottom:6px;
}

input,
select,
textarea{
  width:100%;
  box-sizing:border-box;
}

button{
  width:100%;
  height:48px;
}

.leave-card{
  border:1px solid #444;
  border-radius:8px;
  padding:12px;
  margin-bottom:12px;
  text-align:left;
}

.leave-title{
  font-size:18px;
  font-weight:bold;
  color:#4caf50;
}

.menu{
  display:flex;
  gap:8px;
  justify-content:center;
  margin:12px 0;
}

.menu a{
  background:#1f2937;
  color:white;
  padding:8px 12px;
  border-radius:6px;
  text-decoration:none;
}

.menu a.router-link-active{
  background:#4caf50;
  color:white;
}
</style>