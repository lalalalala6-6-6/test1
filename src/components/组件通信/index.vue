<template>
    <div style="background-color: red;padding: 10px;">
        父组件
        <!-- 使用子组件 -->
        <!-- 父组件向子组件传递参数，绑定自定义属性 -->
        <son :msg1="msg" ref="dom" @handleA="message"></son>
        <!-- 父组件访问子组件的方法 -->
        <button @click="Ref()">点击</button>
        <button @click="main()">修改数据</button>
    </div>

</template>
<script lang="ts" setup>
// 生命周期，就是每个阶段触发一个函数，开发冰箱触发一个生命周期函数，把大象放冰箱里触发生命周期
// 引入生命周期函数
// 引入需要的函数
import { ref, onMounted, onUpdated } from 'vue'
// 要更新数据，肯定要等页面加载完成再更新
onMounted(() => {
    console.log("dom加在完成之后触发,也就是页面加载完成")
})
const main = () => {
    msg.value = '大家下午一会要做游戏'
}
// 只有页面中的数据发生改变才会触发
onUpdated(() => {
    console.log("在数据更新完成后,触发的生命周期")
})
// 1引入组件
import son from './son.vue'
// 引入需要的函数

let msg = ref("我是父组件中的msg666")
// 定义名称
let dom = ref()
let Ref = () => {
    dom.value.yy('郑晨')
}
// 定义函数
let message = (data: any) => {
    console.log(data, '子组件向父组件传递过来的参数')
}
</script>