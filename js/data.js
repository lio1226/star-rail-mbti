/**
 * 星穹铁道 MBTI 测试数据
 */

// 题目数据：16题，每维度4题
const QUESTIONS = [
  // E/I 维度 (index 0)
  {
    dimension: 0,
    text: "星际列车抵达新星球时，你会：",
    options: [
      { text: "迫不及待下车探索，主动和当地人交流", value: "E" },
      { text: "先静静观察环境，等熟悉后再行动", value: "I" }
    ]
  },
  {
    dimension: 0,
    text: "遇到宇宙级危机时，你的第一反应是：",
    options: [
      { text: "召集所有伙伴，集思广益共渡难关", value: "E" },
      { text: "独自分析局势，先找到突破口再说", value: "I" }
    ]
  },
  {
    dimension: 0,
    text: "一段冒险结束后，你最想做的事是：",
    options: [
      { text: "和伙伴们彻夜长谈，分享各自的经历", value: "E" },
      { text: "找个安静角落，独自回味这段旅程", value: "I" }
    ]
  },
  {
    dimension: 0,
    text: "在列车上度过漫长的星际航行时，你更喜欢：",
    options: [
      { text: "组织聚会游戏，让车厢充满欢笑", value: "E" },
      { text: "沉浸在自己的爱好里，享受独处时光", value: "I" }
    ]
  },
  // S/N 维度 (index 1)
  {
    dimension: 1,
    text: "面对未知的星域，你更相信：",
    options: [
      { text: "探测仪上显示的具体数据和事实", value: "S" },
      { text: "内心深处直觉涌现的可能性", value: "N" }
    ]
  },
  {
    dimension: 1,
    text: "战斗中，你更倾向于：",
    options: [
      { text: "运用反复训练形成的可靠战术", value: "S" },
      { text: "根据现场灵感创造全新策略", value: "N" }
    ]
  },
  {
    dimension: 1,
    text: "你更欣赏的开拓者是：",
    options: [
      { text: "脚踏实地、一步一个脚印的前行者", value: "S" },
      { text: "天马行空、能看到未来方向的远见者", value: "N" }
    ]
  },
  {
    dimension: 1,
    text: "探索遗迹时，你更关注：",
    options: [
      { text: "眼前可见的宝藏和实用资源", value: "S" },
      { text: "古老文明留下的奥秘和象征意义", value: "N" }
    ]
  },
  // T/F 维度 (index 2)
  {
    dimension: 2,
    text: "团队面临艰难抉择时，你会优先考虑：",
    options: [
      { text: "最符合逻辑、效率最高的方案", value: "T" },
      { text: "能让大家都接受、和谐的方案", value: "F" }
    ]
  },
  {
    dimension: 2,
    text: "队友在战斗中犯了错，你会：",
    options: [
      { text: "直接指出问题，避免下次再犯", value: "T" },
      { text: "先关心TA的状况，再委婉提醒", value: "F" }
    ]
  },
  {
    dimension: 2,
    text: "为角色搭配光锥时，你更看重：",
    options: [
      { text: "数值计算后的最优配置", value: "T" },
      { text: "角色与武器之间的故事契合感", value: "F" }
    ]
  },
  {
    dimension: 2,
    text: "你认为自己更像是：",
    options: [
      { text: "理性公正的裁判者", value: "T" },
      { text: "温暖包容的守护者", value: "F" }
    ]
  },
  // J/P 维度 (index 3)
  {
    dimension: 3,
    text: "出发前，你的行李箱状态是：",
    options: [
      { text: "提前列好清单，分门别类打包完毕", value: "J" },
      { text: "临行前随手塞，东西不多找得到就行", value: "P" }
    ]
  },
  {
    dimension: 3,
    text: "面对突发状况，你更喜欢：",
    options: [
      { text: "按预案步骤有序应对", value: "J" },
      { text: "随机应变，享受未知的刺激", value: "P" }
    ]
  },
  {
    dimension: 3,
    text: "对于未来的星际旅程，你希望：",
    options: [
      { text: "有清晰的目标和详细的航线规划", value: "J" },
      { text: "随性漫游，让命运决定下一站", value: "P" }
    ]
  },
  {
    dimension: 3,
    text: "完成任务后，你会：",
    options: [
      { text: "立刻复盘总结，为下一次做准备", value: "J" },
      { text: "先庆祝放松，以后的事以后再说", value: "P" }
    ]
  }
];

