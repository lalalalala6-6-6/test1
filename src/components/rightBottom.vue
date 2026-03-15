<template>
  <div class="right-bottom">
    <div class="title-right">视频监控</div>
    <video 
      ref="videoRef" 
      class="video-player" 
      autoplay
      muted
      playsinline
      loop
      disableremoteplayback
    ></video>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Hls from 'hls.js'

const videoRef = ref(null)
const videoUrl = 'https://rvsh.jtw.sh.gov.cn/live/310151a4-3d7c-4a7d-82dc-71fd1173e131_sub/index.m3u8?t=1884800848&k=b58b46c75ba72b4e'

onMounted(() => {
  const video = videoRef.value
  if (Hls.isSupported()) {
    const hls = new Hls()
    hls.loadSource(videoUrl)
    hls.attachMedia(video)
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      video.play()
    })
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (data.fatal) {
        switch(data.type) {
          case Hls.ErrorTypes.NETWORK_ERROR: hls.startLoad(); break;
          case Hls.ErrorTypes.MEDIA_ERROR: hls.recoverMediaError(); break;
          default: hls.destroy();hls.attachMedia(video);hls.loadSource(videoUrl);hls.startLoad();break;
        }
      }
    })
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = videoUrl
    video.addEventListener('loadedmetadata', () => { video.play() })
  }
  video.addEventListener('ended', () => { video.currentTime = 0;video.play() })
})
</script>

<style scoped>
.right-bottom {
    width:100%;
    height:100%;
    background: url(../assets/image/bg/kp.png) no-repeat;
    background-size: 100% 100%;
    background-position: left top;
    position: relative;
    padding:0;
    margin:0;
}
.title-right {
    color: #fff;
    text-align: left;
    padding-left: 60px;
    height: 50px;
    line-height: 50px;
    font-size:18px;
    font-weight:bold;
}
.video-player {
  display: block;
  width: calc(100% - 20px);
  height: calc(100% - 60px);
  margin: 0 auto;
  background-color: #000;
  object-fit: contain;
  border: none;
  outline: none;
}
:deep(video::-webkit-media-controls-fullscreen-button) { display: none !important; }
:deep(video::-webkit-media-controls-download-button) { display: none !important; }
:deep(video::-webkit-media-controls) { overflow: hidden; }
</style>