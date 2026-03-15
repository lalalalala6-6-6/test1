<template>
<nav>
  <p>   <router-link to="/">Home</router-link> </p>
   <p> <router-link to="/about">About</router-link></p>
   <p> <router-link to="/index">index</router-link></p>
    <p> <router-link to="/login">login</router-link></p>
    <!-- to="写的是rooter里面定义的path" -->
    <p> <router-link to="/biaoqian">回顾标签</router-link></p>
    <p> <router-link to="/shuangbang">数据双向绑定</router-link></p>
    <p> <router-link to="/tongxin">组件通讯</router-link></p>
  </nav>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import HelloWorld from '@/components/HelloWorld.vue'; // @ is an alias to /src

export default defineComponent({
  name: 'HomeView',
  components: {
    HelloWorld,
  },
});
</script>
