import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { analyzeJD, analyzeResumeMatch, mockInterview, generatePlan, getInterviewQuestions } from '../services/ai'

export const useAppStore = defineStore('app', () => {
  // ========== 状态 ==========
  
  // JD 解析相关
  const currentJD = ref('')
  const jdAnalysisResult = ref(null)
  const jdAnalyzing = ref(false)
  
  // 简历相关
  const currentResume = ref('')
  const matchResult = ref(null)
  const matching = ref(false)
  
  // 面试相关
  const interviewHistory = ref([])
  const interviewContext = ref({
    position: '',
    resume: '',
    currentScore: null,
  })
  const interviewComplete = ref(false)
  
  // 规划相关
  const plan = ref(null)
  const userProfile = ref({
    skills: ['Java', 'Spring Boot', 'MySQL', 'Git'],
    experience: '1年',
    education: '本科',
  })
  const targetPosition = ref({
    title: 'Java后端开发工程师',
    company: '',
  })
  
  // ========== 计算属性 ==========
  
  const overallProgress = computed(() => {
    if (!plan.value) return 0
    const stages = plan.value.stages
    const total = stages.reduce((sum, s) => sum + s.progress, 0)
    return Math.round(total / stages.length)
  })
  
  const currentStage = computed(() => {
    if (!plan.value) return null
    return plan.value.stages.find(s => s.status === 'current')
  })
  
  // ========== Actions ==========
  
  // JD 解析
  async function analyzeJDAction(jdText) {
    currentJD.value = jdText
    jdAnalyzing.value = true
    jdAnalysisResult.value = null
    
    try {
      const result = await analyzeJD(jdText)
      jdAnalysisResult.value = result
      targetPosition.value = {
        title: result.position.title,
        company: result.position.company,
      }
      return result
    } finally {
      jdAnalyzing.value = false
    }
  }
  
  // 简历匹配
  async function analyzeResumeAction(resumeText) {
    currentResume.value = resumeText
    matching.value = true
    matchResult.value = null
    
    try {
      const result = await analyzeResumeMatch(resumeText, currentJD.value)
      matchResult.value = result
      interviewContext.value.resume = resumeText
      return result
    } finally {
      matching.value = false
    }
  }
  
  // 面试模拟
  async function sendInterviewMessage(message) {
    const response = await mockInterview(message, interviewHistory.value, interviewContext.value)
    
    // 添加用户消息
    if (message) {
      interviewHistory.value.push({ role: 'user', content: message })
    }
    
    // 添加AI回复
    interviewHistory.value.push({ role: 'assistant', content: response.question })
    
    // 更新评分
    if (response.score) {
      interviewContext.value.currentScore = response.score
    }
    
    // 检查是否完成
    if (response.isComplete) {
      interviewComplete.value = true
    }
    
    return response
  }
  
  // 重置面试
  function resetInterview() {
    interviewHistory.value = []
    interviewContext.value.currentScore = null
    interviewComplete.value = false
  }
  
  // 生成规划
  async function generatePlanAction() {
    const result = await generatePlan(userProfile.value, targetPosition.value)
    plan.value = result
    return result
  }
  
  // 更新任务状态
  function updateTaskStatus(stageId, taskId, completed) {
    if (!plan.value) return
    
    const stage = plan.value.stages.find(s => s.id === stageId)
    if (!stage) return
    
    const task = stage.tasks.find(t => t.id === taskId)
    if (!task) return
    
    task.completed = completed
    
    // 更新阶段进度
    const completedTasks = stage.tasks.filter(t => t.completed).length
    stage.progress = Math.round((completedTasks / stage.tasks.length) * 100)
    
    // 更新阶段状态
    if (stage.progress === 100) {
      stage.status = 'completed'
      // 找到下一个进行中的阶段
      const nextStage = plan.value.stages.find(s => s.status === 'pending')
      if (nextStage) {
        nextStage.status = 'current'
      }
    }
  }
  
  return {
    // 状态
    currentJD,
    jdAnalysisResult,
    jdAnalyzing,
    currentResume,
    matchResult,
    matching,
    interviewHistory,
    interviewContext,
    interviewComplete,
    plan,
    userProfile,
    targetPosition,
    
    // 计算属性
    overallProgress,
    currentStage,
    
    // Actions
    analyzeJDAction,
    analyzeResumeAction,
    sendInterviewMessage,
    resetInterview,
    generatePlanAction,
    updateTaskStatus,
  }
})
