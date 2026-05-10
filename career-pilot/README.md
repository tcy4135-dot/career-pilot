# 职途导航 (CareerPilot)

AI驱动的大学生求职辅导平台 - 前端Demo

## 项目概述

这是一个基于 Vue3 + Vant4 的移动端H5应用，帮助大学生进行求职辅导。包含JD智能解析、简历匹配优化、AI模拟面试、阶段化行动规划四大核心功能。

## 技术栈

- **前端框架**: Vue 3.4 + Vite 5
- **UI组件库**: Vant 4
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **样式**: CSS3 + CSS Variables

## 项目结构

```
career-pilot/
├── public/
│   └── favicon.svg          # 网站图标
├── src/
│   ├── assets/
│   │   └── main.css         # 全局样式
│   ├── components/          # 公共组件（可扩展）
│   ├── router/
│   │   └── index.js         # 路由配置
│   ├── services/
│   │   └── ai.js            # AI服务层（模拟数据）
│   ├── stores/
│   │   └── app.js           # Pinia状态管理
│   ├── views/
│   │   ├── Home.vue         # 首页
│   │   ├── JDAnalyze.vue    # JD解析页
│   │   ├── Resume.vue       # 简历工坊页
│   │   ├── Interview.vue    # 面试准备页
│   │   └── Plan.vue         # 规划页
│   ├── App.vue              # 根组件
│   └── main.js              # 入口文件
├── index.html               # HTML模板
├── package.json             # 项目配置
└── vite.config.js           # Vite配置
```

## 功能模块

### 1. 首页 (Home.vue)
- 求职进度仪表盘
- 快速匹配入口
- 功能模块导航
- 今日待办事项

### 2. JD智能解析 (JDAnalyze.vue)
- 输入岗位JD文本
- AI解析四大维度：
  - 真实工作内容还原
  - 能力要求拆解（必备/加分/隐性）
  - 面试考点预测
  - 岗位适配度评估

### 3. 简历工坊 (Resume.vue)
- 三步流程：输入简历 → 匹配分析 → 优化建议
- 五维度匹配度评分
- 关键词分析（已匹配/部分匹配/缺失）
- STAR法则诊断
- 优先级排序的优化建议

### 4. 面试准备 (Interview.vue)
- 面试题库（技术题 + 行为题）
- AI模拟面试对话
- 实时评分反馈
- 表达训练（自我介绍）

### 5. 我的规划 (Plan.vue)
- 五阶段求职路径展示
- 里程碑时间线
- 任务进度管理
- 项目推荐展示

## 快速开始

### 安装依赖
```bash
cd career-pilot
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本
```bash
npm run build
```

## AI服务说明

当前版本使用模拟数据，位于 `src/services/ai.js`。

### 接入真实AI API

1. 修改 `src/services/ai.js`，替换模拟函数为真实API调用：

```javascript
// 示例：接入OpenAI API
import axios from 'axios'

export async function analyzeJD(jdText) {
  const response = await axios.post('/api/analyze-jd', {
    jd: jdText
  })
  return response.data
}
```

2. 配置API代理（vite.config.js）：

```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://your-api-server',
        changeOrigin: true,
      }
    }
  }
})
```

### 推荐的大模型API

| 场景 | 推荐模型 |
|------|---------|
| JD解析 | Claude 3.5 Sonnet / GPT-4o |
| 简历优化 | 文心一言 ERNIE 4.5 / DeepSeek-V3 |
| 面试模拟 | DeepSeek-V3 / 通义千问 |
| 规划生成 | 通义千问 Qwen 2.5 |

## 状态管理

使用 Pinia 进行全局状态管理，主要状态包括：

- `currentJD` - 当前JD文本
- `jdAnalysisResult` - JD解析结果
- `matchResult` - 简历匹配结果
- `interviewHistory` - 面试对话历史
- `plan` - 阶段化规划

## 后续扩展

1. **用户系统**: 添加登录注册、数据持久化
2. **真实AI**: 接入大模型API
3. **简历编辑器**: 富文本编辑、模板选择
4. **数据统计**: 学习时长、进度图表
5. **社区功能**: 面经分享、问题讨论

## 浏览器支持

- Chrome >= 80
- Safari >= 13
- iOS Safari >= 13
- Android Chrome >= 80

## License

MIT
