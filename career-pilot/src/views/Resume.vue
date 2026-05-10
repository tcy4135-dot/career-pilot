<template>
  <div class="page-container resume-page">
    <van-nav-bar title="简历工坊" />
    
    <!-- 步骤指示器 -->
    <van-steps :active="currentStep" class="steps-bar">
      <van-step>输入简历</van-step>
      <van-step>匹配分析</van-step>
      <van-step>优化建议</van-step>
    </van-steps>

    <!-- 步骤1：输入简历 -->
    <div v-if="currentStep === 0" class="step-content">
      <div class="custom-card">
        <div class="card-title">
          <van-icon name="description" />
          <span>输入简历内容</span>
        </div>
        <van-field
          v-model="resumeText"
          type="textarea"
          placeholder="请粘贴你的简历内容，或描述你的教育背景、项目经历、技能等..."
          rows="8"
          autosize
          show-word-limit
          maxlength="3000"
        />
        
        <div class="tips-section">
          <p class="tips-title"><van-icon name="info-o" /> 提示</p>
          <p class="tips-content">建议包含：教育背景、专业技能、项目经历、实习/工作经历</p>
        </div>
      </div>
      
      <div class="action-bar">
        <van-button
          type="primary"
          block
          :disabled="!resumeText.trim() || !store.jdAnalysisResult"
          @click="startMatch"
        >
          开始匹配分析
        </van-button>
        <p class="hint" v-if="!store.jdAnalysisResult">
          <van-icon name="warning-o" /> 请先在JD解析页输入目标岗位
        </p>
      </div>
    </div>

    <!-- 步骤2：匹配分析 -->
    <div v-if="currentStep === 1" class="step-content">
      <div class="matching-container" v-if="store.matching">
        <van-loading size="48px" color="#1989fa" />
        <p>AI正在分析匹配度...</p>
      </div>
      
      <div v-if="store.matchResult && !store.matching">
        <!-- 总体匹配度 -->
        <div class="custom-card score-card">
          <div class="overall-score">
            <van-circle
              :rate="store.matchResult.overallScore"
              :speed="100"
              :text="store.matchResult.overallScore + '分'"
              size="120"
              :color="getScoreColor(store.matchResult.overallScore)"
              layer-color="#ebedf0"
            />
          </div>
          <p class="score-label">综合匹配度</p>
          
          <div class="dimension-bars">
            <div
              v-for="(item, key) in store.matchResult.dimensionScores"
              :key="key"
              class="dimension-item"
            >
              <div class="dimension-header">
                <span>{{ getDimensionName(key) }}</span>
                <span>{{ item.score }}分</span>
              </div>
              <van-progress
                :percentage="item.score"
                :color="getScoreColor(item.score)"
                :show-pivot="false"
              />
              <p class="dimension-detail">{{ item.details }}</p>
            </div>
          </div>
        </div>

        <!-- 关键词分析 -->
        <div class="custom-card">
          <div class="card-title">
            <van-icon name="search" />
            <span>关键词分析</span>
          </div>
          
          <div class="keyword-section">
            <div class="keyword-group">
              <h4><van-icon name="success" color="#07c160" /> 已匹配</h4>
              <div class="tag-group">
                <van-tag
                  v-for="kw in store.matchResult.keywordAnalysis.matched"
                  :key="kw"
                  type="success"
                  plain
                >
                  {{ kw }}
                </van-tag>
              </div>
            </div>
            
            <div class="keyword-group">
              <h4><van-icon name="minus" color="#ff976a" /> 部分匹配</h4>
              <div class="tag-group">
                <van-tag
                  v-for="kw in store.matchResult.keywordAnalysis.partial"
                  :key="kw"
                  type="warning"
                  plain
                >
                  {{ kw }}
                </van-tag>
              </div>
            </div>
            
            <div class="keyword-group">
              <h4><van-icon name="cross" color="#ee0a24" /> 缺失</h4>
              <div class="tag-group">
                <van-tag
                  v-for="kw in store.matchResult.keywordAnalysis.missing"
                  :key="kw"
                  type="danger"
                  plain
                >
                  {{ kw }}
                </van-tag>
              </div>
            </div>
          </div>
        </div>

        <div class="action-bar">
          <van-button type="primary" block @click="goToOptimization">
            查看优化建议
          </van-button>
        </div>
      </div>
    </div>

    <!-- 步骤3：优化建议 -->
    <div v-if="currentStep === 2" class="step-content">
      <!-- STAR分析 -->
      <div class="custom-card" v-if="store.matchResult?.starAnalysis?.length">
        <div class="card-title">
          <van-icon name="star" />
          <span>项目经历STAR诊断</span>
        </div>
        
        <van-collapse v-model="activeCollapse">
          <van-collapse-item
            v-for="(item, index) in store.matchResult.starAnalysis"
            :key="index"
            :name="index"
            :title="item.project"
          >
            <div class="star-section">
              <div class="star-issues">
                <h4>问题诊断</h4>
                <ul>
                  <li v-for="(issue, i) in item.issues" :key="i">{{ issue }}</li>
                </ul>
              </div>
              <div class="star-suggestions">
                <h4>优化建议</h4>
                <ul>
                  <li v-for="(sug, i) in item.suggestions" :key="i">{{ sug }}</li>
                </ul>
              </div>
            </div>
          </van-collapse-item>
        </van-collapse>
      </div>

      <!-- 优化建议列表 -->
      <div class="custom-card">
        <div class="card-title">
          <van-icon name="fire-o" />
          <span>优化建议清单</span>
        </div>
        
        <div class="suggestion-list">
          <div
            v-for="(sug, index) in store.matchResult?.optimizationSuggestions"
            :key="index"
            class="suggestion-item"
            :class="'priority-' + sug.priority"
          >
            <div class="suggestion-header">
              <van-tag
                :type="sug.priority === 'high' ? 'danger' : sug.priority === 'medium' ? 'warning' : 'default'"
                size="small"
              >
                {{ sug.priority === 'high' ? '必须修改' : sug.priority === 'medium' ? '建议修改' : '可选优化' }}
              </van-tag>
              <van-tag plain size="small">{{ getSuggestionType(sug.type) }}</van-tag>
            </div>
            <p class="suggestion-content">{{ sug.content }}</p>
          </div>
        </div>
      </div>

      <div class="action-bar">
        <van-button type="primary" block @click="goToInterview">
          前往面试准备
        </van-button>
        <van-button plain block style="margin-top: 12px;" @click="resetAll">
          重新分析
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { showNotify } from 'vant'

