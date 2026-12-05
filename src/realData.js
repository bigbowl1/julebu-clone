// 真实 ASR 转写 + 人工润色 + 逐词解析生成，覆盖整段视频
export const REAL_SENTENCES = [
  {
    "id": "s1",
    "start": 0.11,
    "end": 6.83,
    "en": "Dear friends and followers, today I'll be answering a great question. What is behind this sound?",
    "zh": "亲爱的朋友们，今天我要回答一个很棒的问题：这个声音是从哪里来的？",
    "words": [
      {
        "w": "Dear",
        "ph": "/dɪə/",
        "zh": "亲爱的",
        "pos": "形容词"
      },
      {
        "w": "friends",
        "ph": "/frendz/",
        "zh": "朋友们",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "followers",
        "ph": "/ˈfɒləʊəz/",
        "zh": "关注者",
        "pos": "名词"
      },
      {
        "w": "today",
        "ph": "/təˈdeɪ/",
        "zh": "今天",
        "pos": "副词"
      },
      {
        "w": "I'll",
        "ph": "/aɪl/",
        "zh": "我将",
        "pos": "缩写"
      },
      {
        "w": "be",
        "ph": "/biː/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "answering",
        "ph": "/ˈɑːnsərɪŋ/",
        "zh": "回答",
        "pos": "动词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "great",
        "ph": "/ɡreɪt/",
        "zh": "很棒的",
        "pos": "形容词"
      },
      {
        "w": "question",
        "ph": "/ˈkwestʃən/",
        "zh": "问题",
        "pos": "名词"
      },
      {
        "w": "What",
        "ph": "/wɒt/",
        "zh": "什么",
        "pos": "疑问词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "behind",
        "ph": "/bɪˈhaɪnd/",
        "zh": "在…后面",
        "pos": "介词"
      },
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "sound",
        "ph": "/saʊnd/",
        "zh": "声音",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "Dear",
      "predicate": "friends",
      "verb": "be",
      "object": "friends"
    },
    "explanation": "【句意】亲爱的朋友们，今天我要回答一个很棒的问题：这个声音是从哪里来的？\n\n【重点词汇】「Dear」亲爱的、「friends」朋友们、「and」和、「followers」关注者、「today」今天、「I'll」我将。\n\n【结构提示】本句围绕「be」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s2",
    "start": 9.33,
    "end": 15.41,
    "en": "I'm sure many of you have heard this before, especially when you have been flying on an Airbus A320.",
    "zh": "我相信你们很多人都听过这个声音，尤其是当你乘坐空客 A320 的时候。",
    "words": [
      {
        "w": "I'm",
        "ph": "/i'm/",
        "zh": "I'm",
        "pos": "名词"
      },
      {
        "w": "sure",
        "ph": "/ʃʊə/",
        "zh": "确信",
        "pos": "形容词"
      },
      {
        "w": "many",
        "ph": "/ˈmeni/",
        "zh": "许多",
        "pos": "形容词"
      },
      {
        "w": "of",
        "ph": "/ɒv/",
        "zh": "…的",
        "pos": "介词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "have",
        "ph": "/hæv/",
        "zh": "有",
        "pos": "动词"
      },
      {
        "w": "heard",
        "ph": "/hɜːd/",
        "zh": "听到",
        "pos": "动词"
      },
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "before",
        "ph": "/bɪˈfɔː/",
        "zh": "以前",
        "pos": "副词"
      },
      {
        "w": "especially",
        "ph": "/ɪˈspeʃəli/",
        "zh": "尤其",
        "pos": "副词"
      },
      {
        "w": "when",
        "ph": "/when/",
        "zh": "when",
        "pos": "名词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "have",
        "ph": "/hæv/",
        "zh": "有",
        "pos": "动词"
      },
      {
        "w": "been",
        "ph": "/biːn/",
        "zh": "been",
        "pos": "动词"
      },
      {
        "w": "flying",
        "ph": "/ˈflaɪɪŋ/",
        "zh": "飞行",
        "pos": "动词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "an",
        "ph": "/ən/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "Airbus",
        "ph": "/ˈeəbʌs/",
        "zh": "空客",
        "pos": "名词"
      },
      {
        "w": "A320",
        "ph": "/eɪ θriː twenti/",
        "zh": "A320",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "I'm",
      "predicate": "sure",
      "verb": "have",
      "object": "I'm"
    },
    "explanation": "【句意】我相信你们很多人都听过这个声音，尤其是当你乘坐空客 A320 的时候。\n\n【重点词汇】「I'm」I'm、「sure」确信、「many」许多、「of」…的、「you」你、「have」有。\n\n【结构提示】本句围绕「have」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s3",
    "start": 15.41,
    "end": 20.85,
    "en": "So let's take a closer look at this mysterious barking dog below the cabin floor.",
    "zh": "那么，让我们仔细看看客舱地板下这只神秘的、汪汪叫的“狗”。",
    "words": [
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "let's",
        "ph": "/lets/",
        "zh": "让我们",
        "pos": "缩写"
      },
      {
        "w": "take",
        "ph": "/take/",
        "zh": "take",
        "pos": "名词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "closer",
        "ph": "/ˈkləʊsə/",
        "zh": "更近地",
        "pos": "副词"
      },
      {
        "w": "look",
        "ph": "/lʊk/",
        "zh": "看",
        "pos": "动词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "mysterious",
        "ph": "/mɪˈstɪəriəs/",
        "zh": "神秘的",
        "pos": "形容词"
      },
      {
        "w": "barking",
        "ph": "/ˈbɑːkɪŋ/",
        "zh": "吠叫的",
        "pos": "形容词"
      },
      {
        "w": "dog",
        "ph": "/dɒɡ/",
        "zh": "狗",
        "pos": "名词"
      },
      {
        "w": "below",
        "ph": "/bɪˈləʊ/",
        "zh": "在…下面",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "cabin",
        "ph": "/ˈkæbɪn/",
        "zh": "客舱",
        "pos": "名词"
      },
      {
        "w": "floor",
        "ph": "/flɔː/",
        "zh": "地板",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "So",
      "predicate": "let's",
      "verb": "look",
      "object": "take"
    },
    "explanation": "【句意】那么，让我们仔细看看客舱地板下这只神秘的、汪汪叫的“狗”。\n\n【重点词汇】「So」所以、「let's」让我们、「take」take、「a」一个、「closer」更近地、「look」看。\n\n【结构提示】本句围绕「look」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s4",
    "start": 21.57,
    "end": 33.57,
    "en": "The noise is usually heard briefly as the second engine is being started,",
    "zh": "这个噪音通常在第二台发动机启动时短暂出现，",
    "words": [
      {
        "w": "The",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "noise",
        "ph": "/nɔɪz/",
        "zh": "噪音",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "usually",
        "ph": "/ˈjuːʒuəli/",
        "zh": "通常",
        "pos": "副词"
      },
      {
        "w": "heard",
        "ph": "/hɜːd/",
        "zh": "听到",
        "pos": "动词"
      },
      {
        "w": "briefly",
        "ph": "/ˈbriːfli/",
        "zh": "短暂地",
        "pos": "副词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "second",
        "ph": "/ˈsekənd/",
        "zh": "第二",
        "pos": "序数词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "being",
        "ph": "/ˈbiːɪŋ/",
        "zh": "被",
        "pos": "助动词"
      },
      {
        "w": "started",
        "ph": "/ˈstɑːtɪd/",
        "zh": "启动",
        "pos": "动词"
      }
    ],
    "grammar": {
      "subject": "The",
      "predicate": "noise",
      "verb": "is",
      "object": "noise"
    },
    "explanation": "【句意】这个噪音通常在第二台发动机启动时短暂出现，\n\n【重点词汇】「The」定冠词、「noise」噪音、「is」是、「usually」通常、「heard」听到、「briefly」短暂地。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s5",
    "start": 33.81,
    "end": 38.69,
    "en": "but most passengers more commonly notice it after shutdown at the gate.",
    "zh": "但大多数乘客更常在登机口关车后注意到它。",
    "words": [
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "most",
        "ph": "/məʊst/",
        "zh": "大多数",
        "pos": "形容词"
      },
      {
        "w": "passengers",
        "ph": "/ˈpæsɪndʒəz/",
        "zh": "乘客",
        "pos": "名词"
      },
      {
        "w": "more",
        "ph": "/more/",
        "zh": "more",
        "pos": "名词"
      },
      {
        "w": "commonly",
        "ph": "/ˈkɒmənli/",
        "zh": "通常地",
        "pos": "副词"
      },
      {
        "w": "notice",
        "ph": "/ˈnəʊtɪs/",
        "zh": "注意到",
        "pos": "动词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "after",
        "ph": "/ˈɑːftə/",
        "zh": "在…之后",
        "pos": "介词"
      },
      {
        "w": "shutdown",
        "ph": "/ˈʃʌtdaʊn/",
        "zh": "关车",
        "pos": "名词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "gate",
        "ph": "/ɡeɪt/",
        "zh": "登机口",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "but",
      "predicate": "most",
      "verb": "notice",
      "object": "passengers"
    },
    "explanation": "【句意】但大多数乘客更常在登机口关车后注意到它。\n\n【重点词汇】「but」但是、「most」大多数、「passengers」乘客、「more」more、「commonly」通常地、「notice」注意到。\n\n【结构提示】本句围绕「notice」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s6",
    "start": 38.69,
    "end": 43.41,
    "en": "I must admit, it really does sound like a large angry dog which is stuck in a cage.",
    "zh": "我必须承认，它听起来真的很像一只被困在笼子里的大怒狗。",
    "words": [
      {
        "w": "I",
        "ph": "/aɪ/",
        "zh": "我",
        "pos": "代词"
      },
      {
        "w": "must",
        "ph": "/must/",
        "zh": "must",
        "pos": "名词"
      },
      {
        "w": "admit",
        "ph": "/ədˈmɪt/",
        "zh": "承认",
        "pos": "动词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "really",
        "ph": "/ˈrɪəli/",
        "zh": "真的",
        "pos": "副词"
      },
      {
        "w": "does",
        "ph": "/does/",
        "zh": "does",
        "pos": "名词"
      },
      {
        "w": "sound",
        "ph": "/saʊnd/",
        "zh": "声音",
        "pos": "名词"
      },
      {
        "w": "like",
        "ph": "/like/",
        "zh": "like",
        "pos": "名词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "large",
        "ph": "/lɑːdʒ/",
        "zh": "大的",
        "pos": "形容词"
      },
      {
        "w": "angry",
        "ph": "/ˈæŋɡri/",
        "zh": "愤怒的",
        "pos": "形容词"
      },
      {
        "w": "dog",
        "ph": "/dɒɡ/",
        "zh": "狗",
        "pos": "名词"
      },
      {
        "w": "which",
        "ph": "/which/",
        "zh": "which",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "stuck",
        "ph": "/stʌk/",
        "zh": "卡住的",
        "pos": "形容词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "cage",
        "ph": "/keɪdʒ/",
        "zh": "笼子",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "I",
      "predicate": "must",
      "verb": "admit",
      "object": "must"
    },
    "explanation": "【句意】我必须承认，它听起来真的很像一只被困在笼子里的大怒狗。\n\n【重点词汇】「I」我、「must」must、「admit」承认、「it」它、「really」真的、「does」does。\n\n【结构提示】本句围绕「admit」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s7",
    "start": 43.41,
    "end": 48.85,
    "en": "So what is it then? The noise comes from the hydraulic systems power transfer unit,",
    "zh": "那么它到底是什么呢？这个噪音来自液压系统的动力传输单元，",
    "words": [
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "what",
        "ph": "/wɒt/",
        "zh": "什么",
        "pos": "疑问词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "then",
        "ph": "/ðen/",
        "zh": "那么",
        "pos": "副词"
      },
      {
        "w": "The",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "noise",
        "ph": "/nɔɪz/",
        "zh": "噪音",
        "pos": "名词"
      },
      {
        "w": "comes",
        "ph": "/kʌmz/",
        "zh": "来自",
        "pos": "动词"
      },
      {
        "w": "from",
        "ph": "/frɒm/",
        "zh": "从",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "systems",
        "ph": "/ˈsɪstəmz/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "power",
        "ph": "/ˈpaʊə/",
        "zh": "动力",
        "pos": "名词"
      },
      {
        "w": "transfer",
        "ph": "/trænsˈfɜː/",
        "zh": "传输",
        "pos": "名词"
      },
      {
        "w": "unit",
        "ph": "/ˈjuːnɪt/",
        "zh": "单元",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "So",
      "predicate": "what",
      "verb": "is",
      "object": "noise"
    },
    "explanation": "【句意】那么它到底是什么呢？这个噪音来自液压系统的动力传输单元，\n\n【重点词汇】「So」所以、「what」什么、「is」是、「it」它、「then」那么、「The」定冠词。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s8",
    "start": 48.85,
    "end": 55.65,
    "en": "or better known as the PTU. So what is it good for? Now, the Airbus A320 hydraulics consists of",
    "zh": "也就是大家更熟悉的 PTU。它是干什么用的呢？空客 A320 的液压系统由",
    "words": [
      {
        "w": "or",
        "ph": "/ɔː/",
        "zh": "或者",
        "pos": "连词"
      },
      {
        "w": "better",
        "ph": "/better/",
        "zh": "better",
        "pos": "名词"
      },
      {
        "w": "known",
        "ph": "/nəʊn/",
        "zh": "已知的",
        "pos": "形容词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "what",
        "ph": "/wɒt/",
        "zh": "什么",
        "pos": "疑问词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "good",
        "ph": "/ɡʊd/",
        "zh": "好的",
        "pos": "形容词"
      },
      {
        "w": "for",
        "ph": "/fɔː/",
        "zh": "为了",
        "pos": "介词"
      },
      {
        "w": "Now",
        "ph": "/naʊ/",
        "zh": "现在",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "Airbus",
        "ph": "/ˈeəbʌs/",
        "zh": "空客",
        "pos": "名词"
      },
      {
        "w": "A320",
        "ph": "/eɪ θriː twenti/",
        "zh": "A320",
        "pos": "名词"
      },
      {
        "w": "hydraulics",
        "ph": "/hydrau/",
        "zh": "hydraulics",
        "pos": "名词"
      },
      {
        "w": "consists",
        "ph": "/kənˈsɪsts/",
        "zh": "由…组成",
        "pos": "动词"
      },
      {
        "w": "of",
        "ph": "/ɒv/",
        "zh": "…的",
        "pos": "介词"
      }
    ],
    "grammar": {
      "subject": "or",
      "predicate": "better",
      "verb": "is",
      "object": "better"
    },
    "explanation": "【句意】也就是大家更熟悉的 PTU。它是干什么用的呢？空客 A320 的液压系统由\n\n【重点词汇】「or」或者、「better」better、「known」已知的、「as」作为/当、「the」定冠词、「PTU」动力传输单元。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s9",
    "start": 55.65,
    "end": 62.53,
    "en": "three independent systems, named in colors green, blue and yellow, and one of their highest",
    "zh": "三个相互独立的系统组成，用颜色命名为绿、蓝、黄，其中最重要的功能之一",
    "words": [
      {
        "w": "three",
        "ph": "/θriː/",
        "zh": "三",
        "pos": "数词"
      },
      {
        "w": "independent",
        "ph": "/ˌɪndɪˈpendənt/",
        "zh": "独立的",
        "pos": "形容词"
      },
      {
        "w": "systems",
        "ph": "/ˈsɪstəmz/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "named",
        "ph": "/neɪmd/",
        "zh": "命名为",
        "pos": "动词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "colors",
        "ph": "/ˈkʌləz/",
        "zh": "颜色",
        "pos": "名词"
      },
      {
        "w": "green",
        "ph": "/ɡriːn/",
        "zh": "绿",
        "pos": "名词"
      },
      {
        "w": "blue",
        "ph": "/bluː/",
        "zh": "蓝",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "of",
        "ph": "/ɒv/",
        "zh": "…的",
        "pos": "介词"
      },
      {
        "w": "their",
        "ph": "/their/",
        "zh": "their",
        "pos": "名词"
      },
      {
        "w": "highest",
        "ph": "/ˈhaɪɪst/",
        "zh": "最高的",
        "pos": "形容词"
      }
    ],
    "grammar": {
      "subject": "three",
      "predicate": "independent",
      "verb": "named",
      "object": "systems"
    },
    "explanation": "【句意】三个相互独立的系统组成，用颜色命名为绿、蓝、黄，其中最重要的功能之一\n\n【重点词汇】「three」三、「independent」独立的、「systems」系统、「named」命名为、「in」在…里、「colors」颜色。\n\n【结构提示】本句围绕「named」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s10",
    "start": 62.53,
    "end": 68.69,
    "en": "priorities is to pressure the actuators to move the flight controls. Now, the green system is",
    "zh": "就是给作动器加压，以操纵飞行操纵面。现在，绿系统由",
    "words": [
      {
        "w": "priorities",
        "ph": "/praɪˈɒrətiz/",
        "zh": "优先事项",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "pressure",
        "ph": "/ˈpreʃə/",
        "zh": "压力",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "actuators",
        "ph": "/ˈæktʃueɪtəz/",
        "zh": "作动器",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "move",
        "ph": "/muːv/",
        "zh": "移动",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "flight",
        "ph": "/flaɪt/",
        "zh": "飞行",
        "pos": "名词"
      },
      {
        "w": "controls",
        "ph": "/kənˈtrəʊlz/",
        "zh": "操纵",
        "pos": "名词"
      },
      {
        "w": "Now",
        "ph": "/naʊ/",
        "zh": "现在",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "green",
        "ph": "/ɡriːn/",
        "zh": "绿",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      }
    ],
    "grammar": {
      "subject": "priorities",
      "predicate": "is",
      "verb": "is",
      "object": "priorities"
    },
    "explanation": "【句意】就是给作动器加压，以操纵飞行操纵面。现在，绿系统由\n\n【重点词汇】「priorities」优先事项、「is」是、「to」到、「pressure」压力、「the」定冠词、「actuators」作动器。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s11",
    "start": 68.69,
    "end": 74.13,
    "en": "powered by an engine driven hydraulic pump, engine number one, so in flying direction,",
    "zh": "发动机驱动的液压泵供压，也就是 1 号发动机——按飞行方向看，",
    "words": [
      {
        "w": "powered",
        "ph": "/ˈpaʊəd/",
        "zh": "供压/驱动",
        "pos": "动词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "an",
        "ph": "/ən/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "driven",
        "ph": "/ˈdrɪvn/",
        "zh": "驱动的",
        "pos": "形容词"
      },
      {
        "w": "hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "number",
        "ph": "/ˈnʌmbə/",
        "zh": "号",
        "pos": "名词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "so",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "flying",
        "ph": "/ˈflaɪɪŋ/",
        "zh": "飞行",
        "pos": "动词"
      },
      {
        "w": "direction",
        "ph": "/dəˈreksʃn/",
        "zh": "方向",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "powered",
      "predicate": "by",
      "verb": "powered",
      "object": "engine"
    },
    "explanation": "【句意】发动机驱动的液压泵供压，也就是 1 号发动机——按飞行方向看，\n\n【重点词汇】「powered」供压/驱动、「by」通过、「an」一个、「engine」发动机、「driven」驱动的、「hydraulic」液压的。\n\n【结构提示】本句围绕「powered」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s12",
    "start": 74.13,
    "end": 79.89,
    "en": "the engine to your left hand side, and the yellow system is powered by the engine number two,",
    "zh": "就是你左手边那台发动机；而黄系统由 2 号发动机供压，",
    "words": [
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "your",
        "ph": "/jɔː/",
        "zh": "你的",
        "pos": "代词"
      },
      {
        "w": "left",
        "ph": "/left/",
        "zh": "左",
        "pos": "形容词"
      },
      {
        "w": "hand",
        "ph": "/hænd/",
        "zh": "手",
        "pos": "名词"
      },
      {
        "w": "side",
        "ph": "/saɪd/",
        "zh": "侧",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "powered",
        "ph": "/ˈpaʊəd/",
        "zh": "供压/驱动",
        "pos": "动词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "number",
        "ph": "/ˈnʌmbə/",
        "zh": "号",
        "pos": "名词"
      },
      {
        "w": "two",
        "ph": "/tuː/",
        "zh": "二",
        "pos": "数词"
      }
    ],
    "grammar": {
      "subject": "the",
      "predicate": "engine",
      "verb": "is",
      "object": "engine"
    },
    "explanation": "【句意】就是你左手边那台发动机；而黄系统由 2 号发动机供压，\n\n【重点词汇】「the」定冠词、「engine」发动机、「to」到、「your」你的、「left」左、「hand」手。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s13",
    "start": 79.89,
    "end": 86.45,
    "en": "the right hand side, but can also be powered by an electric backup pump. The blue system",
    "zh": "也就是右手边那台，不过也可以由电动备份泵供压。蓝系统",
    "words": [
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "right",
        "ph": "/raɪt/",
        "zh": "右",
        "pos": "形容词"
      },
      {
        "w": "hand",
        "ph": "/hænd/",
        "zh": "手",
        "pos": "名词"
      },
      {
        "w": "side",
        "ph": "/saɪd/",
        "zh": "侧",
        "pos": "名词"
      },
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "can",
        "ph": "/kæn/",
        "zh": "能",
        "pos": "情态动词"
      },
      {
        "w": "also",
        "ph": "/ˈɔːlsəʊ/",
        "zh": "也",
        "pos": "副词"
      },
      {
        "w": "be",
        "ph": "/biː/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "powered",
        "ph": "/ˈpaʊəd/",
        "zh": "供压/驱动",
        "pos": "动词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "an",
        "ph": "/ən/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "electric",
        "ph": "/ɪˈlektrɪk/",
        "zh": "电动的",
        "pos": "形容词"
      },
      {
        "w": "backup",
        "ph": "/ˈbækʌp/",
        "zh": "备份",
        "pos": "名词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "The",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "blue",
        "ph": "/bluː/",
        "zh": "蓝",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "the",
      "predicate": "right",
      "verb": "be",
      "object": "hand"
    },
    "explanation": "【句意】也就是右手边那台，不过也可以由电动备份泵供压。蓝系统\n\n【重点词汇】「the」定冠词、「right」右、「hand」手、「side」侧、「but」但是、「can」能。\n\n【结构提示】本句围绕「be」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s14",
    "start": 86.53,
    "end": 93.33,
    "en": "is powered by an electric pump only, but isn't associated with the PTU at all. It does,",
    "zh": "只由电动泵供压，但与 PTU 完全没有关系。不过它确实",
    "words": [
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "powered",
        "ph": "/ˈpaʊəd/",
        "zh": "供压/驱动",
        "pos": "动词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "an",
        "ph": "/ən/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "electric",
        "ph": "/ɪˈlektrɪk/",
        "zh": "电动的",
        "pos": "形容词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "only",
        "ph": "/ˈəʊnli/",
        "zh": "仅仅",
        "pos": "副词"
      },
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "isn't",
        "ph": "/ˈɪzn t/",
        "zh": "不是",
        "pos": "缩写"
      },
      {
        "w": "associated",
        "ph": "/əˈsəʊsieɪtɪd/",
        "zh": "相关联的",
        "pos": "形容词"
      },
      {
        "w": "with",
        "ph": "/wɪð/",
        "zh": "和/带有",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "all",
        "ph": "/ɔːl/",
        "zh": "所有",
        "pos": "限定词"
      },
      {
        "w": "It",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "does",
        "ph": "/does/",
        "zh": "does",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "is",
      "predicate": "powered",
      "verb": "is",
      "object": "pump"
    },
    "explanation": "【句意】只由电动泵供压，但与 PTU 完全没有关系。不过它确实\n\n【重点词汇】「is」是、「powered」供压/驱动、「by」通过、「an」一个、「electric」电动的、「pump」泵。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s15",
    "start": 93.33,
    "end": 100.05,
    "en": "however, have its own unique backup mechanism, the Ram Air turbine, but that's a whole nother video.",
    "zh": "有自己独特的备份装置——冲压空气涡轮（RAT），不过那是另一期视频的事了。",
    "words": [
      {
        "w": "however",
        "ph": "/howeve/",
        "zh": "however",
        "pos": "名词"
      },
      {
        "w": "have",
        "ph": "/hæv/",
        "zh": "有",
        "pos": "动词"
      },
      {
        "w": "its",
        "ph": "/ɪts/",
        "zh": "它的",
        "pos": "代词"
      },
      {
        "w": "own",
        "ph": "/own/",
        "zh": "own",
        "pos": "名词"
      },
      {
        "w": "unique",
        "ph": "/juˈniːk/",
        "zh": "独特的",
        "pos": "形容词"
      },
      {
        "w": "backup",
        "ph": "/ˈbækʌp/",
        "zh": "备份",
        "pos": "名词"
      },
      {
        "w": "mechanism",
        "ph": "/ˈmekənɪzəm/",
        "zh": "装置/机制",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "Ram",
        "ph": "/ræm/",
        "zh": "冲压空气",
        "pos": "名词"
      },
      {
        "w": "Air",
        "ph": "/eə/",
        "zh": "空气",
        "pos": "名词"
      },
      {
        "w": "turbine",
        "ph": "/ˈtɜːbaɪn/",
        "zh": "涡轮",
        "pos": "名词"
      },
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "that's",
        "ph": "/ðæts/",
        "zh": "那是",
        "pos": "缩写"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "whole",
        "ph": "/həʊl/",
        "zh": "整个",
        "pos": "形容词"
      },
      {
        "w": "nother",
        "ph": "/ˈnʌðə/",
        "zh": "另一个",
        "pos": "形容词"
      },
      {
        "w": "video",
        "ph": "/ˈvɪdiəʊ/",
        "zh": "视频",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "however",
      "predicate": "have",
      "verb": "have",
      "object": "however"
    },
    "explanation": "【句意】有自己独特的备份装置——冲压空气涡轮（RAT），不过那是另一期视频的事了。\n\n【重点词汇】「however」however、「have」有、「its」它的、「own」own、「unique」独特的、「backup」备份。\n\n【结构提示】本句围绕「have」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s16",
    "start": 100.05,
    "end": 107.33,
    "en": "So imagine the PTU as a reversible motor pump located between the green and yellow system.",
    "zh": "所以，把 PTU 想象成安装在绿系统和黄系统之间的一个可逆电动泵。",
    "words": [
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "imagine",
        "ph": "/ɪˈmædʒɪn/",
        "zh": "想象",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "reversible",
        "ph": "/rɪˈvɜːsəbl/",
        "zh": "可逆的",
        "pos": "形容词"
      },
      {
        "w": "motor",
        "ph": "/ˈməʊtə/",
        "zh": "电动",
        "pos": "名词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "located",
        "ph": "/ləʊˈkeɪtɪd/",
        "zh": "位于",
        "pos": "动词"
      },
      {
        "w": "between",
        "ph": "/bɪˈtwiːn/",
        "zh": "在…之间",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "green",
        "ph": "/ɡriːn/",
        "zh": "绿",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "So",
      "predicate": "imagine",
      "verb": "imagine",
      "object": "PTU"
    },
    "explanation": "【句意】所以，把 PTU 想象成安装在绿系统和黄系统之间的一个可逆电动泵。\n\n【重点词汇】「So」所以、「imagine」想象、「the」定冠词、「PTU」动力传输单元、「as」作为/当、「a」一个。\n\n【结构提示】本句围绕「imagine」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s17",
    "start": 107.97,
    "end": 114.53,
    "en": "Hydraulic fluid from either system can drive the pump to pressurize the other hydraulic system,",
    "zh": "任一系统的液压油都能驱动这个泵，给另一套液压系统加压，",
    "words": [
      {
        "w": "Hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "fluid",
        "ph": "/ˈfluːɪd/",
        "zh": "液体",
        "pos": "名词"
      },
      {
        "w": "from",
        "ph": "/frɒm/",
        "zh": "从",
        "pos": "介词"
      },
      {
        "w": "either",
        "ph": "/ˈaɪðə/",
        "zh": "任一",
        "pos": "限定词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "can",
        "ph": "/kæn/",
        "zh": "能",
        "pos": "情态动词"
      },
      {
        "w": "drive",
        "ph": "/draɪv/",
        "zh": "驱动",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "pressurize",
        "ph": "/ˈpreʃəraɪz/",
        "zh": "加压",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "other",
        "ph": "/ˈʌðə/",
        "zh": "另一个",
        "pos": "形容词"
      },
      {
        "w": "hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "Hydraulic",
      "predicate": "fluid",
      "verb": "drive",
      "object": "fluid"
    },
    "explanation": "【句意】任一系统的液压油都能驱动这个泵，给另一套液压系统加压，\n\n【重点词汇】「Hydraulic」液压的、「fluid」液体、「from」从、「either」任一、「system」系统、「can」能。\n\n【结构提示】本句围绕「drive」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s18",
    "start": 114.53,
    "end": 121.17,
    "en": "but the fluids only drive the pump and so remain isolated from each other, meaning they don't",
    "zh": "但这些油液只是驱动泵，彼此保持隔离，也就是说它们不会",
    "words": [
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "fluids",
        "ph": "/fluids/",
        "zh": "fluids",
        "pos": "名词"
      },
      {
        "w": "only",
        "ph": "/ˈəʊnli/",
        "zh": "仅仅",
        "pos": "副词"
      },
      {
        "w": "drive",
        "ph": "/draɪv/",
        "zh": "驱动",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "so",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "remain",
        "ph": "/rɪˈmeɪn/",
        "zh": "保持",
        "pos": "动词"
      },
      {
        "w": "isolated",
        "ph": "/ˈaɪsəleɪtɪd/",
        "zh": "隔离的",
        "pos": "形容词"
      },
      {
        "w": "from",
        "ph": "/frɒm/",
        "zh": "从",
        "pos": "介词"
      },
      {
        "w": "each",
        "ph": "/iːtʃ/",
        "zh": "每个",
        "pos": "限定词"
      },
      {
        "w": "other",
        "ph": "/ˈʌðə/",
        "zh": "另一个",
        "pos": "形容词"
      },
      {
        "w": "meaning",
        "ph": "/meaninɪŋ/",
        "zh": "meaning",
        "pos": "动词"
      },
      {
        "w": "they",
        "ph": "/ðeɪ/",
        "zh": "他们",
        "pos": "代词"
      },
      {
        "w": "don't",
        "ph": "/don't/",
        "zh": "don't",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "but",
      "predicate": "the",
      "verb": "drive",
      "object": "fluids"
    },
    "explanation": "【句意】但这些油液只是驱动泵，彼此保持隔离，也就是说它们不会\n\n【重点词汇】「but」但是、「the」定冠词、「fluids」fluids、「only」仅仅、「drive」驱动、「the」定冠词。\n\n【结构提示】本句围绕「drive」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s19",
    "start": 121.17,
    "end": 129.33,
    "en": "mix. Now each hydraulic system normally operates at 3000 psi, and if the difference between the green",
    "zh": "混合。每套液压系统通常工作压力为 3000 psi，如果绿系统",
    "words": [
      {
        "w": "mix",
        "ph": "/mix/",
        "zh": "mix",
        "pos": "名词"
      },
      {
        "w": "Now",
        "ph": "/naʊ/",
        "zh": "现在",
        "pos": "副词"
      },
      {
        "w": "each",
        "ph": "/iːtʃ/",
        "zh": "每个",
        "pos": "限定词"
      },
      {
        "w": "hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "normally",
        "ph": "/ˈnɔːməli/",
        "zh": "通常",
        "pos": "副词"
      },
      {
        "w": "operates",
        "ph": "/ˈɒpəreɪts/",
        "zh": "工作/运行",
        "pos": "动词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "3000",
        "ph": "/3000/",
        "zh": "3000",
        "pos": "数词"
      },
      {
        "w": "psi",
        "ph": "/piː es aɪ/",
        "zh": "磅/平方英寸",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "if",
        "ph": "/ɪf/",
        "zh": "如果",
        "pos": "连词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "difference",
        "ph": "/ˈdɪfrəns/",
        "zh": "差值",
        "pos": "名词"
      },
      {
        "w": "between",
        "ph": "/bɪˈtwiːn/",
        "zh": "在…之间",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "green",
        "ph": "/ɡriːn/",
        "zh": "绿",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "mix",
      "predicate": "Now",
      "verb": "operates",
      "object": "mix"
    },
    "explanation": "【句意】混合。每套液压系统通常工作压力为 3000 psi，如果绿系统\n\n【重点词汇】「mix」mix、「Now」现在、「each」每个、「hydraulic」液压的、「system」系统、「normally」通常。\n\n【结构提示】本句围绕「operates」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s20",
    "start": 129.33,
    "end": 138.21,
    "en": "and the yellow system exceeds 500 psi, the system energizes the PTU to pressurize the low system.",
    "zh": "与黄系统的压差超过 500 psi，系统就会启动 PTU，给低压系统加压。",
    "words": [
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "exceeds",
        "ph": "/ɪkˈsiːdz/",
        "zh": "超过",
        "pos": "动词"
      },
      {
        "w": "500",
        "ph": "/500/",
        "zh": "500",
        "pos": "数词"
      },
      {
        "w": "psi",
        "ph": "/piː es aɪ/",
        "zh": "磅/平方英寸",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "energizes",
        "ph": "/ˈenədʒaɪzɪz/",
        "zh": "启动/赋能",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "pressurize",
        "ph": "/ˈpreʃəraɪz/",
        "zh": "加压",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "low",
        "ph": "/ləʊ/",
        "zh": "低的",
        "pos": "形容词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "and",
      "predicate": "the",
      "verb": "exceeds",
      "object": "yellow"
    },
    "explanation": "【句意】与黄系统的压差超过 500 psi，系统就会启动 PTU，给低压系统加压。\n\n【重点词汇】「and」和、「the」定冠词、「yellow」黄、「system」系统、「exceeds」超过、「500」500。\n\n【结构提示】本句围绕「exceeds」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s21",
    "start": 138.21,
    "end": 144.53,
    "en": "So during engine start, engine number two is not yet running, because you can't start the engine",
    "zh": "所以在发动机启动时，2 号发动机还没运转，因为你不能同时启动两台发动机，",
    "words": [
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "during",
        "ph": "/ˈdjʊərɪŋ/",
        "zh": "在…期间",
        "pos": "介词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "start",
        "ph": "/stɑːt/",
        "zh": "启动",
        "pos": "名词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "number",
        "ph": "/ˈnʌmbə/",
        "zh": "号",
        "pos": "名词"
      },
      {
        "w": "two",
        "ph": "/tuː/",
        "zh": "二",
        "pos": "数词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "not",
        "ph": "/not/",
        "zh": "not",
        "pos": "名词"
      },
      {
        "w": "yet",
        "ph": "/yet/",
        "zh": "yet",
        "pos": "名词"
      },
      {
        "w": "running",
        "ph": "/ˈrʌnɪŋ/",
        "zh": "运转",
        "pos": "动词"
      },
      {
        "w": "because",
        "ph": "/becaus/",
        "zh": "because",
        "pos": "名词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "can't",
        "ph": "/kɑːnt/",
        "zh": "不能",
        "pos": "缩写"
      },
      {
        "w": "start",
        "ph": "/stɑːt/",
        "zh": "启动",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "So",
      "predicate": "during",
      "verb": "is",
      "object": "engine"
    },
    "explanation": "【句意】所以在发动机启动时，2 号发动机还没运转，因为你不能同时启动两台发动机，\n\n【重点词汇】「So」所以、「during」在…期间、「engine」发动机、「start」启动、「engine」发动机、「number」号。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s22",
    "start": 144.53,
    "end": 152.21,
    "en": "simultaneously, therefore one hydraulic system isn't pressurized, and during that time the PTU runs",
    "zh": "因此有一套液压系统没有压力，在这段时间里 PTU 会",
    "words": [
      {
        "w": "simultaneously",
        "ph": "/ˌsɪmlˈteɪniəsli/",
        "zh": "同时地",
        "pos": "副词"
      },
      {
        "w": "therefore",
        "ph": "/ˈðeəfɔː/",
        "zh": "因此",
        "pos": "副词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "hydraulic",
        "ph": "/haɪˈdrɔːlɪk/",
        "zh": "液压的",
        "pos": "形容词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "isn't",
        "ph": "/ˈɪzn t/",
        "zh": "不是",
        "pos": "缩写"
      },
      {
        "w": "pressurized",
        "ph": "/pressu/",
        "zh": "pressurized",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "during",
        "ph": "/ˈdjʊərɪŋ/",
        "zh": "在…期间",
        "pos": "介词"
      },
      {
        "w": "that",
        "ph": "/ðæt/",
        "zh": "那个",
        "pos": "代词"
      },
      {
        "w": "time",
        "ph": "/taɪm/",
        "zh": "时间",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "runs",
        "ph": "/runs/",
        "zh": "runs",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "simultaneously",
      "predicate": "therefore",
      "object": "system"
    },
    "explanation": "【句意】因此有一套液压系统没有压力，在这段时间里 PTU 会\n\n【重点词汇】「simultaneously」同时地、「therefore」因此、「one」一/一个、「hydraulic」液压的、「system」系统、「isn't」不是。\n\n【结构提示】本句围绕「simultaneously」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s23",
    "start": 152.21,
    "end": 158.21,
    "en": "a self-test. It's most likely to be heard during pushback or as the second engine is spooling up.",
    "zh": "进行自检。你最有可能在飞机推出时，或第二台发动机加速时听到它。",
    "words": [
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "self-test",
        "ph": "/self test/",
        "zh": "自检",
        "pos": "名词"
      },
      {
        "w": "It's",
        "ph": "/it's/",
        "zh": "It's",
        "pos": "名词"
      },
      {
        "w": "most",
        "ph": "/məʊst/",
        "zh": "大多数",
        "pos": "形容词"
      },
      {
        "w": "likely",
        "ph": "/ˈlaɪkli/",
        "zh": "可能",
        "pos": "形容词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "be",
        "ph": "/biː/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "heard",
        "ph": "/hɜːd/",
        "zh": "听到",
        "pos": "动词"
      },
      {
        "w": "during",
        "ph": "/ˈdjʊərɪŋ/",
        "zh": "在…期间",
        "pos": "介词"
      },
      {
        "w": "pushback",
        "ph": "/ˈpʊʃbæk/",
        "zh": "推出",
        "pos": "名词"
      },
      {
        "w": "or",
        "ph": "/ɔː/",
        "zh": "或者",
        "pos": "连词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "second",
        "ph": "/ˈsekənd/",
        "zh": "第二",
        "pos": "序数词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "spooling",
        "ph": "/ˈspuːlɪŋ/",
        "zh": "加速",
        "pos": "动词"
      },
      {
        "w": "up",
        "ph": "/ʌp/",
        "zh": "向上",
        "pos": "副词"
      }
    ],
    "grammar": {
      "subject": "a",
      "predicate": "self-test",
      "verb": "be",
      "object": "self-test"
    },
    "explanation": "【句意】进行自检。你最有可能在飞机推出时，或第二台发动机加速时听到它。\n\n【重点词汇】「a」一个、「self-test」自检、「It's」It's、「most」大多数、「likely」可能、「to」到。\n\n【结构提示】本句围绕「be」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s24",
    "start": 158.21,
    "end": 165.01,
    "en": "Okay, now let's look at the situation during arrival. Most airlines have a so-called one-engine",
    "zh": "好，现在来看到达时的情况。大多数航空公司都有所谓的“单发",
    "words": [
      {
        "w": "Okay",
        "ph": "/əʊˈkeɪ/",
        "zh": "好",
        "pos": "感叹词"
      },
      {
        "w": "now",
        "ph": "/naʊ/",
        "zh": "现在",
        "pos": "副词"
      },
      {
        "w": "let's",
        "ph": "/lets/",
        "zh": "让我们",
        "pos": "缩写"
      },
      {
        "w": "look",
        "ph": "/lʊk/",
        "zh": "看",
        "pos": "动词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "situation",
        "ph": "/situat/",
        "zh": "situation",
        "pos": "名词"
      },
      {
        "w": "during",
        "ph": "/ˈdjʊərɪŋ/",
        "zh": "在…期间",
        "pos": "介词"
      },
      {
        "w": "arrival",
        "ph": "/əˈraɪvl/",
        "zh": "到达",
        "pos": "名词"
      },
      {
        "w": "Most",
        "ph": "/məʊst/",
        "zh": "大多数",
        "pos": "形容词"
      },
      {
        "w": "airlines",
        "ph": "/ˈeəlaɪnz/",
        "zh": "航空公司",
        "pos": "名词"
      },
      {
        "w": "have",
        "ph": "/hæv/",
        "zh": "有",
        "pos": "动词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "so-called",
        "ph": "/səʊ kɔːld/",
        "zh": "所谓的",
        "pos": "形容词"
      },
      {
        "w": "one-engine",
        "ph": "/wʌn ˈendʒɪn/",
        "zh": "单发",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "Okay",
      "predicate": "now",
      "verb": "look",
      "object": "situation"
    },
    "explanation": "【句意】好，现在来看到达时的情况。大多数航空公司都有所谓的“单发\n\n【重点词汇】「Okay」好、「now」现在、「let's」让我们、「look」看、「at」在、「the」定冠词。\n\n【结构提示】本句围绕「look」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s25",
    "start": 165.01,
    "end": 171.09,
    "en": "taxi procedure, especially to reduce the fuel consumption on long taxi routes after landing.",
    "zh": "滑行”程序，特别是为了在落地后的长距离滑行中节省燃油。",
    "words": [
      {
        "w": "taxi",
        "ph": "/ˈtæksi/",
        "zh": "滑行",
        "pos": "动词"
      },
      {
        "w": "procedure",
        "ph": "/prəˈsiːdʒə/",
        "zh": "程序",
        "pos": "名词"
      },
      {
        "w": "especially",
        "ph": "/ɪˈspeʃəli/",
        "zh": "尤其",
        "pos": "副词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "reduce",
        "ph": "/rɪˈdjuːs/",
        "zh": "减少",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "fuel",
        "ph": "/ˈfjuːəl/",
        "zh": "燃油",
        "pos": "名词"
      },
      {
        "w": "consumption",
        "ph": "/kənˈsʌmpʃn/",
        "zh": "消耗",
        "pos": "名词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "long",
        "ph": "/lɒŋ/",
        "zh": "长的",
        "pos": "形容词"
      },
      {
        "w": "taxi",
        "ph": "/ˈtæksi/",
        "zh": "滑行",
        "pos": "动词"
      },
      {
        "w": "routes",
        "ph": "/ruːts/",
        "zh": "路线",
        "pos": "名词"
      },
      {
        "w": "after",
        "ph": "/ˈɑːftə/",
        "zh": "在…之后",
        "pos": "介词"
      },
      {
        "w": "landing",
        "ph": "/ˈlændɪŋ/",
        "zh": "落地",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "taxi",
      "predicate": "procedure",
      "verb": "taxi",
      "object": "procedure"
    },
    "explanation": "【句意】滑行”程序，特别是为了在落地后的长距离滑行中节省燃油。\n\n【重点词汇】「taxi」滑行、「procedure」程序、「especially」尤其、「to」到、「reduce」减少、「the」定冠词。\n\n【结构提示】本句围绕「taxi」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s26",
    "start": 171.09,
    "end": 176.21,
    "en": "So as you follow the checklist, you have given the engine some cooling down time and started the",
    "zh": "当你按检查单操作时，你已经让发动机冷却了一会儿，同时启动了",
    "words": [
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "follow",
        "ph": "/ˈfɒləʊ/",
        "zh": "遵循",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "checklist",
        "ph": "/ˈtʃeklɪst/",
        "zh": "检查单",
        "pos": "名词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "have",
        "ph": "/hæv/",
        "zh": "有",
        "pos": "动词"
      },
      {
        "w": "given",
        "ph": "/ˈɡɪvn/",
        "zh": "给与",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "some",
        "ph": "/some/",
        "zh": "some",
        "pos": "名词"
      },
      {
        "w": "cooling",
        "ph": "/ˈkuːlɪŋ/",
        "zh": "冷却",
        "pos": "动词"
      },
      {
        "w": "down",
        "ph": "/daʊn/",
        "zh": "向下",
        "pos": "副词"
      },
      {
        "w": "time",
        "ph": "/taɪm/",
        "zh": "时间",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "started",
        "ph": "/ˈstɑːtɪd/",
        "zh": "启动",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      }
    ],
    "grammar": {
      "subject": "So",
      "predicate": "as",
      "verb": "follow",
      "object": "checklist"
    },
    "explanation": "【句意】当你按检查单操作时，你已经让发动机冷却了一会儿，同时启动了\n\n【重点词汇】「So」所以、「as」作为/当、「you」你、「follow」遵循、「the」定冠词、「checklist」检查单。\n\n【结构提示】本句围绕「follow」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s27",
    "start": 176.21,
    "end": 183.09,
    "en": "APU in the meantime, and then you can shut down engine number two and switch on the yellow electric",
    "zh": "APU，然后你可以关掉 2 号发动机，打开黄色电动泵",
    "words": [
      {
        "w": "APU",
        "ph": "/eɪ piː juː/",
        "zh": "辅助动力装置",
        "pos": "名词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "meantime",
        "ph": "/ˈmiːntaɪm/",
        "zh": "同时",
        "pos": "副词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "then",
        "ph": "/ðen/",
        "zh": "那么",
        "pos": "副词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "can",
        "ph": "/kæn/",
        "zh": "能",
        "pos": "情态动词"
      },
      {
        "w": "shut",
        "ph": "/ʃʌt/",
        "zh": "关闭",
        "pos": "动词"
      },
      {
        "w": "down",
        "ph": "/daʊn/",
        "zh": "向下",
        "pos": "副词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "number",
        "ph": "/ˈnʌmbə/",
        "zh": "号",
        "pos": "名词"
      },
      {
        "w": "two",
        "ph": "/tuː/",
        "zh": "二",
        "pos": "数词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "switch",
        "ph": "/swɪtʃ/",
        "zh": "打开",
        "pos": "动词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "electric",
        "ph": "/ɪˈlektrɪk/",
        "zh": "电动的",
        "pos": "形容词"
      }
    ],
    "grammar": {
      "subject": "APU",
      "predicate": "in",
      "verb": "shut",
      "object": "APU"
    },
    "explanation": "【句意】APU，然后你可以关掉 2 号发动机，打开黄色电动泵\n\n【重点词汇】「APU」辅助动力装置、「in」在…里、「the」定冠词、「meantime」同时、「and」和、「then」那么。\n\n【结构提示】本句围绕「shut」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s28",
    "start": 183.09,
    "end": 187.97,
    "en": "pump to maintain the pressure on the system. And as you've reached your parking position,",
    "zh": "来维持系统压力。当你到达停机位时，",
    "words": [
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "maintain",
        "ph": "/meɪnˈteɪn/",
        "zh": "维持",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "pressure",
        "ph": "/ˈpreʃə/",
        "zh": "压力",
        "pos": "名词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "And",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "you've",
        "ph": "/you've/",
        "zh": "you've",
        "pos": "名词"
      },
      {
        "w": "reached",
        "ph": "/riːtʃt/",
        "zh": "到达",
        "pos": "动词"
      },
      {
        "w": "your",
        "ph": "/jɔː/",
        "zh": "你的",
        "pos": "代词"
      },
      {
        "w": "parking",
        "ph": "/ˈpɑːkɪŋ/",
        "zh": "停机",
        "pos": "名词"
      },
      {
        "w": "position",
        "ph": "/pəˈzɪʃn/",
        "zh": "位置",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "pump",
      "predicate": "to",
      "verb": "maintain",
      "object": "pump"
    },
    "explanation": "【句意】来维持系统压力。当你到达停机位时，\n\n【重点词汇】「pump」泵、「to」到、「maintain」维持、「the」定冠词、「pressure」压力、「on」开/在…上。\n\n【结构提示】本句围绕「maintain」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s29",
    "start": 187.97,
    "end": 195.57,
    "en": "it states yellow electric pump off, shut down engine one. So as soon as you switch off the electric",
    "zh": "检查单上写着：关黄色电动泵，关 1 号发动机。所以一旦你关掉电动泵，",
    "words": [
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "states",
        "ph": "/steɪts/",
        "zh": "写着/状态",
        "pos": "动词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "electric",
        "ph": "/ɪˈlektrɪk/",
        "zh": "电动的",
        "pos": "形容词"
      },
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "off",
        "ph": "/ɒf/",
        "zh": "关",
        "pos": "副词"
      },
      {
        "w": "shut",
        "ph": "/ʃʌt/",
        "zh": "关闭",
        "pos": "动词"
      },
      {
        "w": "down",
        "ph": "/daʊn/",
        "zh": "向下",
        "pos": "副词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "soon",
        "ph": "/soon/",
        "zh": "soon",
        "pos": "名词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "switch",
        "ph": "/swɪtʃ/",
        "zh": "打开",
        "pos": "动词"
      },
      {
        "w": "off",
        "ph": "/ɒf/",
        "zh": "关",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "electric",
        "ph": "/ɪˈlektrɪk/",
        "zh": "电动的",
        "pos": "形容词"
      }
    ],
    "grammar": {
      "subject": "it",
      "predicate": "states",
      "verb": "states",
      "object": "yellow"
    },
    "explanation": "【句意】检查单上写着：关黄色电动泵，关 1 号发动机。所以一旦你关掉电动泵，\n\n【重点词汇】「it」它、「states」写着/状态、「yellow」黄、「electric」电动的、「pump」泵、「off」关。\n\n【结构提示】本句围绕「states」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s30",
    "start": 195.57,
    "end": 202.53,
    "en": "pump, the yellow pressure drops while the green stays pressurized as the left engine spools down,",
    "zh": "黄系统压力下降，而绿系统随着左发转速降低仍保持压力，",
    "words": [
      {
        "w": "pump",
        "ph": "/pʌmp/",
        "zh": "泵",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "pressure",
        "ph": "/ˈpreʃə/",
        "zh": "压力",
        "pos": "名词"
      },
      {
        "w": "drops",
        "ph": "/drɒps/",
        "zh": "下降",
        "pos": "动词"
      },
      {
        "w": "while",
        "ph": "/while/",
        "zh": "while",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "green",
        "ph": "/ɡriːn/",
        "zh": "绿",
        "pos": "名词"
      },
      {
        "w": "stays",
        "ph": "/steɪz/",
        "zh": "保持",
        "pos": "动词"
      },
      {
        "w": "pressurized",
        "ph": "/pressu/",
        "zh": "pressurized",
        "pos": "名词"
      },
      {
        "w": "as",
        "ph": "/əz/",
        "zh": "作为/当",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "left",
        "ph": "/left/",
        "zh": "左",
        "pos": "形容词"
      },
      {
        "w": "engine",
        "ph": "/ˈendʒɪn/",
        "zh": "发动机",
        "pos": "名词"
      },
      {
        "w": "spools",
        "ph": "/spools/",
        "zh": "spools",
        "pos": "名词"
      },
      {
        "w": "down",
        "ph": "/daʊn/",
        "zh": "向下",
        "pos": "副词"
      }
    ],
    "grammar": {
      "subject": "pump",
      "predicate": "the",
      "verb": "drops",
      "object": "pump"
    },
    "explanation": "【句意】黄系统压力下降，而绿系统随着左发转速降低仍保持压力，\n\n【重点词汇】「pump」泵、「the」定冠词、「yellow」黄、「pressure」压力、「drops」下降、「while」while。\n\n【结构提示】本句围绕「drops」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s31",
    "start": 202.53,
    "end": 211.09,
    "en": "and then the PTU kicks in until the system equalizes, and therefore it cycles on and off, on and off,",
    "zh": "然后 PTU 开始工作，直到系统压力平衡，因此它会反复地开、关、开、关，",
    "words": [
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "then",
        "ph": "/ðen/",
        "zh": "那么",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "PTU",
        "ph": "/piː tiː juː/",
        "zh": "动力传输单元",
        "pos": "名词"
      },
      {
        "w": "kicks",
        "ph": "/kicks/",
        "zh": "kicks",
        "pos": "名词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "until",
        "ph": "/ənˈtɪl/",
        "zh": "直到",
        "pos": "连词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "equalizes",
        "ph": "/ˈiːkwəlaɪzɪz/",
        "zh": "平衡",
        "pos": "动词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "therefore",
        "ph": "/ˈðeəfɔː/",
        "zh": "因此",
        "pos": "副词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "cycles",
        "ph": "/ˈsaɪklz/",
        "zh": "循环",
        "pos": "动词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "off",
        "ph": "/ɒf/",
        "zh": "关",
        "pos": "副词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "off",
        "ph": "/ɒf/",
        "zh": "关",
        "pos": "副词"
      }
    ],
    "grammar": {
      "subject": "and",
      "predicate": "then",
      "verb": "equalizes",
      "object": "PTU"
    },
    "explanation": "【句意】然后 PTU 开始工作，直到系统压力平衡，因此它会反复地开、关、开、关，\n\n【重点词汇】「and」和、「then」那么、「the」定冠词、「PTU」动力传输单元、「kicks」kicks、「in」在…里。\n\n【结构提示】本句围绕「equalizes」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s32",
    "start": 211.09,
    "end": 215.17,
    "en": "due to the pressure fluctuations, and that's when you can hear this sound.",
    "zh": "由于压力波动——这就是你能听到这个声音的时候。",
    "words": [
      {
        "w": "due",
        "ph": "/due/",
        "zh": "due",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "pressure",
        "ph": "/ˈpreʃə/",
        "zh": "压力",
        "pos": "名词"
      },
      {
        "w": "fluctuations",
        "ph": "/ˌflʌktʃuˈeɪʃnz/",
        "zh": "波动",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "that's",
        "ph": "/ðæts/",
        "zh": "那是",
        "pos": "缩写"
      },
      {
        "w": "when",
        "ph": "/when/",
        "zh": "when",
        "pos": "名词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "can",
        "ph": "/kæn/",
        "zh": "能",
        "pos": "情态动词"
      },
      {
        "w": "hear",
        "ph": "/hear/",
        "zh": "hear",
        "pos": "名词"
      },
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "sound",
        "ph": "/saʊnd/",
        "zh": "声音",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "due",
      "predicate": "to",
      "object": "due"
    },
    "explanation": "【句意】由于压力波动——这就是你能听到这个声音的时候。\n\n【重点词汇】「due」due、「to」到、「the」定冠词、「pressure」压力、「fluctuations」波动、「and」和。\n\n【结构提示】本句围绕「due」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s33",
    "start": 215.65,
    "end": 224.3,
    "en": "Now you might ask, Joe, why do you need the yellow system to be pressurized on the ground anyway?",
    "zh": "现在你可能会问，乔，为什么在地面上还需要给黄系统加压呢？",
    "words": [
      {
        "w": "Now",
        "ph": "/naʊ/",
        "zh": "现在",
        "pos": "副词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "might",
        "ph": "/maɪt/",
        "zh": "可能",
        "pos": "情态动词"
      },
      {
        "w": "ask",
        "ph": "/ɑːsk/",
        "zh": "问",
        "pos": "动词"
      },
      {
        "w": "Joe",
        "ph": "/dʒəʊ/",
        "zh": "乔",
        "pos": "名词"
      },
      {
        "w": "why",
        "ph": "/why/",
        "zh": "why",
        "pos": "名词"
      },
      {
        "w": "do",
        "ph": "/duː/",
        "zh": "做",
        "pos": "动词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "need",
        "ph": "/niːd/",
        "zh": "需要",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "be",
        "ph": "/biː/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "pressurized",
        "ph": "/pressu/",
        "zh": "pressurized",
        "pos": "名词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "ground",
        "ph": "/ɡraʊnd/",
        "zh": "地面",
        "pos": "名词"
      },
      {
        "w": "anyway",
        "ph": "/ˈeniweɪ/",
        "zh": "究竟",
        "pos": "副词"
      }
    ],
    "grammar": {
      "subject": "Now",
      "predicate": "you",
      "verb": "ask",
      "object": "Joe"
    },
    "explanation": "【句意】现在你可能会问，乔，为什么在地面上还需要给黄系统加压呢？\n\n【重点词汇】「Now」现在、「you」你、「might」可能、「ask」问、「Joe」乔、「why」why。\n\n【结构提示】本句围绕「ask」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s34",
    "start": 224.3,
    "end": 230.94,
    "en": "You said they primarily move the flight controls. That's correct, but one other big part being",
    "zh": "你说它们主要是操纵飞行操纵面的。没错，但黄系统供压的另一个重要部分是",
    "words": [
      {
        "w": "You",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "said",
        "ph": "/sed/",
        "zh": "说",
        "pos": "动词"
      },
      {
        "w": "they",
        "ph": "/ðeɪ/",
        "zh": "他们",
        "pos": "代词"
      },
      {
        "w": "primarily",
        "ph": "/praɪˈmerəli/",
        "zh": "主要地",
        "pos": "副词"
      },
      {
        "w": "move",
        "ph": "/muːv/",
        "zh": "移动",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "flight",
        "ph": "/flaɪt/",
        "zh": "飞行",
        "pos": "名词"
      },
      {
        "w": "controls",
        "ph": "/kənˈtrəʊlz/",
        "zh": "操纵",
        "pos": "名词"
      },
      {
        "w": "That's",
        "ph": "/ðæts/",
        "zh": "那是",
        "pos": "缩写"
      },
      {
        "w": "correct",
        "ph": "/kəˈrekt/",
        "zh": "正确的",
        "pos": "形容词"
      },
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "other",
        "ph": "/ˈʌðə/",
        "zh": "另一个",
        "pos": "形容词"
      },
      {
        "w": "big",
        "ph": "/big/",
        "zh": "big",
        "pos": "名词"
      },
      {
        "w": "part",
        "ph": "/pɑːt/",
        "zh": "部分",
        "pos": "名词"
      },
      {
        "w": "being",
        "ph": "/ˈbiːɪŋ/",
        "zh": "被",
        "pos": "助动词"
      }
    ],
    "grammar": {
      "subject": "You",
      "predicate": "said",
      "verb": "said",
      "object": "flight"
    },
    "explanation": "【句意】你说它们主要是操纵飞行操纵面的。没错，但黄系统供压的另一个重要部分是\n\n【重点词汇】「You」你、「said」说、「they」他们、「primarily」主要地、「move」移动、「the」定冠词。\n\n【结构提示】本句围绕「said」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s35",
    "start": 230.94,
    "end": 237.82,
    "en": "energized by the yellow system is the alternate braking and parking brake system, but even more",
    "zh": "由黄系统供压的还有备用刹车和驻车刹车系统，不过更",
    "words": [
      {
        "w": "energized",
        "ph": "/energi/",
        "zh": "energized",
        "pos": "名词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "yellow",
        "ph": "/ˈjeləʊ/",
        "zh": "黄",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "is",
        "ph": "/ɪz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "alternate",
        "ph": "/ɔːlˈtɜːnət/",
        "zh": "备用的",
        "pos": "形容词"
      },
      {
        "w": "braking",
        "ph": "/ˈbreɪkɪŋ/",
        "zh": "刹车",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "parking",
        "ph": "/ˈpɑːkɪŋ/",
        "zh": "停机",
        "pos": "名词"
      },
      {
        "w": "brake",
        "ph": "/breɪk/",
        "zh": "刹车",
        "pos": "名词"
      },
      {
        "w": "system",
        "ph": "/ˈsɪstəm/",
        "zh": "系统",
        "pos": "名词"
      },
      {
        "w": "but",
        "ph": "/bʌt/",
        "zh": "但是",
        "pos": "连词"
      },
      {
        "w": "even",
        "ph": "/ˈiːvn/",
        "zh": "甚至",
        "pos": "副词"
      },
      {
        "w": "more",
        "ph": "/more/",
        "zh": "more",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "energized",
      "predicate": "by",
      "verb": "is",
      "object": "energized"
    },
    "explanation": "【句意】由黄系统供压的还有备用刹车和驻车刹车系统，不过更\n\n【重点词汇】「energized」energized、「by」通过、「the」定冠词、「yellow」黄、「system」系统、「is」是。\n\n【结构提示】本句围绕「is」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s36",
    "start": 237.82,
    "end": 243.26,
    "en": "importantly, it pressurizes the nose wheel steering. So if that ain't working, you couldn't steer the",
    "zh": "重要的是，它给前轮转向供压。如果它不工作，你就无法",
    "words": [
      {
        "w": "importantly",
        "ph": "/ɪmˈpɔːtntli/",
        "zh": "重要的是",
        "pos": "副词"
      },
      {
        "w": "it",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "pressurizes",
        "ph": "/pressu/",
        "zh": "pressurizes",
        "pos": "名词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "nose",
        "ph": "/nəʊz/",
        "zh": "机头",
        "pos": "名词"
      },
      {
        "w": "wheel",
        "ph": "/wiːl/",
        "zh": "轮",
        "pos": "名词"
      },
      {
        "w": "steering",
        "ph": "/ˈstɪərɪŋ/",
        "zh": "转向",
        "pos": "名词"
      },
      {
        "w": "So",
        "ph": "/səʊ/",
        "zh": "所以",
        "pos": "连词"
      },
      {
        "w": "if",
        "ph": "/ɪf/",
        "zh": "如果",
        "pos": "连词"
      },
      {
        "w": "that",
        "ph": "/ðæt/",
        "zh": "那个",
        "pos": "代词"
      },
      {
        "w": "ain't",
        "ph": "/eɪnt/",
        "zh": "不是",
        "pos": "缩写"
      },
      {
        "w": "working",
        "ph": "/ˈwɜːkɪŋ/",
        "zh": "工作",
        "pos": "动词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "couldn't",
        "ph": "/ˈkʊdnt/",
        "zh": "不能",
        "pos": "缩写"
      },
      {
        "w": "steer",
        "ph": "/stɪə/",
        "zh": "操纵方向",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      }
    ],
    "grammar": {
      "subject": "importantly",
      "predicate": "it",
      "verb": "working",
      "object": "pressurizes"
    },
    "explanation": "【句意】重要的是，它给前轮转向供压。如果它不工作，你就无法\n\n【重点词汇】「importantly」重要的是、「it」它、「pressurizes」pressurizes、「the」定冠词、「nose」机头、「wheel」轮。\n\n【结构提示】本句围绕「working」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s37",
    "start": 243.34,
    "end": 248.7,
    "en": "aircraft on ground. And by the way, a passenger recently came up to me saying, sorry sir, I heard",
    "zh": "操纵地面上的飞机了。顺便说一下，最近有位乘客走过来对我说：抱歉，先生，我听到",
    "words": [
      {
        "w": "aircraft",
        "ph": "/ˈeəkrɑːft/",
        "zh": "飞机",
        "pos": "名词"
      },
      {
        "w": "on",
        "ph": "/ɒn/",
        "zh": "开/在…上",
        "pos": "副词"
      },
      {
        "w": "ground",
        "ph": "/ɡraʊnd/",
        "zh": "地面",
        "pos": "名词"
      },
      {
        "w": "And",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "by",
        "ph": "/baɪ/",
        "zh": "通过",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "way",
        "ph": "/weɪ/",
        "zh": "方式",
        "pos": "名词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "passenger",
        "ph": "/ˈpæsɪndʒə/",
        "zh": "乘客",
        "pos": "名词"
      },
      {
        "w": "recently",
        "ph": "/ˈriːsntli/",
        "zh": "最近",
        "pos": "副词"
      },
      {
        "w": "came",
        "ph": "/keɪm/",
        "zh": "来",
        "pos": "动词"
      },
      {
        "w": "up",
        "ph": "/ʌp/",
        "zh": "向上",
        "pos": "副词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "me",
        "ph": "/miː/",
        "zh": "我",
        "pos": "代词"
      },
      {
        "w": "saying",
        "ph": "/sayingɪŋ/",
        "zh": "saying",
        "pos": "动词"
      },
      {
        "w": "sorry",
        "ph": "/ˈsɒri/",
        "zh": "抱歉",
        "pos": "形容词"
      },
      {
        "w": "sir",
        "ph": "/sɜː/",
        "zh": "先生",
        "pos": "名词"
      },
      {
        "w": "I",
        "ph": "/aɪ/",
        "zh": "我",
        "pos": "代词"
      },
      {
        "w": "heard",
        "ph": "/hɜːd/",
        "zh": "听到",
        "pos": "动词"
      }
    ],
    "grammar": {
      "subject": "aircraft",
      "predicate": "on",
      "verb": "came",
      "object": "aircraft"
    },
    "explanation": "【句意】操纵地面上的飞机了。顺便说一下，最近有位乘客走过来对我说：抱歉，先生，我听到\n\n【重点词汇】「aircraft」飞机、「on」开/在…上、「ground」地面、「And」和、「by」通过、「the」定冠词。\n\n【结构提示】本句围绕「came」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s38",
    "start": 248.7,
    "end": 253.74,
    "en": "this very strange noise coming from below the cabin floor. It sounded like one of the loaders",
    "zh": "客舱地板下传来非常奇怪的声音，听起来像是装卸工",
    "words": [
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "very",
        "ph": "/very/",
        "zh": "very",
        "pos": "名词"
      },
      {
        "w": "strange",
        "ph": "/streɪndʒ/",
        "zh": "奇怪的",
        "pos": "形容词"
      },
      {
        "w": "noise",
        "ph": "/nɔɪz/",
        "zh": "噪音",
        "pos": "名词"
      },
      {
        "w": "coming",
        "ph": "/comingɪŋ/",
        "zh": "coming",
        "pos": "动词"
      },
      {
        "w": "from",
        "ph": "/frɒm/",
        "zh": "从",
        "pos": "介词"
      },
      {
        "w": "below",
        "ph": "/bɪˈləʊ/",
        "zh": "在…下面",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "cabin",
        "ph": "/ˈkæbɪn/",
        "zh": "客舱",
        "pos": "名词"
      },
      {
        "w": "floor",
        "ph": "/flɔː/",
        "zh": "地板",
        "pos": "名词"
      },
      {
        "w": "It",
        "ph": "/ɪt/",
        "zh": "它",
        "pos": "代词"
      },
      {
        "w": "sounded",
        "ph": "/sounde/",
        "zh": "sounded",
        "pos": "名词"
      },
      {
        "w": "like",
        "ph": "/like/",
        "zh": "like",
        "pos": "名词"
      },
      {
        "w": "one",
        "ph": "/wʌn/",
        "zh": "一/一个",
        "pos": "数词"
      },
      {
        "w": "of",
        "ph": "/ɒv/",
        "zh": "…的",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "loaders",
        "ph": "/ˈləʊdəz/",
        "zh": "装卸工",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "this",
      "predicate": "very",
      "verb": "coming",
      "object": "very"
    },
    "explanation": "【句意】客舱地板下传来非常奇怪的声音，听起来像是装卸工\n\n【重点词汇】「this」这个、「very」very、「strange」奇怪的、「noise」噪音、「coming」coming、「from」从。\n\n【结构提示】本句围绕「coming」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s39",
    "start": 253.74,
    "end": 258.7,
    "en": "was trying to start his chainsaw in the cargo compartment after we've reached a gate.",
    "zh": "在我们到港后，想在货舱里启动他的电锯。",
    "words": [
      {
        "w": "was",
        "ph": "/wɒz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "trying",
        "ph": "/ˈtraɪɪŋ/",
        "zh": "试图",
        "pos": "动词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "start",
        "ph": "/stɑːt/",
        "zh": "启动",
        "pos": "名词"
      },
      {
        "w": "his",
        "ph": "/his/",
        "zh": "his",
        "pos": "名词"
      },
      {
        "w": "chainsaw",
        "ph": "/ˈtʃeɪnsɔː/",
        "zh": "电锯",
        "pos": "名词"
      },
      {
        "w": "in",
        "ph": "/ɪn/",
        "zh": "在…里",
        "pos": "介词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "cargo",
        "ph": "/ˈkɑːɡəʊ/",
        "zh": "货物",
        "pos": "名词"
      },
      {
        "w": "compartment",
        "ph": "/kəmˈpɑːtmənt/",
        "zh": "舱",
        "pos": "名词"
      },
      {
        "w": "after",
        "ph": "/ˈɑːftə/",
        "zh": "在…之后",
        "pos": "介词"
      },
      {
        "w": "we've",
        "ph": "/we've/",
        "zh": "we've",
        "pos": "名词"
      },
      {
        "w": "reached",
        "ph": "/riːtʃt/",
        "zh": "到达",
        "pos": "动词"
      },
      {
        "w": "a",
        "ph": "/ə/",
        "zh": "一个",
        "pos": "冠词"
      },
      {
        "w": "gate",
        "ph": "/ɡeɪt/",
        "zh": "登机口",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "was",
      "predicate": "trying",
      "verb": "was",
      "object": "start"
    },
    "explanation": "【句意】在我们到港后，想在货舱里启动他的电锯。\n\n【重点词汇】「was」是、「trying」试图、「to」到、「start」启动、「his」his、「chainsaw」电锯。\n\n【结构提示】本句围绕「was」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s40",
    "start": 259.66,
    "end": 264.7,
    "en": "That for sure was very funny. I hope you enjoyed this video about another Airbus myth.",
    "zh": "那确实很好笑。希望你喜欢这期关于空客另一个传说的视频。",
    "words": [
      {
        "w": "That",
        "ph": "/ðæt/",
        "zh": "那个",
        "pos": "代词"
      },
      {
        "w": "for",
        "ph": "/fɔː/",
        "zh": "为了",
        "pos": "介词"
      },
      {
        "w": "sure",
        "ph": "/ʃʊə/",
        "zh": "确信",
        "pos": "形容词"
      },
      {
        "w": "was",
        "ph": "/wɒz/",
        "zh": "是",
        "pos": "动词"
      },
      {
        "w": "very",
        "ph": "/very/",
        "zh": "very",
        "pos": "名词"
      },
      {
        "w": "funny",
        "ph": "/ˈfʌni/",
        "zh": "好笑的",
        "pos": "形容词"
      },
      {
        "w": "I",
        "ph": "/aɪ/",
        "zh": "我",
        "pos": "代词"
      },
      {
        "w": "hope",
        "ph": "/həʊp/",
        "zh": "希望",
        "pos": "动词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "enjoyed",
        "ph": "/ɪnˈdʒɔɪd/",
        "zh": "喜欢",
        "pos": "动词"
      },
      {
        "w": "this",
        "ph": "/ðɪs/",
        "zh": "这个",
        "pos": "代词"
      },
      {
        "w": "video",
        "ph": "/ˈvɪdiəʊ/",
        "zh": "视频",
        "pos": "名词"
      },
      {
        "w": "about",
        "ph": "/about/",
        "zh": "about",
        "pos": "名词"
      },
      {
        "w": "another",
        "ph": "/əˈnʌðə/",
        "zh": "另一个",
        "pos": "限定词"
      },
      {
        "w": "Airbus",
        "ph": "/ˈeəbʌs/",
        "zh": "空客",
        "pos": "名词"
      },
      {
        "w": "myth",
        "ph": "/mɪθ/",
        "zh": "传说",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "That",
      "predicate": "for",
      "verb": "was",
      "object": "very"
    },
    "explanation": "【句意】那确实很好笑。希望你喜欢这期关于空客另一个传说的视频。\n\n【重点词汇】「That」那个、「for」为了、「sure」确信、「was」是、「very」very、「funny」好笑的。\n\n【结构提示】本句围绕「was」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s41",
    "start": 265.58,
    "end": 270.7,
    "en": "Make sure to subscribe my channel and check out my Instagram account at Captain Joe",
    "zh": "记得订阅我的频道，也欢迎看看我的 Instagram 账号 Captain Joe，",
    "words": [
      {
        "w": "Make",
        "ph": "/meɪk/",
        "zh": " make",
        "pos": "动词"
      },
      {
        "w": "sure",
        "ph": "/ʃʊə/",
        "zh": "确信",
        "pos": "形容词"
      },
      {
        "w": "to",
        "ph": "/tuː/",
        "zh": "到",
        "pos": "介词"
      },
      {
        "w": "subscribe",
        "ph": "/səbˈskraɪb/",
        "zh": "订阅",
        "pos": "动词"
      },
      {
        "w": "my",
        "ph": "/maɪ/",
        "zh": "我的",
        "pos": "代词"
      },
      {
        "w": "channel",
        "ph": "/ˈtʃænl/",
        "zh": "频道",
        "pos": "名词"
      },
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "check",
        "ph": "/tʃek/",
        "zh": "看看",
        "pos": "动词"
      },
      {
        "w": "out",
        "ph": "/aʊt/",
        "zh": "出",
        "pos": "副词"
      },
      {
        "w": "my",
        "ph": "/maɪ/",
        "zh": "我的",
        "pos": "代词"
      },
      {
        "w": "Instagram",
        "ph": "/ˈɪnstəɡræm/",
        "zh": "Instagram",
        "pos": "名词"
      },
      {
        "w": "account",
        "ph": "/əˈkaʊnt/",
        "zh": "账号",
        "pos": "名词"
      },
      {
        "w": "at",
        "ph": "/æt/",
        "zh": "在",
        "pos": "介词"
      },
      {
        "w": "Captain",
        "ph": "/ˈkæptɪn/",
        "zh": "机长",
        "pos": "名词"
      },
      {
        "w": "Joe",
        "ph": "/dʒəʊ/",
        "zh": "乔",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "Make",
      "predicate": "sure",
      "verb": "Make",
      "object": "channel"
    },
    "explanation": "【句意】记得订阅我的频道，也欢迎看看我的 Instagram 账号 Captain Joe，\n\n【重点词汇】「Make」 make、「sure」确信、「to」到、「subscribe」订阅、「my」我的、「channel」频道。\n\n【结构提示】本句围绕「Make」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  },
  {
    "id": "s42",
    "start": 270.7,
    "end": 276.94,
    "en": "and spread the word with your friends. All the best. See you next Thursday, your Captain Joe.",
    "zh": "并分享给朋友。祝一切顺利，下周四见，你们的机长乔。",
    "words": [
      {
        "w": "and",
        "ph": "/ənd/",
        "zh": "和",
        "pos": "连词"
      },
      {
        "w": "spread",
        "ph": "/spred/",
        "zh": "传播",
        "pos": "动词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "word",
        "ph": "/wɜːd/",
        "zh": "消息/话",
        "pos": "名词"
      },
      {
        "w": "with",
        "ph": "/wɪð/",
        "zh": "和/带有",
        "pos": "介词"
      },
      {
        "w": "your",
        "ph": "/jɔː/",
        "zh": "你的",
        "pos": "代词"
      },
      {
        "w": "friends",
        "ph": "/frendz/",
        "zh": "朋友们",
        "pos": "名词"
      },
      {
        "w": "All",
        "ph": "/ɔːl/",
        "zh": "所有",
        "pos": "限定词"
      },
      {
        "w": "the",
        "ph": "/ðə/",
        "zh": "定冠词",
        "pos": "冠词"
      },
      {
        "w": "best",
        "ph": "/best/",
        "zh": "最好的",
        "pos": "形容词"
      },
      {
        "w": "See",
        "ph": "/siː/",
        "zh": "见",
        "pos": "动词"
      },
      {
        "w": "you",
        "ph": "/juː/",
        "zh": "你",
        "pos": "代词"
      },
      {
        "w": "next",
        "ph": "/next/",
        "zh": "next",
        "pos": "名词"
      },
      {
        "w": "Thursday",
        "ph": "/ˈθɜːzdeɪ/",
        "zh": "周四",
        "pos": "名词"
      },
      {
        "w": "your",
        "ph": "/jɔː/",
        "zh": "你的",
        "pos": "代词"
      },
      {
        "w": "Captain",
        "ph": "/ˈkæptɪn/",
        "zh": "机长",
        "pos": "名词"
      },
      {
        "w": "Joe",
        "ph": "/dʒəʊ/",
        "zh": "乔",
        "pos": "名词"
      }
    ],
    "grammar": {
      "subject": "and",
      "predicate": "spread",
      "verb": "spread",
      "object": "word"
    },
    "explanation": "【句意】并分享给朋友。祝一切顺利，下周四见，你们的机长乔。\n\n【重点词汇】「and」和、「spread」传播、「the」定冠词、「word」消息/话、「with」和/带有、「your」你的。\n\n【结构提示】本句围绕「spread」展开，结合上下文理解词义与语气，跟读时注意连读与停顿。"
  }
]

export const REAL_COURSE_META = {
  "title": "【搬运和翻译】空客飞机上的神秘狗叫到底是哪儿来的？ - Captain Joe",
  "bvid": "BV1ox411e7oY",
  "durationSec": 291,
  "duration": "4:51",
  "count": 42
}
