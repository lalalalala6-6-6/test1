<template>
    <div class="echarts-bottom">
        <div class="title-left">成本控制分析</div>
        <div ref="bottomEch" class="bottom-echarts"></div>
    </div>
</template>
<script lang="ts" setup>
import{ref,onMounted}from 'vue';
import * as echarts from 'echarts';
const bottomEch = ref(null);
const getEch = () => {
    const myChart = echarts.init(bottomEch.value);
    const option={
        tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
        textStyle:{color:'#ffffff'},
        graphic: [
            { type: 'text', left: 'center', top: '42%', style: { text: '23/17%', fill: '#0af', fontSize: 24, fontWeight: 'bold', align: 'center' } },
            { type: 'text', left: 'center', top: '56%', style: { text: '未消除隐患', fill: '#999', fontSize: 14, align: 'center' } }
        ],
        series: [{
            type: 'pie', radius: ['50%', '55%'], center: ['50%', '50%'],
            avoidLabelOverlap: false, itemStyle: { borderRadius: 10, borderWidth: 2 },
            label: { show: true, formatter: '{b}: {d}%', fontSize: 12, position: 'outer', color: '#999' },
            labelLine: { show: true, length: 10, length2: 10, lineStyle: { color: '#999', width: 1 } },
            data: [
                { value: 40, name: '安全管理', itemStyle: { color: '#FFD700' }, selected: true, label: { color: '#FFD700' } },
                { value: 40, name: '文明施工', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '脚手架', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '基坑支护安全', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '模板工程安全', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '施工用电', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '物料提升机', itemStyle: { color: '#1E90FF' } },
                { value: 40, name: '外用电池', itemStyle: { color: '#1E90FF' } }
            ]
        }]
    }
    myChart.setOption(option);
    window.addEventListener('resize',()=>{myChart.resize()})
}
onMounted(() => { getEch(); });
</script>
<style scoped>
.echarts-bottom {
    width:100%;
    height:100%;
    background: url(../assets/image/bg/kp.png) no-repeat;
    background-size: 100% 100%;
    background-position: left top;
}
.title-left {
    color: #fff;
    text-align: left;
    padding-left: 60px;
    height: 50px;
    line-height: 50px;
    font-size:18px;
    font-weight:bold;
}
.bottom-echarts {
    width:100%;
    height: calc(100% - 50px);
    padding:5px;
    box-sizing: border-box;
}
</style>