const router = useRouter()
const store = useAppStore()

const currentStep = ref(0)
const resumeText = ref('')
const activeCollapse = ref([0])

async function startMatch() {
  if (!resumeText.value.trim()) {
    showNotify({ type: 'warning', message: '请输入简历内容' })
    return
  }
  
  currentStep.value = 1
  
  try {
    await store.analyzeResumeAction(resumeText.value)
  } catch (error) {
    showNotify({ type: 'danger', message: '分析失败，请重试' })
    currentStep.value = 0
  }
}

function goToOptimization() {
  currentStep.value = 2
}

function goToInterview() {
  router.push('/interview')
}

function resetAll() {
  currentStep.value = 0
  resumeText.value = ''
  store.matchResult = null
  store.currentResume = ''
}

function getScoreColor(score) {
  if (score >= 80) return '#07c160'
  if (score >= 60) return '#ff976a'
  return '#ee0a24'
}

function getDimensionName(key) {
  const names = {
    skills: '技能匹配度',
    experience: '经验相关度',
    projects: '项目亮点',
    expression: '表达专业度',
    format: '格式规范',
  }
  return names[key] || key
}

function getSuggestionType(type) {
  const types = {
    skill: '技能',
    content: '内容',
    expression: '表述',
    bonus: '加分项',
  }
  return types[type] || type
}
</script>

<style scoped>
.resume-page {
  padding-bottom: 80px;
}

.steps-bar {
  margin-bottom: 16px;
  background: white;
}

.step-content {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.tips-section {
  margin-top: 12px;
  padding: 12px;
  background: #f0f7ff;
  border-radius: 8px;
}

.tips-title {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #1989fa;
  margin-bottom: 4px;
}

.tips-content {
  font-size: 12px;
  color: #646566;
  margin: 0;
}

.action-bar {
  margin-top: 16px;
}

.hint {
  text-align: center;
  font-size: 12px;
  color: #969799;
  margin-top: 8px;
}

.matching-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.score-card {
  text-align: center;
}

.overall-score {
  padding: 20px 0;
}

.score-label {
  font-size: 14px;
  color: #646566;
  margin-top: -10px;
}

.dimension-bars {
  margin-top: 20px;
  text-align: left;
}

.dimension-item {
  margin-bottom: 16px;
}

.dimension-header {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 4px;
}

.dimension-detail {
  font-size: 12px;
  color: #969799;
  margin: 4px 0 0 0;
}

.keyword-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.keyword-group h4 {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  margin-bottom: 8px;
}

.star-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.star-issues h4,
.star-suggestions h4 {
  font-size: 13px;
  margin-bottom: 8px;
}

.star-section ul {
  padding-left: 16px;
  margin: 0;
}

.star-section li {
  font-size: 13px;
  color: #646566;
  margin-bottom: 4px;
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.suggestion-item {
  padding: 12px;
  border-radius: 8px;
  border-left: 3px solid #969799;
  background: #fafafa;
}

.suggestion-item.priority-high {
  border-left-color: #ee0a24;
  background: #fff5f5;
}

.suggestion-item.priority-medium {
  border-left-color: #ff976a;
  background: #fffbf0;
}

.suggestion-header {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.suggestion-content {
  font-size: 14px;
  margin: 0;
}
</style>
