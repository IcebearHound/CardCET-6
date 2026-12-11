/* Curated primary semantic categories. Supplements are used only when a group is short, or for previously learned supplemental words. */
const SEMANTIC_TAGS=[
  {
    "name": "不满与敌意",
    "family": "情绪",
    "keys": [
      "indignation",
      "resentment",
      "frustration",
      "hostility",
      "hostile"
    ]
  },
  {
    "name": "争议与冲突",
    "family": "互动",
    "keys": [
      "dispute",
      "controversial"
    ]
  },
  {
    "name": "协商与共识",
    "family": "互动",
    "keys": [
      "mediate",
      "negotiate",
      "consensus"
    ]
  },
  {
    "name": "犹豫与不情愿",
    "family": "态度",
    "keys": [
      "ambivalent",
      "reluctant"
    ]
  },
  {
    "name": "冷淡与漠不关心",
    "family": "态度",
    "keys": [
      "indifferent"
    ]
  },
  {
    "name": "对未来的态度",
    "family": "态度",
    "keys": [
      "optimistic",
      "pessimistic",
      "promising"
    ]
  },
  {
    "name": "质疑与反对",
    "family": "态度",
    "keys": [
      "skeptical",
      "challenge",
      "dismiss"
    ]
  },
  {
    "name": "偏见与公正",
    "family": "态度",
    "keys": [
      "biased"
    ]
  },
  {
    "name": "认可与赞许",
    "family": "态度",
    "keys": [
      "endorse",
      "advocate",
      "appreciate",
      "acknowledge",
      "praise",
      "commend"
    ]
  },
  {
    "name": "措辞与表达",
    "family": "表达",
    "keys": [
      "eloquent",
      "articulate",
      "phrase"
    ]
  },
  {
    "name": "口述与听写",
    "family": "表达",
    "keys": [
      "dictate",
      "dictation"
    ]
  },
  {
    "name": "解释与解读",
    "family": "表达",
    "keys": [
      "interpret",
      "interpretation"
    ]
  },
  {
    "name": "保持与巩固",
    "family": "变化",
    "keys": [
      "preserve",
      "sustain",
      "reinforce"
    ]
  },
  {
    "name": "促进与改善",
    "family": "变化",
    "keys": [
      "enhance",
      "foster",
      "facilitate"
    ]
  },
  {
    "name": "缓解与减轻",
    "family": "变化",
    "keys": [
      "mitigate",
      "alleviate"
    ]
  },
  {
    "name": "阻碍与抑制",
    "family": "变化",
    "keys": [
      "hamper",
      "inhibit",
      "inhibition"
    ]
  },
  {
    "name": "削弱与损害",
    "family": "变化",
    "keys": [
      "undermine"
    ]
  },
  {
    "name": "恶化与加剧",
    "family": "变化",
    "keys": [
      "exacerbate",
      "escalate"
    ]
  },
  {
    "name": "忽视与遗漏",
    "family": "行为",
    "keys": [
      "neglect"
    ]
  },
  {
    "name": "限制与强制",
    "family": "法律",
    "keys": [
      "impose"
    ]
  },
  {
    "name": "就业与劳动",
    "family": "工作",
    "keys": [
      "automation",
      "wage"
    ]
  },
  {
    "name": "费力与乏味",
    "family": "工作",
    "keys": [
      "tedious",
      "laborious"
    ]
  },
  {
    "name": "投入与努力",
    "family": "工作",
    "keys": [
      "strive",
      "endeavor",
      "dedicate",
      "dedication"
    ]
  },
  {
    "name": "权衡与取舍",
    "family": "决策",
    "keys": [
      "prioritize",
      "outweigh",
      "at the expense of",
      "trade-off",
      "compromise",
      "dilemma"
    ]
  },
  {
    "name": "因果与影响",
    "family": "逻辑",
    "keys": [
      "trigger",
      "contribute",
      "attribute",
      "entail",
      "implication"
    ]
  },
  {
    "name": "表示因果",
    "family": "逻辑",
    "keys": [
      "therefore",
      "so",
      "thus"
    ]
  },
  {
    "name": "表示让步",
    "family": "逻辑",
    "keys": [
      "despite",
      "in spite of"
    ]
  },
  {
    "name": "可行性与实施",
    "family": "决策",
    "keys": [
      "feasible",
      "actionable"
    ]
  },
  {
    "name": "初步与暂定",
    "family": "时间",
    "keys": [
      "tentative",
      "preliminary"
    ]
  },
  {
    "name": "主张与假设",
    "family": "判断",
    "keys": [
      "assertion",
      "assumption",
      "take for granted"
    ]
  },
  {
    "name": "误解与错误观念",
    "family": "判断",
    "keys": [
      "misconception"
    ]
  },
  {
    "name": "识别与辨认",
    "family": "认知",
    "keys": [
      "discern",
      "identify",
      "identity"
    ]
  },
  {
    "name": "掩饰与误导",
    "family": "认知",
    "keys": [
      "belie"
    ]
  },
  {
    "name": "研究与实验",
    "family": "研究",
    "keys": [
      "trial",
      "experiment",
      "isolate",
      "generalize"
    ]
  },
  {
    "name": "证据与可信性",
    "family": "研究",
    "keys": [
      "corroborate",
      "establish",
      "validity",
      "unsubstantiated",
      "credible",
      "warrant"
    ]
  },
  {
    "name": "合理或可信",
    "family": "判断",
    "keys": [
      "rational",
      "justified",
      "plausible"
    ]
  },
  {
    "name": "武断与随意",
    "family": "判断",
    "keys": [
      "arbitrary"
    ]
  },
  {
    "name": "程度与数量",
    "family": "程度",
    "keys": [
      "substantial"
    ]
  },
  {
    "name": "必然与必要",
    "family": "程度",
    "keys": [
      "inevitable"
    ]
  },
  {
    "name": "表明与迹象",
    "family": "研究",
    "keys": [
      "indicative",
      "indicate",
      "indicator",
      "indication"
    ]
  },
  {
    "name": "审问与指控",
    "family": "法律",
    "keys": [
      "interrogate",
      "indict",
      "charge with"
    ]
  },
  {
    "name": "能力与机能",
    "family": "资源",
    "keys": [
      "capability",
      "capacity",
      "faculty"
    ]
  },
  {
    "name": "经验与技能",
    "family": "资源",
    "keys": [
      "experience"
    ]
  },
  {
    "name": "设施与公用事业",
    "family": "资源",
    "keys": [
      "facility",
      "utility"
    ]
  },
  {
    "name": "发起与倡议",
    "family": "时间",
    "keys": [
      "initiative",
      "initiate",
      "initiation"
    ]
  },
  {
    "name": "初始与阶段",
    "family": "时间",
    "keys": [
      "initially",
      "initial",
      "phase"
    ]
  },
  {
    "name": "获取与占有",
    "family": "资源",
    "keys": [
      "acquisition",
      "acquire",
      "acquisitive"
    ]
  },
  {
    "name": "组成与整合",
    "family": "资源",
    "keys": [
      "constitute",
      "integrate"
    ]
  },
  {
    "name": "族群与文化",
    "family": "社会",
    "keys": [
      "ethnic"
    ]
  },
  {
    "name": "伦理与规范",
    "family": "社会",
    "keys": [
      "ethic",
      "ethics"
    ]
  },
  {
    "name": "商业与贸易",
    "family": "商业",
    "keys": [
      "commercial",
      "commerce"
    ]
  },
  {
    "name": "咨询与建议",
    "family": "表达",
    "keys": [
      "consultant",
      "consult"
    ]
  },
  {
    "name": "相关性",
    "family": "逻辑",
    "keys": [
      "relevant",
      "irrelevant"
    ]
  },
  {
    "name": "期限与到期",
    "family": "时间",
    "keys": [
      "due",
      "overdue"
    ]
  },
  {
    "name": "湿气与水分",
    "family": "自然",
    "keys": [
      "dew",
      "humidity"
    ]
  },
  {
    "name": "追踪与路径",
    "family": "行动",
    "keys": [
      "trail"
    ]
  },
  {
    "name": "逐渐减弱",
    "family": "变化",
    "keys": [
      "trail away",
      "trail off"
    ]
  },
  {
    "name": "经济与萧条",
    "family": "商业",
    "keys": [
      "depression",
      "the great depression"
    ]
  },
  {
    "name": "收费与费用",
    "family": "商业",
    "keys": [
      "charge",
      "charge for",
      "free of charge"
    ]
  },
  {
    "name": "职责与管理",
    "family": "工作",
    "keys": [
      "in charge of",
      "in the charge of"
    ]
  },
  {
    "name": "本能与直觉",
    "family": "认知",
    "keys": [
      "instinct",
      "instinctive"
    ]
  },
  {
    "name": "接待与款待",
    "family": "社会",
    "keys": [
      "hospitality"
    ]
  },
  {
    "name": "亲密关系",
    "family": "社会",
    "keys": [
      "intimate"
    ]
  },
  {
    "name": "胆小与怯懦",
    "family": "情绪",
    "keys": [
      "cowardly",
      "coward",
      "cowardice"
    ]
  },
  {
    "name": "羞辱与耻辱",
    "family": "情绪",
    "keys": [
      "humiliation",
      "humiliate"
    ]
  }
];
const SUPPLEMENTAL_WORDS={
  "争议与冲突": [
    [
      "controversy",
      "n.",
      "争议；争论",
      "public controversy",
      "公众争议",
      "",
      "ˈkɑːntrəvɜːrsi"
    ],
    [
      "confrontation",
      "n.",
      "对抗；冲突",
      "avoid confrontation",
      "避免冲突",
      "",
      "ˌkɑːnfrənˈteɪʃən"
    ]
  ],
  "协商与共识": [
    [
      "reconcile",
      "v.",
      "调和；使和解",
      "reconcile differing views",
      "调和不同观点",
      "",
      "ˈrekənsaɪl"
    ]
  ],
  "犹豫与不情愿": [
    [
      "hesitant",
      "adj.",
      "犹豫的",
      "be hesitant to act",
      "犹豫是否行动",
      "",
      "ˈhezɪtənt"
    ],
    [
      "unwilling",
      "adj.",
      "不情愿的",
      "be unwilling to cooperate",
      "不愿合作",
      "",
      "ʌnˈwɪlɪŋ"
    ]
  ],
  "冷淡与漠不关心": [
    [
      "apathetic",
      "adj.",
      "冷漠的；无兴趣的",
      "apathetic voters",
      "冷漠的选民",
      "",
      "ˌæpəˈθetɪk"
    ],
    [
      "unconcerned",
      "adj.",
      "不关心的",
      "unconcerned about risks",
      "不关心风险",
      "",
      "ˌʌnkənˈsɜːrnd"
    ],
    [
      "apathy",
      "n.",
      "冷漠；缺乏兴趣",
      "public apathy",
      "公众冷漠",
      "",
      "ˈæpəθi"
    ]
  ],
  "对未来的态度": [
    [
      "hopeful",
      "adj.",
      "抱有希望的",
      "hopeful about the future",
      "对未来抱有希望",
      "",
      "ˈhoʊpfəl"
    ]
  ],
  "质疑与反对": [
    [
      "oppose",
      "v.",
      "反对",
      "oppose the proposal",
      "反对提议",
      "",
      "əˈpoʊz"
    ]
  ],
  "偏见与公正": [
    [
      "prejudice",
      "n.",
      "偏见",
      "overcome prejudice",
      "克服偏见",
      "",
      "ˈpredʒədɪs"
    ],
    [
      "impartial",
      "adj.",
      "公正的；不偏不倚的",
      "an impartial judge",
      "公正的法官",
      "",
      "ɪmˈpɑːrʃəl"
    ],
    [
      "unbiased",
      "adj.",
      "无偏见的",
      "an unbiased assessment",
      "无偏见的评估",
      "",
      "ʌnˈbaɪəst"
    ]
  ],
  "措辞与表达": [
    [
      "express",
      "v.",
      "表达",
      "express an opinion",
      "表达意见",
      "",
      "ɪkˈspres"
    ]
  ],
  "口述与听写": [
    [
      "transcribe",
      "v.",
      "转录；抄录",
      "transcribe an interview",
      "转录采访",
      "",
      "trænˈskraɪb"
    ],
    [
      "transcript",
      "n.",
      "文字记录；抄本",
      "a transcript of the speech",
      "演讲的文字记录",
      "",
      "ˈtrænskrɪpt"
    ]
  ],
  "解释与解读": [
    [
      "clarify",
      "v.",
      "澄清；解释",
      "clarify the meaning",
      "澄清含义",
      "",
      "ˈklærəfaɪ"
    ],
    [
      "elucidate",
      "v.",
      "阐明；解释",
      "elucidate the concept",
      "阐明概念",
      "",
      "ɪˈluːsɪdeɪt"
    ]
  ],
  "保持与巩固": [
    [
      "maintain",
      "v.",
      "保持；维持",
      "maintain stability",
      "保持稳定",
      "",
      "meɪnˈteɪn"
    ]
  ],
  "促进与改善": [
    [
      "boost",
      "v.",
      "促进；提高",
      "boost productivity",
      "提高生产率",
      "",
      "buːst"
    ]
  ],
  "缓解与减轻": [
    [
      "relieve",
      "v.",
      "缓解；减轻",
      "relieve stress",
      "缓解压力",
      "",
      "rɪˈliːv"
    ],
    [
      "ease",
      "v.",
      "缓和；减轻",
      "ease the burden",
      "减轻负担",
      "",
      "iːz"
    ]
  ],
  "阻碍与抑制": [
    [
      "hinder",
      "v.",
      "阻碍；妨碍",
      "hinder progress",
      "妨碍进展",
      "",
      "ˈhɪndər"
    ]
  ],
  "削弱与损害": [
    [
      "impair",
      "v.",
      "损害；削弱",
      "impair performance",
      "损害表现",
      "",
      "ɪmˈper"
    ],
    [
      "erode",
      "v.",
      "侵蚀；逐渐削弱",
      "erode confidence",
      "削弱信心",
      "",
      "ɪˈroʊd"
    ],
    [
      "weaken",
      "v.",
      "削弱",
      "weaken resistance",
      "削弱抵抗力",
      "",
      "ˈwiːkən"
    ]
  ],
  "恶化与加剧": [
    [
      "deteriorate",
      "v.",
      "恶化；变坏",
      "conditions deteriorate",
      "情况恶化",
      "",
      "dɪˈtɪriəreɪt"
    ],
    [
      "worsen",
      "v.",
      "恶化；加重",
      "worsen the problem",
      "加重问题",
      "",
      "ˈwɜːrsən"
    ]
  ],
  "忽视与遗漏": [
    [
      "overlook",
      "v.",
      "忽视；遗漏",
      "overlook a detail",
      "忽视细节",
      "",
      "ˌoʊvərˈlʊk"
    ],
    [
      "disregard",
      "v.",
      "不顾；忽视",
      "disregard the warning",
      "无视警告",
      "",
      "ˌdɪsrɪˈɡɑːrd"
    ],
    [
      "omit",
      "v.",
      "遗漏；省略",
      "omit information",
      "遗漏信息",
      "",
      "oʊˈmɪt"
    ]
  ],
  "限制与强制": [
    [
      "restrict",
      "v.",
      "限制",
      "restrict access",
      "限制访问",
      "",
      "rɪˈstrɪkt"
    ],
    [
      "constraint",
      "n.",
      "限制；约束",
      "financial constraints",
      "财务限制",
      "",
      "kənˈstreɪnt"
    ],
    [
      "mandatory",
      "adj.",
      "强制的；法定的",
      "mandatory requirements",
      "强制性要求",
      "",
      "ˈmændətɔːri"
    ]
  ],
  "就业与劳动": [
    [
      "employment",
      "n.",
      "就业；雇用",
      "employment opportunities",
      "就业机会",
      "",
      "ɪmˈplɔɪmənt"
    ],
    [
      "workforce",
      "n.",
      "劳动力；员工总数",
      "a skilled workforce",
      "熟练劳动力",
      "",
      "ˈwɜːrkfɔːrs"
    ]
  ],
  "费力与乏味": [
    [
      "strenuous",
      "adj.",
      "费力的；艰苦的",
      "strenuous activity",
      "费力的活动",
      "",
      "ˈstrenjuəs"
    ],
    [
      "monotonous",
      "adj.",
      "单调乏味的",
      "monotonous work",
      "单调的工作",
      "",
      "məˈnɑːtənəs"
    ]
  ],
  "表示因果": [
    [
      "consequently",
      "adv.",
      "因此；结果",
      "consequently, demand fell",
      "因此需求下降",
      "",
      "ˈkɑːnsəkwentli"
    ]
  ],
  "表示让步": [
    [
      "although",
      "conj.",
      "虽然；尽管",
      "although it rained",
      "尽管下雨",
      "",
      "ɔːlˈðoʊ"
    ],
    [
      "nevertheless",
      "adv.",
      "尽管如此；然而",
      "nevertheless, they continued",
      "尽管如此，他们继续了",
      "",
      "ˌnevərðəˈles"
    ]
  ],
  "可行性与实施": [
    [
      "viable",
      "adj.",
      "可行的",
      "a viable solution",
      "可行方案",
      "",
      "ˈvaɪəbəl"
    ],
    [
      "practicable",
      "adj.",
      "可实行的",
      "a practicable plan",
      "可实行的计划",
      "",
      "ˈpræktɪkəbəl"
    ]
  ],
  "初步与暂定": [
    [
      "provisional",
      "adj.",
      "暂定的；临时的",
      "a provisional plan",
      "暂定计划",
      "",
      "prəˈvɪʒənəl"
    ],
    [
      "prospective",
      "adj.",
      "预期的；潜在的",
      "prospective changes",
      "预期的变化",
      "",
      "prəˈspektɪv"
    ]
  ],
  "主张与假设": [
    [
      "hypothesis",
      "n.",
      "假设",
      "test a hypothesis",
      "检验假设",
      "",
      "haɪˈpɑːθəsɪs"
    ]
  ],
  "误解与错误观念": [
    [
      "misunderstanding",
      "n.",
      "误解",
      "clear up a misunderstanding",
      "消除误解",
      "",
      "ˌmɪsʌndərˈstændɪŋ"
    ],
    [
      "fallacy",
      "n.",
      "谬误；错误观念",
      "a logical fallacy",
      "逻辑谬误",
      "",
      "ˈfæləsi"
    ],
    [
      "misinterpret",
      "v.",
      "误解；错误解读",
      "misinterpret the message",
      "误解信息",
      "",
      "ˌmɪsɪnˈtɜːrprɪt"
    ]
  ],
  "识别与辨认": [
    [
      "recognize",
      "v.",
      "识别；辨认",
      "recognize a pattern",
      "识别模式",
      "",
      "ˈrekəɡnaɪz"
    ]
  ],
  "掩饰与误导": [
    [
      "conceal",
      "v.",
      "隐藏；掩盖",
      "conceal the truth",
      "掩盖真相",
      "",
      "kənˈsiːl"
    ],
    [
      "mislead",
      "v.",
      "误导",
      "mislead consumers",
      "误导消费者",
      "",
      "ˌmɪsˈliːd"
    ],
    [
      "disguise",
      "v.",
      "伪装；掩饰",
      "disguise one's intentions",
      "掩饰意图",
      "",
      "dɪsˈɡaɪz"
    ]
  ],
  "合理或可信": [
    [
      "reasonable",
      "adj.",
      "合理的",
      "a reasonable explanation",
      "合理的解释",
      "",
      "ˈriːzənəbəl"
    ]
  ],
  "武断与随意": [
    [
      "random",
      "adj.",
      "随机的；任意的",
      "a random choice",
      "随机选择",
      "",
      "ˈrændəm"
    ],
    [
      "capricious",
      "adj.",
      "反复无常的；任性的",
      "a capricious decision",
      "任性的决定",
      "",
      "kəˈprɪʃəs"
    ],
    [
      "subjective",
      "adj.",
      "主观的",
      "a subjective judgment",
      "主观判断",
      "",
      "səbˈdʒektɪv"
    ]
  ],
  "程度与数量": [
    [
      "considerable",
      "adj.",
      "相当大的；可观的",
      "considerable progress",
      "可观的进展",
      "",
      "kənˈsɪdərəbəl"
    ],
    [
      "significant",
      "adj.",
      "显著的；重要的",
      "a significant increase",
      "显著增长",
      "",
      "sɪɡˈnɪfɪkənt"
    ],
    [
      "extensive",
      "adj.",
      "广泛的；大量的",
      "extensive research",
      "广泛的研究",
      "",
      "ɪkˈstensɪv"
    ]
  ],
  "必然与必要": [
    [
      "unavoidable",
      "adj.",
      "不可避免的",
      "an unavoidable delay",
      "不可避免的延误",
      "",
      "ˌʌnəˈvɔɪdəbəl"
    ],
    [
      "necessary",
      "adj.",
      "必要的",
      "necessary precautions",
      "必要的预防措施",
      "",
      "ˈnesəseri"
    ],
    [
      "indispensable",
      "adj.",
      "不可或缺的",
      "an indispensable resource",
      "不可或缺的资源",
      "",
      "ˌɪndɪˈspensəbəl"
    ]
  ],
  "审问与指控": [
    [
      "prosecute",
      "v.",
      "起诉",
      "prosecute a criminal case",
      "提起刑事公诉",
      "",
      "ˈprɑːsɪkjuːt"
    ]
  ],
  "能力与机能": [
    [
      "competence",
      "n.",
      "能力；胜任力",
      "professional competence",
      "专业能力",
      "",
      "ˈkɑːmpətəns"
    ]
  ],
  "经验与技能": [
    [
      "expertise",
      "n.",
      "专业知识；专长",
      "technical expertise",
      "技术专长",
      "",
      "ˌekspərˈtiːz"
    ],
    [
      "proficiency",
      "n.",
      "熟练；精通",
      "language proficiency",
      "语言熟练度",
      "",
      "prəˈfɪʃənsi"
    ],
    [
      "practical",
      "adj.",
      "实践的；实用的",
      "practical skills",
      "实践技能",
      "",
      "ˈpræktɪkəl"
    ]
  ],
  "设施与公用事业": [
    [
      "infrastructure",
      "n.",
      "基础设施",
      "public infrastructure",
      "公共基础设施",
      "",
      "ˈɪnfrəstrʌktʃər"
    ],
    [
      "amenity",
      "n.",
      "便利设施",
      "local amenities",
      "当地便利设施",
      "",
      "əˈmenəti"
    ]
  ],
  "发起与倡议": [
    [
      "launch",
      "v./n.",
      "发起；启动",
      "launch a campaign",
      "发起活动",
      "",
      "lɔːntʃ"
    ]
  ],
  "初始与阶段": [
    [
      "onset",
      "n.",
      "开始；起始",
      "the onset of winter",
      "冬季开始",
      "",
      "ˈɑːnset"
    ]
  ],
  "获取与占有": [
    [
      "obtain",
      "v.",
      "获得",
      "obtain permission",
      "获得许可",
      "",
      "əbˈteɪn"
    ]
  ],
  "组成与整合": [
    [
      "comprise",
      "v.",
      "包含；由……组成",
      "comprise several parts",
      "包含几个部分",
      "",
      "kəmˈpraɪz"
    ],
    [
      "assemble",
      "v.",
      "组装；集合",
      "assemble components",
      "组装部件",
      "",
      "əˈsembəl"
    ]
  ],
  "族群与文化": [
    [
      "minority",
      "n.",
      "少数群体",
      "ethnic minorities",
      "少数族群",
      "",
      "maɪˈnɔːrəti"
    ],
    [
      "heritage",
      "n.",
      "文化遗产；传统",
      "cultural heritage",
      "文化遗产",
      "",
      "ˈherɪtɪdʒ"
    ],
    [
      "diversity",
      "n.",
      "多样性",
      "cultural diversity",
      "文化多样性",
      "",
      "daɪˈvɜːrsəti"
    ]
  ],
  "伦理与规范": [
    [
      "ethical",
      "adj.",
      "合乎道德的",
      "ethical standards",
      "伦理标准",
      "",
      "ˈeθɪkəl"
    ],
    [
      "integrity",
      "n.",
      "正直；诚信；完整性",
      "academic integrity",
      "学术诚信",
      "",
      "ɪnˈteɡrəti"
    ]
  ],
  "商业与贸易": [
    [
      "transaction",
      "n.",
      "交易；业务",
      "a financial transaction",
      "金融交易",
      "",
      "trænˈzækʃən"
    ],
    [
      "merchant",
      "n.",
      "商人",
      "a local merchant",
      "当地商人",
      "",
      "ˈmɜːrtʃənt"
    ]
  ],
  "咨询与建议": [
    [
      "adviser",
      "n.",
      "顾问",
      "a financial adviser",
      "财务顾问",
      "",
      "ədˈvaɪzər"
    ],
    [
      "recommendation",
      "n.",
      "建议；推荐",
      "make a recommendation",
      "提出建议",
      "",
      "ˌrekəmenˈdeɪʃən"
    ]
  ],
  "相关性": [
    [
      "relevance",
      "n.",
      "相关性；关联",
      "relevance to the topic",
      "与主题的相关性",
      "",
      "ˈreləvəns"
    ],
    [
      "pertinent",
      "adj.",
      "切题的；相关的",
      "pertinent information",
      "相关信息",
      "",
      "ˈpɜːrtɪnənt"
    ]
  ],
  "期限与到期": [
    [
      "deadline",
      "n.",
      "截止期限",
      "meet the deadline",
      "赶上截止日期",
      "",
      "ˈdedlaɪn"
    ],
    [
      "expire",
      "v.",
      "到期；失效",
      "the contract expires",
      "合同到期",
      "",
      "ɪkˈspaɪər"
    ]
  ],
  "湿气与水分": [
    [
      "moisture",
      "n.",
      "水分；湿气",
      "absorb moisture",
      "吸收水分",
      "",
      "ˈmɔɪstʃər"
    ],
    [
      "damp",
      "adj.",
      "潮湿的",
      "a damp climate",
      "潮湿的气候",
      "",
      "dæmp"
    ]
  ],
  "追踪与路径": [
    [
      "trace",
      "v./n.",
      "追踪；查出；痕迹",
      "trace the source",
      "追查来源",
      "",
      "treɪs"
    ],
    [
      "track",
      "v./n.",
      "追踪；轨迹",
      "track the movement",
      "追踪移动",
      "",
      "træk"
    ],
    [
      "route",
      "n.",
      "路线；路径",
      "an alternative route",
      "另一条路线",
      "",
      "ruːt"
    ]
  ],
  "逐渐减弱": [
    [
      "fade",
      "v.",
      "逐渐消失；褪色",
      "the sound faded",
      "声音渐弱",
      "",
      "feɪd"
    ],
    [
      "diminish",
      "v.",
      "减少；减弱",
      "diminish in importance",
      "重要性下降",
      "",
      "dɪˈmɪnɪʃ"
    ]
  ],
  "经济与萧条": [
    [
      "recession",
      "n.",
      "经济衰退",
      "an economic recession",
      "经济衰退",
      "",
      "rɪˈseʃən"
    ],
    [
      "stagnation",
      "n.",
      "停滞；不景气",
      "economic stagnation",
      "经济停滞",
      "",
      "stæɡˈneɪʃən"
    ]
  ],
  "收费与费用": [
    [
      "fee",
      "n.",
      "费用；手续费",
      "pay a registration fee",
      "支付注册费",
      "",
      "fiː"
    ]
  ],
  "职责与管理": [
    [
      "supervise",
      "v.",
      "监督；管理",
      "supervise a project",
      "监督项目",
      "",
      "ˈsuːpərvaɪz"
    ],
    [
      "oversee",
      "v.",
      "监督；监管",
      "oversee daily operations",
      "监管日常运营",
      "",
      "ˌoʊvərˈsiː"
    ]
  ],
  "本能与直觉": [
    [
      "intuition",
      "n.",
      "直觉",
      "rely on intuition",
      "依靠直觉",
      "",
      "ˌɪntuˈɪʃən"
    ],
    [
      "intuitive",
      "adj.",
      "凭直觉的；易于理解的",
      "an intuitive decision",
      "直觉判断",
      "",
      "ɪnˈtuːɪtɪv"
    ]
  ],
  "接待与款待": [
    [
      "reception",
      "n.",
      "接待；欢迎会",
      "a warm reception",
      "热情接待",
      "",
      "rɪˈsepʃən"
    ],
    [
      "host",
      "n./v.",
      "主人；主持；接待",
      "host a conference",
      "主办会议",
      "",
      "hoʊst"
    ],
    [
      "welcome",
      "v./n.",
      "欢迎；迎接",
      "welcome visitors",
      "欢迎访客",
      "",
      "ˈwelkəm"
    ]
  ],
  "亲密关系": [
    [
      "closeness",
      "n.",
      "亲近；亲密",
      "emotional closeness",
      "情感亲近",
      "",
      "ˈkloʊsnəs"
    ],
    [
      "affection",
      "n.",
      "喜爱；感情",
      "show affection",
      "表达喜爱",
      "",
      "əˈfekʃən"
    ],
    [
      "bond",
      "n./v.",
      "联系；纽带",
      "a strong emotional bond",
      "紧密的情感纽带",
      "",
      "bɑːnd"
    ]
  ],
  "胆小与怯懦": [
    [
      "timid",
      "adj.",
      "胆怯的；羞怯的",
      "a timid response",
      "胆怯的反应",
      "",
      "ˈtɪmɪd"
    ]
  ],
  "羞辱与耻辱": [
    [
      "shame",
      "n.",
      "羞耻；耻辱",
      "a sense of shame",
      "羞耻感",
      "",
      "ʃeɪm"
    ],
    [
      "disgrace",
      "n./v.",
      "耻辱；使蒙羞",
      "bring disgrace",
      "带来耻辱",
      "",
      "dɪsˈɡreɪs"
    ]
  ]
};
