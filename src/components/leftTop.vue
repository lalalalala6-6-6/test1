<template>
  <div class="left-subsection">
    <div class="left-subsection-title">项目进度监控</div>
    <div class="left-main">
      <div class="left-main-top">
        <div class="left-main-top-data" v-for="(item, index) in leftMain" :key="index + 'a'">
          <p class="data-label">{{ item.title }}</p>
          <p class="data-value">{{ item.num }}</p>
        </div>
      </div>
      <div class="left-main-bottom">
        <div class="left-main-bottom-item" v-for="(item, index) in leftMainbottom" :key="index + 'b'">
          <p class="item-label">{{ item.title }}</p>
          <p class="item-value">{{ item.titlename }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
let leftMain = ref([
  { title: '工程造价（万）', num: 3484.87 },
  { title: '合同工期（天）', num: 365 },
  { title: '建筑规模（m³）', num: 9972.14 }
])
let leftMainbottom = ref([
  { title: '建设单位', titlename: '中国中铁有限责任公司' },
  { title: '设计单位', titlename: '上海天华有限责任公司' },
  { title: '监理单位', titlename: '中咨监理有限责任公司' },
  { title: '施工单位', titlename: '中建三局集团有限公司' }
])
</script>

<style scoped>
.left-subsection {
  width: 100%;
  height: 100%;
  background: url(../assets/image/bg/kp.png) no-repeat;
  background-position: left top;
  background-size: 100% 100%;
  box-sizing: border-box;
  padding: 0;
  margin:0;
}
.left-subsection-title {
  color: #fff;
  font-size: 18px;
	font-weight: bold;
  background: linear-gradient(to right, #fff, rgb(83, 224, 221), #fff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding: 15px 0 5px 60px;
  text-align: left;
  height: 50px;
  line-height: 50px;
}
.left-main {
  padding: 10px 20px;
  display: grid;
  grid-template-rows: auto 1fr;
  row-gap: 20px;
  color: #fff;
  box-sizing: border-box;
  height: calc(100% - 50px);
}
.left-main-top {
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.left-main-top-data {
  text-align: center;
}
.data-label {
  font-size: 14px;
  color: #ccc;
  margin: 0 0 5px 0;
}
.data-value {
  font-size: 22px;
  font-weight: bold;
  color: #00f0ff;
  margin: 0;
}
.left-main-bottom {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 15px 10px;
  align-items: center;
}
.left-main-bottom-item {
  display: flex;
  flex-direction: column;
  padding: 0 10px;
}
.item-label {
  font-size: 14px;
  color: #ccc;
  margin: 0 0 5px 0;
}
.item-value {
  font-size: 15px;
  color: #fff;
  margin: 0;
}
</style>