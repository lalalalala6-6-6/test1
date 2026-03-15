import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
// ctrl+/  注释的快捷键
// 是配置页面显示路由的
const routes: Array<RouteRecordRaw> = [
  {
    // 斜线表示项目启动默认显示的界面
    // path表示路径，也就是浏览器中对应的地址
    // 创建一个登录页面，并且可以跳转  路径名称login
    path: '/',
    name: 'login',
   
    component: () => import(/* webpackChunkName: "about" */ '../views/login.vue')
  },

  {
    
    path: '/home',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
        component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {//path表示路径，也就是浏览器对应的地址
    path: '/index',     // 别名
    //名称：相当于给路由器起别名：路由器跳转有两种：一种是path 另一种是name
    name: 'index',
    //表示具体显示哪一个页面
    component: () => import(/* webpackChunkName: "about" */ '../views/index.vue')
  },
  
{
    path: '/biaoqian',
    name: 'biaoqian',
        component: () => import(/* webpackChunkName: "about" */ '../components/标签.vue')
  },
  {
    path: '/shuangbang',
    name: 'shuangbang',
        component: () => import(/* webpackChunkName: "about" */ '../components/数据双向绑定.vue')
  },
   {
    path: '/tongxin',
    name: 'tongxin',
        component: () => import(/* webpackChunkName: "about" */ '../components/组件通信/index.vue')
  },
  {
    path: '/echarts',
    name: 'ecaharts',
        component: () => import(/* webpackChunkName: "about" */ '../components/组件通信/echarts.vue')
  },
  {
    path:'/video',
    name:'video',
        component: () => import(/* webpackChunkName: "about" */ '../components/video.vue')   
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
