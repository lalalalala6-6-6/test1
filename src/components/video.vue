<template>视频
    <!-- autopaly自动播放 controls视频控件播放按钮 -->
    <video id="videoPlay" class="itemMsg" autoplay="true" width="1200px" playsinline muted  >
        <source :src="url" type="application/x-mpegURL">
    </video>
</template>
<script lang="ts" setup>
// 引入组合式api
import { ref, onMounted, nextTick } from 'vue'
// 引入视频相关插件
import videojs from 'video.js'
// 定义视频地址
const url = 'https://rvsh.jtw.sh.gov.cn/live/310151a4-3d7c-4a7d-82dc-71fd1173e131_sub/index.m3u8?t=1884800848&k=b58b46c75ba72b4e'
const videoObj = ref()
// 定义播放函数
const paly = () => {
    console.log(videojs, 'videojs')
    videoObj.value = videojs('videoPlay', {})
}
onMounted(() => {
    // 等一等video标签所有属性都加载完成在执行播放函数
    nextTick(() => {
        paly()
    })
})

</script>
<style scoped>
.itemMsg {
    width: 1200px;
    height: 700px;
    margin: auto;
    background-color: bisque;
}
</style>