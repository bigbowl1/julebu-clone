// 演示数据层：课程、句子、单词解析
// 结构参考自平台实际的"句子-语块-单词-知识点"模型
import { REAL_SENTENCES, REAL_COURSE_META } from './realData'

// 真实 ASR 转写的 42 句（覆盖整段视频）作为默认课程内容
export const SAMPLE_SENTENCES = REAL_SENTENCES
export { REAL_COURSE_META }

// 旧版 7 句 mock 仅保留作降级参考，不再作为默认课程
export const LEGACY_SENTENCES = [
  {
    id: 's1', start: 0, end: 2.2,
    en: 'It looks so simple from the outside.',
    zh: '从外面看，这一切简单得很。',
    words: [
      { w: 'It', ph: '/ɪt/', zh: '它', pos: '代词' },
      { w: 'looks', ph: '/lʊks/', zh: '看起来', pos: '动词' },
      { w: 'so', ph: '/səʊ/', zh: '如此', pos: '副词' },
      { w: 'simple', ph: '/ˈsɪmpl/', zh: '简单的', pos: '形容词' },
      { w: 'from', ph: '/frɒm/', zh: '从', pos: '介词' },
      { w: 'the', ph: '/ðə/', zh: '定冠词', pos: '限定词' },
      { w: 'outside', ph: '/ˌaʊtˈsaɪd/', zh: '外面', pos: '名词' },
    ],
    grammar: { subject: 'It', predicate: 'looks', complement: 'so simple', adverbial: 'from the outside' },
    explanation: '这是一个主系表结构。"It"作主语，指代前面提到的事物；"looks"是系动词，后接形容词"simple"作表语；"from the outside"是介词短语作状语，表示"从外表来看"。',
  },
  {
    id: 's2', start: 2.2, end: 12,
    en: 'You sit in the aircraft, the lights are on, the air conditioning is running and then suddenly you hear this deep hum.',
    zh: '你坐在机舱里，灯亮着，空调开着，突然就听到一阵低沉的轰鸣声。',
    words: [
      { w: 'You', ph: '/juː/', zh: '你', pos: '代词' },
      { w: 'sit', ph: '/sɪt/', zh: '坐', pos: '动词' },
      { w: 'in', ph: '/ɪn/', zh: '在…之内', pos: '介词' },
      { w: 'the aircraft', ph: '/ˈeəkrɑːft/', zh: '飞机', pos: '名词' },
      { w: 'the lights', ph: '/laɪts/', zh: '灯', pos: '名词' },
      { w: 'are on', ph: '/ɑːr ɒn/', zh: '亮着/开着', pos: '短语' },
      { w: 'the air conditioning', ph: '/eə kənˈdɪʃənɪŋ/', zh: '空调', pos: '名词' },
      { w: 'is running', ph: '/ɪz ˈrʌnɪŋ/', zh: '在运行', pos: '动词' },
      { w: 'suddenly', ph: '/ˈsʌdənli/', zh: '突然地', pos: '副词' },
      { w: 'hear', ph: '/hɪə/', zh: '听到', pos: '动词' },
      { w: 'hum', ph: '/hʌm/', zh: '轰鸣声', pos: '名词' },
    ],
    grammar: { clause1: 'You sit in the aircraft', clause2: 'the lights are on', clause3: 'the air conditioning is running', clause4: 'you hear this deep hum' },
    explanation: '这是一个由"and"连接的并列句，包含四个分句。前三个分句描述场景（你坐着、灯亮着、空调运行），最后一个分句是重点：你突然听到低沉的轰鸣声。"deep hum"中"deep"是形容词修饰"hum"（轰鸣声）。',
  },
  {
    id: 's3', start: 12, end: 16,
    en: "And one by one the engines come to life but here's the surprising part.",
    zh: '引擎一个接一个启动，但有个地方很出人意料。',
    words: [
      { w: 'one by one', ph: '/wʌn baɪ wʌn/', zh: '一个接一个', pos: '短语' },
      { w: 'the engines', ph: '/ˈendʒɪnz/', zh: '引擎', pos: '名词' },
      { w: 'come to life', ph: '/kʌm tə laɪf/', zh: '启动/活过来', pos: '短语' },
      { w: 'surprising', ph: '/səˈpraɪzɪŋ/', zh: '令人惊讶的', pos: '形容词' },
      { w: 'part', ph: '/pɑːt/', zh: '部分/地方', pos: '名词' },
    ],
    grammar: { subject: 'the engines', predicate: 'come to life', conjunction: 'but', clause2: "here's the surprising part" },
    explanation: '"one by one"是固定短语作状语，表示"一个接一个"。"come to life"是习语，字面意思是"苏醒过来"，这里指引擎"启动"。"but"转折引出下文的关键信息。',
  },
  {
    id: 's4', start: 16, end: 21,
    en: "There's no key, no traditional electric starter motor like in your car.",
    zh: '没有钥匙，也没有像汽车那样的传统电动启动马达。',
    words: [
      { w: "There's", ph: '/ðeəz/', zh: '有（there is）', pos: '存在句' },
      { w: 'no key', ph: '/nəʊ kiː/', zh: '没有钥匙', pos: '名词短语' },
      { w: 'traditional', ph: '/trəˈdɪʃənl/', zh: '传统的', pos: '形容词' },
      { w: 'electric', ph: '/ɪˈlektrɪk/', zh: '电动的', pos: '形容词' },
      { w: 'starter motor', ph: '/ˈstɑːtə ˈməʊtə/', zh: '启动马达', pos: '名词' },
      { w: 'like', ph: '/laɪk/', zh: '像', pos: '介词' },
    ],
    grammar: { structure: "There be 存在句", subject: 'no key, no ... motor', modifier: 'like in your car' },
    explanation: '"There is no..."是存在句的否定形式，表示"没有……"。两个"no"并列强调"既没有钥匙，也没有启动马达"。"like in your car"是介词短语作比较状语。',
  },
  {
    id: 's5', start: 21, end: 25,
    en: 'So how does a machine weighing hundreds of tons actually start its engines?',
    zh: '那重达数百吨的机器，到底要怎么启动引擎呢？',
    words: [
      { w: 'how', ph: '/haʊ/', zh: '如何', pos: '疑问副词' },
      { w: 'does', ph: '/dʌz/', zh: '助动词', pos: '助动词' },
      { w: 'a machine', ph: '/məˈʃiːn/', zh: '一台机器', pos: '名词' },
      { w: 'weighing', ph: '/weɪɪŋ/', zh: '重达', pos: '现在分词' },
      { w: 'hundreds of tons', ph: '/ˈhʌndrədz əv tʌnz/', zh: '数百吨', pos: '名词短语' },
      { w: 'actually', ph: '/ˈæktʃuəli/', zh: '究竟/实际上', pos: '副词' },
      { w: 'start', ph: '/stɑːt/', zh: '启动', pos: '动词' },
      { w: 'its engines', ph: '/ɪts ˈendʒɪnz/', zh: '它的引擎', pos: '名词' },
    ],
    grammar: { type: '特殊疑问句', questionWord: 'how', auxiliary: 'does', subject: 'a machine', modifier: 'weighing hundreds of tons', verb: 'start', object: 'its engines' },
    explanation: '这是"how"引导的特殊疑问句。"does"是助动词（因为主语是第三人称单数"a machine"），实义动词"start"用原形。"weighing hundreds of tons"是现在分词短语作后置定语，修饰"a machine"。',
  },
  {
    id: 's6', start: 25, end: 29,
    en: 'Dear friends and followers, welcome back to my channel and to a video about how jet engines are actually started.',
    zh: '亲爱的朋友们和关注者们，欢迎回到我的频道，来看这期关于喷气式发动机究竟如何启动的视频。',
    words: [
      { w: 'Dear', ph: '/dɪə/', zh: '亲爱的', pos: '形容词' },
      { w: 'followers', ph: '/ˈfɒləʊəz/', zh: '关注者', pos: '名词' },
      { w: 'welcome back', ph: '/ˈwelkəm bæk/', zh: '欢迎回来', pos: '短语' },
      { w: 'channel', ph: '/ˈtʃænl/', zh: '频道', pos: '名词' },
      { w: 'jet engines', ph: '/dʒet ˈendʒɪnz/', zh: '喷气式发动机', pos: '名词' },
    ],
    grammar: { vocative: 'Dear friends and followers', predicate: 'welcome back', object: 'to my channel and to a video', clause: 'how jet engines are actually started' },
    explanation: '"Dear friends and followers"是呼语（称呼）。"welcome back to..."是常用表达。"about"后面接了一个由"how"引导的宾语从句"how jet engines are actually started"，作介词"about"的宾语。',
  },
  {
    id: 's7', start: 29, end: 34,
    en: 'What really happens behind the scenes and why?',
    zh: '幕后到底发生了什么，为什么会这样？',
    words: [
      { w: 'what', ph: '/wɒt/', zh: '什么', pos: '疑问代词' },
      { w: 'really', ph: '/ˈrɪəli/', zh: '究竟/真正地', pos: '副词' },
      { w: 'happens', ph: '/ˈhæpənz/', zh: '发生', pos: '动词' },
      { w: 'behind the scenes', ph: '/bɪˈhaɪnd ðə siːnz/', zh: '在幕后', pos: '短语' },
      { w: 'why', ph: '/waɪ/', zh: '为什么', pos: '疑问副词' },
    ],
    grammar: { type: '特殊疑问句', questionWords: ['what', 'why'], predicate: 'happens', adverbial: 'behind the scenes' },
    explanation: '这是两个并列的特殊疑问句省略形式："What really happens...?"和"Why (does it happen)?"。"behind the scenes"是固定短语，意为"在幕后、在背后"。',
  },
]

