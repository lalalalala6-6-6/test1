<template>
    <div style="background-color: pink;">
        <div>子组件</div>
        <div>{{ msg1 }}</div>
        <button @click="send()">发送</button>
    </div>
</template>
<script lang="ts" setup>
// defineProps接受父组件传递过来的参数
import { defineProps, defineExpose, defineEmits } from 'vue';
// 父传子接受
const props = defineProps({
    msg1: { type: String }
})
const emit = defineEmits(['handleA'])
// 子组件向父组件传递参数
const send = () => {
    // 向父组件发送数据，通过handleA发送  后面是参数
    emit("handleA", '兜里一颗糖')
}
// 定义方法
const yy = (data: any) => {
    console.log(data, '父组件访问子组件的方法传递过来的参数')
}
// 暴露出去，父组件才能访问
defineExpose({
    yy
})


</script>