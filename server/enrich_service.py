#!/usr/bin/env python3
"""本地零成本文本增强：真实音标 + 句子翻译 + 单词释义 + 词性 + 简单讲解。

- 音标：cmudict（12.6 万词）ARPAbet -> IPA
- 翻译：复用 asr_service.translate（Helsinki-NLP/opus-mt-en-zh，本地模型）
- 词性/讲解：规则模板（不接外部 LLM）
"""
import re
import cmudict

# ARPAbet -> IPA 映射（cmudict 音素带重音数字，先去掉数字）
ARPABET_IPA = {
    'AA': 'ɑ', 'AE': 'æ', 'AH': 'ʌ', 'AO': 'ɔ', 'AW': 'aʊ', 'AY': 'aɪ',
    'B': 'b', 'CH': 'tʃ', 'D': 'd', 'DH': 'ð', 'EH': 'ɛ', 'ER': 'ɜːr',
    'EY': 'eɪ', 'F': 'f', 'G': 'ɡ', 'HH': 'h', 'IH': 'ɪ', 'IY': 'iː',
    'JH': 'dʒ', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ŋ',
    'OW': 'oʊ', 'OY': 'ɔɪ', 'P': 'p', 'R': 'r', 'S': 's', 'SH': 'ʃ',
    'T': 't', 'TH': 'θ', 'UH': 'ʊ', 'UW': 'uː', 'V': 'v', 'W': 'w',
    'Y': 'j', 'Z': 'z', 'ZH': 'ʒ',
}

_CMU = None


def _cmu():
    global _CMU
    if _CMU is None:
        _CMU = cmudict.dict()
    return _CMU


def word_phonetic(word):
    """返回 /IPA/ 音标，查不到返回空串。"""
    key = re.sub(r'[^a-z]', '', word.lower())
    if not key:
        return ''
    entries = _cmu().get(key)
    if not entries:
        return ''
    phones = [re.sub(r'\d', '', p) for p in entries[0]]
    ipa = ''.join(ARPABET_IPA.get(p, '') for p in phones)
    return f'/{ipa}/' if ipa else ''


# 高频词中文释义兜底词典（opus-mt 对孤立单词翻译不稳时优先用此表）
GLOSSES = {
    'the': '定冠词', 'a': '一个', 'an': '一个', 'and': '和', 'or': '或者',
    'is': '是', 'are': '是', 'was': '是', 'were': '是', 'be': '是', 'been': '是',
    'this': '这个', 'that': '那个', 'these': '这些', 'those': '那些',
    'i': '我', 'you': '你', 'he': '他', 'she': '她', 'it': '它', 'we': '我们', 'they': '他们',
    'my': '我的', 'your': '你的', 'his': '他的', 'her': '她的', 'our': '我们的', 'their': '他们的',
    'to': '到', 'of': '的', 'in': '在…里', 'on': '在…上', 'at': '在', 'for': '为了',
    'with': '和…一起', 'from': '从', 'by': '通过', 'about': '关于', 'into': '进入',
    'have': '有', 'has': '有', 'had': '有', 'do': '做', 'does': '做', 'did': '做',
    'will': '将要', 'would': '将会', 'can': '能够', 'could': '能够', 'should': '应该',
    'not': '不', 'no': '不', 'yes': '是', 'but': '但是', 'if': '如果', 'so': '所以',
    'very': '非常', 'just': '仅仅', 'now': '现在', 'then': '然后', 'here': '这里', 'there': '那里',
    'what': '什么', 'when': '什么时候', 'where': '哪里', 'why': '为什么', 'how': '如何', 'who': '谁',
    'people': '人们', 'friends': '朋友们', 'friend': '朋友', 'today': '今天', 'day': '一天',
    'time': '时间', 'year': '年', 'world': '世界', 'question': '问题', 'answer': '回答',
    'sound': '声音', 'lights': '灯', 'light': '光', 'engine': '发动机', 'aircraft': '飞机',
    'jet': '喷气式飞机', 'start': '启动', 'simple': '简单的', 'outside': '外面',
    'inside': '里面', 'sit': '坐', 'situation': '情况', 'learn': '学习', 'learning': '学习',
    'english': '英语', 'language': '语言', 'word': '单词', 'words': '单词', 'sentence': '句子',
    'book': '书', 'good': '好的', 'great': '很棒的', 'new': '新的', 'old': '旧的',
    'one': '一', 'two': '二', 'three': '三', 'first': '第一', 'last': '最后',
    'make': '制作', 'made': '制作', 'take': '拿', 'get': '得到', 'give': '给',
    'go': '去', 'going': '去', 'come': '来', 'know': '知道', 'think': '认为',
    'see': '看见', 'look': '看', 'use': '使用', 'used': '使用', 'find': '找到',
    'work': '工作', 'play': '玩', 'run': '运行', 'talk': '说话', 'speak': '说',
    'listen': '听', 'read': '读', 'write': '写', 'show': '展示', 'tell': '告诉',
    'help': '帮助', 'need': '需要', 'want': '想要', 'like': '喜欢', 'love': '爱',
    'followers': '关注者', 'follower': '关注者', 'behind': '在…后面', 'interesting': '有趣的',
    'important': '重要的', 'different': '不同的', 'same': '相同的', 'beautiful': '美丽的',
    'dear': '亲爱的', 'answering': '回答', 'be': '是', 'asking': '问',
    'looks': '看起来', 'look': '看', 'so': '如此', 'simple': '简单的',
    'outside': '外面', 'answer': '回答', 'question': '问题', 'today': '今天',
    'will': '将', 'from': '从', 'it': '它',
}

