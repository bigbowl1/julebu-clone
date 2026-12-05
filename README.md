# 句乐派 — 英语句子学习平台

一个功能完整的「像玩游戏一样用句子学英语」平台复刻实现，包含学习端与编辑端两大部分，以及完整的 AI 做课能力。

## 快速开始

```bash
cd /workspace/julebu-clone
pnpm install
pnpm run dev
```

打开 http://localhost:5173 即可访问。

- 生产构建：`pnpm run build`
- 预览构建：`pnpm run preview`

## 账号

演示环境无需真实注册，任意邮箱/手机号 + 6位以上密码即可登录（数据保存在浏览器 localStorage）。

## 功能地图

### 首页 `/`
紫色主题营销页，含打字体验框、功能介绍、FAQ、CTA。

### 学习端 `/app/*`（浅色主题）
| 路由 | 页面 | 核心功能 |
|---|---|---|
| `/app/home` | 主页 | 每日打卡、新手任务、邀请有礼、学习热力图、复习本、课程推荐 |
| `/app/courses` | 我的课程包 | 课程包列表、新建课程组、排序 |
| `/app/courses/:id` | 课程详情 | 学习路线（9关游戏化节点：观看→理解3档→拼写3档→口语）、大纲、评价、模式选择、路线设置 |
| `/app/mall` | 课程包商城 | 9大分类 shelf、标签筛选、搜索、获取课程 |
| `/app/growth` | 成长分析 | 学习时长统计、单词词组总览、高光时刻、趋势图、热力图 |
| `/app/review` `/app/vocabulary` `/app/notes` `/app/mastered` | 学习积累 | 复习本、生词本、笔记、免练词句 |
| `/app/dynamics` `/app/groups` `/app/pk` `/app/leaderboard` | 社区与竞技 | 动态广场、学习小组、PK对战、排行榜 |
| `/app/wallet` `/app/profile` | 钱包与主页 | 钻石余额、充值、个人资料、学习目标 |

### 游戏练习 `/game/:courseId/:sentenceId`（全屏）
6 种模式：观看、阅读、听力、中译英、听写、口语。含逐词音标/词义/词性、视频播放器、句子列表、AI 助手、句子结构高亮、评分连击。

**响应式**：桌面端左侧边栏；移动端（<768px）底部 Tab 导航（主页/课程/商城/动态/我的）。

### 编辑端 `/editor/*`（深色主题）
| 路由 | 页面 | 核心功能 |
|---|---|---|
| `/editor/dashboard` | 首页 | 钻石余额、新手教程、课程包浏览、动态、统计 |
| `/editor/packs` | 课程包管理 | 创建/编辑/删除课程包、发布状态、同步游戏端 |
| `/editor/packs/:id` | 课程包详情 | 课程列表、创建课程 |
| `/editor/inbox` | 收集箱 | 收集内容、批量选择、刷新 |
| `/editor/create/:packId` | 创建课程 | 5种类型（文本/音频/音乐/视频/看图学词）+ 从URL导入 |
| `/editor/editor/:packId/:courseId` | 课程编辑器 | 句子双语编辑、加工、AI生成讲解、AI成分分析、多选删除、视频播放器、时间轴 |

### AI 能力（`src/ai.js`）
1. **URL 视频导入（真实语音识别）**：下载 → 识别字幕 → AI 智能拆分 → 创建课程（带4阶段进度）
2. 文本智能拆分（句/语块/单词）
3. AI 加工预处理
4. AI 生成句子讲解（消耗钻石）
5. AI 成分分析（语法树/词性，消耗钻石）
6. 看图学词图像识别
7. 口语/拼写智能打分

## 真实语音识别（ASR）

URL 导入已接入**真实识别**，不再返回固定的 7 句示例。链路：

> B站官方 playurl API 取音频流 → ffmpeg 转 16k 单声道 → **faster-whisper** 语音转写（带精确时间戳）
> → **opus-mt-en-zh** 中文翻译 → 逐词音标/词性/释义解析

- 内置示例视频 `BV1ox411e7oY` 已离线生成 **42 句真实字幕**，覆盖全片 4:51，静态站也能直接看到完整句子对应。
- 部署后端后，**任意 B站公开视频**都能真实识别（结果按 BV 号缓存，二次导入秒开）。

### 后端服务

```bash
cd server
pip install -r requirements.txt          # 需 ffmpeg 已安装
HF_ENDPOINT=https://hf-mirror.com python app.py   # 默认 0.0.0.0:8000
```

`server/app.py` 同时托管前端 `dist/` 与 API：
- `GET /api/health` 健康检查
- `POST /api/import` 传 `{"url": "B站链接"}` 返回 `{title, sentences, duration, engine, count}`

前端通过 `.env.production` 的 `VITE_ASR_API=/api` 同源调用。模型首次约 40-60 秒（走 hf-mirror 下载并缓存），结果缓存于 `/tmp/sq_asr_cache`。

> 若未部署后端，仅内置示例视频可用；其它视频会明确提示"未配置识别服务"，不再伪造内容。

## 技术栈
React 18 + Vite 6 + React Router 6 + Tailwind CSS 3 + lucide-react

## 视觉系统
- 主色：紫色 `#a855f7`
- 学习端：浅色背景、白色卡片、圆角、紫色渐变按钮
- 编辑端：深色背景 `#0b1020`、紫色高亮、卡片式布局
- 游戏化：关卡节点（圆形图标 + 呼吸动画）、连击、C→SSS 评级、打卡热力图
- 品牌标识为原创 SVG 设计，图标采用开源 lucide 库

## 数据说明
演示数据见 `src/data.js`，用户状态持久化在 localStorage（key: `sentence-quest-state`）。完整功能分析见 `FEATURES.md`。
