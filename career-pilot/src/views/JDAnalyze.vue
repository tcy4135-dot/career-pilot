<template>
  <div class="page-container jd-page">
    <van-nav-bar title="JD智能解析" />
    
    <!-- JD输入区 -->
    <div class="custom-card" v-if="!store.jdAnalysisResult">
      <div class="card-title">
        <van-icon name="edit" />
        <span>粘贴岗位JD</span>
      </div>
      <van-field
        v-model="jdText"
        type="textarea"
        placeholder="请粘贴目标岗位的职位描述（JD）..."
        rows="6"
        autosize
        show-word-limit
        maxlength="2000"
      />
      <div class="action-bar">
        <van-button
          type="primary"
          block
          :loading="store.jdAnalyzing"
          :disabled="!jdText.trim()"
          @click="analyzeJD"
        >
          {{ store.jdAnalyzing ? 'AI正在解析...' : '开始解析' }}
        </van-button>
      </div>
    </div>

    <!-- 解析动画 -->
    <div class="analyzing-container" v-if="store.jdAnalyzing">
      <van-loading size="48px" color="#1989fa" />
      <p>AI正在深度解析JD...</p>
      <p class="analyzing-tip">正在提取岗位能力要求、预测面试考点</p>
    </div>

    <!-- 解析结果 -->
    <div class="analysis-result" v-if="store.jdAnalysisResult && !store.jdAnalyzing">
      <!-- 岗位概览 -->
      <div class="custom-card position-card">
        <div class="position-header">
          <h2>{{ result.position.title }}</h2>
          <van-tag type="primary" size="medium">{{ result.position.level }}</van-tag>
        </div>
        <p class="company">{{ result.position.company }} · {{ result.position.department }}</p>
        
        <div class="fit-score">
          <van-circle
            :rate="result.fitAssessment.score"
            :speed="100"
            :text="result.fitAssessment.score + '%'"
            size="80"
            :color="getScoreColor(result.fitAssessment.score)"
          />
          <div class="fit-info">
            <span class="label">匹配度评估</span>
            <span class="desc">基于你的背景</span>
          </div>
        </div>
      </div>

      <!-- Tab切换 -->
      <van-tabs v-model:active="activeTab" sticky>
        <van-tab title="真实工作" name="work">
          <div class="custom-card">
            <div class="card-title">
              <van-icon name="cluster" />
              <span>每日工作场景</span>
            </div>
            <van-cell-group inset>
              <van-cell
                v-for="(task, index) in result.realWork.dailyTasks"
                :key="index"
                :title="task"
                icon="todo-list-o"
              />
            </van-cell-group>
            
            <div class="card-title" style="margin-top: 16px;">
              <van-icon name="warning-o" />
              <span>核心挑战</span>
            </div>
            <van-cell-group inset>
              <van-cell
                v-for="(challenge, index) in result.realWork.coreChallenges"
                :key="index"
                :title="challenge"
                icon="cross"
              />
            </van-cell-group>
          </div>
        </van-tab>

        <van-tab title="能力要求" name="requirements">
          <div class="custom-card">
            <div class="card-title">
              <van-icon name="star" />
              <span>必备技能</span>
              <van-tag type="danger" size="small">必须具备</van-tag>
            </div>
            <div class="skill-list">
              <div
                v-for="skill in result.requirements.must"
                :key="skill.skill"
                class="skill-item"
              >
                <div class="skill-header">
                  <span class="skill-name">{{ skill.skill }}</span>
                  <van-tag plain>{{ skill.level }}</van-tag>
                </div>
                <p class="skill-desc">{{ skill.description }}</p>
              </div>
            </div>
          </div>

          <div class="custom-card">
            <div class="card-title">
              <van-icon name="medal" />
              <span>加分技能</span>
              <van-tag type="warning" size="small">有则更好</van-tag>
            </div>
            <div class="skill-list">
              <div
                v-for="skill in result.requirements.plus"
                :key="skill.skill"
                class="skill-item"
              >
                <div class="skill-header">
                  <span class="skill-name">{{ skill.skill }}</span>
                  <van-tag plain>{{ skill.level }}</van-tag>
                </div>
                <p class="skill-desc">{{ skill.description }}</p>
              </div>
            </div>
          </div>

          <div class="custom-card">
            <div class="card-title">
              <van-icon name="eye-o" />
              <span>隐性要求</span>
              <van-tag type="default" size="small">JD没写</van-tag>
            </div>
            <van-cell-group inset>
              <van-cell
                v-for="item in result.requirements.hidden"
                :key="item.requirement"
                :title="item.requirement"
                :label="item.description"
              />
            </van-cell-group>
          </div>
        </van-tab>

        <van-tab title="面试预测" name="interview">
          <div class="custom-card">
            <div class="card-title">
              <van-icon name="question-o" />
              <span>高频考点预测</span>
            </div>
            <div
              v-for="topic in result.interviewPrediction"
              :key="topic.topic"
              class="interview-topic"
            >
              <div class="topic-header">
                <span class="topic-name">{{ topic.topic }}</span>
                <van-tag :type="topic.weight === '高' ? 'danger' : 'primary'">
                  重要性：{{ topic.weight }}
                </van-tag>
              </div>
              <div class="question-tags">
                <van-tag
                  v-for="q in topic.questions"
                  :key="q"
                  plain
                  size="medium"
                  class="question-tag"
                >
                  {{ q }}
                </van-tag>
              </div>
            </div>
          </div>
        </van-tab>

        <van-tab title="适配建议" name="advice">
          <div class="custom-card">
            <div class="card-title">
              <van-icon name="guide-o" />
              <span>能力差距分析</span>
            </div>
            <div class="gap-section">
              <div class="gap-item strength">
                <h4><van-icon name="success" color="#07c160" /> 已具备</h4>
                <div class="tag-group">
                  <van-tag
                    v-for="s in result.fitAssessment.strengths"
                    :key="s"
                    type="success"
                    plain
                  >
                    {{ s }}
                  </van-tag>
                </div>
              </div>
              <div class="gap-item weakness">
                <h4><van-icon name="cross" color="#ee0a24" /> 需补充</h4>
                <div class="tag-group">
                  <van-tag
                    v-for="g in result.fitAssessment.gaps"
                    :key="g"
                    type="danger"
                    plain
                  >
                    {{ g }}
                  </van-tag>
                </div>
              </div>
            </div>
          </div>

          <div class="custom-card">
            <div class="card-title">
              <van-icon name="fire-o" />
              <span>行动建议</span>
            </div>
            <van-steps direction="vertical" :active="0">
              <van-step
                v-for="(suggestion, index) in result.fitAssessment.suggestions"
                :key="index"
              >
                <p>{{ suggestion }}</p>
              </van-step>
            </van-steps>
          </div>
          
          <div class="action-buttons">
            <van-button type="primary" block @click="goToResume">
              继续优化简历
            </van-button>
          </div>
        </van-tab>
      </van-tabs>
    </div>

    <!-- 重新分析按钮 -->
    <div class="reset-button" v-if="store.jdAnalysisResult">
      <van-button plain type="default" block @click="resetAnalysis">
        重新分析其他岗位
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { showNotify } from 'vant'

