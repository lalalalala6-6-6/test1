<template>
    <div class="right-top">
        <div class="title-right">绿色施工</div>
        <div class="today-state" style="color: white;">
            <img src="../assets/image/weather/511.png" alt="">
            <p>9℃</p>
            <div>
                <p>青岛 &nbsp 雾霾</p>
                <p>16/22℃</p>
            </div>
        </div>
        <div class="state">
            <div class="state-item">
                <div class="WT" style="color: white;">
                    <p>温度</p>
                    <img src="../assets/image/icons/温度.png" alt="">
                    <p>9℃</p>
                </div>
            </div>
            <div class="state-item">
                <div class="WT" style="color: white;">
                    <p>风向</p>
                    <img src="../assets/image/icons/风向.png" alt="">
                    <p>西风</p>
                </div>
            </div>
            <div class="state-item">
                <div class="WT" style="color: white;">
                    <p>湿度</p>
                    <img src="../assets/image/icons/湿度.png" alt="">
                    <p>74%</p>
                </div>
            </div>
            <div class="state-item">
                <div class="WT" style="color: white;">
                    <p>风力</p>
                    <img src="../assets/image/icons/风力.png" alt="">
                    <p>5级</p>
                </div>
            </div>
        </div>
        <div id="myChart" class="chart-box"></div>
        <div class="week-state" style="color: white;">
            <div><img src="../assets/image/weather/100.png" alt=""><p>晴</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/101.png" alt=""><p>多云</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/408.png" alt=""><p>小雪</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/408.png" alt=""><p>小雪</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/101.png" alt=""><p>多云</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/100.png" alt=""><p>晴</p><p>1-16</p></div>
            <div><img src="../assets/image/weather/101.png" alt=""><p>多云</p><p>1-16</p></div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { onMounted } from 'vue'
import * as echarts from 'echarts'

onMounted(() => {
    const myChart = echarts.init(document.getElementById('myChart'))
    const option = {
        textStyle: { color: '#ffffff',},
        title: { text: '温度变化',textStyle: { color: '#ffffff', fontSize:16 } },
        xAxis: { data: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], axisLabel:{color:'#ffffff'}},
        yAxis: { axisLabel:{color:'#ffffff'} },
        series: [{ type: 'line', data: [22.0, 18.2, 19.1, 23.4, 29.0, 33.0, 31.0,], lineStyle:{color:'#00f0ff'}}]
    };
    myChart.setOption(option)
    window.addEventListener('resize', () => myChart.resize())
})
</script>
<style scoped>
.right-top {
    width:100%;
    height:100%;
    background: url(../assets/image/bg/kp.png) no-repeat;
    background-size: 100% 100%;
    background-position: left top;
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
.today-state {
    display: flex;
     
     text-align: left;
    /* justify-content: center;
    align-items: center; */
    /* gap:15px;
    margin:10px 0; */
}
.state {
    padding-top: 10px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap:5px;
    margin-bottom:10px;
}
/* .WT{
    text-align: center;
} */
.chart-box {
    width: 100%;
    height: 180px;
    padding:0 10px;
    box-sizing: border-box;
}
.week-state {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap:5px;
    padding:10px;
    text-align:center;
}
img {
    width: 40px;
    height: 40px;
    margin:0 auto;
}
.week-state p{
    margin:2px 0;
    font-size:12px;
}
</style>