export const INITIAL_COURSE_PACKS = [
  {
    id: 'pack_demo',
    title: '英语精听 · 机械原理篇',
    desc: '跟着原版视频，用句子学地道表达',
    createdAt: '2026-12-05',
    updatedAt: '2026-12-05',
    published: true,
    courses: [
      {
        id: 'course_demo',
        title: REAL_COURSE_META.title,
        type: 'video',
        source: `https://www.bilibili.com/video/${REAL_COURSE_META.bvid}`,
        duration: REAL_COURSE_META.duration,
        published: true,
        sentences: REAL_SENTENCES,
      },
    ],
  },
]

export const SHOP_COURSES = [
  { id: 'shop1', title: 'TED 演讲精选 · 100句', author: '官方精选', learners: '12.8万', price: '免费', color: '#8b5cf6', emoji: '🎤' },
  { id: 'shop2', title: '老友记经典台词', author: '影迷共创', learners: '8.6万', price: '¥29', color: '#ec4899', emoji: '📺' },
  { id: 'shop3', title: 'BBC 新闻听力', author: '官方精选', learners: '6.2万', price: '¥39', color: '#3b82f6', emoji: '📰' },
  { id: 'shop4', title: '商务英语邮件写作', author: '职场精选', learners: '4.1万', price: '¥49', color: '#10b981', emoji: '💼' },
  { id: 'shop5', title: '汪汪队立大功 · 少儿', author: '家长推荐', learners: '9.3万', price: '免费', color: '#f59e0b', emoji: '🐶' },
  { id: 'shop6', title: '科学美国人播客', author: '英语进阶', learners: '2.7万', price: '¥59', color: '#06b6d4', emoji: '🔬' },
]

export const LEARNING_MODES = [
  { key: 'watching', label: '观看', desc: '看视频，磨语感', icon: 'play' },
  { key: 'translation', label: '理解', desc: '中英互译，理解句意', icon: 'languages' },
  { key: 'spelling', label: '拼写', desc: '看中文拼英文', icon: 'pen' },
  { key: 'speaking', label: '口语', desc: '开口说出来', icon: 'mic' },
]

export const DIFFICULTIES = ['简单', '普通', '困难']
