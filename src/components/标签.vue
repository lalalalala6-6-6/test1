<template>
    标签页面
    <!-- 标题标签h1~h6  字体大小   字体加粗 -->
     <h1>h1</h1>
     <h6>h6</h6>
     <!-- src是图片地址  alt是图片地址发生错误时，显示的内容 -->
      <!-- 可以通过左侧放大镜搜图片 -->
     <img src="../assets/logo.png" alt="图片错误提示">
     <!-- href表示跳转的地址 可以跳转到本地或者网页中-->
      <p>
     <a href="https://www.baidu.com">跳转百度</a></p>
<div>
    布局容器标签
</div>

<div class="box">

    class类名添加css样式的方法
</div>


    </template>
    <!-- style表示css样式标签   内嵌式嵌入在页面中 -->
  <style>
    /* 直接书写标签名称 */
    p{
        background-color: aqua;
    }
    .box{
        background-color: bisque;
    }
  </style>