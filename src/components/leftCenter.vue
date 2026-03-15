<template>
    <div class="box">
        <div class="title">指令安全管理</div>
        <div class="left-center-main">
            <div class="main-top">
                <div style="text-align :left;color: #fff;">今日出勤人数</div>
                <div class="att-count">
                    <img :src="item" alt="" v-for="(item, index) in imgData" :key="index">
                    <span>148/200</span>
                </div>
            </div>
            <div class="main-bottom">
                <div class="count-item">
                    <img src="../assets/image/bg/a.png" alt="">
                    <div>
                        <p>建筑工人</p>
                        <p><span>168</span>人</p>
                    </div>
                </div>
                <div class="count-item">
                    <img src="../assets/image/bg/a-1.png" alt="">
                    <div>
                        <p>管理人员</p>
                        <p><span>23</span>人</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const r1 = new URL('../assets/image/bg/r1.png', import.meta.url).href
const r2 = new URL('../assets/image/bg/r2.png', import.meta.url).href
const imgData = ref([r1, r1, r1, r1, r1, r1, r1, r2, r2, r2, r2])
</script>
<style scoped>
.box {
    width: 100%;
    height: 100%;
    background: url(../assets/image/bg/kp.png) no-repeat;
    background-position: left top;
    background-size: 100% 100%;
    padding:0;
    margin:0;
}
.title {
    color: #fff;
    text-align: left;
    height: 50px;
    line-height: 50px;
    padding-left: 60px;
    font-size: 18px;
    font-weight: bold;
}
.left-center-main {
    width: 100%;
    height: calc(100% - 50px);
    padding: 15px 20px;
    display: grid;
    grid-template-rows: repeat(2, 1fr);
    box-sizing: border-box;
}
.count-item img {
    width: 80px;
    height: 60px;
}
.count-item {
    display: flex;
    align-items: center;
    justify-content: center;
}
.main-bottom {
    display: grid;
    grid-template-columns: repeat(2,1fr);
    column-gap: 20px;
    color: #999;
    margin-right: 10px;
    align-items: center;
}
.att-count span {
    color: #fff;
    font-weight: 700;
    font-size: 22px;
}
.att-count {
    background: url(../assets/image/bg/btbj.png) no-repeat;
    background-size: 100% 100%;
    padding: 10px;
    display: flex;
    justify-content: space-around;
    margin-top: 10px;
}
.count-item span{
    color:#00f0ff;
    font-size:20px;
    font-weight:bold;
}
</style>