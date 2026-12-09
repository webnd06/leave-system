<script setup>
</script>

<template>

  <h3>
    條碼與 QRCode 工具
  </h3>

  <div class="tool-menu">

    <RouterLink
        class="tool-button"
        to="/tools/barcode"
    >
      📦 條碼產生器
    </RouterLink>

    <RouterLink
        class="tool-button"
        to="/tools/qrcode"
    >
      🔳 QRCode產生器
    </RouterLink>

    <RouterLink
        class="tool-button"
        to="/tools/scanner"
    >
      📷 掃描器
    </RouterLink>

    <RouterLink
        class="tool-button"
        to="/tools/history"
    >
      📜 查看歷史紀錄
    </RouterLink>

    <RouterLink
        class="tool-button"
        to="/food"
    >
      🧊  冰箱食物管理
    </RouterLink>

  </div>
</template>

<style>
.tool-menu{
  display:flex;
  flex-direction:column;
  gap:12px;
  margin-top:20px;
}

.tool-button{
  display:block;

  text-decoration:none;

  background:#1f2937;

  color:white;

  padding:15px;

  border-radius:10px;

  text-align:center;

  font-size:18px;

  font-weight:bold;
}

.tool-button.router-link-active{
  background:#22c55e;
}
</style>