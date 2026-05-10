<template>
  <div class="app-container">
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" />
      </keep-alive>
    </router-view>
    
    <!-- 底部导航 -->
    <van-tabbar v-model="active" route fixed placeholder>
      <van-tabbar-item to="/" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item to="/jd-analyze" icon="search">JD解析</van-tabbar-item>
      <van-tabbar-item to="/resume" icon="description">简历</van-tabbar-item>
      <van-tabbar-item to="/interview" icon="chat-o">面试</van-tabbar-item>
      <van-tabbar-item to="/plan" icon="calendar-o">规划</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref(0)

// 根据路由更新激活状态
watch(
  () => route.path,
  (path) => {
    const pathMap = {
      '/': 0,
      '/jd-analyze': 1,
      '/resume': 2,
      '/interview': 3,
      '/plan': 4,
    }
    active.value = pathMap[path] ?? 0
  },
  { immediate: true }
)
</script>

<style>
.app-container {
  min-height: 100vh;
  background-color: #f7f8fa;
}
</style>
