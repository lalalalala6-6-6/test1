<template>
  <div class="app-container">
    <div class="main">
      <div class="top">
        <div class="title-left">{{ cDate }} | {{ cWeek }}</div>
        <p class="top-title">京州建设集团管理驾驶舱</p>
        <div class="title-right">{{ cTime }}</div>
      </div>
      <div class="middle">
        <div class="left-section section">
          <leftTop></leftTop>
          <leftCenter></leftCenter>
          <leftBottom></leftBottom>
        </div>
        <div class="center-section section">
          <centerTop></centerTop>
          <centerBottom></centerBottom>
        </div>
        <div class="right-section section">
          <rightTop></rightTop>
          <rightBottom></rightBottom>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import LeftCenter from '@/components/leftCenter.vue'
import leftTop from '@/components/leftTop.vue'
import leftBottom from '@/components/leftBottom.vue'
import centerTop from '@/components/centerTop.vue'
import centerBottom from '@/components/centerBottom.vue'
import rightTop from '@/components/rightTop.vue'
import rightBottom from '@/components/rightBottom.vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'

// 时间数据定义
const cTime = ref(''), cWeek = ref(''), cDate = ref('')
let timer: any = null

// 时间格式化 - 精简无冗余
const updateDateTime = () => {
  const now = new Date()
  const pad = (n: number) => n.toString().padStart(2, '0')
  cTime.value = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  cWeek.value = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][now.getDay()]
  cDate.value = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`
}

// 生命周期 - 仅做时间初始化，无任何适配逻辑
onMounted(() => {
  updateDateTime()
  timer = setInterval(updateDateTime, 1000)
})

onBeforeUnmount(() => clearInterval(timer))
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
/* 核心：全屏容器，永远铺满屏幕，无任何溢出 */
.app-container {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #000;
  display: flex;
  justify-content: center; /* 全局水平居中核心 */
}
</style>

<style scoped>
/* 主容器：固定布局比例，自适应满屏，水平居中 */
.main {
  width: 100vw;
  height: 100vh;
  position: relative;
  background: url(../assets/image/bg/zbj.png) no-repeat;
  background-size: 100% 100%;
  background-position: center;
}

/* 顶部头部：固定高度+比例内边距，永不变形 */
.top {
  width: 100%;
  height: 6.48vh; /* 原70px / 1080px = 6.48vh，固定比例 */
  line-height: 6.48vh;
  padding: 0 2.08vw; /* 原30px / 1920px = 2.08vw，固定比例 */
  background: url(../assets/image/bg/header.png) no-repeat center;
  background-size: 100% 100%;
  color: #fff;
  position: relative;
  z-index: 10;
}
.title-left {
  position: absolute;
  left: 2.08vw;
  top: 0;
  font-weight: 700;
  font-size: 1.39vw; /* 原16px/1920px=1.39vw */
}
.title-right {
  position: absolute;
  right: 2.08vw;
  top: 0;
	font-weight: 700;
  font-size: 1.39vw;
}
.top-title {
  font-size: 2.5vw; /* 原30px/1920px=2.5vw */
  font-weight: bold;
  text-align: center;
  margin: 0;
}

/* 核心布局：固定比例，自适应满屏，永不变化 */
.middle {
  position: absolute;
  top: 6.48vh; /* 和顶部高度一致，无缝衔接 */
  left: 0.52vw;  /* 原10px/1920px=0.52vw */
  right: 0.52vw;
  bottom: 0.52vw;
  display: grid;
  grid-template-columns: 2fr 5.5fr 2.5fr; /* 固定比例，永远不变 */
  gap: 0.52vw; /* 间距固定比例 */
}

/* 公共模块样式 */
.section {
  border-radius: 0.3vw;
  overflow: hidden;
  background: rgba(0, 14, 42, 0.6);
  border: 1px solid rgba(0, 180, 255, 0.4);
}

/* 左侧三模块：等高平分，固定比例 */
.left-section {
  display: grid;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 0.52vw;
  padding: 0.52vw;
}

/* 中间模块：地球95%+底部5%，固定比例 */
.center-section {
  display: grid;
  grid-template-rows: 95% 5%;
  gap: 0.3vw;
  padding: 0.52vw;
  position: relative;
}

/* 右侧模块：上65%+下35%，固定比例 */
.right-section {
  display: grid;
  grid-template-rows: 65% 35%;
  gap: 0.52vw;
  padding: 0.52vw;
}
</style>