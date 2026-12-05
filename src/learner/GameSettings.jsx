import React, { useState, useEffect } from 'react'
import {
  X, Volume2, Play, PenLine, GraduationCap, Headphones, Mic,
  Sparkles, PawPrint, Palette, Keyboard, Terminal, Check,
} from 'lucide-react'

// 默认值对齐原站 localStorage.settings 结构（去掉账户相关的钻石消费，保留 UI）
export const DEFAULT_SETTINGS = {
  appearance: { font: 'inter', phoneticSize: 'medium', questionFontSize: 'medium', gameBackground: 'default' },
  listening: {
    isLoopPlay: false, showPhaseButtons: true, toNextInterval: 2000, isAutoNext: false,
    phases: {
      blindListen: { enabled: true, times: 2, rate: 1 },
      slowListen: { enabled: true, times: 2, rate: 0.7 },
      subtitles: { enabled: true, times: 1, rate: 1, showEnglish: true, showChinese: true, showPhonetic: true },
    },
  },
  playback: { volume: 1, rate: 1, times: 2, interval: 1000 },
  answer: {
    autoNextQuestion: false, ignoreCaseInAnswerCheck: true, spaceSubmitsAnswer: true,
    showImage: true, imagePosition: 'center', imageSize: 'medium',
    inputStyle: 'dynamic', handwriting: false, forceEnglishKeyboard: false,
    keyboardHints: false, useSystemKeyboard: false, answerDisplayMode: 'overlay', autoShowAnswer: 'off',
  },
  sound: {
    autoPlaySoundAnswer: true, autoPlaySoundQuestion: true,
    pronunciationSource: 'Advanced', advancedPronunciation: 'en-US-AvaMultilingualNeural',
    effects: { enabled: true, volume: 1 }, comboSound: { enabled: true },
    typingSound: { enabled: true, volume: 1, type: 'default' },
  },
  learning: {
    level: 'intermediate', splitMode: 'chunk', showPartOfSpeech: true, partOfSpeechDisplay: 'both',
    partOfSpeechTextVariant: 'zh', showWordTranslation: true, showSentenceStructure: true,
    sentenceStructureDisplay: 'wrap', ignorePersonNames: true, showSentenceProgress: true,
  },
  talking: { displayMode: 'english', autoPlaySound: true },
  gameEffects: { enabled: true, comboPopup: true, comboSound: true, scoreDisplay: true },
  pet: { enabled: true, proactiveHelp: true, proactiveHelpWrongTimes: 3, current: 'Tian Long' },
  watching: {
    playbackRate: 1, repeatMode: 0, sentenceEndMode: 'continuous',
    overlay: { chinese: true, english: true, phonetic: true, partOfSpeech: true, wordTranslation: true },
  },
}

function deepMerge(base, patch) {
  const out = { ...base }
  for (const k of Object.keys(patch || {})) {
    const v = patch[k]
    if (v && typeof v === 'object' && !Array.isArray(v)) out[k] = deepMerge(base[k] || {}, v)
    else out[k] = v
  }
  return out
}
export function loadSettings() {
  try {
    const raw = localStorage.getItem('settings')
    return raw ? deepMerge(DEFAULT_SETTINGS, JSON.parse(raw)) : deepMerge(DEFAULT_SETTINGS, {})
  } catch { return deepMerge(DEFAULT_SETTINGS, {}) }
}
export function saveSettings(s) {
  try { localStorage.setItem('settings', JSON.stringify(s)) } catch { /* ignore */ }
}

const TABS = [
  { k: '声音', icon: Volume2 }, { k: '播放', icon: Play }, { k: '答题', icon: PenLine },
  { k: '学习', icon: GraduationCap }, { k: '听力', icon: Headphones }, { k: '口语', icon: Mic },
  { k: '游戏特效', icon: Sparkles }, { k: '宠物', icon: PawPrint }, { k: '外观', icon: Palette },
  { k: '快捷键', icon: Keyboard }, { k: '句乐部 CLI', icon: Terminal },
]

