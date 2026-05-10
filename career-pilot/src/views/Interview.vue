<template>
  <div class="page-container interview-page">
    <van-nav-bar title="面试准备" />
    
    <!-- Tab切换 -->
    <van-tabs v-model:active="activeTab" sticky>
      <van-tab title="面试题库" name="questions">
        <div class="custom-card">
          <div class="card-title">
            <van-icon name="orders-o" />
            <span>技术面试题</span>
          </div>
          
          <van-collapse v-model="activeQuestion">
            <van-collapse-item
              v-for="q in questions.technical"
              :key="q.id"
              :name="q.id"
            >
              <template #title>
                <div class="question-title">
                  <span>{{ q.question }}</span>
                  <van-tag :type="q.difficulty === 'hard' ? 'danger' : 'primary'" size="small">
                    {{ q.difficulty === 'hard' ? '难' : q.difficulty === 'medium' ? '中' : '易' }}
                  </van-tag>
                </div>
              </template>
              <div class="question-detail">
                <p class="category">分类：{{ q.category }}</p>
                <div class="tags">
                  <van-tag v-for="tag in q.tags" :key="tag" plain size="small">{{ tag }}</van-tag>
                </div>
                <div class="reference">
                  <h4>参考答案</h4>
                  <p>{{ q.referenceAnswer }}</p>
                </div>
              </div>
            </van-collapse-item>
          </van-collapse>
        </div>

        <div class="custom-card">
          <div class="card-title">
            <van-icon name="user-o" />
            <span>行为面试题</span>
          </div>
          
          <van-collapse v-model="activeBehavioral">
            <van-collapse-item
              v-for="q in questions.behavioral"
              :key="q.id"
              :name="'b' + q.id"
            >
              <template #title>
                <div class="question-title">
                  <span>{{ q.question }}</span>
                  <van-tag type="success" size="small">STAR</van-tag>
                </div>
              </template>
              <div class="question-detail">
                <p class="category">分类：{{ q.category }}</p>
                <div class="tips">
                  <h4>回答要点</h4>
                  <ul>
                    <li v-for="tip in q.tips" :key="tip">{{ tip }}</li>
                  </ul>
                </div>
              </div>
            </van-collapse-item>
          </van-collapse>
        </div>
      </van-tab>

      <van-tab title="模拟面试" name="mock">
        <!-- 面试未开始 -->
        <div v-if="!interviewStarted" class="start-section">
          <div class="custom-card">
            <div class="card-title">
              <van-icon name="chat-o" />
              <span>AI模拟面试</span>
            </div>
            <p class="intro">
              基于你的简历和目标岗位，AI将模拟真实面试场景，进行多轮对话式面试。
            </p>
            <div class="features">
              <div class="feature-item">
                <van-icon name="user-circle-o" />
                <span>个性化问题</span>
              </div>
              <div class="feature-item">
                <van-icon name="arrow-down" />
                <span>深度追问</span>
              </div>
              <div class="feature-item">
                <van-icon name="chart-trending-o" />
                <span>实时评分</span>
              </div>
            </div>
            <van-button type="primary" block @click="startInterview">
              开始模拟面试
            </van-button>
          </div>
        </div>

        <!-- 面试进行中 -->
        <div v-else class="interview-section">
          <!-- 面试对话区 -->
          <div class="chat-container" ref="chatContainer">
            <div
              v-for="(msg, index) in store.interviewHistory"
              :key="index"
              :class="['chat-bubble', msg.role]"
            >
              {{ msg.content }}
            </div>
            
            <div v-if="interviewLoading" class="chat-bubble ai">
              <van-loading size="16" color="#1989fa" />
            </div>
          </div>

          <!-- 实时评分 -->
          <div class="score-panel" v-if="store.interviewContext.currentScore">
            <h4>实时评分</h4>
            <div class="score-items">
              <div class="score-item">
                <span>专业知识</span>
                <van-rate v-model="store.interviewContext.currentScore.knowledge" :count="10" readonly size="12" />
              </div>
              <div class="score-item">
                <span>逻辑思维</span>
                <van-rate v-model="store.interviewContext.currentScore.logic" :count="10" readonly size="12" />
              </div>
              <div class="score-item">
                <span>表达能力</span>
                <van-rate v-model="store.interviewContext.currentScore.expression" :count="10" readonly size="12" />
              </div>
              <div class="score-item">
                <span>回答深度</span>
                <van-rate v-model="store.interviewContext.currentScore.depth" :count="10" readonly size="12" />
              </div>
            </div>
          </div>

          <!-- 输入区 -->
          <div class="input-area" v-if="!store.interviewComplete">
            <van-field
              v-model="userAnswer"
              type="textarea"
              placeholder="输入你的回答..."
              rows="2"
              autosize
            />
            <van-button
              type="primary"
              size="small"
              :loading="interviewLoading"
              :disabled="!userAnswer.trim()"
              @click="sendAnswer"
            >
              发送
            </van-button>
          </div>

          <!-- 面试结束 -->
          <div class="complete-section" v-if="store.interviewComplete">
            <van-icon name="passed" size="48" color="#07c160" />
            <h3>面试完成！</h3>
            <p>AI面试官已完成所有问题</p>
            <van-button type="primary" block @click="restartInterview">
              重新开始
            </van-button>
          </div>
        </div>
      </van-tab>

      <van-tab title="表达训练" name="training">
        <div class="custom-card">
          <div class="card-title">
            <van-icon name="volume-o" />
            <span>自我介绍训练</span>
          </div>
          <p class="training-intro">
            练习1分钟自我介绍，AI会给出优化建议
          </p>
          <van-field
            v-model="selfIntro"
            type="textarea"
            placeholder="请输入你的自我介绍..."
            rows="5"
            autosize
          />
          <van-button type="primary" block style="margin-top: 12px;" @click="analyzeSelfIntro">
            AI分析
          </van-button>
        </div>

        <div class="custom-card" v-if="selfIntroFeedback">
          <div class="card-title">
            <van-icon name="comment-o" />
            <span>AI反馈</span>
          </div>
          <div class="feedback-content">
            <p>{{ selfIntroFeedback }}</p>
          </div>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useAppStore } from '../stores/app'
