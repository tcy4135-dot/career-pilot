/**
 * AI 服务层 - 模拟 AI 接口调用
 * 实际项目中可替换为真实 API 调用
 */

// 模拟延迟
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * JD 解析服务
 * @param {string} jdText - JD 文本
 * @returns {Object} 解析结果
 */
export async function analyzeJD(jdText) {
  await delay(1500)
  
  // 模拟 AI 解析结果
  return {
    position: {
      title: 'Java后端开发工程师',
      company: '某互联网公司',
      department: '技术部',
      level: '中级',
    },
    realWork: {
      dailyTasks: [
        '参与需求评审会议，理解业务需求',
        '负责核心模块的设计与开发',
        '编写技术文档，进行代码审查',
        '参与系统性能优化和问题排查',
      ],
      coreChallenges: [
        '高并发场景下的系统稳定性保障',
        '分布式事务处理与数据一致性',
        '微服务架构下的服务治理',
      ],
      collaboration: ['产品经理', '前端开发', '测试工程师', '运维团队'],
    },
    requirements: {
      must: [
        { skill: 'Java', level: '熟练', description: '扎实的Java基础，熟悉JVM原理' },
        { skill: 'Spring Boot', level: '熟练', description: '熟悉Spring生态，有实际项目经验' },
        { skill: 'MySQL', level: '熟练', description: '熟悉数据库设计与优化' },
        { skill: '分布式系统', level: '了解', description: '了解分布式架构基本原理' },
      ],
      plus: [
        { skill: 'Redis', level: '熟悉', description: '有缓存设计经验' },
        { skill: 'Kafka/RocketMQ', level: '熟悉', description: '有消息队列使用经验' },
        { skill: 'Docker/K8s', level: '了解', description: '有容器化部署经验' },
      ],
      hidden: [
        { requirement: '加班接受度', description: '项目冲刺期可能需要加班' },
        { requirement: '学习能力', description: '需要快速适应新技术栈' },
        { requirement: '沟通能力', description: '需要跨部门协作' },
      ],
    },
    interviewPrediction: [
      { topic: 'Java基础', weight: '高', questions: ['HashMap原理', '线程池', 'JVM调优'] },
      { topic: 'Spring原理', weight: '高', questions: ['IOC/AOP原理', 'Spring Boot自动配置'] },
      { topic: '数据库', weight: '高', questions: ['索引优化', '事务隔离级别', '分库分表'] },
      { topic: '分布式', weight: '中', questions: ['分布式锁', '分布式事务', 'CAP理论'] },
      { topic: '项目经验', weight: '高', questions: ['项目难点', '性能优化', '架构设计'] },
    ],
    fitAssessment: {
      score: 72,
      strengths: ['有Java开发经验', '熟悉Spring框架', '有数据库使用经验'],
      gaps: ['缺少分布式项目经验', 'Redis使用经验不足', '缺少微服务实践'],
      suggestions: ['补充分布式系统学习', '完成一个微服务项目', '学习Redis缓存设计'],
    },
  }
}

/**
 * 简历匹配分析服务
 * @param {string} resumeText - 简历文本
 * @param {string} jdText - JD 文本
 * @returns {Object} 匹配分析结果
 */
export async function analyzeResumeMatch(resumeText, jdText) {
  await delay(2000)
  
  return {
    overallScore: 68,
    dimensionScores: {
      skills: { score: 65, weight: 35, details: '必备技能覆盖率65%，缺少Redis和消息队列经验' },
      experience: { score: 70, weight: 25, details: '项目经验与岗位要求基本匹配' },
      projects: { score: 60, weight: 20, details: '项目亮点不够突出，缺少量化数据' },
      expression: { score: 72, weight: 10, details: '表述较为专业，部分用词可以更精准' },
      format: { score: 80, weight: 10, details: '格式规范，ATS兼容性良好' },
    },
    keywordAnalysis: {
      matched: ['Java', 'Spring Boot', 'MySQL', 'Git', 'Maven'],
      partial: ['分布式', '微服务'],
      missing: ['Redis', 'Kafka', 'Docker', 'K8s'],
    },
    starAnalysis: [
      {
        project: '电商后台管理系统',
        issues: ['缺少具体业务场景描述', '缺少量化成果数据'],
        suggestions: [
          '补充项目背景：如"日活10万用户的电商平台"',
          '添加量化数据：如"接口响应时间从500ms优化到100ms"',
          '使用更强动词：将"参与开发"改为"主导核心模块开发"',
        ],
      },
    ],
    optimizationSuggestions: [
      { priority: 'high', content: '补充Redis缓存使用经验，可添加学习计划或个人项目', type: 'skill' },
      { priority: 'high', content: '项目描述添加量化数据，如用户量、性能提升比例', type: 'content' },
      { priority: 'medium', content: '添加分布式系统相关学习或实践经历', type: 'skill' },
      { priority: 'medium', content: '将"参与"类表述改为更主动的动词', type: 'expression' },
      { priority: 'low', content: '添加开源贡献或技术博客链接', type: 'bonus' },
    ],
  }
}

/**
 * 面试模拟服务
 * @param {string} message - 用户回答
 * @param {Array} history - 对话历史
 * @param {Object} context - 面试上下文
 * @returns {Object} AI 回复
 */
