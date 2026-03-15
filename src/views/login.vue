<template>
     <!-- 主容器 -->
     <div class="main">
          <div class="header">欢迎登录智慧产业园一体化综合指挥平台</div>
          <p class="welcome">WELCOME TO THE SYSTEM</p>

          <!-- 登录区域的输入框和按钮 -->
          <div class="login-box">

               <input type="text" class="skew-input" placeholder="请输入用户名">
               <!-- 密码框有加密效果 -->
               <input type="password" class="skew-input" placeholder="请输入密码">
               <div class="code-content">
                    <input type="text" class="skew-input code-input" placeholder="请输入验证码">
                    <div class="code-image">1234</div>
               </div>

                    <button class="button" @click="login()">登录</button>

               
          </div>
     </div>
</template>

<script lang="ts" setup>
import router from '@/router'
const login = () => {
     console.log('点击了登录按钮')
     router.push('/index');}
     
</script>

<style>
/* 重置body样式 */
body {
     /* 外边距 */
     margin: 0;
}
</style>

<!-- scoped组织样式污染 -->
<style lang="scss" scoped>
.main {
     //宽度
     width: 100%;
     //高度 100vh可视区的高
     height: 100vh;
     background-image: url(../assets/image/bg/bg.jpg);
     //背景图片不重复
     background-repeat: no-repeat;
     //背景图定位
     background-position: center center;
     //设置一下背景图铺满整个屏幕
     background-size: cover;
     //添加一下flex布局，让里面的元素水平方向和垂直方向按照我们设置的方式排列
     display: flex;
     // 设置一下弹性布局
     flex-direction: column;
     // 设置水平方向布局方式
     justify-content: center;
     // 设置垂直方向布局方式
     align-items: center;

     .header {
          // 字体大小
          font-size: 28px;
          // 字体加粗
          font-weight: bold;
          //设置一下文字渐变效果
          background: linear-gradient(to bottom, #319ede, #ffffff);
     }

     .welcome {
          color: #ffffff;
          font-size: 22px;
          // 外下边距
          margin-bottom: 20px;
     }

     .login-box {
          //最大宽度
          max-width: 500px;
          //最小宽度
          min-width: 300px;
          //添加flex布局
          display: flex;
          //弹性布局，垂直排列
          flex-direction: column;
          // 设置每个子元素之间的距离
          gap: 20px;
          //总的写法，整合在一起书写
          background: url(../assets/image/bg/bg2.png) no-repeat center center;
          //铺满整个容器
          background-size: cover;
          //内边距 上 左右 下
          padding: 120px 30px 50px;
          // 设置圆角
               border-radius: 10px;

          .skew-input {
               height: 40px;
               // 下边框
               border-bottom: 1px solid #3420e6;
               // 裁剪成平行四边形的代码
               clip-path: polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%);
               padding-left: 15px;
               // 背景渐变
               background: linear-gradient(to right, #319ede, #0c5c9e);
          }

          .code-content {
               // 让里面的元素在同一行显示flex
               display: flex;
               // 垂直排列 colume表示列 row行
               // flex-direction: row;
               // 垂直竖直方向居中对齐
               align-items: center;
               // 元素之间的距离
               gap: 10px;
          }

          .code-input {
               // 占据剩余空间
               flex: 1;
          }

          .code-image {
               width: 100px;
               background-color: rgba(255, 255, 255, 0.2);
               cursor: pointer;
               // 单行文本 垂直方向居中 可以是行高等于高度
               height: 40px;
               line-height: 40px;
               color: #fff;
               font-weight: bold;
               // 裁剪成平行四边形的代码
               clip-path: polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%);
          }
          .button {
               height: 40px;
               background: linear-gradient(to right ,#319ede,#0c5c9e);
          }

     }
}
</style>