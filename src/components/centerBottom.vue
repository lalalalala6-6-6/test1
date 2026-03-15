<template>
    <div class="center-bottom">
        <img src="../assets/image/bg/left.png" alt="图片1" class="img-item">
        <img src="../assets/image/bg/1.png" alt="图片2" class="img-item">
        <img src="../assets/image/bg/3.png" alt="图片3" class="img-item">
        <img src="../assets/image/bg/4.png" alt="图片4" class="img-item">
        <img src="../assets/image/bg/right.png" alt="图片5" class="img-item">
    </div>
</template>
<script lang="ts">
</script>
<style scoped>
.center-bottom {
    width: 100%;
    height: 100%;
    position: relative;
    bottom:0;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
}
.img-item{
    height:90%;
    width:auto;
    object-fit: contain;
}
</style>