# 不规则/规则词性
POS_OVERRIDE = {
    'the': '限定词', 'a': '限定词', 'an': '限定词', 'this': '限定词', 'that': '限定词',
    'these': '限定词', 'those': '限定词', 'my': '限定词', 'your': '限定词', 'his': '限定词',
    'her': '限定词', 'our': '限定词', 'their': '限定词',
    'i': '代词', 'you': '代词', 'he': '代词', 'she': '代词', 'it': '代词', 'we': '代词', 'they': '代词',
    'is': '助动词', 'are': '助动词', 'was': '助动词', 'were': '助动词', 'be': '助动词',
    'have': '助动词', 'has': '助动词', 'had': '助动词', 'do': '助动词', 'does': '助动词',
    'will': '助动词', 'would': '助动词', 'can': '助动词', 'could': '助动词', 'should': '助动词',
    'dear': '形容词', 'answering': '动词', 'great': '形容词',
}


def guess_pos(word):
    key = re.sub(r'[^a-z]', '', word.lower())
    if key in POS_OVERRIDE:
        return POS_OVERRIDE[key]
    if key.endswith('ing'):
        return '动词'
    if key.endswith('ly'):
        return '副词'
    if re.search(r'(tion|ment|ness|er|or|ism|ity)$', key):
        return '名词'
    if key.endswith(('ous', 'ful', 'able', 'ive', 'al', 'less')):
        return '形容词'
    if key in ('to', 'of', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'about', 'into'):
        return '介词'
    if key in ('and', 'or', 'but', 'if', 'so', 'because'):
        return '连词'
    if key in ('not', 'no', 'very', 'just', 'now', 'then'):
        return '副词'
    return '名词'


def gloss(word):
    key = re.sub(r'[^a-z]', '', word.lower())
    if key in GLOSSES:
        return GLOSSES[key]
    # 用 opus-mt 翻译单个词兜底（不稳定但总比原词好）
    try:
        from asr_service import translate
        zh = translate(word)
        if zh and zh != word and len(zh) <= 20:
            # 折叠 opus-mt 对孤立单词的重复输出（如「亲爱的亲爱的亲爱的」->「亲爱的」）
            collapsed = re.sub(r'(.{1,6}?)\1{2,}', r'\1', zh)
            if collapsed and collapsed != zh and len(collapsed) < len(zh):
                zh = collapsed
            # 进一步：连续 2 字片段重复 2 次也折叠
            zh = re.sub(r'^(.{2})(?:\1)+$', r'\1', zh)
            return zh
    except Exception:
        pass
    return word


def enrich_text(text):
    """把一段英文句子解析为结构化词 + 翻译 + 简单讲解。"""
    from asr_service import translate
    en = (text or '').strip()
    zh = translate(en) if en else ''
    raw = re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", en)
    words = []
    for w in raw:
        words.append({
            'w': w,
            'ph': word_phonetic(w),
            'zh': gloss(w),
            'pos': guess_pos(w),
        })
    if not words:
        grammar = {'subject': '—', 'predicate': '—', 'object': '—', 'modifier': '—'}
        explanation = ''
    else:
        subject = words[0]['w']
        verb = next((x['w'] for x in words if x['pos'] in ('助动词', '动词')), words[1]['w'] if len(words) > 1 else '—')
        obj = next((x['w'] for x in words if x['pos'] == '名词' and x['w'] != subject), '—')
        grammar = {'subject': subject, 'predicate': verb, 'object': obj, 'modifier': '—'}
        keypoints = '；'.join(f"「{x['w']}」{x['pos']}，意为“{x['zh']}”" for x in words[:4])
        explanation = f"{en}\n\n【句意】{zh}\n\n【结构分析】本句主干为 “{subject} {verb}…”。{keypoints}。\n\n【学习要点】注意句子中的固定搭配和词的语境含义，结合上下文记忆效果更佳。"
    return {'en': en, 'zh': zh, 'words': words, 'grammar': grammar, 'explanation': explanation}


def enrich_batch(texts):
    return [enrich_text(t) for t in texts]