// MBTI → 命途映射
const MBTI_TO_PATH = {
  ISTJ: "preservation",
  ISFJ: "abundance",
  INFJ: "harmony",
  INTJ: "erudition",
  ISTP: "hunt",
  ISFP: "nihility",
  INFP: "remembrance",
  INTP: "erudition",
  ESTP: "elation",
  ESFP: "elation",
  ENFP: "trailblaze",
  ENTP: "elation",
  ESTJ: "preservation",
  ESFJ: "harmony",
  ENFJ: "abundance",
  ENTJ: "destruction"
};

// 命途详情
const PATHS = {
  trailblaze: {
    id: "trailblaze",
    name: "开拓",
    nameEn: "Trailblaze",
    symbol: "✦",
    color: "#E8A838",
    gradient: "linear-gradient(135deg, #E8A838 0%, #F59E0B 100%)",
    description: "你拥有开拓之星神阿基维利的灵魂。未知不会令你恐惧，反而点燃你内心深处的渴望。你勇敢地踏上无人涉足的星轨，为后来者开辟道路。在你的字典里，没有'不可能'三个字——只要列车还在前行，你的冒险就永不停歇。",
    characters: ["开拓者（星/穹）", "姬子", "瓦尔特"],
    traits: ["勇敢无畏", "富有远见", "领导力", "冒险精神"]
  },
  erudition: {
    id: "erudition",
    name: "智识",
    nameEn: "Erudition",
    symbol: "◈",
    color: "#4A90D9",
    gradient: "linear-gradient(135deg, #4A90D9 0%, #60A5FA 100%)",
    description: "博识尊的目光穿透星海，而你继承了对真理的执着追求。你相信万物皆有其运行的法则，复杂的宇宙不过是一道等待被解开的方程式。在你的思维宫殿里，逻辑是唯一的君主，而每一次顿悟都是星辰为你闪耀的时刻。",
    characters: ["黑塔", "螺丝咕姆", "阮·梅"],
    traits: ["理性冷静", "求知欲强", "逻辑缜密", "善于分析"]
  },
  harmony: {
    id: "harmony",
    name: "同谐",
    nameEn: "Harmony",
    symbol: "◎",
    color: "#D946A3",
    gradient: "linear-gradient(135deg, #D946A3 0%, #F472B6 100%)",
    description: "家族的歌声穿越星际，而你天生就是那首交响乐的指挥家。你能听见每个人心底不同的音符，并将它们编织成和谐的旋律。在你的世界里，差异不是分裂的理由，而是构成美妙和弦的基础——因为有你，孤星汇聚成璀璨的银河。",
    characters: ["知更鸟", "星期日", "花火"],
    traits: ["善于倾听", "共情力强", "协调组织", "追求和谐"]
  },
  nihility: {
    id: "nihility",
    name: "虚无",
    nameEn: "Nihility",
    symbol: "◐",
    color: "#7C3AED",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)",
    description: "IX的阴影笼罩之处，万物归于沉寂。但你的虚无并非空洞，而是一种深邃的存在方式。你习惯站在人群之外观察世界的本真，不被表象所迷惑。在他人追逐喧嚣时，你却在寂静中听见了宇宙最真实的回响——那是属于你自己的答案。",
    characters: ["黑天鹅", "黄泉", "银狼"],
    traits: ["深邃内敛", "独立思考", "洞察本质", "超脱淡然"]
  },
  preservation: {
    id: "preservation",
    name: "存护",
    nameEn: "Preservation",
    symbol: "◆",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
    description: "克里珀以巨锤筑墙，守护文明免遭毁灭。而你同样拥有这份坚定的守护之心。你相信承诺的分量，愿意为珍视之人撑起一片天空。在这个变幻莫测的宇宙中，你是那道屹立不倒的防线——沉默，却可靠；平凡，却伟大。",
    characters: ["杰帕德", "砂金", "三月七"],
    traits: ["责任心强", "坚定可靠", "守护他人", "重视承诺"]
  },
  remembrance: {
    id: "remembrance",
    name: "记忆",
    nameEn: "Remembrance",
    symbol: "❖",
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)",
    description: "浮黎凝视着宇宙的记忆长河，而你则是那些珍贵片段的收藏者。你敏感而细腻，能将转瞬即逝的感动永远珍藏于心。往事于你并非负担，而是照亮前路的星光。在遗忘比记忆更容易的时代，你选择做一个虔诚的守忆人。",
    characters: ["三月七", "米沙", "黑天鹅"],
    traits: ["细腻敏感", "珍视回忆", "情感丰富", "温柔善良"]
  },
  elation: {
    id: "elation",
    name: "欢愉",
    nameEn: "Elation",
    symbol: "✶",
    color: "#EC4899",
    gradient: "linear-gradient(135deg, #EC4899 0%, #F472B6 100%)",
    description: "啊哈！宇宙就是一场盛大的喜剧，而你是最出色的演员与观众！你用幽默化解尴尬，用创意点亮沉闷，在严肃的星海中掀起欢乐的浪花。生命的真谛不在于终点的答案，而在于旅途中的每一次开怀大笑——这就是你的哲学。",
    characters: ["花火", "桑博", "桂乃芬"],
    traits: ["幽默风趣", "创意无限", "乐观开朗", "享受当下"]
  },
  destruction: {
    id: "destruction",
    name: "毁灭",
    nameEn: "Destruction",
    symbol: "✷",
    color: "#DC2626",
    gradient: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
    description: "纳努克以毁灭为火，焚尽旧世界以迎接新生。而你同样拥有打破桎梏的勇气与力量。你不畏惧冲突，敢于挑战不公与腐朽。在你的眼中，毁灭不是终点，而是重生的必经之路——唯有击碎阻碍，才能让真正的光明照进来。",
    characters: ["刃", "镜流", "黄泉"],
    traits: ["果断坚决", "敢于挑战", "破釜沉舟", "追求变革"]
  },
  hunt: {
    id: "hunt",
    name: "巡猎",
    nameEn: "The Hunt",
    symbol: "➤",
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
    description: "岚的箭矢穿越星系，永不停歇地追逐猎物。而你同样拥有这份可怕的专注与执着。一旦锁定目标，你会排除万难、锲而不舍地向前。外界的干扰无法动摇你的决心，因为你清楚——真正的猎人，永远不会在追逐中迷失方向。",
    characters: ["彦卿", "飞霄", "貊泽"],
    traits: ["目标明确", "专注执着", "行动力强", "锲而不舍"]
  },
  abundance: {
    id: "abundance",
    name: "丰饶",
    nameEn: "Abundance",
    symbol: "❀",
    color: "#84CC16",
    gradient: "linear-gradient(135deg, #84CC16 0%, #A3E635 100%)",
    description: "药师赐予万物生机，而你心中同样流淌着治愈的甘泉。你天生懂得他人的痛苦，并愿意伸出援手。在这个充满创伤的宇宙中，你是那个默默包扎伤口的人。你的善良并非软弱，而是一种选择——选择让这个世界因为你的存在而温暖一点点。",
    characters: ["白露", "藿藿", "灵砂"],
    traits: ["温柔善良", "乐于助人", "治愈他人", "包容宽厚"]
  }
};

// 导出
if (typeof module !== "undefined" && module.exports) {
  module.exports = { QUESTIONS, MBTI_TO_PATH, PATHS };
}
