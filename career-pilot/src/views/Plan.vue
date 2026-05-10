<template>
  <div class="page-container plan-page">
    <van-nav-bar title="我的规划" />
    
    <!-- 总体进度 -->
    <div class="custom-card overview-card">
      <div class="overview-header">
        <h3>求职进度总览</h3>
        <van-tag type="primary">{{ store.targetPosition.title || '未设置岗位' }}</van-tag>
      </div>
      
      <div class="progress-ring">
        <van-circle
          v-model:current-rate="store.overallProgress"
          :rate="store.overallProgress"
          :speed="100"
          :text="store.overallProgress + '%'"
          size="100"
          color="#1989fa"
        />
        <div class="progress-detail">
          <p class="current-stage" v-if="store.currentStage">
            当前阶段：<strong>{{ store.currentStage.name }}</strong>
          </p>
          <p class="total-weeks" v-if="store.plan">
            预计周期：{{ store.plan.totalWeeks }}周
          </p>
        </div>
      </div>
    </div>

    <!-- 时间线 -->
    <div class="custom-card" v-if="store.plan">
      <div class="card-title">
        <van-icon name="clock-o" />
        <span>里程碑</span>
      </div>
      <van-steps direction="vertical" :active="getActiveMilestone()">
        <van-step
          v-for="milestone in store.plan.milestones"
          :key="milestone.week"
        >
          <template #active-icon>
            <van-icon :name="milestone.completed ? 'checked' : 'circle'" />
          </template>
          <h4>{{ milestone.title }}</h4>
          <p>第{{ milestone.week }}周</p>
        </van-step>
      </van-steps>
    </div>

    <!-- 五阶段规划 -->
    <div class="stages-section" v-if="store.plan">
      <div class="section-title">阶段化行动规划</div>
      
      <div
        v-for="stage in store.plan.stages"
        :key="stage.id"
        class="stage-card"
        :class="[stage.status]"
      >
        <div class="stage-header" @click="toggleStage(stage.id)">
          <div class="stage-info">
            <div class="stage-number">{{ stage.id }}</div>
            <div class="stage-title">
              <h4>{{ stage.name }}</h4>
              <span class="stage-duration">{{ stage.duration }}</span>
            </div>
          </div>
          <div class="stage-status">
            <van-progress
              :percentage="stage.progress"
              :show-pivot="false"
              stroke-width="6"
              :color="getStageColor(stage.status)"
            />
            <span class="progress-text">{{ stage.progress }}%</span>
            <van-icon :name="expandedStage === stage.id ? 'arrow-up' : 'arrow-down'" />
          </div>
        </div>
        
        <div class="stage-content" v-if="expandedStage === stage.id">
          <!-- 任务列表 -->
          <div class="task-list">
            <van-checkbox
              v-for="task in stage.tasks"
              :key="task.id"
              v-model="task.completed"
              @change="updateTask(stage.id, task.id, task.completed)"
            >
              {{ task.title }}
            </van-checkbox>
          </div>
          
          <!-- 项目推荐（能力补充期） -->
          <div class="projects-section" v-if="stage.projects">
            <h5>推荐项目</h5>
            <div
              v-for="project in stage.projects"
              :key="project.name"
              class="project-item"
            >
              <div class="project-header">
                <span class="project-name">{{ project.name }}</span>
                <van-tag type="primary" size="small">{{ project.progress }}%</van-tag>
              </div>
              <div class="project-skills">
                <van-tag v-for="skill in project.skills" :key="skill" plain size="small">
                  {{ skill }}
                </van-tag>
              </div>
              <div class="project-deadline">
                <van-icon name="clock-o" />
                <span>截止：{{ project.deadline }}</span>
              </div>
            </div>
          </div>
          
          <!-- 阶段产出 -->
          <div class="stage-output">
            <van-icon name="certificate" />
            <span>关键产出：{{ stage.output }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="empty-state" v-if="!store.plan">
      <van-empty description="还没有求职规划">
        <van-button type="primary" @click="generatePlan">
          生成规划
        </van-button>
      </van-empty>
    </div>

    <!-- 操作按钮 -->
    <div class="action-buttons" v-if="store.plan">
      <van-button plain type="default" block @click="regeneratePlan">
        重新生成规划
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { showNotify, showConfirmDialog } from 'vant'

const store = useAppStore()
const expandedStage = ref(2) // 默认展开当前阶段

onMounted(async () => {
  if (!store.plan) {
    await store.generatePlanAction()
  }
})

function toggleStage(stageId) {
  expandedStage.value = expandedStage.value === stageId ? null : stageId
}

function updateTask(stageId, taskId, completed) {
  store.updateTaskStatus(stageId, taskId, completed)
  if (completed) {
    showNotify({ type: 'success', message: '任务已完成！' })
  }
}

function getActiveMilestone() {
  if (!store.plan) return 0
  return store.plan.milestones.filter(m => m.completed).length
}

function getStageColor(status) {
  const colors = {
    completed: '#07c160',
    current: '#ff976a',
    pending: '#969799',
  }
  return colors[status] || '#1989fa'
}

async function generatePlan() {
  await store.generatePlanAction()
  showNotify({ type: 'success', message: '规划已生成！' })
}

async function regeneratePlan() {
  try {
    await showConfirmDialog({
      title: '确认重新生成？',
      message: '这将清除当前的进度记录',
    })
    await store.generatePlanAction()
    showNotify({ type: 'success', message: '规划已重新生成！' })
  } catch {
    // 用户取消
  }
}
</script>

<style scoped>
.plan-page {
  padding-bottom: 80px;
}

.overview-card {
  background: linear-gradient(135deg, #1989fa 0%, #47b3ff 100%);
  color: white;
}

.overview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.overview-header h3 {
  margin: 0;
  font-size: 18px;
}

.progress-ring {
  display: flex;
  align-items: center;
  gap: 24px;
}

.progress-detail {
  flex: 1;
}

.progress-detail p {
  margin: 4px 0;
  font-size: 14px;
  opacity: 0.9;
}

.progress-detail strong {
  font-size: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  padding: 0 4px;
}

.stage-card {
  background: white;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  border-left: 4px solid #969799;
}

.stage-card.completed {
  border-left-color: #07c160;
}

.stage-card.current {
  border-left-color: #ff976a;
  background: #fffbf0;
}

.stage-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  cursor: pointer;
}

.stage-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stage-number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #f0f7ff;
  color: #1989fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.stage-card.completed .stage-number {
  background: #e8f8e8;
  color: #07c160;
}

.stage-card.current .stage-number {
  background: #fff4e8;
  color: #ff976a;
}

.stage-title h4 {
  margin: 0;
  font-size: 15px;
}

.stage-duration {
  font-size: 12px;
  color: #969799;
}

.stage-status {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 100px;
}

.stage-status .van-progress {
  flex: 1;
}

.progress-text {
  font-size: 12px;
  color: #969799;
  min-width: 32px;
  text-align: right;
}

.stage-content {
  padding: 0 16px 16px;
  border-top: 1px solid #ebedf0;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
}

.projects-section {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #ebedf0;
}

.projects-section h5 {
  font-size: 13px;
  color: #646566;
  margin-bottom: 12px;
}

.project-item {
  background: #f7f8fa;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 8px;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.project-name {
  font-weight: 500;
}

.project-skills {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.project-deadline {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #969799;
}

.stage-output {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 12px;
  background: #f0f7ff;
  border-radius: 8px;
  font-size: 13px;
  color: #1989fa;
}

.action-buttons {
  margin-top: 16px;
}

.empty-state {
  padding: 60px 20px;
}
</style>