import { getInterviewQuestions } from '../services/ai'
import { showNotify } from 'vant'

const store = useAppStore()

const activeTab = ref('questions')
const activeQuestion = ref([])
const activeBehavioral = ref([])
const questions = ref({ technical: [], behavioral: [] })

const interviewStarted = ref(false)
const interviewLoading = ref(false)
const userAnswer = ref('')
const chatContainer = ref(null)

const selfIntro = ref('')
const selfIntroFeedback = ref('')

onMounted(async () => {
  questions.value = await getInterviewQuestions('java')
})

async function startInterview() {
  interviewStarted.value = true
  store.resetInterview()
  
  // 发送开场白
  interviewLoading.value = true
  await store.sendInterviewMessage('')
  interviewLoading.value = false
  
  scrollToBottom()
}

async function sendAnswer() {
  if (!userAnswer.value.trim()) return
  
  const answer = userAnswer.value
  userAnswer.value = ''
  
  interviewLoading.value = true
  await store.sendInterviewMessage(answer)
  interviewLoading.value = false
  
  nextTick(() => scrollToBottom())
}

function scrollToBottom() {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

function restartInterview() {
  interviewStarted.value = false
  store.resetInterview()
}

function analyzeSelfIntro() {
  if (!selfIntro.value.trim()) {
    showNotify({ type: 'warning', message: '请输入自我介绍' })
    return
  }
  
  selfIntroFeedback.value = `你的自我介绍结构清晰，包含了个人的教育背景和项目经验。

建议优化：
1. 开头可以更有吸引力，用一句话概括你的核心竞争力
2. 项目经验部分可以添加量化数据，如"提升了30%的性能"
3. 结尾可以表达对目标岗位的热情和匹配度

整体评分：78/100`
}
</script>

<style scoped>
.interview-page {
  padding-bottom: 80px;
}

.question-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.question-detail .category {
  font-size: 12px;
  color: #969799;
  margin-bottom: 8px;
}

.question-detail .tags {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.question-detail .reference,
.question-detail .tips {
  background: #f7f8fa;
  padding: 12px;
  border-radius: 8px;
}

.question-detail .reference h4,
.question-detail .tips h4 {
  font-size: 13px;
  margin-bottom: 8px;
}

.question-detail .reference p {
  font-size: 13px;
  color: #646566;
  margin: 0;
}

.question-detail .tips ul {
  padding-left: 16px;
  margin: 0;
}

.question-detail .tips li {
  font-size: 13px;
  color: #646566;
  margin-bottom: 4px;
}

.start-section .intro {
  font-size: 14px;
  color: #646566;
  margin-bottom: 16px;
}

.start-section .features {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.start-section .feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #646566;
}

.interview-section {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 150px);
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  background: #f7f8fa;
}

.score-panel {
  background: white;
  padding: 12px 16px;
  border-top: 1px solid #ebedf0;
}

.score-panel h4 {
  font-size: 14px;
  margin-bottom: 8px;
}

.score-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.score-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}

.input-area {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  background: white;
  border-top: 1px solid #ebedf0;
}

.input-area .van-field {
  flex: 1;
  background: #f7f8fa;
  border-radius: 8px;
  padding: 8px 12px;
}

.complete-section {
  text-align: center;
  padding: 40px 20px;
  background: white;
}

.complete-section h3 {
  margin: 16px 0 8px;
}

.complete-section p {
  color: #969799;
  margin-bottom: 20px;
}

.training-intro {
  font-size: 13px;
  color: #969799;
  margin-bottom: 12px;
}

.feedback-content {
  background: #f0f7ff;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  color: #323233;
  white-space: pre-line;
}
</style>