const noBar = { scrollbarWidth: 'none' }
const hideScroll = { ...noBar, WebkitOverflowScrolling: 'touch' }
const HIDEBAR_CSS = '.noscroll::-webkit-scrollbar{display:none}'
const PETS = ['Tian Long', 'Bendix', 'Crafternauta', 'Wukong', 'Chopper', 'Spyro', '菜菜', 'Vix', 'RX-78-2 Gundam', 'Bolt']
const PET_EMOJI = { 'Tian Long': '🐱', Bendix: '🐶', Crafternauta: '🤖', Wukong: '🐵', Chopper: '🦊', Spyro: '🐲', 菜菜: '🐰', Vix: '🦊', 'RX-78-2 Gundam': '🤖', Bolt: '🐕' }

function Row({ label, desc, children, wrap = false }) {
  return (
    <div className={`flex ${wrap ? 'flex-wrap' : 'items-center justify-between'} gap-2 py-2.5`}>
      <div className="min-w-0 max-w-[62%]">
        <div className="text-[13px] text-slate-700 leading-snug">{label}</div>
        {desc && <div className="text-[11px] text-slate-400 leading-snug mt-0.5">{desc}</div>}
      </div>
      <div className="flex-shrink-0 ml-auto">{children}</div>
    </div>
  )
}
function Section({ title, desc, children }) {
  return (
    <div className="mb-5">
      <div className="text-[13px] font-bold text-slate-800 mb-0.5">{title}</div>
      {desc && <div className="text-[11px] text-slate-400 mb-2">{desc}</div>}
      <div className="rounded-xl border border-slate-200 bg-white px-3 divide-y divide-slate-100">{children}</div>
    </div>
  )
}
function Switch({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} className={`w-10 h-6 rounded-full transition relative flex-shrink-0 ${value ? 'bg-brand-500' : 'bg-slate-300'}`} aria-label="开关">
      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${value ? 'left-[18px]' : 'left-0.5'}`} />
    </button>
  )
}
function Seg({ value, options, onChange }) {
  return (
    <div className="flex rounded-lg bg-slate-100 p-0.5" style={hideScroll}>
      {options.map((o) => {
        const v = o.v !== undefined ? o.v : o
        const label = o.label !== undefined ? o.label : o
        return <button key={String(v)} onClick={() => onChange(v)} className={`px-2.5 py-1 rounded-md text-[12px] whitespace-nowrap transition ${v === value ? 'bg-white shadow font-semibold text-slate-900' : 'text-slate-500'}`}>{label}</button>
      })}
    </div>
  )
}
function Slider({ value, min, max, step, onChange, fmt, width = 'w-24' }) {
  return (
    <div className="flex items-center gap-2">
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className={`${width} h-1 accent-brand-500 cursor-pointer`} style={{ accentColor: '#a333ff' }} />
      <span className="text-[12px] tabular-nums text-slate-600 w-12 text-right">{fmt ? fmt(value) : value}</span>
    </div>
  )
}
function Select({ value, options, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className="max-w-[180px] px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-[12px] text-slate-700 outline-none">
      {options.map((o) => { const v = o.v !== undefined ? o.v : o; const label = o.label !== undefined ? o.label : o; return <option key={String(v)} value={v}>{label}</option> })}
    </select>
  )
}
function Checkbox({ value, onChange, label }) {
  return <button onClick={() => onChange(!value)} className="flex items-center gap-1.5 text-[12px] text-slate-600"><span className={`w-4 h-4 rounded border flex items-center justify-center ${value ? 'bg-brand-500 border-brand-500 text-white' : 'border-slate-300'}`}>{value && <Check size={11} />}</span>{label}</button>
}

export default function GameSettings({ open, onClose, settings, setSettings, toast = () => {} }) {
  const [tab, setTab] = useState('声音')
  const [cliLimit, setCliLimit] = useState('2000')

  useEffect(() => { if (open) saveSettings(settings) }, [settings, open])
  if (!open) return null

  const up = (g, k, v) => setSettings((p) => ({ ...p, [g]: { ...p[g], [k]: v } }))
  const up2 = (g, k1, k2, v) => setSettings((p) => ({ ...p, [g]: { ...p[g], [k1]: { ...p[g][k1], [k2]: v } } }))
  const up3 = (g, k1, k2, k3, v) => setSettings((p) => ({ ...p, [g]: { ...p[g], [k1]: { ...p[g][k1], [k2]: { ...p[g][k1][k2], [k3]: v } } } }))
  const s = settings

  const renderTab = () => {
    switch (tab) {
      case '声音': return (
        <>
          <Section title="发音源设置" desc="选择英语发音的来源和相关设置">
            <Row label="发音源"><Seg value={s.sound.pronunciationSource} options={[{ v: 'Advanced', label: '高级发音人' }, { v: 'Youdao', label: '有道' }, { v: 'WebSpeech', label: '系统' }]} onChange={(v) => up('sound', 'pronunciationSource', v)} /></Row>
            <Row label="发音类型" desc="点击右侧试听">
              <div className="flex items-center gap-2">
                <Select value={s.sound.advancedPronunciation} options={[
                  { v: 'en-US-AvaMultilingualNeural', label: 'Ava（美式-女）' },
                  { v: 'en-US-JennyNeural', label: 'Jenny（美式-女）' },
                  { v: 'en-US-GuyNeural', label: 'Guy（美式-男）' },
                  { v: 'en-GB-SoniaNeural', label: 'Sonia（英式-女）' },
                ]} onChange={(v) => up('sound', 'advancedPronunciation', v)} />
                <button onClick={() => toast('试听发音人', 'info')} className="p-1.5 rounded-lg text-slate-500"><Volume2 size={16} /></button>
              </div>
            </Row>
            <Row label="音量"><Slider value={Math.round(s.playback.volume * 100)} min={0} max={100} step={5} onChange={(v) => up('playback', 'volume', v / 100)} fmt={(v) => `${v}%`} /></Row>
            <Row label="听不到声音？" desc="检查播放设置，再试听发音人和音效"><button onClick={() => toast('已开始声音检测', 'info')} className="px-3 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-600">开始检测</button></Row>
          </Section>
          <Section title="声音开关设置" desc="控制答题、答案等场景下的声音播放">
            <Row label="答案页自动播放声音"><Switch value={s.sound.autoPlaySoundAnswer} onChange={(v) => up('sound', 'autoPlaySoundAnswer', v)} /></Row>
            <Row label="答题页自动播放声音"><Switch value={s.sound.autoPlaySoundQuestion} onChange={(v) => up('sound', 'autoPlaySoundQuestion', v)} /></Row>
            <Row label="打字音效" desc="输入时的按键声音"><Switch value={s.sound.typingSound.enabled} onChange={(v) => up2('sound', 'typingSound', 'enabled', v)} /></Row>
            <Row label="音效类型" desc="选择你喜欢的打字音效，点击试听"><Select value={s.sound.typingSound.type} options={[{ v: 'default', label: '默认' }, { v: 'typewriter', label: '打字机' }, { v: 'keyboard', label: '键盘' }]} onChange={(v) => up2('sound', 'typingSound', 'type', v)} /></Row>
            <Row label="打字音效音量"><Slider value={Math.round(s.sound.typingSound.volume * 100)} min={0} max={100} step={5} onChange={(v) => up2('sound', 'typingSound', 'volume', v / 100)} fmt={(v) => `${v}%`} /></Row>
            <Row label="操作反馈音效" desc="答题正确/错误/完成时的提示音"><Switch value={s.sound.effects.enabled} onChange={(v) => up2('sound', 'effects', 'enabled', v)} /></Row>
            <Row label="反馈音效音量"><Slider value={Math.round(s.sound.effects.volume * 100)} min={0} max={100} step={5} onChange={(v) => up2('sound', 'effects', 'volume', v / 100)} fmt={(v) => `${v}%`} /></Row>
          </Section>
        </>
      )
      case '播放': return (
        <Section title="播放" desc="控制句子播放的速度、次数和间隔">
          <Row label="倍速"><Seg value={s.playback.rate} options={[0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => ({ v: n, label: `${n}x` }))} onChange={(v) => up('playback', 'rate', v)} /></Row>
          <Row label="播放次数"><Seg value={s.playback.times} options={[1, 2, 3].map((n) => ({ v: n, label: `${n}次` }))} onChange={(v) => up('playback', 'times', v)} /></Row>
          <Row label="播放间隔"><Slider value={s.playback.interval} min={0} max={3000} step={100} onChange={(v) => up('playback', 'interval', v)} fmt={(v) => `${(v / 1000).toFixed(1)}s`} /></Row>
        </Section>
      )
      case '答题': return (
        <>
          <Section title="答题行为">
            <Row label="答题正确后自动下一题"><Switch value={s.answer.autoNextQuestion} onChange={(v) => up('answer', 'autoNextQuestion', v)} /></Row>
            <Row label="忽略大小写"><Switch value={s.answer.ignoreCaseInAnswerCheck} onChange={(v) => up('answer', 'ignoreCaseInAnswerCheck', v)} /></Row>
            <Row label="按空格提交答案" desc="关闭后打完最后一个词按空格不提交，用 Enter 提交"><Switch value={s.answer.spaceSubmitsAnswer} onChange={(v) => up('answer', 'spaceSubmitsAnswer', v)} /></Row>
            <Row label="自动显示答案"><Seg value={s.answer.autoShowAnswer} options={[{ v: 'off', label: '关闭' }, { v: '3', label: '错误3次后' }, { v: 'now', label: '立即' }]} onChange={(v) => up('answer', 'autoShowAnswer', v)} /></Row>
          </Section>
          <Section title="图片与输入">
            <Row label="显示图片"><Switch value={s.answer.showImage} onChange={(v) => up('answer', 'showImage', v)} /></Row>
            <Row label="图片位置"><Seg value={s.answer.imagePosition} options={[{ v: 'center', label: '居中' }, { v: 'left', label: '左' }, { v: 'right', label: '右' }]} onChange={(v) => up('answer', 'imagePosition', v)} /></Row>
            <Row label="图片大小"><Seg value={s.answer.imageSize} options={[{ v: 'small', label: '小' }, { v: 'medium', label: '中' }, { v: 'large', label: '大' }]} onChange={(v) => up('answer', 'imageSize', v)} /></Row>
            <Row label="答题输入框样式"><Seg value={s.answer.inputStyle} options={[{ v: 'dynamic', label: '单词长度' }, { v: 'fixed', label: '固定' }]} onChange={(v) => up('answer', 'inputStyle', v)} /></Row>
            <Row label="手写答题（平板）" desc="用笔逐格书写，需系统手写转文字；仅本机生效"><Switch value={s.answer.handwriting} onChange={(v) => up('answer', 'handwriting', v)} /></Row>
            <Row label="外接键盘强制英文" desc="接实体键盘答题时，如果输入法每题都切回中文可以打开"><Switch value={s.answer.forceEnglishKeyboard} onChange={(v) => up('answer', 'forceEnglishKeyboard', v)} /></Row>
            <Row label="键盘指法提示" desc="打字作答时在下方显示键盘和双手，提示下一个键该用哪根手指"><Switch value={s.answer.keyboardHints} onChange={(v) => up('answer', 'keyboardHints', v)} /></Row>
            <Row label="使用系统键盘" desc="用手机自带键盘作答；仅本机生效"><Switch value={s.answer.useSystemKeyboard} onChange={(v) => up('answer', 'useSystemKeyboard', v)} /></Row>
            <Row label="答案显示模式" desc="内联模式适合小屏幕"><Seg value={s.answer.answerDisplayMode} options={[{ v: 'inline', label: '内联' }, { v: 'overlay', label: '浮层' }]} onChange={(v) => up('answer', 'answerDisplayMode', v)} /></Row>
          </Section>
        </>
      )
      case '学习': return (
        <>
          <Section title="默认拆分" desc="进入新课程时的默认拆分方式（修改不会立刻改变当前练习）">
            <Row label="拆分方式"><Seg value={s.learning.splitMode} options={[{ v: 'chunk', label: '从语块练' }, { v: 'sentence', label: '从句子练' }, { v: 'custom', label: '自定义' }]} onChange={(v) => up('learning', 'splitMode', v)} /></Row>
          </Section>
          <Section title="句子设置" desc="自定义句子学习的显示和交互">
            <Row label="显示句子进度" desc="在右上角显示当前句子的学习进度（如 3/7）"><Switch value={s.learning.showSentenceProgress} onChange={(v) => up('learning', 'showSentenceProgress', v)} /></Row>
            <Row label="显示句子结构" desc="开启后可查看句子的结构划分，并为不同成分智能高亮"><Switch value={s.learning.showSentenceStructure} onChange={(v) => up('learning', 'showSentenceStructure', v)} /></Row>
            <Row label="结构高亮样式" desc="框线：描边框住成分；色块：实色填充更醒目"><Seg value={s.learning.sentenceStructureDisplay} options={[{ v: 'wrap', label: '框线 + 成分名' }, { v: 'block', label: '色块' }]} onChange={(v) => up('learning', 'sentenceStructureDisplay', v)} /></Row>
          </Section>
          <Section title="单词显示设置" desc="自定义单词的显示内容和样式">
            <Row label="显示单词翻译" desc="在单词下方显示中文翻译"><Switch value={s.learning.showWordTranslation} onChange={(v) => up('learning', 'showWordTranslation', v)} /></Row>
            <Row label="忽略人名" desc="练习时自动跳过人名，无需输入"><Switch value={s.learning.ignorePersonNames} onChange={(v) => up('learning', 'ignorePersonNames', v)} /></Row>
            <Row label="显示词性" desc="在单词下方显示词性标记"><Switch value={s.learning.showPartOfSpeech} onChange={(v) => up('learning', 'showPartOfSpeech', v)} /></Row>
            <Row label="词性显示方式"><Seg value={s.learning.partOfSpeechDisplay} options={[{ v: 'both', label: '颜色+文字' }, { v: 'color', label: '颜色' }, { v: 'text', label: '文字' }]} onChange={(v) => up('learning', 'partOfSpeechDisplay', v)} /></Row>
            <Row label="文字标签内容"><Seg value={s.learning.partOfSpeechTextVariant} options={[{ v: 'zh', label: '中文' }, { v: 'en', label: '英文' }]} onChange={(v) => up('learning', 'partOfSpeechTextVariant', v)} /></Row>
            <Row label="词性高亮颜色"><button onClick={() => toast('已打开词性颜色配置', 'info')} className="px-3 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-600">配置颜色...</button></Row>
          </Section>
        </>
      )
      case '听力': return (
        <>
          <Section title="听力模式设置" desc="配置每个阶段的播放次数、速度和开关">
            {[
              { key: 'blindListen', name: '盲听', desc: '无字幕，正常语速' },
              { key: 'slowListen', name: '慢听', desc: '无字幕，慢速播放' },
              { key: 'subtitles', name: '答案', desc: '播放原速音频，展示完整答案与逐词信息' },
            ].map((p) => (
              <div key={p.key} className="py-2">
                <Row label={p.name} desc={p.desc}><Switch value={s.listening.phases[p.key].enabled} onChange={(v) => up3('listening', 'phases', p.key, 'enabled', v)} /></Row>
                <div className="flex gap-4 pl-1 pb-1">
                  <div className="flex items-center gap-1.5"><span className="text-[11px] text-slate-400">次数</span><Seg value={s.listening.phases[p.key].times} options={[1, 2, 3]} onChange={(v) => up3('listening', 'phases', p.key, 'times', v)} /></div>
                  <div className="flex items-center gap-1.5"><span className="text-[11px] text-slate-400">速度</span><Seg value={s.listening.phases[p.key].rate} options={[0.7, 1, 1.2].map((n) => ({ v: n, label: `${n}x` }))} onChange={(v) => up3('listening', 'phases', p.key, 'rate', v)} /></div>
                </div>
                {p.key === 'subtitles' && <div className="flex gap-4 pl-1 pb-1">
                  <Checkbox label="英文" value={s.listening.phases.subtitles.showEnglish} onChange={(v) => up3('listening', 'phases', 'subtitles', 'showEnglish', v)} />
                  <Checkbox label="中文" value={s.listening.phases.subtitles.showChinese} onChange={(v) => up3('listening', 'phases', 'subtitles', 'showChinese', v)} />
                  <Checkbox label="音标" value={s.listening.phases.subtitles.showPhonetic} onChange={(v) => up3('listening', 'phases', 'subtitles', 'showPhonetic', v)} />
                </div>}
              </div>
            ))}
          </Section>
          <Section title="推进设置" desc="配置听力进度的自动推进与循环规则">
            <Row label="显示阶段按钮" desc="隐藏盲听/慢听/答案胶囊，减少学习干扰"><Switch value={s.listening.showPhaseButtons} onChange={(v) => up('listening', 'showPhaseButtons', v)} /></Row>
            <Row label="自动下一句"><Switch value={s.listening.isAutoNext} onChange={(v) => up('listening', 'isAutoNext', v)} /></Row>
            <Row label="循环播放" desc="播完最后一句后自动从第一句重新开始"><Switch value={s.listening.isLoopPlay} onChange={(v) => up('listening', 'isLoopPlay', v)} /></Row>
            <Row label="阶段间停顿"><Slider value={s.listening.toNextInterval} min={0} max={5000} step={500} onChange={(v) => up('listening', 'toNextInterval', v)} fmt={(v) => `${(v / 1000).toFixed(1)}s`} /></Row>
          </Section>
        </>
      )
      case '口语': return (
        <Section title="口语模式设置">
          <Row label="显示模式" desc="显示英文：看原句练朗读；显示中文：看翻译练口语翻译；盲读：不显示提示挑战记忆" wrap>
            <Seg value={s.talking.displayMode} options={[{ v: 'english', label: '显示英文' }, { v: 'chinese', label: '显示中文' }, { v: 'blind', label: '盲读模式' }]} onChange={(v) => up('talking', 'displayMode', v)} />
          </Row>
          <Row label="自动播放声音" desc="进入口语题目时自动播放声音"><Switch value={s.talking.autoPlaySound} onChange={(v) => up('talking', 'autoPlaySound', v)} /></Row>
        </Section>
      )
      case '游戏特效': return (
        <Section title="游戏特效" desc="连续答对时的激励反馈效果">
          <Row label="连击效果总开关"><Switch value={s.gameEffects.enabled} onChange={(v) => up('gameEffects', 'enabled', v)} /></Row>
          <Row label="连击动画" desc="连续答对时在屏幕中间显示 Great/Perfect 动画"><Switch value={s.gameEffects.comboPopup} onChange={(v) => up('gameEffects', 'comboPopup', v)} /></Row>
          <Row label="连击音效" desc="连续答对时播放激励音效"><Switch value={s.gameEffects.comboSound} onChange={(v) => up('gameEffects', 'comboSound', v)} /></Row>
          <Row label="积分显示" desc="在游戏页面右上角显示当前积分"><Switch value={s.gameEffects.scoreDisplay} onChange={(v) => up('gameEffects', 'scoreDisplay', v)} /></Row>
        </Section>
      )
      case '宠物': return (
        <>
          <Section title="宠物助手" desc="控制练习页面右下角的宠物显示">
            <Row label="启用宠物助手"><Switch value={s.pet.enabled} onChange={(v) => up('pet', 'enabled', v)} /></Row>
            <Row label="选择宠物" desc="在练习页右键或长按宠物，也能随机换一只" wrap>
              <div className="flex flex-wrap gap-1.5 max-w-full">
                {PETS.map((p) => <button key={p} onClick={() => up('pet', 'current', p)} className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] ${s.pet.current === p ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-slate-200 text-slate-600'}`}>{PET_EMOJI[p]} {p}</button>)}
              </div>
            </Row>
          </Section>
          <Section title="主动求助提示">
            <Row label="主动求助提示" desc="连续答错时，宠物会询问是否请求 AI 帮助"><Switch value={s.pet.proactiveHelp} onChange={(v) => up('pet', 'proactiveHelp', v)} /></Row>
            <Row label="提示时机" desc="达到次数后，每道题只提示一次"><Seg value={s.pet.proactiveHelpWrongTimes} options={[2, 3, 5].map((n) => ({ v: n, label: `错误${n}次后` }))} onChange={(v) => up('pet', 'proactiveHelpWrongTimes', v)} /></Row>
          </Section>
        </>
      )
      case '外观': return (
        <>
          <Section title="界面主题" desc="选择应用的外观明暗配色模式">
            <Row label="主题"><Seg value={s.appearance.gameBackground === 'dark' ? 'dark' : 'light'} options={[{ v: 'light', label: '浅色' }, { v: 'dark', label: '深色' }]} onChange={(v) => { up('appearance', 'gameBackground', v === 'dark' ? 'dark' : 'default'); toast(`已切换${v === 'dark' ? '深色' : '浅色'}主题`, 'success') }} /></Row>
          </Section>
          <Section title="练习背景" desc="选择游戏练习时的背景颜色">
            <Row label="背景"><Seg value={s.appearance.gameBackground} options={[{ v: 'default', label: '默认' }, { v: 'warm', label: '暖色护眼' }, { v: 'green', label: '绿色护眼' }]} onChange={(v) => up('appearance', 'gameBackground', v)} /></Row>
          </Section>
          <Section title="字体设置" desc="选择练习文本的呈现字体">
            <Row label="字体"><Seg value={s.appearance.font} options={[{ v: 'inter', label: 'Inter（默认）' }, { v: 'system', label: '系统默认字体' }]} onChange={(v) => up('appearance', 'font', v)} /></Row>
          </Section>
          <Section title="音标大小" desc="调整单词音标的字号显示">
            <Row label="音标大小" wrap><Seg value={s.appearance.phoneticSize} options={[{ v: 'small', label: '小' }, { v: 'medium', label: '中' }, { v: 'large', label: '大' }]} onChange={(v) => up('appearance', 'phoneticSize', v)} /></Row>
            <div className="px-3 py-2 text-center text-slate-500">/ˈhɛləʊ/</div>
          </Section>
          <Section title="题目字体大小" desc="调整题目主提示语的字号大小">
            <Row label="题目字体大小" wrap><Seg value={s.appearance.questionFontSize} options={[{ v: 'small', label: '小' }, { v: 'medium', label: '中' }, { v: 'large', label: '大' }]} onChange={(v) => up('appearance', 'questionFontSize', v)} /></Row>
            <div className="px-3 py-2 text-center text-slate-700">生存还是毁灭</div>
          </Section>
        </>
      )
      case '快捷键': {
        const groups = [
          { name: '通用', items: [['打开/关闭命令面板', 'Win Shift P'], ['打开/关闭设置', 'Win ,'], ['打开/关闭 AI 助手', 'Win /'], ['打开/关闭快捷键速查表', '?'], ['聚焦搜索框 / 帮助中心', 'Ctrl K']] },
          { name: '答题', items: [['提交答案 / 下一题', 'Enter 或 Space'], ['跳过当前题目', 'Shift →'], ['返回上个题目', 'Shift ←'], ['看答案模式', 'Ctrl ;']] },
          { name: '发音与播放', items: [['播放声音', `Ctrl '`], ['逐词播放', 'Win Shift \''], ['播放当前单词', 'Win .'], ['加快播放倍速', 'Ctrl Shift .'], ['减慢播放倍速', 'Ctrl Shift ,']] },
          { name: '面板与工具', items: [['打开/关闭课程目录', 'Ctrl O'], ['打开/关闭学习内容', 'Ctrl 1'], ['显示/隐藏句子树', 'Ctrl 2'], ['暂停游戏/继续游戏', 'Ctrl P'], ['切换游戏模式', 'Ctrl G'], ['显示/隐藏底部工具栏', 'Ctrl Shift B']] },
          { name: '观看', items: [['播放 / 暂停', 'Space'], ['上一句', '←'], ['下一句', '→'], ['网页全屏', 'F'], ['退出网页全屏', 'Esc'], ['静音', 'M'], ['字幕面板', 'T']] },
          { name: '口语', items: [['开始/停止识别', 'Space'], ['播放录音', 'Shift Space'], ['继续下一题', 'Enter 或 Space'], ['还需再练', 'Shift Enter']] },
        ]
        return groups.map((g) => (
          <Section key={g.name} title={g.name}>
            {g.items.map(([label, keys]) => <Row key={label} label={label}><div className="flex items-center gap-1.5"><span className="px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50 text-[11px] text-slate-500 whitespace-nowrap">{keys}</span><button onClick={() => toast('该快捷键为固定键', 'info')} className="text-[11px] text-brand-600">编辑</button></div></Row>)}
          </Section>
        ))
      }
      case '句乐部 CLI': return (
        <>
          <Section title="句乐部 CLI 每日钻石限额" desc="仅限制在 Claude Code、Cursor、WorkBuddy 等电脑 AI 软件里通过句乐部 CLI 扣钻，不影响站内随堂 AI 助手和网页编辑端。">
            <div className="px-3 py-3">
              <button onClick={() => toast('已打开 CLI 使用说明', 'info')} className="text-[12px] text-brand-600">查看说明</button>
              <div className="mt-3 text-[13px] text-slate-700">今日剩余 <b className="text-brand-600">2,000</b> 钻</div>
              <div className="text-[12px] text-slate-400 mt-1">已用 0 / 上限 2,000 钻 · 账户当前余额：257 钻</div>
              <div className="text-[11px] text-slate-400 mt-2 leading-relaxed">每天按北京时间零点重置用量；句乐部 CLI 无法自行修改此限额。</div>
            </div>
          </Section>
          <Section title="选择每日钻石消费限制">
            <div className="px-3 py-2 space-y-2">
              {[{ v: 'unlimited', label: '不限额' }, { v: '0', label: '0（禁止扣钻）' }, { v: '2000', label: '2,000（默认）' }, { v: '10000', label: '10,000' }].map((o) => (
                <button key={o.v} onClick={() => setCliLimit(o.v)} className="flex items-center gap-2 w-full text-left text-[13px] text-slate-700"><span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${cliLimit === o.v ? 'border-brand-500' : 'border-slate-300'}`}>{cliLimit === o.v && <span className="w-2 h-2 rounded-full bg-brand-500" />}</span>{o.label}</button>
              ))}
              <div className="text-[11px] text-slate-400">可填 0 至 1,000,000 的整数；参考：30 分钟视频转写 ≈ 900 钻。</div>
              <ButtonFull onClick={() => toast('每日钻石限额已保存', 'success')} />
            </div>
          </Section>
        </>
      )
      default: return null
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
      <style>{HIDEBAR_CSS}</style>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[88vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 flex-shrink-0">
          <h3 className="font-bold text-base text-slate-800">设置</h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700"><X size={20} /></button>
        </div>
        <div className="flex gap-1 overflow-x-auto px-3 py-2 border-b border-slate-100 flex-shrink-0 noscroll" style={noBar}>
          {TABS.map(({ k, icon: Icon }) => (
            <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13px] whitespace-nowrap flex-shrink-0 transition ${tab === k ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-500 hover:bg-slate-50'}`}><Icon size={14} />{k}</button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 noscroll" style={noBar}>{renderTab()}</div>
        <div className="px-4 py-3 border-t border-slate-100 flex-shrink-0">
          <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-brand-500 text-white text-sm font-semibold">关闭</button>
        </div>
      </div>
    </div>
  )
}

function ButtonFull({ onClick }) {
  return <button onClick={onClick} className="w-full mt-2 py-2 rounded-lg bg-brand-500 text-white text-[13px] font-semibold">保存限额</button>
}
