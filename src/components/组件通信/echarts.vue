<template>
    <div ref="msg" class="box"></div>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
const msg = ref(null)
const ech = () => {
    const myChart = echarts.init(msg.value)
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} ({d}%)'
        },
        graphic: [
            {
                type: 'text',
                left: 'center',
                top: '42%', // 稍微偏上
                style: {
                    text: '23/17%',
                    fill: '#0af',
                    fontSize: 24,
                    fontWeight: 'bold',
                    shadowBlur: 10,
                    shadowColor: '#0fa',
                    align: 'center'
                }
            },
            // 第二行文字（灰色无效果）
            {
                type: 'text',
                left: 'center',
                top: '56%', // 稍微偏下
                style: {
                    text: '未消除隐患',
                    fill: '#999',
                    fontSize: 14,
                    fontWeight: 'normal',
                    align: 'center'
                }
            }
        ],
        series: [
            {
                type: 'pie',
                radius: ['50%', '55%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderWidth: 2
                },
                label: {
                    show: true,
                    formatter: '{b}: {d}%',
                    fontSize: 12,
                    position: 'outer',
                    alignTo: 'edge',
                    edgeDistance: 20,
                    distanceToLabelLine: 1,
                    lineHeight: 15,
                    color: '#999'
                },
                labelLine: {
                    show: true,
                    length: 10,
                    length2: 10,
                    lineStyle: {
                        color: '#999', // 引导线颜色也设为灰色
                        width: 1,
                        type: 'solid'
                    }
                },
                data: [
                    {
                        value: 40,
                        name: '安全管理',
                        itemStyle: { color: '#FFD700' },
                        selected: true,
                        label: {
                            color: '#FFD700'
                        },
                        labelLine: {
                            lineStyle: {
                                color: '#FFD700'
                            },
                            length: 10,
                            length2: 40,
                        }
                    },
                    {
                        value: 40, name: '文明施工', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 10,
                            length2: 10,
                        }
                    },
                    {
                        value: 40, name: '脚手架', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 10,
                            length2: 20,
                        }
                    },
                    {
                        value: 40, name: '基坑支护安全', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 10,
                            length2: 20,
                        }
                    },
                    {
                        value: 40, name: '模板工程安全', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 10,
                            length2: 20,
                        }
                    },
                    {
                        value: 40, name: '施工用电', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 8,
                            length2: 8,
                        }
                    },
                    {
                        value: 40, name: '物料提升机', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 5,
                            length2: 5,
                        }
                    },
                    {
                        value: 40, name: '外用电池', itemStyle: { color: '#1E90FF' },
                        labelLine: {
                            length: 10,
                            length2: 40,
                        }
                    }
                ]
            }
        ]
    }
    myChart.setOption(option)
}
onMounted(() => {
    ech()
})

</script>
<style scoped>
.box {
    width: 1200px;
    height: 700px;
    background-color: rgba(0, 0, 0, 0.5);
}
</style>