export async function mockInterview(message, history, context) {
  await delay(1000)
  
  const questions = [
    '你好，我是今天的面试官。首先请做一个简单的自我介绍。',
    '好的，我看到你简历上提到了电商项目。能详细说说这个项目中你负责哪些模块吗？',
    '在这个项目中，你遇到过最有挑战的技术问题是什么？你是怎么解决的？',
    '你提到使用了MySQL，能说说你是怎么进行数据库优化的吗？',
    '如果让你重新设计这个系统，你会做哪些改进？',
    '你对分布式系统有什么了解？有没有实际使用经验？',
    '你平时是怎么学习新技术的？最近在学什么？',
    '你有什么问题想问我的吗？',
  ]
  
  const currentQuestionIndex = history.filter(h => h.role === 'assistant').length
  const nextQuestion = questions[currentQuestionIndex] || '感谢你今天的面试，我们会尽快给你反馈。'
  
  // 模拟评分
  const score = {
    knowledge: Math.floor(Math.random() * 20) + 70,
    logic: Math.floor(Math.random() * 20) + 70,
    expression: Math.floor(Math.random() * 20) + 70,
    depth: Math.floor(Math.random() * 20) + 60,
  }
  
  return {
    question: nextQuestion,
    feedback: message ? `你的回答结构清晰，建议可以补充更多具体的技术细节。` : null,
    score: currentQuestionIndex > 0 ? score : null,
    isComplete: currentQuestionIndex >= questions.length - 1,
  }
}

/**
 * 生成阶段化规划
 * @param {Object} userProfile - 用户画像
 * @param {Object} targetPosition - 目标岗位
 * @returns {Object} 规划结果
 */
export async function generatePlan(userProfile, targetPosition) {
  await delay(1500)
  
  return {
    totalWeeks: 14,
    stages: [
      {
        id: 1,
        name: '认知解析期',
        duration: '1-2周',
        status: 'completed',
        progress: 100,
        tasks: [
          { id: 1, title: '完成目标岗位JD解析', completed: true },
          { id: 2, title: '完成个人能力评估', completed: true },
          { id: 3, title: '明确技能差距', completed: true },
        ],
        output: '岗位理解报告 + 能力差距图',
      },
      {
        id: 2,
        name: '能力补充期',
        duration: '4-6周',
        status: 'current',
        progress: 45,
        tasks: [
          { id: 1, title: '完成Redis缓存学习', completed: true },
          { id: 2, title: '完成分布式系统基础学习', completed: true },
          { id: 3, title: '完成微服务项目实践', completed: false },
          { id: 4, title: '学习消息队列Kafka', completed: false },
        ],
        output: '实践项目 + 技能证明',
        projects: [
          {
            name: '微服务电商系统',
            skills: ['Spring Cloud', 'Nacos', 'Gateway'],
            progress: 60,
            deadline: '2026-05-25',
          },
        ],
      },
      {
        id: 3,
        name: '作品集打磨期',
        duration: '2-3周',
        status: 'pending',
        progress: 0,
        tasks: [
          { id: 1, title: '撰写简历初稿', completed: false },
          { id: 2, title: '项目STAR描述优化', completed: false },
          { id: 3, title: '制作技术作品集', completed: false },
        ],
        output: '作品集 + 简历初稿',
      },
      {
        id: 4,
        name: '简历与面试精训期',
        duration: '2-4周',
        status: 'pending',
        progress: 0,
        tasks: [
          { id: 1, title: '简历精细优化', completed: false },
          { id: 2, title: '面试题库练习', completed: false },
          { id: 3, title: 'AI模拟面试(3次)', completed: false },
        ],
        output: '精优简历 + 面试能力',
      },
      {
        id: 5,
        name: '表达训练与冲刺期',
        duration: '1-2周',
        status: 'pending',
        progress: 0,
        tasks: [
          { id: 1, title: '自我介绍训练', completed: false },
          { id: 2, title: '全流程模拟面试', completed: false },
          { id: 3, title: '复盘与改进', completed: false },
        ],
        output: '面试报告 + 最终简历',
      },
    ],
    milestones: [
      { week: 2, title: '完成认知解析', completed: true },
      { week: 8, title: '完成能力补充', completed: false },
      { week: 10, title: '完成作品集', completed: false },
      { week: 13, title: '完成面试精训', completed: false },
      { week: 14, title: '开始投递', completed: false },
    ],
  }
}

/**
 * 获取面试题库
 * @param {string} position - 岗位类型
 * @returns {Array} 题库列表
 */
export async function getInterviewQuestions(position) {
  await delay(500)
  
  return {
    technical: [
      {
        id: 1,
        category: 'Java基础',
        question: '请说说HashMap的底层原理',
        difficulty: 'medium',
        tags: ['Java', '集合'],
        referenceAnswer: 'HashMap基于哈希表实现，JDK1.8后采用数组+链表+红黑树结构...',
      },
      {
        id: 2,
        category: 'Java基础',
        question: '线程池的核心参数有哪些？如何配置？',
        difficulty: 'medium',
        tags: ['Java', '多线程'],
        referenceAnswer: '核心参数包括corePoolSize、maximumPoolSize、keepAliveTime等...',
      },
      {
        id: 3,
        category: 'Spring',
        question: 'Spring IOC容器的启动流程是怎样的？',
        difficulty: 'hard',
        tags: ['Spring', '框架'],
        referenceAnswer: 'IOC容器启动流程包括：资源定位、BeanDefinition加载、注册、实例化...',
      },
    ],
    behavioral: [
      {
        id: 1,
        category: '项目经验',
        question: '请介绍一个你觉得最有成就感的项目',
        difficulty: 'easy',
        framework: 'STAR',
        tips: ['描述项目背景和挑战', '说明你的具体行动', '强调量化成果'],
      },
      {
        id: 2,
        category: '团队协作',
        question: '描述一次你与团队成员发生分歧的经历，你是如何处理的？',
        difficulty: 'medium',
        framework: 'STAR',
        tips: ['客观描述分歧', '说明沟通方式', '强调解决方案'],
      },
    ],
  }
}
