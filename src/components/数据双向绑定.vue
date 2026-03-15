<template>
    <div>
        <input type="text" v-model="m1",placeholder="请输入内容">
    </div>
    <!-- 差值渲染 -->
<div>
   {{num}}--{{ m1 }}--{{m2}}
</div>
<!-- 绑定点击事件@click后面是事件的名称 -->
 <button @click="change()">改变</button>
</template>
<!-- 书写js的地方 lang表示语言 JavaScript typescript -->

<script lang="ts" setup>
// 定义响应式数据有两种方法ref  reactive   vue3是需要什么引入什么
import{ref,reactive} from 'vue'
// 定义响应式数据 ref定义了简单数据类型  reactive定义复杂的数据类型
let m1=ref('21421421')
// 定义复杂的数据类型
let m2 = reactive({
    name:'小明',
    age: 18
})
    // 因为定义的变量不是响应式数据，实际上你在更新改变数据之后页面的数据不会改变
    let num = 10
    const change = () =>{
        num = 20
        console.log(num,'定义的变量')
        //ref定义的变量 使用的时候需要加上value 
        
        m1.value+='88888888'
        // reactive定义的变量不需要value
        m2.name = '郑晨'
    }

</script>
<!-- 书写css样式的地方 -->
<style>

</style>