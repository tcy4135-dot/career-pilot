<template>
  <div class="page-container home-page">
    <!-- 顶部欢迎区 -->
    <div class="welcome-section">
      <div class="welcome-text">
        <h1>职途导航</h1>
        <p>让每一步职业选择，都有AI为你导航</p>
      </div>
      <van-image
        round
        width="48"
        height="48"
        src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
      />
    </div>

    <!-- 快速匹配入口 -->
    <div class="quick-match custom-card" @click="goToJDAnalyze">
      <div class="match-icon">
        <van-icon name="search" size="32" color="#1989fa" />
      </div>
      <div class="match-content">
        <h3>快速匹配分析</h3>
        <p>输入JD，AI帮你分析岗位要求与匹配度</p>
      </div>
      <van-icon name="arrow" color="#969799" />
    </div>

    <!-- 求职进度 -->
    <div class="custom-card">
      <div class="card-title">
        <van-icon name="chart-trending-o" />
        <span>求职进度</span>
      </div>
      
      <div class="progress-overview" v-if="store.plan">
        <van-circle
          v-model:current-rate="store.overallProgress"
          :rate="store.overallProgress"
          :speed="100"
          :text="store.overallProgress + '%'"
          size="100"
          color="#1989fa"
          layer-color="#ebedf0"
        />
        <div class="progress-info">
          <div class="current-stage" v-if="store.currentStage">
            <span class="label">当前阶段</span>
            <span class="value">{{ store.currentStage.name }}</span>
          </div>
          <div class="target-position">
            <span class="label">目标岗位</span>
            <span class="value">{{ store.targetPosition.title || '未设置' }}</span>
          </div>
        </div>
      </div>
      
      <div class="empty-state" v-else>
        <van-empty description="还没有求职规划" :image-size="80">
          <van-button type="primary" size="small" @click="goToPlan">
            生成规划
          </van-button>
        </van-empty>
      </div>
    </div>

    <!-- 功能入口 -->
    <div class="feature-grid">
      <div class="feature-item" @click="goTo('/jd-analyze')">
        <van-icon name="description" size="28" color="#1989fa" />
        <span>JD解析</span>
      </div>
      <div class="feature-item" @click="goTo('/resume')">
        <van-icon name="edit" size="28" color="#07c160" />
        <span>简历优化</span>
      </div>
      <div class="feature-item" @click="goTo('/interview')">
        <van-icon name="chat-o" size="28" color="#ff976a" />
        <span>面试模拟</span>
      </div>
      <div class="feature-item" @click="goTo('/plan')">
        <van-icon name="calendar-o" size="28" color="#7232dd" />
        <span>行动规划</span>
      </div>
    </div>

    <!-- 最近分析 -->
    <div class="custom-card" v-if="store.jdAnalysisResult">
      <div class="card-title">
        <van-icon name="clock-o" />
        <span>最近分析</span>
      </div>
      <van-cell-group inset>
        <van-cell
          :title="store.jdAnalysisResult.position.title"
          :label="store.jdAnalysisResult.position.company"
          is-link
          @click="goTo('/jd-analyze')"
        >
          <template #value>
            <van-tag type="primary">{{ store.jdAnalysisResult.fitAssessment.score }}%匹配</van-tag>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 今日待办 -->
    <div class="custom-card" v-if="store.currentStage">
      <div class="card-title">
        <van-icon name="todo-list-o" />
        <span>今日待办</span>
      </div>
      <van-checkbox-group v-model="checkedTasks">
        <van-cell-group inset>
          <van-cell
            v-for="task in store.currentStage.tasks.filter(t => !t.completed).slice(0, 3)"
            :key="task.id"
            clickable
            @click="toggleTask(task)"
          >
            <template #title>
              <span :class="{ 'task-completed': task.completed }">{{ task.title }}</span>
            </template>
            <template #right-icon>
              <van-checkbox :name="task.id" :ref="el => {}" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-checkbox-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { showNotify } from 'vant'

const router = useRouter()
const store = useAppStore()
const checkedTasks = ref([])

onMounted(async () => {
  // 如果没有规划，自动生成
  if (!store.plan) {
    await store.generatePlanAction()
  }
})

function goTo(path) {
  router.push(path)
}

function goToJDAnalyze() {
  router.push('/jd-analyze')
}

function goToPlan() {
  router.push('/plan')
}

function toggleTask(task) {
  store.updateTaskStatus(store.currentStage.id, task.id, !task.completed)
  if (!task.completed) {
    showNotify({ type: 'success', message: '任务已完成！' })
  }
}
</script>

<style scoped>
.home-page {
  padding-top: 0;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 16px;
  background: linear-gradient(135deg, #1989fa 0%, #47b3ff 100%);
  color: white;
  margin-bottom: 16px;
}

.welcome-text h1 {
  font-size: 24px;
  margin-bottom: 4px;
}

.welcome-text p {
  font-size: 14px;
  opacity: 0.9;
}

.quick-match {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.2s;
}

.quick-match:active {
  transform: scale(0.98);
}

.match-icon {
  width: 56px;
  height: 56px;
  background: #e8f4ff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.match-content {
  flex: 1;
}

.match-content h3 {
  font-size: 16px;
  margin-bottom: 4px;
}

.match-content p {
  font-size: 13px;
  color: #969799;
}

.progress-overview {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 16px 0;
}

.progress-info {
  flex: 1;
}

.current-stage,
.target-position {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

.current-stage .label,
.target-position .label {
  font-size: 12px;
  color: #969799;
}

.current-stage .value,
.target-position .value {
  font-size: 16px;
  font-weight: 500;
  color: #323233;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.feature-item {
  background: white;
  border-radius: 12px;
  padding: 16px 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.feature-item:active {
  transform: scale(0.95);
  background: #f7f8fa;
}

.feature-item span {
  display: block;
  margin-top: 8px;
  font-size: 12px;
  color: #646566;
}

.task-completed {
  text-decoration: line-through;
  color: #969799;
}
</style>
