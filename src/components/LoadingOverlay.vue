<script setup>
import {
  useLoading
} from '@/composables/useLoading'

const {
  loading,
  message
} = useLoading()
</script>

<template>

  <div
      v-if="loading"
      class="overlay"
  >

    <div class="loading-box">

      <div class="spinner" />

      <div class="loading-text">

        {{ message }}

      </div>

    </div>

  </div>

</template>

<style scoped>

.overlay{

  position:fixed;

  top:0;
  left:0;

  width:100%;
  height:100%;

  background:rgba(
      0,
      0,
      0,
      0.6
  );

  z-index:9999;

  display:flex;

  justify-content:center;
  align-items:center;

}

.loading-box{

  background:white;

  padding:30px;

  border-radius:10px;

  min-width:200px;

  text-align:center;

}

.loading-text{

  margin-top:12px;

  color:#333;

  font-weight:bold;

}

.spinner{

  width:50px;

  height:50px;

  border:4px solid #eee;

  border-top:
      4px solid #42b983;

  border-radius:50%;

  animation:
      spin 1s linear infinite;

  margin:auto;

}

@keyframes spin {

  from{
    transform:
        rotate(0deg);
  }

  to{
    transform:
        rotate(360deg);
  }

}
</style>