const router = useRouter()
const store = useAppStore()

const jdText = ref('')
const activeTab = ref('work')

const result = computed(() => store.jdAnalysisResult)

async function analyzeJD() {
  if (!jdText.value.trim()) {
    showNotify({ type: 'warning', message: '请输入JD内容' })
    return
  }
  
  try {
    await store.analyzeJDAction(jdText.value)
    showNotify({ type: 'success', message: '解析完成！' })
  } catch (error) {
    showNotify({ type: 'danger', message: '解析失败，请重试' })
  }
}

function resetAnalysis() {
  store.jdAnalysisResult = null
  store.currentJD = ''
  jdText.value = ''
}

function goToResume() {
  router.push('/resume')
}

function getScoreColor(score) {
  if (score >= 80) return '#07c160'
  if (score >= 60) return '#ff976a'
  return '#ee0a24'
}
</script>

<style scoped>
.jd-page {
  padding-bottom: 80px;
}

.action-bar {
  margin-top: 16px;
}

.analyzing-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.analyzing-container p {
  margin-top: 16px;
  color: #646566;
}

.analyzing-tip {
  font-size: 12px;
  color: #969799 !important;
}

.position-card {
  background: linear-gradient(135deg, #1989fa 0%, #47b3ff 100%);
  color: white;
}

.position-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.position-header h2 {
  font-size: 20px;
  margin: 0;
}

.company {
  opacity: 0.9;
  font-size: 14px;
  margin-bottom: 16px;
}

.fit-score {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 16px;
}

.fit-info {
  display: flex;
  flex-direction: column;
}

.fit-info .label {
  font-size: 16px;
  font-weight: 500;
}

.fit-info .desc {
  font-size: 12px;
  opacity: 0.8;
}

.skill-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skill-item {
  background: #f7f8fa;
  border-radius: 8px;
  padding: 12px;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.skill-name {
  font-weight: 500;
}

.skill-desc {
  font-size: 13px;
  color: #646566;
  margin: 0;
}

.interview-topic {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebedf0;
}

.interview-topic:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.topic-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.topic-name {
  font-weight: 500;
}

.question-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.question-tag {
  background: #f0f7ff;
  color: #1989fa;
}

.gap-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gap-item h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
}

.action-buttons {
  margin-top: 16px;
}

.reset-button {
  margin-top: 16px;
  padding-bottom: 20px;
}
</style>
