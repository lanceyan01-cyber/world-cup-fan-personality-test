const typePriority = [
  "NIGHT",
  "EXTRA_TIME",
  "PENALTY",
  "VAR",
  "DUNAI",
  "REVERSE",
  "REFUND",
  "HOT_CLASS",
  "FAKE_CLASS",
  "CHEER",
  "MOM_FAN",
  "KIT_LOOK",
  "COACH",
  "ESSAY",
  "NEXT_CUP",
  "BYE_CRY",
  "UPSET",
  "POST_PRAY",
  "REF_BLACKLIST",
  "PRE_ROAST",
  "MOMENTS",
  "GUESS_HEAD",
  "STAR_STAN",
  "DRAW_MASTER",
  "UNDERDOG",
  "HOME_DREAM",
  "ARCHIVE"
];

const characterAssets = {
  NIGHT: "night.png",
  EXTRA_TIME: "extra-time.png",
  PENALTY: "penalty.png",
  VAR: "var.png",
  DUNAI: "dunai.png",
  REVERSE: "reverse.png",
  REFUND: "refund.png",
  HOT_CLASS: "hot-class.png",
  FAKE_CLASS: "fake-class.png",
  CHEER: "cheer.png",
  MOM_FAN: "mom-fan.png",
  KIT_LOOK: "kit-look.png",
  COACH: "coach.png",
  ESSAY: "essay.png",
  NEXT_CUP: "next-cup.png",
  BYE_CRY: "bye-cry.png",
  UPSET: "upset.png",
  POST_PRAY: "post-pray.png",
  REF_BLACKLIST: "ref-blacklist.png",
  PRE_ROAST: "pre-roast.png",
  MOMENTS: "moments.png",
  GUESS_HEAD: "guess-head.png",
  STAR_STAN: "star-stan.png",
  DRAW_MASTER: "draw-master.png",
  UNDERDOG: "underdog.png",
  HOME_DREAM: "home-dream.png",
  ARCHIVE: "archive.png"
};

const characterImageCache = {};
const rareTypeKey = "ARCHIVE";
const statsStorageKey = "wbti-result-stats-v1";
const coverRankingLimit = 3;
const defaultPopularityCounts = {
  DUNAI: 980,
  POST_PRAY: 860,
  HOT_CLASS: 760,
  REFUND: 690,
  PENALTY: 640,
  CHEER: 610,
  MOMENTS: 580,
  MOM_FAN: 540,
  KIT_LOOK: 520,
  STAR_STAN: 500,
  COACH: 480,
  REVERSE: 450,
  EXTRA_TIME: 430,
  GUESS_HEAD: 410,
  NIGHT: 390,
  BYE_CRY: 360,
  PRE_ROAST: 330,
  FAKE_CLASS: 310,
  HOME_DREAM: 290,
  NEXT_CUP: 260,
  UNDERDOG: 230,
  DRAW_MASTER: 190,
  VAR: 150,
  UPSET: 120,
  REF_BLACKLIST: 90,
  ESSAY: 60,
  ARCHIVE: 18
};
const typeScoreBias = {
  NIGHT: -0.16,
  ESSAY: -0.08,
  REVERSE: -0.06,
  NEXT_CUP: -0.05,
  DRAW_MASTER: -0.05,
  UNDERDOG: 0.34,
  PENALTY: 0.08,
  REF_BLACKLIST: 0.2,
  HOME_DREAM: 0.18,
  POST_PRAY: 0.04,
  UPSET: 0.04
};
const defaultCharacterLayout = { zoom: 1.78, offsetX: 0, offsetY: 38 };
const characterImageLayout = {
  PENALTY: { zoom: 2.05, offsetX: 0, offsetY: 72 },
  VAR: { zoom: 1.95, offsetX: -18, offsetY: 56 },
  REFUND: { zoom: 1.6, offsetX: 6, offsetY: 22 },
  HOT_CLASS: { zoom: 1.95, offsetX: -10, offsetY: 72 },
  FAKE_CLASS: { zoom: 2.0, offsetX: 0, offsetY: 74 },
  MOM_FAN: { zoom: 2.05, offsetX: 0, offsetY: 82 },
  KIT_LOOK: { zoom: 1.7, offsetX: 10, offsetY: 42 },
  COACH: { zoom: 1.86, offsetX: 4, offsetY: 50 },
  BYE_CRY: { zoom: 2.05, offsetX: 0, offsetY: 78 },
  REF_BLACKLIST: { zoom: 1.9, offsetX: 0, offsetY: 54 },
  MOMENTS: { zoom: 1.86, offsetX: -10, offsetY: 50 },
  STAR_STAN: { zoom: 1.95, offsetX: 0, offsetY: 60 },
  HOME_DREAM: { zoom: 1.62, offsetX: 0, offsetY: 18 },
  ARCHIVE: { zoom: 1.88, offsetX: 0, offsetY: 56 }
};

const teamGroups = {
  A组: ["墨西哥", "南非", "韩国", "捷克"],
  B组: ["加拿大", "波黑", "卡塔尔", "瑞士"],
  C组: ["巴西", "摩洛哥", "海地", "苏格兰"],
  D组: ["美国", "巴拉圭", "澳大利亚", "土耳其"],
  E组: ["德国", "库拉索", "科特迪瓦", "厄瓜多尔"],
  F组: ["荷兰", "日本", "瑞典", "突尼斯"],
  G组: ["比利时", "埃及", "伊朗", "新西兰"],
  H组: ["西班牙", "佛得角", "沙特阿拉伯", "乌拉圭"],
  I组: ["法国", "塞内加尔", "伊拉克", "挪威"],
  J组: ["阿根廷", "阿尔及利亚", "奥地利", "约旦"],
  K组: ["葡萄牙", "刚果（金）", "乌兹别克斯坦", "哥伦比亚"],
  L组: ["英格兰", "克罗地亚", "加纳", "巴拿马"]
};

const typeData = {
  NIGHT: {
    name: "熬夜硬撑王",
    code: "NIGHT-Y",
    color: "#496dff",
    line: "凌晨三点不是夜，是你的开球时间。",
    diagnosis: "你对世界杯的尊重，主要体现在不尊重睡眠。别人说早点睡，你说再看一场；别人说上班怎么办，你说人生总要为热爱付出黑眼圈。你不是熬夜，你是在给时差做情绪陪护。",
    moon: "月亮球迷一到凌晨就开机，白天像低电量模式。",
    good: "冰可乐开光、赛前小睡、把闹钟命名为别装死",
    bad: "连看三场还说自己状态很好",
    prop: "coffee"
  },
  EXTRA_TIME: {
    name: "补时续命人",
    code: "90+命",
    color: "#ff6b6b",
    line: "补时补的不是时间，是你的命。",
    diagnosis: "第 90 分钟以后，你的人生会自动进入悬疑片。你嘴上说还有机会，手心已经替主队出汗。补时牌一举，你不是在等终场哨，你是在等命运给个说法。",
    moon: "月亮球迷住在补时宫，心率跟计时牌一起加班。",
    good: "抱枕结界、深呼吸、给补时一点尊重",
    bad: "第 88 分钟提前庆祝或提前认输",
    prop: "clock"
  },
  PENALTY: {
    name: "点球闭眼包",
    code: "PEN-NO",
    color: "#37b6ff",
    line: "点球一来，眼睛自动申请调休。",
    diagnosis: "你对点球大战的理解很朴素：只要我没看见，就不算我参与了这场命运审判。你嘴上说踢就完了，手已经把抱枕捏成门将。你的勇敢不是睁眼看完，而是闭着眼还坚持问一句：进了吗？",
    moon: "月亮球迷点球时自动离线，只剩指缝在值班。",
    good: "指缝偷看、求一个好门将、妈祖保佑位",
    bad: "赛前说点球有什么好怕",
    prop: "hands"
  },
  VAR: {
    name: "假摔影帝",
    code: "ACT-er",
    color: "#20b486",
    line: "别人看对抗，你看表演课结业。",
    diagnosis: "你对球员倒地有一套自己的影视评分标准。谁是真疼，谁是顺势躺平，谁摔出了年终述职的委屈感，你一眼就想开麦。你不是冷血，你只是觉得足球场有时候也像大型演技综艺。",
    moon: "月亮球迷自带弹幕审片室，假动作一来就想打分。",
    good: "演员面具、慢动作吐槽、给真受伤留一点尊重",
    bad: "把所有倒地都当影帝提名",
    prop: "mask"
  },
  DUNAI: {
    name: "毒奶开光师",
    code: "DU-NICE",
    color: "#8ac926",
    line: "你说稳了，主队就开始不稳了。",
    diagnosis: "你拥有一种神秘能力：只要你发出这场稳了，宇宙就开始重新排赛程。你不是故意毒奶，你只是太真诚，真诚到命运都想跟你反着来。建议世界杯期间少说稳赢，多说随缘。",
    moon: "月亮球迷嘴上开光，命盘负责反向执行。",
    good: "闭嘴符、反向祝福、赛前攒人品",
    bad: "发稳了、拿下、这把没问题",
    prop: "crystal"
  },
  REVERSE: {
    name: "反买别墅人",
    code: "FAN-BUY",
    color: "#ff9f1c",
    line: "热门不敢信，冷门像天命。",
    diagnosis: "你看世界杯的方式很朴素：大家越说稳，你越觉得危险。强队在你眼里不是强队，是热搜上的雷区。你不是唱反调，你只是见过太多爆冷，已经把玄学写进底层代码。",
    moon: "月亮球迷落在冷门宫，越离谱越想押一眼。",
    good: "反买小纸条、冷门截图、少看专家预测",
    bad: "听到全网看好就真信了",
    prop: "arrow"
  },
  REFUND: {
    name: "退钱",
    code: "REFUND",
    color: "#ef476f",
    line: "比赛看不顺，第一反应是退钱。",
    diagnosis: "你的情绪售后意识很强。主队丢球，你想退钱；裁判争议，你想退钱；熬夜看了个闷平，你更想退钱。你不是脾气大，你只是把观赛体验当成了付费项目，KPI 没达标就要售后。",
    moon: "月亮球迷自带售后通道，破防时按钮会发光。",
    good: "退钱按钮、找人一起吐槽、赛后吃点好的",
    bad: "带着高期待看一场 0:0",
    prop: "button"
  },
  HOT_CLASS: {
    name: "热搜补课生",
    code: "HOT-CLASS",
    color: "#ff5f68",
    line: "比赛可以没看，热梗必须满分。",
    diagnosis: "你不一定全程看球，但你绝不允许自己错过热搜。别人复盘比赛，你复盘评论区；别人问谁赢了，你先问哪个梗爆了。你是世界杯社交素材的优秀整理员。",
    moon: "月亮球迷住在瓜田，截图速度比反击还快。",
    good: "速成笔记、热搜截图、朋友圈观赛速递",
    bad: "不知道比分就先锐评",
    prop: "phone"
  },
  FAKE_CLASS: {
    name: "伪球迷速成班",
    code: "FAKE-A",
    color: "#52b788",
    line: "临时抱佛脚，发言像懂球十年。",
    diagnosis: "你承认自己不是天天懂球，但你会考前突击。首发名单看两遍，球星外号背三个，朋友圈就能顺利毕业。伪不伪不重要，重要的是你很会进入节日气氛。",
    moon: "月亮球迷擅长临时抱佛脚，考前状态尤其好。",
    good: "小抄、球星速查、少用太专业的词",
    bad: "把科比安排进世界杯首发",
    prop: "book"
  },
  CHEER: {
    name: "氛围组董事长",
    code: "CHEER-MAN",
    color: "#f72585",
    line: "球没进，嗓子先进决赛。",
    diagnosis: "你看球不是坐着看的，是带动全场情绪的。群聊冷了你来热，主队落后你来喊，进球那一秒你像远程冲进球场。没有你，比赛少一层弹幕；有了你，邻居可能多一层困惑。",
    moon: "月亮球迷是声量上升，沉默一秒都算冷场。",
    good: "围巾、喇叭、找同频搭子",
    bad: "凌晨三点开最大音量",
    prop: "megaphone"
  },
  MOM_FAN: {
    name: "主队护崽头",
    code: "GUARD-er",
    color: "#fb8500",
    line: "可以输球，不能让我的崽受委屈。",
    diagnosis: "你支持主队的方式很有保护欲。别人说踢得不好，你说他们已经很累了；别人骂球员，你开始护崽；主队出局，你第一反应不是生气，是心疼。你的滤镜不是一般厚，是加绒款。",
    moon: "月亮球迷护崽属性拉满，谁骂主队谁先别说话。",
    good: "纸巾、同担互救、给球员一点护崽滤镜",
    bad: "和黑粉认真讲道理",
    prop: "heart"
  },
  KIT_LOOK: {
    name: "球衣颜控党",
    code: "KIT-LOOK",
    color: "#8338ec",
    line: "支持谁先不急，球衣好看先加分。",
    diagnosis: "你看球有一套自己的审美赛制：球衣好看加分，队徽高级加分，入场镜头出片加分。你不是不关心胜负，你只是觉得世界杯也是大型视觉系统展。",
    moon: "月亮球迷落在审美宫，配色不行会先扣印象分。",
    good: "配色卡、头像框、赛前出片",
    bad: "为了好看支持三支互为对手的队",
    prop: "shirt"
  },
  COACH: {
    name: "战术嘴替王",
    code: "COACH-MOUTH",
    color: "#118ab2",
    line: "没拿教练证，但嘴上已换人三次。",
    diagnosis: "你看球时很难安静，因为你的脑内一直有战术板。边路为什么不套？中场为什么不压？这个换人是不是晚了？你不是挑剔，你只是觉得自己离教练席差一个工牌。",
    moon: "月亮球迷水星很忙，看到站位问题就想发言。",
    good: "战术板、回放、找能接你话的人",
    bad: "对着电视指挥到嗓子哑",
    prop: "board"
  },
  ESSAY: {
    name: "作家",
    code: "ESSAY-er",
    color: "#2a9d8f",
    line: "终场不是结束，是你开写的开始。",
    diagnosis: "别人看完球准备睡，你的键盘刚刚热身。你会把一次换人、一脚传球、一个背影写成三段起承转合。你不是话多，你只是觉得这么复杂的情绪不能只发一个唉。",
    moon: "月亮球迷住在复盘宫，终场哨就是开题报告。",
    good: "长图、时间轴、赛后冷静十分钟",
    bad: "边哭边写，错别字会很多",
    prop: "keyboard"
  },
  NEXT_CUP: {
    name: "快乐续杯人",
    code: "NEXT-CUP",
    color: "#06d6a0",
    line: "主队回家了，快乐还可以续杯。",
    diagnosis: "你的人生信条是：主队会出局，世界杯还要继续。你不是没感情，你只是恢复力很强。上一秒告别，下一秒研究下一场看谁更有戏。成年人看球，最重要的是不要让快乐断供。",
    moon: "月亮球迷爱意可续杯，信仰会迁徙但热闹不断。",
    good: "第二条围巾、新主队资料、承认自己快乐优先",
    bad: "在老主队粉面前切换太快",
    prop: "cup"
  },
  BYE_CRY: {
    name: "哭包",
    code: "BYE-CRY",
    color: "#6c757d",
    line: "别人看比分，你看诸神黄昏。",
    diagnosis: "你看世界杯自带时代滤镜。一个背影、一场谢幕、一次拥抱，都能把你送进回忆杀。你不是只为输赢哭，你是为那些再也不会重来的青春哭。",
    moon: "月亮球迷眼泪开闸，夕阳镜头一来就破功。",
    good: "纸巾、老照片、允许自己哭三分钟",
    bad: "深夜刷告别混剪",
    prop: "tissue"
  },
  UPSET: {
    name: "爆冷见证人",
    code: "BOOM-er",
    color: "#ffbe0b",
    line: "强队一倒，你的精神先站起来。",
    diagnosis: "你看世界杯最爱的不是顺风局，是全网倒吸一口凉气的那一秒。热门队领先你不一定激动，冷门队一反击你立刻坐直。你不是幸灾乐祸，你只是对剧本过敏，越离谱越有精神。",
    moon: "月亮球迷住在爆冷宫，越没人信越想见证。",
    good: "冷门截图、少看赛前预测、给弱队一点掌声",
    bad: "比赛才 10 分钟就说稳了",
    prop: "spark"
  },
  POST_PRAY: {
    name: "美食家",
    code: "FOOD-ie",
    color: "#ff7b00",
    line: "看赛不重要，重要的是看赛吃什么。",
    diagnosis: "你对世界杯的参与方式很务实：先定宵夜，再定比赛。强强对话可以错过，炸鸡冷了不行；小组赛可以多屏，外卖不能漏单。你不是不爱球，你只是清楚没有食物加持的观赛像没有年终奖的加班。",
    moon: "月亮球迷落在宵夜宫，进球和薯片都要趁热。",
    good: "零食桶、冰饮、半场补货",
    bad: "点了满桌吃的结果上半场 0:0 睡着",
    prop: "snack"
  },
  REF_BLACKLIST: {
    name: "黑哨",
    code: "BLACK-W",
    color: "#d00000",
    line: "哨声一响，你先问这把谁在控场。",
    diagnosis: "你对判罚尺度极其敏感。一次身体接触、一次补时、一个点球，你都能把血压拉满。你不是只会骂裁判，你是在进行民间执法审计，只是审计报告通常以“黑哨吧？”开头。",
    moon: "月亮球迷自带小本本，争议哨一响就开始记仇。",
    good: "冷静三秒、看回放、把黑哨当段子说",
    bad: "边看边把所有哨都算成阴谋",
    prop: "whistle"
  },
  PRE_ROAST: {
    name: "赛前开麦王",
    code: "MIC-UP",
    color: "#9b5de5",
    line: "球还没开，你已经开讲了。",
    diagnosis: "你的世界杯从赛前发布会就开始了。别人等开球，你先点评阵容、球衣、状态和玄学。你不是话多，你是提前进入比赛气氛，而且每一句都带一点「我早就说过」。",
    moon: "月亮球迷麦克风常亮，赛前半小时最有生命力。",
    good: "赛前预测、轻度嘴硬、给自己留台阶",
    bad: "把赛前狠话说成赛后黑历史",
    prop: "mic"
  },
  MOMENTS: {
    name: "朋友圈战报员",
    code: "POST-er",
    color: "#3a86ff",
    line: "比赛还没结束，你的九宫格先发了。",
    diagnosis: "你不是简单看球，你是在给朋友圈做赛事转播。进球要发，争议要发，破防也要发。你的镜头感很强，知道哪一秒适合截图，哪一句适合配文，哪场球适合假装淡定。",
    moon: "月亮球迷负责排版，情绪也要有封面图。",
    good: "截图、短文案、赛后统一发图",
    bad: "五分钟连发八条把朋友刷退赛",
    prop: "camera"
  },
  GUESS_HEAD: {
    name: "赌鬼",
    code: "BET-GO",
    color: "#fb5607",
    line: "你看的不是足球，是输赢和回本。",
    diagnosis: "你对比赛的情感入口很直接：谁赢、赢几个、能不能回本。你不一定有主队，但你一定有算盘。别人讨论传控和青春，你盯着比分像盯绩效表。建议把这份上头只当段子，别真拿钱包做测试题。",
    moon: "月亮球迷喜欢下注式想象，猜错也能嘴硬圆回来。",
    good: "娱乐竞猜、及时收手、把输赢当段子",
    bad: "把玩笑竞猜看成工资 KPI",
    prop: "ticket"
  },
  STAR_STAN: {
    name: "球星代入粉",
    code: "STAR-IN",
    color: "#ff006e",
    line: "他一拿球，你的主角滤镜就开了。",
    diagnosis: "你看球自带主角视角。喜欢的球星一出现，镜头亮度都像提高了两档。别人看战术，你看他的眼神；别人看比分，你看他有没有累。你不是偏心，你只是把世界杯看成群像剧。",
    moon: "月亮球迷自带主角滤镜，球星一抬头就开始脑补。",
    good: "球星特写、同担互救、允许滤镜存在",
    bad: "把所有战术都理解成他一个人的剧情",
    prop: "star"
  },
  DRAW_MASTER: {
    name: "抽签算命师",
    code: "DRAW-ER",
    color: "#7b2cbf",
    line: "分组一出，你已经开始排命盘。",
    diagnosis: "你对抽签、赛程和半区有天然敏感度。谁碰谁，谁避开谁，谁这路看着像天选，谁这组像渡劫，你都能讲得有鼻子有眼。你不是迷信，你只是把赛程表看成大型路线图。",
    moon: "月亮球迷住在签运宫，看到半区图就开始算命。",
    good: "赛程表、半区图、别太相信天选剧本",
    bad: "抽签当天把自己算到睡不着",
    prop: "lottery"
  },
  UNDERDOG: {
    name: "冷门宝藏粉",
    code: "LOW-KEY",
    color: "#06d6a0",
    line: "你不追热门，你追没人注意的光。",
    diagnosis: "你很容易被小球队、小联赛、陌生名字打动。别人问你为什么支持，你说不清，但就是觉得他们该被看见。你看世界杯不只看冠军，也看那些努力把世界吓一跳的人。",
    moon: "月亮球迷偏爱小透明，越低调越想护。",
    good: "给冷门队鼓掌、收藏陌生球星、少被热门带跑",
    bad: "为了冷门感故意不承认强队好看",
    prop: "flag"
  },
  HOME_DREAM: {
    name: "主场幻觉人",
    code: "HOME-TV",
    color: "#00b4d8",
    line: "人在沙发，魂在看台。",
    diagnosis: "你有很强的代入能力。电视机一开，你就像坐进了主场看台：会跟着唱、跟着骂、跟着挥手，甚至觉得自己的坐姿会影响比赛。你不是戏多，你是把客厅临时改造成了主场。",
    moon: "月亮球迷自带看台滤镜，沙发也能踢出主场感。",
    good: "应援歌、围巾、固定幸运座位",
    bad: "逼全家按你的玄学坐位表坐",
    prop: "stadium"
  },
  ARCHIVE: {
    name: "赛事收藏家",
    code: "SAVE-er",
    color: "#577590",
    line: "你看完一场，就想给它建档。",
    diagnosis: "你的世界杯不是看完就算，而是要收藏、归档、标注。进球集锦、赛程表、球员数据、经典镜头，你都想存起来。别人追热闹，你建资料库，四年后还能把名场面翻出来继续讲。",
    moon: "月亮球迷有归档洁癖，精彩瞬间必须存档。",
    good: "收藏夹、时间轴、赛后资料整理",
    bad: "比赛还没结束就忙着建文件夹",
    prop: "archive"
  }
};

const typeCopyOverrides = {
  NIGHT: {
    name: "凌晨硬撑王",
    line: "凌晨三点不叫晚，叫你刚上线。",
    diagnosis: "你嘴上说看完这场就睡，身体已经熟练切到夜班模式。第二天眼睛像没加载完，但一到开球又自动复活。你不是自律差，你是把世界杯当成临时工位，主打一个用黑眼圈交社保。",
    moon: "月亮球迷一到深夜就精神，白天负责装作没事。",
    good: "提前补觉、冰可乐、别在凌晨做人生决定",
    bad: "连熬三晚还说自己只是有点困"
  },
  EXTRA_TIME: {
    name: "补时续命人",
    line: "90 分钟结束？你的人生才刚加班。",
    diagnosis: "你最怕终场哨，也最爱补时牌。别人看的是几分钟，你看的是命运还愿不愿意再给一次机会。你不是真的乐观，你只是不到最后一秒不肯下班，像极了被项目追着跑的打工人。",
    moon: "月亮球迷住在补时里，心率跟计时牌一起加班。",
    good: "深呼吸、抱枕、给奇迹留半口气",
    bad: "第 88 分钟提前庆祝"
  },
  PENALTY: {
    name: "点球闭眼包",
    line: "点球一来，你的眼睛自动请假。",
    diagnosis: "你不是胆小，你只是太懂点球大战的杀伤力。你会闭眼、捂脸、指缝偷看，还要假装自己很淡定。你的身体已经替你承认了：这不是体育项目，这是大型心脏质检。",
    moon: "月亮球迷点球时自动掉线，只剩指缝还在营业。",
    good: "指缝偷看、求个好门将、妈祖保佑位",
    bad: "赛前嘴硬说点球有什么好怕"
  },
  VAR: {
    name: "假摔影帝",
    line: "别人看对抗，你看演员的诞生。",
    diagnosis: "你对倒地动作有一套民间奥斯卡标准。谁是真疼，谁是顺势躺平，谁摔出了年终述职的委屈，你都能一眼看出戏。你不是没有同理心，你只是对表演痕迹过敏。",
    moon: "月亮球迷自带审片室，慢镜头一放就想打分。",
    good: "慢放回看、少开地图炮、给真受伤一点空间",
    bad: "把所有倒地都判成影帝提名"
  },
  DUNAI: {
    name: "毒奶开光师",
    line: "你说稳了，宇宙就开始反向施工。",
    diagnosis: "你的真诚很危险。你一说拿下，主队就像听见了什么禁忌词；你一发稳赢，命运立刻打开恶作剧模式。你不是坏，你只是嘴上自带反向 buff，适合少说话，多点头。",
    moon: "月亮球迷嘴上开光，命盘负责反向执行。",
    good: "闭嘴符、反向祝福、把稳了咽回去",
    bad: "开场十分钟发拿下"
  },
  REVERSE: {
    name: "冷门反买人",
    line: "全网越看好，你越觉得要出事。",
    diagnosis: "你对热门有天然不信任。大家越说稳，你越想翻赛程、看赔率、找玄学。你不是杠精，你只是见过太多强队翻车，已经把‘别太早开香槟’刻进 DNA。",
    moon: "月亮球迷落在冷门宫，离谱反而让你安心。",
    good: "冷门截图、反买小纸条、别把直觉当工资",
    bad: "为了反而反，最后自己也晕"
  },
  REFUND: {
    name: "退钱",
    line: "比赛不顺，售后通道立刻打开。",
    diagnosis: "你的观赛体验很讲消费者权益。主队丢球想退钱，裁判乱吹想退钱，熬夜看了个闷平更想退钱。你不是脾气差，你只是把情绪当付费服务，没达到预期就要一个说法。",
    moon: "月亮球迷自带售后按钮，破防时会发光。",
    good: "退钱按钮、赛后吃点好的、找人一起骂两句",
    bad: "带着冠军预期看小组赛 0:0"
  },
  HOT_CLASS: {
    name: "热搜补课生",
    line: "比赛可以漏看，热梗不能漏学。",
    diagnosis: "你不一定知道谁进球，但你一定知道谁上热搜。别人复盘战术，你复盘评论区；别人问比分，你先问哪个梗爆了。你不是不懂球，你是把世界杯当大型社交课堂，缺课可以，缺梗不行。",
    moon: "月亮球迷住在瓜田，截图速度比反击还快。",
    good: "热搜截图、赛后速成、少装全程都看了",
    bad: "不知道比分就开麦锐评"
  },
  FAKE_CLASS: {
    name: "伪懂球上岗",
    line: "临时抱佛脚，也能装出十年球龄。",
    diagnosis: "你承认自己不是资深球迷，但你很会临场补课。首发看两眼，外号记三个，群里就能顺利上岗。你不是骗子，你是节日型学习选手，懂一点就敢说，错了也能笑着撤回。",
    moon: "月亮球迷擅长考前突击，越临时越有生命力。",
    good: "小抄、少用专业词、不会就问",
    bad: "把篮球名宿塞进世界杯首发"
  },
  CHEER: {
    name: "喇叭氛围组",
    line: "球没进，嗓子先进决赛。",
    diagnosis: "你看球自带扩音器。冷场你受不了，落后你更要喊，进球那一秒你像远程冲进球场。你不是吵，你是在给比赛补声浪，只是邻居可能不太理解你的职业精神。",
    moon: "月亮球迷声量上升，沉默一秒都算事故。",
    good: "围巾、喇叭、找同频搭子",
    bad: "凌晨三点把家里喊成看台"
  },
  MOM_FAN: {
    name: "铁柱",
    line: "你不是普通粉，你是铁杆本杆。",
    diagnosis: "你对主队的支持像门柱一样硬。别人说踢得差，你说他们只是今天风水没站对；别人骂球员，你立刻进入护队模式。你不是盲目，你是太铁，铁到球门柱看了都想叫你一声同事。",
    moon: "月亮球迷护崽属性拉满，谁骂主队谁先禁言。",
    good: "纸巾、同担互救、给自己留点理智",
    bad: "和黑粉认真讲道理"
  },
  KIT_LOOK: {
    name: "球衣颜控党",
    line: "信仰先放放，配色先审审。",
    diagnosis: "你看世界杯很有审美主见。球衣好看加分，入场镜头出片加分，队徽高级感也要加分。你不是不关心输赢，你只是觉得体育赛事也应该尊重视觉系统。",
    moon: "月亮球迷落在审美宫，配色不好先扣印象分。",
    good: "配色卡、赛前出片、承认自己看脸",
    bad: "为了球衣同时爱上三支对手队"
  },
  COACH: {
    name: "战术嘴替",
    line: "没坐教练席，但嘴已经换人三次。",
    diagnosis: "你看球很难安静，因为脑内一直有战术板。边路为什么不套？中场为什么不压？这个换人是不是晚了？你不是挑刺，你只是离教练席差一个工牌和一点现实允许。",
    moon: "月亮球迷水星很忙，看到站位就想发言。",
    good: "回放、战术板、找能接话的人",
    bad: "对电视指挥到自己嗓子哑"
  },
  ESSAY: {
    name: "作家",
    line: "终场哨一响，你的键盘开题。",
    diagnosis: "别人看完准备睡，你开始写命题作文。一脚传球、一个背影、一次换人，都能被你写成三段起承转合。你不是话多，你只是觉得这么复杂的情绪，发一个‘唉’太亏。",
    moon: "月亮球迷住在复盘宫，终场哨就是开题报告。",
    good: "长图、时间轴、先冷静十分钟",
    bad: "边哭边写，错别字像越位"
  },
  NEXT_CUP: {
    name: "快乐续杯人",
    line: "主队下班了，快乐还没下班。",
    diagnosis: "你恢复力很强。上一秒主队出局，下一秒已经研究下一场谁更有戏。你不是没感情，你是知道人生苦短，世界杯不能只剩眼泪。快乐断供这件事，你不批准。",
    moon: "月亮球迷爱意可续杯，信仰会迁徙但热闹不断。",
    good: "新主队资料、第二条围巾、承认快乐优先",
    bad: "在老主队粉面前切换太快"
  },
  BYE_CRY: {
    name: "告别哭包",
    line: "别人看比分，你看诸神黄昏。",
    diagnosis: "你看世界杯自带回忆杀滤镜。一个背影、一场谢幕、一次拥抱，都能把你送进青春片片尾。你不是矫情，你只是太清楚，有些人下一届可能就不在画面里了。",
    moon: "月亮球迷眼泪开闸，夕阳镜头一来就破功。",
    good: "纸巾、老照片、允许自己哭三分钟",
    bad: "深夜刷告别混剪"
  },
  UPSET: {
    name: "爆冷见证人",
    line: "强队一倒，你的精神先站起来。",
    diagnosis: "你最爱的不是顺风局，是全网倒吸一口凉气的那一秒。冷门队一反击，你人立刻坐直，像听见生活还有另一种剧本。你不是幸灾乐祸，你只是对模板化胜利过敏。",
    moon: "月亮球迷住在爆冷宫，越没人信越想见证。",
    good: "冷门截图、给弱队掌声、少看赛前预测",
    bad: "比赛才十分钟就宣布奇迹"
  },
  POST_PRAY: {
    name: "宵夜美食家",
    line: "看赛重要，但吃什么更重要。",
    diagnosis: "你对世界杯的参与很务实：先定宵夜，再定比赛。强强对话可以慢慢看，炸鸡凉了就是事故。你不是不爱球，你只是明白没有食物加持的观赛，像没有年终奖的加班。",
    moon: "月亮球迷落在宵夜宫，进球和薯片都要趁热。",
    good: "零食桶、冰饮、半场补货",
    bad: "点满一桌结果上半场睡着"
  },
  REF_BLACKLIST: {
    name: "丧彪",
    line: "哨声一响，你的嘴先上场。",
    diagnosis: "你对判罚尺度极其敏感。一次身体接触、一次补时、一个点球，都能让你把血压拉满。你不是只会骂裁判，你是在进行民间执法审计，只是审计报告通常从一句脏话开始。裁判最懂几何，因为他总能找到一个离谱角度。",
    moon: "月亮球迷自带小本本，争议哨一响就开始记仇。",
    good: "冷静三秒、看回放、把黑哨当段子说",
    bad: "把所有哨都算成阴谋"
  },
  PRE_ROAST: {
    name: "鸭王",
    line: "球还没开，你的嘴已经硬到越位。",
    diagnosis: "你的世界杯从赛前发布会就开始了。别人等开球，你先点评阵容、球衣、状态和玄学。你不是话多，你是提前进入剧情；鸭子嘴硬，你比鸭子还敬业，赛前狠话说完，赛后还能硬着头皮找补。",
    moon: "月亮球迷麦克风常亮，赛前半小时最有生命力。",
    good: "轻度嘴硬、赛前预测、给自己留台阶",
    bad: "把赛前狠话说成赛后黑历史"
  },
  MOMENTS: {
    name: "朋友圈战报员",
    line: "比赛还没结束，你的九宫格先动了。",
    diagnosis: "你不是简单看球，你是在给朋友圈做赛事转播。进球要发，争议要发，破防也要发。你知道哪一秒适合截图，哪一句适合配文，哪场球适合假装淡定。",
    moon: "月亮球迷负责排版，情绪也要有封面图。",
    good: "截图、短文案、赛后统一发图",
    bad: "五分钟连发八条把朋友刷退赛"
  },
  GUESS_HEAD: {
    name: "赌鬼",
    line: "你看的不是足球，是输赢和回本。",
    diagnosis: "你对比赛的入口很直接：谁赢、赢几个、能不能回本。你不一定有主队，但你一定有算盘。别人聊传控和青春，你盯着比分像盯绩效表。段子可以上头，钱包别跟着上头。",
    moon: "月亮球迷喜欢下注式想象，猜错也能嘴硬圆回来。",
    good: "娱乐竞猜、及时收手、把输赢当段子",
    bad: "把玩笑竞猜看成工资 KPI"
  },
  STAR_STAN: {
    name: "巨星滤镜党",
    line: "他一拿球，你的世界自动打光。",
    diagnosis: "你看球自带主角视角。喜欢的球星一出现，画面亮度都像提高两档。别人看战术，你看他的眼神；别人看比分，你看他累不累。你不是偏心，你只是把世界杯看成群像剧，而他刚好是你心里的主演。",
    moon: "月亮球迷自带主角滤镜，球星一抬头就开始脑补。",
    good: "球星特写、同担互救、允许滤镜存在",
    bad: "把所有战术都理解成他的个人剧情"
  },
  DRAW_MASTER: {
    name: "抽签算命师",
    line: "分组一出，你已经开始排命盘。",
    diagnosis: "你对抽签、赛程和半区有天然敏感度。谁碰谁，谁避开谁，谁像天选，谁像渡劫，你都能讲得有鼻子有眼。你不是迷信，你只是把赛程表看成大型路线图。",
    moon: "月亮球迷住在签运宫，看到半区图就开始算命。",
    good: "赛程表、半区图、别太相信天选剧本",
    bad: "抽签当天把自己算到睡不着"
  },
  UNDERDOG: {
    name: "冷门宝藏粉",
    line: "你不追热门，你追没人注意的光。",
    diagnosis: "你很容易被小球队、陌生名字、低调故事打动。别人问你为什么支持，你说不清，但就是觉得他们该被看见。你看世界杯不只看冠军，也看那些努力把世界吓一跳的人。",
    moon: "月亮球迷偏爱小透明，越低调越想护。",
    good: "给冷门队鼓掌、收藏陌生球星、少被热门带跑",
    bad: "为了冷门感故意不承认强队好看"
  },
  HOME_DREAM: {
    name: "客厅主场人",
    line: "人在沙发，魂在看台。",
    diagnosis: "电视一开，你就像坐进了主场看台。会跟着唱、跟着骂、跟着挥手，甚至觉得自己的坐姿会影响比赛。你不是戏多，你是把客厅临时改造成了主场。",
    moon: "月亮球迷自带看台滤镜，沙发也能踢出主场感。",
    good: "应援歌、围巾、固定幸运座位",
    bad: "逼全家按你的玄学坐位表坐"
  },
  ARCHIVE: {
    name: "赛事收藏家",
    line: "你看完一场，就想给它建档。",
    diagnosis: "你的世界杯不是看完就算，而是要收藏、归档、标注。进球集锦、赛程表、经典镜头，你都想存起来。别人追热闹，你建资料库，四年后还能把名场面翻出来继续讲。",
    moon: "月亮球迷有归档洁癖，精彩瞬间必须存档。",
    good: "收藏夹、时间轴、赛后资料整理",
    bad: "比赛还没结束就忙着建文件夹"
  }
};

Object.entries(typeCopyOverrides).forEach(([key, copy]) => Object.assign(typeData[key], copy));

const typePosterDiagnosisOverrides = {
  NIGHT: "你不是熬夜，你是把世界杯开成夜宵店：球一滚，困意打烊。别人等进球，你等天亮顺便假装自己没事。",
  EXTRA_TIME: "你不是拖延，你是人生自带补时牌：不到 90+ 不进主题。越接近结束，你越像突然通电。",
  PENALTY: "你不是胆小，你是点球省电模式：眼睛关机，指缝开高清。嘴上不看，身体诚实得像慢镜头。",
  VAR: "你不是挑刺，你是人形慢镜头：假动作刚起，你已排好演员表。谁摔得太用力，你心里有评分表。",
  DUNAI: "你不是乌鸦嘴，你是反向开光售票员：一句稳了，全场坐稳。你越真诚，命运越想给你整点反转。",
  REVERSE: "你不是叛逆，你是热门降温器：大家越上头，你越想开窗。全网说稳，你先给冷门留个座。",
  REFUND: "你不是难伺候，你是情绪售后部：丢球要说法，闷平想开发票。看球也要讲体验，不能白白破防。",
  HOT_CLASS: "你不是没看球，你是热梗旁听生：进球可补，梗不能挂科。比赛可以错过，朋友圈考点不能漏。",
  FAKE_CLASS: "你不是伪球迷，你是临时工牌很闪：现学现卖也能上岗。知识可能刚下载，但气势已经满格。",
  CHEER: "你不是嗓门大，你是气氛发电站：球没进，分贝先破门。只要你在，冷场很难活过上半场。",
  MOM_FAN: "你不是护短，你是主队保险杠：踢歪也先帮它扶正。别人讲道理，你先讲感情。",
  KIT_LOOK: "你不是只看脸，你是球衣质检员：配色顺眼，信仰自动充值。世界杯在你这里先过视觉初筛。",
  COACH: "你不是话多，你是沙发教练已上岗：遥控器一拿，战术板开机。电视听不见，但你说得很认真。",
  ESSAY: "你不是事后诸葛，你是终场作家：哨声一响，键盘热身。别人睡觉，你给这场比赛写后记。",
  NEXT_CUP: "你不是变心快，你是快乐续杯机：主队下班，情绪换场。悲伤是真的，下一场也是真的。",
  BYE_CRY: "你不是爱哭，你是告别感应灯：背影一来，眼眶自动亮。比分会忘，退场镜头会留下。",
  UPSET: "你不是爱看热闹，你是冷门开瓶器：强队一倒，你精神开盖。越没人信，你越觉得今晚有戏。",
  POST_PRAY: "你不是嘴馋，你是宵夜战术家：前锋射门，你负责补血。没有零食的比赛，在你这儿不算完整直播。",
  REF_BLACKLIST: "你不是暴躁，你是公平报警器：哨声一歪，嘴先拉响。裁判有哨，你有意见，大家都有设备。",
  PRE_ROAST: "你不是嘴硬，你是赛前麦克风试音：球没开，梗先开。你负责把场子预热到别人不好意思沉默。",
  MOMENTS: "你不是刷屏，你是朋友圈导播：进球有镜头，破防有排版。比赛还没结束，你的九宫格已经开工。",
  GUESS_HEAD: "你不是上头，你是比分算盘成精：球滚一圈，心里结一次账。别人看传球，你看概率在走位。",
  STAR_STAN: "你不是追星，你是主角光源管理员：他一拿球，全场自动柔光。普通镜头到你这里都像高光回放。",
  DRAW_MASTER: "你不是迷信，你是赛程导航：分组一出，脑内地图开始报路况。谁绕开谁，你比抽签球还忙。",
  UNDERDOG: "你不是冷门体质，你是小透明发现机：别人没看见，你先点灯。低调队一发力，你像早就入股。",
  HOME_DREAM: "你不是宅，你是客厅主场运营：沙发一坐，看台开张。遥控器在手，仪式感就地开赛。",
  ARCHIVE: "你不是爱存图，你是名场面户口本：精彩一出现，立刻落户。别人看完就睡，你负责给回忆办证。"
};

Object.entries(typePosterDiagnosisOverrides).forEach(([key, shortDiagnosis]) => {
  typeData[key].shortDiagnosis = shortDiagnosis;
});

const typeShareOverrides = {
  NIGHT: "我测出来是「凌晨硬撑王」NIGHT-Y。我的世界杯技能是夜间续航，越晚越能等到名场面。",
  EXTRA_TIME: "我测出来是「补时续命人」90+命。不到最后一秒不下班，人生也要有绝杀感。",
  PENALTY: "我测出来是「点球闭眼包」PEN-NO。关键时刻紧张归紧张，真心一点不缺席。",
  VAR: "我测出来是「假摔影帝」ACT-er。细节雷达在线，连倒地角度都能看出戏。",
  DUNAI: "我测出来是「毒奶开光师」DU-NICE。话不说太满，幸运才有地方落脚。",
  REVERSE: "我测出来是「反买别墅人」FAN-BUY。大家都往一边走时，我负责发现另一条小路。",
  REFUND: "我测出来是「退钱」REFUND。观赛体验官上线，不满意也能吐槽得很有层次。",
  HOT_CLASS: "我测出来是「热搜补课生」HOT-CLASS。比赛和热梗我都要跟上，朋友圈素材不允许断更。",
  FAKE_CLASS: "我测出来是「伪懂球上岗」FAKE-A。现学现卖也很可爱，主打一个参与感满分。",
  CHEER: "我测出来是「喇叭氛围组」CHEER-MAN。只要我在，冷场就别想进小组赛。",
  MOM_FAN: "我测出来是「铁柱」GUARD-er。主队踢得再摇晃，我也先把信念扶稳。",
  KIT_LOOK: "我测出来是「球衣颜控党」KIT-LOOK。先被配色打动，再慢慢补上信仰。",
  COACH: "我测出来是「战术嘴替」COACH-MOUTH。我的嘴离教练席很近，建议虽然到不了场但很真诚。",
  ESSAY: "我测出来是「作家」ESSAY-er。终场不是结束，是我开始整理感受。",
  NEXT_CUP: "我测出来是「快乐续杯人」NEXT-CUP。主队可以休息，快乐还要继续换场。",
  BYE_CRY: "我测出来是「哭包」BYE-CRY。能被告别打动的人，看球也看得很认真。",
  UPSET: "我测出来是「爆冷见证人」BOOM-er。冷门一来，我就知道今晚值得熬。",
  POST_PRAY: "我测出来是「宵夜美食家」FOOD-ie。我的世界杯标配：比赛要精彩，吃的也要到位。",
  REF_BLACKLIST: "我测出来是「丧彪」BLACK-W。公平感太灵，关键哨声一响我就自动上线。",
  PRE_ROAST: "我测出来是「鸭王」MIC-UP。赛前嘴硬但有分寸，开麦主要负责把气氛热起来。",
  MOMENTS: "我测出来是「朋友圈战报员」POST-er。比赛还没结束，我已经把情绪排好版。",
  GUESS_HEAD: "我测出来是「赌鬼」BET-GO。胜负雷达在线，今晚主打理性上头。",
  STAR_STAN: "我测出来是「巨星滤镜党」STAR-IN。有人一拿球，我的世界就自动打光。",
  DRAW_MASTER: "我测出来是「抽签算命师」DRAW-ER。我很会看路线图，分组一出脑内自动模拟赛程。",
  UNDERDOG: "我测出来是「冷门宝藏粉」LOW-KEY。越没人看好，我越想给它留一盏灯。",
  HOME_DREAM: "我测出来是「客厅主场人」HOME-TV。人在沙发，仪式感一点不输看台。",
  ARCHIVE: "我测出来是「赛事收藏家」SAVE-er。每个名场面都值得被我好好存档。"
};

Object.entries(typeShareOverrides).forEach(([key, shareText]) => {
  typeData[key].shareText = shareText;
});

const questions = [
  {
    kicker: "开赛前 30 分钟",
    text: "比赛还没开始，你已经在？",
    options: [
      ["A", "调直播、摆零食、固定座位，像准备开坛。", ["NIGHT", "HOME_DREAM", "POST_PRAY"]],
      ["B", "翻首发名单，先装作自己一直很懂。", ["COACH", "ESSAY", "FAKE_CLASS"]],
      ["C", "刷热搜补课，今晚不能当信息差本人。", ["HOT_CLASS", "FAKE_CLASS", "MOMENTS"]]
    ]
  },
  {
    kicker: "朋友问你站哪队",
    text: "你第一反应是？",
    options: [
      ["A", "主队就是主队，踢成啥样我都先护一下。", ["MOM_FAN", "BYE_CRY", "HOME_DREAM"]],
      ["B", "先别站太死，我看状态，也看一点玄学。", ["COACH", "ESSAY", "DRAW_MASTER"]],
      ["C", "球衣好看先加分，信仰后面可以补票。", ["KIT_LOOK", "NEXT_CUP", "STAR_STAN"]]
    ]
  },
  {
    kicker: "第 89 分钟",
    text: "主队落后一球，你会？",
    options: [
      ["A", "立刻站起来，仿佛我站了球队就懂事。", ["EXTRA_TIME", "CHEER", "HOME_DREAM"]],
      ["B", "嘴里碎碎念：还有时间，别急，别急啊。", ["COACH", "ESSAY", "DUNAI"]],
      ["C", "冲进评论区，看大家有没有一起发疯。", ["HOT_CLASS", "REFUND", "MOMENTS"]]
    ]
  },
  {
    kicker: "球员一倒地",
    text: "你脑内弹幕是？",
    options: [
      ["A", "这段表演有点满，建议直接进组。", ["VAR", "PRE_ROAST", "MOMENTS"]],
      ["B", "等下，这哨是不是有点味儿了。", ["REF_BLACKLIST", "COACH", "REFUND"]],
      ["C", "截图！这表情包不存就是我的损失。", ["MOMENTS", "HOT_CLASS", "VAR"]]
    ]
  },
  {
    kicker: "点球大战",
    text: "镜头切到罚球点，你会？",
    options: [
      ["A", "闭眼，但指缝偷偷加班。", ["PENALTY", "BYE_CRY", "DUNAI"]],
      ["B", "嘴上冷静，心里已经复盘三套方案。", ["COACH", "ESSAY", "EXTRA_TIME"]],
      ["C", "先咬口零食，命运来了也不能空腹。", ["POST_PRAY", "DUNAI", "NIGHT"]]
    ]
  },
  {
    kicker: "你判断谁能走远",
    text: "最离谱但真实的依据是？",
    options: [
      ["A", "球衣顺眼，入场精神面貌也挺有冠军相。", ["KIT_LOOK", "DUNAI", "STAR_STAN"]],
      ["B", "嘴上随缘，手机里已经存了三张半区图。", ["ESSAY", "ARCHIVE", "DRAW_MASTER"]],
      ["C", "越热门越害怕，世界杯专治全网稳了。", ["REVERSE", "UPSET", "UNDERDOG"]]
    ]
  },
  {
    kicker: "主队被淘汰",
    text: "你最像哪种状态？",
    options: [
      ["A", "发小作文，写到最后把自己写哭。", ["BYE_CRY", "MOM_FAN", "ESSAY"]],
      ["B", "嘴上说算了，脑子循环刚才那一脚。", ["ESSAY", "COACH", "ARCHIVE"]],
      ["C", "哭完换场，快乐不能跟着主队一起下班。", ["NEXT_CUP", "KIT_LOOK", "STAR_STAN"]]
    ]
  },
  {
    kicker: "群聊定位",
    text: "世界杯群里你负责？",
    options: [
      ["A", "把群聊吵热，冷场一秒都算工伤。", ["CHEER", "HOME_DREAM", "MOMENTS"]],
      ["B", "有人骂偏了，我忍不住出来纠正。", ["COACH", "REF_BLACKLIST", "PRE_ROAST"]],
      ["C", "发梗图、发热搜、发一句谁懂啊。", ["HOT_CLASS", "MOMENTS", "FAKE_CLASS"]]
    ]
  },
  {
    kicker: "决赛夜",
    text: "终场后你会？",
    options: [
      ["A", "颁奖都看完，像在等青春返场。", ["NIGHT", "BYE_CRY", "ARCHIVE"]],
      ["B", "先存素材，明天班味上来前再复盘。", ["ESSAY", "ARCHIVE", "COACH"]],
      ["C", "必须发图，不发像这晚白熬。", ["KIT_LOOK", "MOMENTS", "STAR_STAN"]]
    ]
  },
  {
    kicker: "抽签那天",
    text: "分组一出来，你会？",
    options: [
      ["A", "立刻看半区，像在给命运排班。", ["DRAW_MASTER", "DUNAI", "ARCHIVE"]],
      ["B", "签不好也嘴硬：问题不大，能踢。", ["MOM_FAN", "EXTRA_TIME", "DUNAI"]],
      ["C", "等别人总结，转发时装作早就懂。", ["HOT_CLASS", "FAKE_CLASS", "MOMENTS"]]
    ]
  },
  {
    kicker: "冷门队领先",
    text: "全网都在震惊，你会？",
    options: [
      ["A", "立刻坐直：这瓜不对，这球我要认真看。", ["UPSET", "UNDERDOG", "REVERSE"]],
      ["B", "提醒大家别急，但自己已经有点不稳。", ["COACH", "ARCHIVE", "ESSAY"]],
      ["C", "先截图，冷门热闹错过要等四年。", ["MOMENTS", "HOT_CLASS", "UPSET"]]
    ]
  },
  {
    kicker: "中场休息",
    text: "你最先处理什么？",
    options: [
      ["A", "外卖到哪了？球能等，炸鸡不能凉。", ["POST_PRAY", "HOT_CLASS", "NIGHT"]],
      ["B", "刚才那脚太难评，我还得唠两句。", ["COACH", "ESSAY", "PRE_ROAST"]],
      ["C", "发半场小结，像刚开完情绪周会。", ["MOMENTS", "PRE_ROAST", "HOT_CLASS"]]
    ]
  },
  {
    kicker: "裁判尺度怪怪的",
    text: "你会怎么活下来？",
    options: [
      ["A", "小本本打开，这哨我先记仇。", ["REF_BLACKLIST", "PRE_ROAST", "REFUND"]],
      ["B", "劝自己冷静，但嘴角已经在抽搐。", ["ESSAY", "ARCHIVE", "COACH"]],
      ["C", "群聊开麦，不说两句今晚睡不着。", ["PRE_ROAST", "REF_BLACKLIST", "CHEER"]]
    ]
  },
  {
    kicker: "赛前发布会",
    text: "你最容易被什么勾住？",
    options: [
      ["A", "先锐评两句，球没开，嘴已经热身。", ["PRE_ROAST", "COACH", "REF_BLACKLIST"]],
      ["B", "记关键词，等赛后补一句我早说。", ["ESSAY", "ARCHIVE", "DRAW_MASTER"]],
      ["C", "看球星状态，滤镜先偷偷开半档。", ["STAR_STAN", "MOM_FAN", "KIT_LOOK"]]
    ]
  },
  {
    kicker: "朋友让你猜比分",
    text: "你怎么装得很有把握？",
    options: [
      ["A", "直接报一个，气势像在给钱包画饼。", ["GUESS_HEAD", "PRE_ROAST", "REVERSE"]],
      ["B", "看两眼资料，再假装只是随口一说。", ["COACH", "ESSAY", "ARCHIVE"]],
      ["C", "反着来，热门太热我怕烫嘴。", ["REVERSE", "UPSET", "DRAW_MASTER"]]
    ]
  },
  {
    kicker: "喜欢的球星拿球",
    text: "你会？",
    options: [
      ["A", "全世界安静，我的滤镜要启动了。", ["STAR_STAN", "BYE_CRY", "MOM_FAN"]],
      ["B", "别硬来，旁边有人没有，急死我了。", ["COACH", "ESSAY", "EXTRA_TIME"]],
      ["C", "先截一张，帅不帅不重要，氛围到了。", ["MOMENTS", "KIT_LOOK", "STAR_STAN"]]
    ]
  },
  {
    kicker: "小球队踢得很好",
    text: "你会怎么评价？",
    options: [
      ["A", "这就是世界杯，谁还不是来掀桌子的。", ["UNDERDOG", "UPSET", "REVERSE"]],
      ["B", "别说，还真不是乱踢，有点东西。", ["COACH", "ESSAY", "ARCHIVE"]],
      ["C", "我先入股，火了别说我是后来的。", ["NEXT_CUP", "UNDERDOG", "STAR_STAN"]]
    ]
  },
  {
    kicker: "人在客厅看球",
    text: "你最容易做什么怪事？",
    options: [
      ["A", "固定座位不能换，玄学这块我很认真。", ["HOME_DREAM", "DUNAI", "MOM_FAN"]],
      ["B", "喊得像在看台，实际只是客厅一角。", ["CHEER", "HOME_DREAM", "EXTRA_TIME"]],
      ["C", "边看边存图，客厅也要有点产出。", ["MOMENTS", "ARCHIVE", "HOT_CLASS"]]
    ]
  },
  {
    kicker: "赛后第一小时",
    text: "你的精神工位在哪？",
    options: [
      ["A", "截图、名场面、评论都存好，给情绪建档。", ["ARCHIVE", "ESSAY", "MOMENTS"]],
      ["B", "写朋友圈战报：我来过，我疯过。", ["MOMENTS", "HOT_CLASS", "KIT_LOOK"]],
      ["C", "复盘赛前嘴硬记录，尴尬但不删。", ["PRE_ROAST", "GUESS_HEAD", "REFUND"]]
    ]
  },
  {
    kicker: "有人说你伪球迷",
    text: "你怎么优雅接招？",
    options: [
      ["A", "伪怎么了，我主打临场学习能力。", ["FAKE_CLASS", "HOT_CLASS", "MOMENTS"]],
      ["B", "先别急，我也能讲两句，不保证全对。", ["COACH", "ESSAY", "FAKE_CLASS"]],
      ["C", "我看的是气氛，又不是来考证上岗。", ["CHEER", "HOME_DREAM", "NEXT_CUP"]]
    ]
  },
  {
    kicker: "主队先进球",
    text: "你的第一反应是？",
    options: [
      ["A", "先别奶，嘴闭上，真的。", ["DUNAI", "EXTRA_TIME", "MOM_FAN"]],
      ["B", "站起来吼，整栋楼都该参与一下。", ["CHEER", "HOME_DREAM", "MOMENTS"]],
      ["C", "先别太开心，快乐太早会被命运退货。", ["REF_BLACKLIST", "EXTRA_TIME", "PENALTY"]]
    ]
  },
  {
    kicker: "主队被扳平",
    text: "你的精神状态？",
    options: [
      ["A", "嘴上没事，心里已经按下退钱。", ["REFUND", "EXTRA_TIME", "REF_BLACKLIST"]],
      ["B", "刚才谁没跟上？我需要一个说法。", ["COACH", "ESSAY", "REF_BLACKLIST"]],
      ["C", "立刻发：熟悉的味道，熟悉的破防。", ["MOMENTS", "PRE_ROAST", "BYE_CRY"]]
    ]
  },
  {
    kicker: "朋友圈有人提前开香槟",
    text: "你会？",
    options: [
      ["A", "默默截图，等会儿可能就是呈堂证供。", ["MOMENTS", "ARCHIVE", "PRE_ROAST"]],
      ["B", "劝他删掉，这种嘴真的容易出事。", ["DUNAI", "EXTRA_TIME", "PENALTY"]],
      ["C", "我不劝，我等命运自己出手。", ["UPSET", "REVERSE", "REF_BLACKLIST"]]
    ]
  },
  {
    kicker: "小组赛多场同时开",
    text: "你怎么选？",
    options: [
      ["A", "看影响出线的那场，像在给 48 队排班。", ["ARCHIVE", "COACH", "DRAW_MASTER"]],
      ["B", "看最容易爆冷的那场，刺激优先。", ["UPSET", "UNDERDOG", "REVERSE"]],
      ["C", "热搜吵哪场我去哪场，跟着活人走。", ["HOT_CLASS", "MOMENTS", "FAKE_CLASS"]]
    ]
  },
  {
    kicker: "球衣发布",
    text: "你嘴上不说，其实在看？",
    options: [
      ["A", "配色顺不顺眼，决定我愿不愿意多看两眼。", ["KIT_LOOK", "MOMENTS", "STAR_STAN"]],
      ["B", "这套有没有冠军相，玄学先审一遍。", ["DUNAI", "DRAW_MASTER", "KIT_LOOK"]],
      ["C", "人穿得好不好看，决定滤镜开几档。", ["STAR_STAN", "KIT_LOOK", "MOM_FAN"]]
    ]
  },
  {
    kicker: "半场休息",
    text: "你一般会去哪儿？",
    options: [
      ["A", "给朋友讲哪里不对，虽然朋友可能没问。", ["COACH", "PRE_ROAST", "ESSAY"]],
      ["B", "刷评论区，确认破防点是不是全国统一。", ["HOT_CLASS", "REFUND", "MOMENTS"]],
      ["C", "补零食、补水、补电量，下半场继续上岗。", ["POST_PRAY", "NIGHT", "HOME_DREAM"]]
    ]
  },
  {
    kicker: "世界杯结束后",
    text: "你最可能留下什么？",
    options: [
      ["A", "一堆收藏夹和名场面，四年后继续破防。", ["ARCHIVE", "BYE_CRY", "ESSAY"]],
      ["B", "几张结果图，还有一些活人感发疯记录。", ["MOMENTS", "KIT_LOOK", "HOT_CLASS"]],
      ["C", "新的期待、新的滤镜、新的快乐续杯。", ["NEXT_CUP", "STAR_STAN", "UNDERDOG"]]
    ]
  }
];

const dimensionConfigs = {
  ritual: "仪式感",
  breakdown: "破防速度",
  mouth: "嘴替浓度",
  social: "社交发疯",
  mystic: "玄学浓度",
  aesthetic: "审美滤镜",
  archive: "复盘归档",
  underdog: "冷门雷达",
  money: "输赢账本",
  snack: "吃喝优先",
  loyalty: "主队执念",
  performer: "表演识别",
  control: "控场欲",
  recovery: "快乐续杯",
  star: "球星滤镜"
};

const questionDimensions = [
  ["ritual", [3, 2, 1]],
  ["loyalty", [3, 2, 1]],
  ["breakdown", [3, 2, 2]],
  ["performer", [3, 2, 1]],
  ["breakdown", [3, 2, 1]],
  ["mystic", [2, 1, 3]],
  ["recovery", [1, 2, 3]],
  ["social", [3, 2, 3]],
  ["archive", [2, 3, 2]],
  ["mystic", [3, 2, 1]],
  ["underdog", [3, 2, 2]],
  ["snack", [3, 2, 2]],
  ["mouth", [2, 1, 3]],
  ["mouth", [3, 2, 1]],
  ["money", [3, 2, 1]],
  ["star", [3, 2, 2]],
  ["underdog", [3, 2, 3]],
  ["ritual", [3, 3, 2]],
  ["archive", [3, 2, 1]],
  ["social", [2, 2, 3]],
  ["mystic", [3, 2, 2]],
  ["breakdown", [3, 2, 3]],
  ["mystic", [2, 3, 1]],
  ["control", [3, 2, 1]],
  ["aesthetic", [3, 2, 3]],
  ["mouth", [3, 2, 1]],
  ["recovery", [1, 2, 3]]
];

const typeDimensionProfiles = {
  NIGHT: [["ritual", 3], ["breakdown", 2]],
  EXTRA_TIME: [["breakdown", 3], ["ritual", 2]],
  PENALTY: [["breakdown", 3], ["mystic", 3]],
  VAR: [["performer", 3], ["mouth", 2]],
  DUNAI: [["mystic", 3], ["mouth", 2]],
  REVERSE: [["underdog", 3], ["mystic", 3]],
  REFUND: [["breakdown", 3], ["money", 2], ["mouth", 2]],
  HOT_CLASS: [["social", 3], ["mouth", 2]],
  FAKE_CLASS: [["social", 2], ["archive", 1], ["performer", 2]],
  CHEER: [["social", 3], ["ritual", 2]],
  MOM_FAN: [["loyalty", 3], ["breakdown", 2]],
  KIT_LOOK: [["aesthetic", 3], ["star", 2]],
  COACH: [["control", 3], ["mouth", 3]],
  ESSAY: [["archive", 3], ["mouth", 2]],
  NEXT_CUP: [["recovery", 3], ["aesthetic", 2]],
  BYE_CRY: [["breakdown", 3], ["loyalty", 3]],
  UPSET: [["underdog", 3], ["social", 2]],
  POST_PRAY: [["snack", 3], ["ritual", 2]],
  REF_BLACKLIST: [["mouth", 3], ["control", 2], ["performer", 2]],
  PRE_ROAST: [["mouth", 3], ["social", 2]],
  MOMENTS: [["social", 3], ["archive", 2], ["aesthetic", 2]],
  GUESS_HEAD: [["money", 3], ["mystic", 2]],
  STAR_STAN: [["star", 3], ["aesthetic", 2]],
  DRAW_MASTER: [["mystic", 3], ["control", 2], ["archive", 2]],
  UNDERDOG: [["underdog", 3], ["loyalty", 2]],
  HOME_DREAM: [["ritual", 3], ["social", 2]],
  ARCHIVE: [["archive", 3], ["control", 2]]
};

const zodiacRanges = [
  ["水瓶", 1, 20], ["双鱼", 2, 19], ["白羊", 3, 21], ["金牛", 4, 20],
  ["双子", 5, 21], ["巨蟹", 6, 22], ["狮子", 7, 23], ["处女", 8, 23],
  ["天秤", 9, 23], ["天蝎", 10, 24], ["射手", 11, 23], ["摩羯", 12, 22]
];

const zodiacElement = {
  白羊: "fire",
  狮子: "fire",
  射手: "fire",
  金牛: "earth",
  处女: "earth",
  摩羯: "earth",
  双子: "air",
  天秤: "air",
  水瓶: "air",
  巨蟹: "water",
  天蝎: "water",
  双鱼: "water"
};

const elementCopy = {
  fire: "太阳星座负责喊冲，月亮球迷负责破防。你不是情绪不稳定，你只是比赛一开，血条自动切成加时赛模式。",
  earth: "太阳星座看起来很稳，实际已经在心里建了三张表。你不是不玄学，你只是会把玄学也做成 Excel。",
  air: "太阳星座负责输出，月亮球迷负责截图。你看的是比赛，也是实时社交素材库。",
  water: "太阳星座说随便看看，月亮球迷已经和主队命运共同体。你不是玻璃心，你是把每一次射门都当剧情线。"
};

const elementShortCopy = {
  fire: "先冲再说，越到淘汰赛越上头。",
  earth: "嘴上稳住，心里已经排好表格。",
  air: "输出很快，截图和嘴替都在线。",
  water: "表面随缘，内心早就命运共同体。"
};

const zodiacTypeBoosts = {
  白羊: ["CHEER", "UPSET", "PRE_ROAST"],
  金牛: ["POST_PRAY", "ARCHIVE", "KIT_LOOK"],
  双子: ["HOT_CLASS", "MOMENTS", "FAKE_CLASS"],
  巨蟹: ["MOM_FAN", "BYE_CRY", "PENALTY"],
  狮子: ["STAR_STAN", "CHEER", "KIT_LOOK"],
  处女: ["COACH", "ESSAY", "ARCHIVE"],
  天秤: ["KIT_LOOK", "NEXT_CUP", "MOMENTS"],
  天蝎: ["REF_BLACKLIST", "REVERSE", "DUNAI"],
  射手: ["NEXT_CUP", "UNDERDOG", "UPSET"],
  摩羯: ["ARCHIVE", "COACH", "GUESS_HEAD"],
  水瓶: ["VAR", "UNDERDOG", "DRAW_MASTER"],
  双鱼: ["BYE_CRY", "PENALTY", "POST_PRAY"]
};

const nicknameLetterTypes = {
  A: "ARCHIVE",
  B: "BYE_CRY",
  C: "CHEER",
  D: "DUNAI",
  E: "ESSAY",
  F: "FAKE_CLASS",
  G: "GUESS_HEAD",
  H: "HOME_DREAM",
  I: "STAR_STAN",
  J: "KIT_LOOK",
  K: "HOT_CLASS",
  L: "UNDERDOG",
  M: "MOM_FAN",
  N: "NIGHT",
  O: "EXTRA_TIME",
  P: "PENALTY",
  Q: "REFUND",
  R: "REVERSE",
  S: "STAR_STAN",
  T: "PRE_ROAST",
  U: "UPSET",
  V: "VAR",
  W: "REF_BLACKLIST",
  X: "DRAW_MASTER",
  Y: "NEXT_CUP",
  Z: "POST_PRAY",
  0: "GUESS_HEAD",
  1: "NIGHT",
  2: "EXTRA_TIME",
  3: "HOT_CLASS",
  4: "ARCHIVE",
  5: "REFUND",
  6: "DUNAI",
  7: "REF_BLACKLIST",
  8: "REVERSE",
  9: "MOMENTS"
};

const guardians = [
  "幸运围巾",
  "闭嘴符",
  "抱枕结界",
  "冰可乐开光",
  "退钱按钮",
  "锦鲤截图",
  "妈祖保佑位",
  "反买小纸条"
];

const astroAxes = ["太阳火力", "月亮破防", "水星嘴替", "金星审美", "火星上头", "木星玄学"];

const astroAxisDisplay = {
  太阳火力: "开冲值",
  月亮破防: "破防值",
  水星嘴替: "嘴替值",
  金星审美: "颜控值",
  火星上头: "上头值",
  木星玄学: "玄学值"
};

const astroAxisTopTips = {
  太阳火力: "你不是来看比赛的，你是来给全桌人按开机键的",
  月亮破防: "你不是玻璃心，你只是把每个镜头都看成连续剧",
  水星嘴替: "你不是话多，你是把大家不敢说的弹幕外放了",
  金星审美: "你不是颜控，你是连队徽边角都要审一下版式",
  火星上头: "你不是冲动，你是比赛刚开就进入淘汰赛模式",
  木星玄学: "你不是迷信，你是给不确定的人生找个幸运座位"
};

const astroAxisLowTips = {
  太阳火力: "今天启动偏慢，但慢热的人通常比较耐看",
  月亮破防: "今天情绪防线比较厚，不太会被一句话踢进看台",
  水星嘴替: "今天嘴替下班早，少说两句反而更像高手",
  金星审美: "今天审美雷达休假，舒服比出片更重要",
  火星上头: "今天火气不容易爆，适合把冲动存成战术暂停",
  木星玄学: "今天少算一点也没事，生活不是每次都要抽签"
};

const astroAxisSubTips = {
  太阳火力: "你负责把局面点亮，冷场遇到你算工伤",
  月亮破防: "你负责把比赛看出感情线，连换人都像剧情转折",
  水星嘴替: "你负责把赛后群聊续命，沉默在你这里没有编制",
  金星审美: "你负责发现好看的瞬间，输赢之外也要有截图价值",
  火星上头: "你负责把平局看成悬疑片，心跳很会自我加班",
  木星玄学: "你负责给命运留一张椅子，随缘但不完全随便"
};

const typeAxisBoosts = {
  NIGHT: ["火星上头", "月亮破防"],
  EXTRA_TIME: ["月亮破防", "火星上头"],
  PENALTY: ["月亮破防", "木星玄学"],
  VAR: ["水星嘴替", "金星审美"],
  DUNAI: ["木星玄学", "水星嘴替"],
  REVERSE: ["木星玄学", "火星上头"],
  REFUND: ["火星上头", "月亮破防"],
  HOT_CLASS: ["水星嘴替", "太阳火力"],
  FAKE_CLASS: ["水星嘴替", "金星审美"],
  CHEER: ["太阳火力", "火星上头"],
  MOM_FAN: ["月亮破防", "金星审美"],
  KIT_LOOK: ["金星审美", "太阳火力"],
  COACH: ["水星嘴替", "火星上头"],
  ESSAY: ["水星嘴替", "月亮破防"],
  NEXT_CUP: ["木星玄学", "金星审美"],
  BYE_CRY: ["月亮破防", "金星审美"],
  UPSET: ["火星上头", "木星玄学"],
  POST_PRAY: ["金星审美", "太阳火力"],
  REF_BLACKLIST: ["火星上头", "水星嘴替"],
  PRE_ROAST: ["水星嘴替", "太阳火力"],
  MOMENTS: ["水星嘴替", "金星审美"],
  GUESS_HEAD: ["木星玄学", "火星上头"],
  STAR_STAN: ["金星审美", "月亮破防"],
  DRAW_MASTER: ["木星玄学", "水星嘴替"],
  UNDERDOG: ["月亮破防", "太阳火力"],
  HOME_DREAM: ["太阳火力", "火星上头"],
  ARCHIVE: ["水星嘴替", "太阳火力"]
};

const elementAxisBoosts = {
  fire: ["火星上头", "太阳火力"],
  earth: ["水星嘴替", "太阳火力"],
  air: ["水星嘴替", "金星审美"],
  water: ["月亮破防", "木星玄学"]
};

const birthMonthAxisBoosts = {
  1: ["木星玄学", "水星嘴替"],
  2: ["月亮破防", "金星审美"],
  3: ["太阳火力", "火星上头"],
  4: ["金星审美", "木星玄学"],
  5: ["水星嘴替", "太阳火力"],
  6: ["月亮破防", "水星嘴替"],
  7: ["太阳火力", "金星审美"],
  8: ["水星嘴替", "火星上头"],
  9: ["木星玄学", "太阳火力"],
  10: ["火星上头", "月亮破防"],
  11: ["木星玄学", "金星审美"],
  12: ["月亮破防", "木星玄学"]
};

const axisGoodLuck = {
  太阳火力: ["先做最容易赢的一件事", "把重要话放在白天说", "出门见光十分钟"],
  月亮破防: ["多喝水，少自证", "给情绪留个暂停键", "把难听话先存草稿"],
  水星嘴替: ["先整理一句重点", "少解释，多截图", "开口前数到三"],
  金星审美: ["穿舒服一点", "把桌面收出一块空地", "给自己留一点好看"],
  火星上头: ["先走两步再回复", "把火气用在正事上", "做决定前吃点东西"],
  木星玄学: ["带上护身小物", "给计划留备选项", "今天信直觉但别梭哈"]
};

const axisBadLuck = {
  太阳火力: ["空腹硬冲", "刚起床就放狠话", "把小事升级成决赛"],
  月亮破防: ["深夜翻旧账", "边委屈边打长文", "拿沉默当判罚"],
  水星嘴替: ["话说得太绝", "在群里连发八条", "把玩笑讲成审判"],
  金星审美: ["为了好看委屈自己", "临出门改三套方案", "把别人审成产品图"],
  火星上头: ["上头秒回", "一急就拍桌", "把路过的人也当对手"],
  木星玄学: ["立 flag", "把巧合当圣旨", "用玄学代替睡觉"]
};

const loadingLines = [
  "假摔影帝正在检查你的嘴硬程度……",
  "正在把你的发疯方式压成雷达图……",
  "妈祖保佑位正在排队领号……",
  "命定主队正在抽签，不许偷看……"
];

const state = {
  profile: {
    nickname: "",
    gender: "",
    month: 1,
    day: 1,
    year: ""
  },
  current: 0,
  answers: Array(questions.length).fill(null),
  result: null,
  resultRecorded: false
};

const screens = {
  start: document.querySelector("#startScreen"),
  profile: document.querySelector("#profileScreen"),
  quiz: document.querySelector("#quizScreen"),
  loading: document.querySelector("#loadingScreen"),
  result: document.querySelector("#resultScreen")
};

const monthSelect = document.querySelector("#birthMonth");
const daySelect = document.querySelector("#birthDay");
const yearSelect = document.querySelector("#birthYear");
const genderSelect = document.querySelector("#genderSelect");
const questionKicker = document.querySelector("#questionKicker");
const questionText = document.querySelector("#questionText");
const optionList = document.querySelector("#optionList");
const quizStepLabel = document.querySelector("#quizStepLabel");
const quizClock = document.querySelector("#quizClock");
const quizProgress = document.querySelector("#quizProgress");
const loadingLine = document.querySelector("#loadingLine");
const resultCodeMini = document.querySelector("#resultCodeMini");
const resultName = document.querySelector("#resultName");
const resultDiagnosis = document.querySelector("#resultDiagnosis");
const astroChart = document.querySelector("#astroChart");
const astroList = document.querySelector("#astroList");
const goodLuck = document.querySelector("#goodLuck");
const badLuck = document.querySelector("#badLuck");
const posterCanvas = document.querySelector("#posterCanvas");
const statsSummary = document.querySelector("#statsSummary");
const statsList = document.querySelector("#statsList");
const coverRankingTotal = document.querySelector("#coverRankingTotal");
const coverTopRanks = document.querySelector("#coverTopRanks");
const coverRareRanks = document.querySelector("#coverRareRanks");

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
}

function populateDates() {
  for (let month = 1; month <= 12; month += 1) {
    const option = document.createElement("option");
    option.value = String(month);
    option.textContent = `${month} 月`;
    monthSelect.appendChild(option);
  }
  monthSelect.value = "6";
  updateDays();
  daySelect.value = "2";
}

function populateYears() {
  yearSelect.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.textContent = "请选择出生年份";
  yearSelect.appendChild(placeholder);
  for (let year = 2026; year >= 1950; year -= 1) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = `${year} 年`;
    yearSelect.appendChild(option);
  }
}

function getAllTeams() {
  return Object.values(teamGroups).flat();
}

function getAssignedTeam(profile) {
  const teams = getAllTeams();
  const raw = `${profile.nickname || "世界杯路人"}|${profile.year || ""}|${profile.month || ""}|${profile.day || ""}`;
  let hash = 2166136261;
  [...raw].forEach((char) => {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  });
  return teams[Math.abs(hash) % teams.length];
}

function updateDays() {
  const month = Number(monthSelect.value || 1);
  const maxDay = new Date(2026, month, 0).getDate();
  const oldDay = Number(daySelect.value || 1);
  daySelect.innerHTML = "";
  for (let day = 1; day <= maxDay; day += 1) {
    const option = document.createElement("option");
    option.value = String(day);
    option.textContent = `${day} 日`;
    daySelect.appendChild(option);
  }
  daySelect.value = String(Math.min(oldDay, maxDay));
}

function getZodiac(month, day) {
  let sign = "摩羯";
  zodiacRanges.forEach(([name, startMonth, startDay]) => {
    if (month > startMonth || (month === startMonth && day >= startDay)) {
      sign = name;
    }
  });
  return sign;
}

function getGuardian(day) {
  return guardians[(day - 1) % guardians.length];
}

function getGenderSkin(profile) {
  if (profile.gender === "男") return "短发围巾版";
  if (profile.gender === "女") return "中性球迷版";
  if (profile.gender === "随机皮肤") {
    const skins = ["短发围巾版", "中性球迷版", "低电量熬夜版", "护崽围巾版"];
    return skins[(profile.month + profile.day) % skins.length];
  }
  return "中性球迷版";
}

function renderQuestion() {
  const question = questions[state.current];
  quizStepLabel.textContent = `第 ${state.current + 1} / ${questions.length} 题`;
  quizClock.textContent = `${String(Math.round(((state.current + 1) / questions.length) * 90)).padStart(2, "0")}'`;
  quizProgress.style.width = `${((state.current + 1) / questions.length) * 100}%`;
  questionKicker.textContent = question.kicker;
  questionText.textContent = question.text;
  optionList.innerHTML = "";

  question.options.forEach(([label, text], index) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.innerHTML = `<span class="option-mark">${label}</span><span class="option-text">${text}</span>`;
    button.addEventListener("click", () => selectOption(index));
    optionList.appendChild(button);
  });
}

function selectOption(index) {
  state.answers[state.current] = index;
  if (state.current < questions.length - 1) {
    state.current += 1;
    renderQuestion();
    return;
  }
  beginResult();
}

function calculateScores() {
  const scores = Object.fromEntries(typePriority.map((key) => [key, 0]));
  const lateScores = Object.fromEntries(typePriority.map((key) => [key, 0]));
  const dimensionScores = calculateDimensionScores();
  state.answers.forEach((answerIndex, qIndex) => {
    const selected = questions[qIndex].options[answerIndex];
    if (!selected) return;
    selected[2].forEach((typeKey, typeIndex) => {
      const points = typeIndex === 0 ? 2 : 1;
      scores[typeKey] += points;
      if (qIndex >= questions.length - 3) {
        lateScores[typeKey] += points;
      }
    });
  });
  applyDimensionScoreBoosts(scores, dimensionScores);
  applyProfileScoreBoosts(scores);
  return { scores, lateScores, dimensionScores };
}

function calculateDimensionScores() {
  const dimensions = Object.fromEntries(
    Object.keys(dimensionConfigs).map((key) => [key, { total: 0, count: 0, avg: 2 }])
  );
  state.answers.forEach((answerIndex, qIndex) => {
    const dimension = questionDimensions[qIndex];
    if (!dimension || answerIndex === null || answerIndex === undefined) return;
    const [key, optionValues] = dimension;
    const value = optionValues[answerIndex] || 2;
    dimensions[key].total += value;
    dimensions[key].count += 1;
  });
  Object.values(dimensions).forEach((item) => {
    item.avg = item.count ? item.total / item.count : 2;
    item.level = item.avg >= 2.45 ? "H" : item.avg <= 1.65 ? "L" : "M";
    item.levelScore = item.level === "H" ? 3 : item.level === "L" ? 1 : 2;
  });
  return dimensions;
}

function applyDimensionScoreBoosts(scores, dimensionScores) {
  const dimensionKeys = Object.keys(dimensionConfigs);
  Object.keys(typeDimensionProfiles).forEach((typeKey) => {
    const pattern = getTypeDimensionPattern(typeKey);
    const distance = dimensionKeys.reduce((sum, dimensionKey) => {
      return sum + Math.abs((dimensionScores[dimensionKey]?.levelScore || 2) - pattern[dimensionKey]);
    }, 0);
    const match = Math.max(0, 1 - distance / (dimensionKeys.length * 2));
    addScoreBoost(scores, typeKey, match * 0.86);
  });
}

function getTypeDimensionPattern(typeKey) {
  const pattern = Object.fromEntries(Object.keys(dimensionConfigs).map((key) => [key, 2]));
  (typeDimensionProfiles[typeKey] || []).forEach(([dimensionKey, target]) => {
    pattern[dimensionKey] = target;
  });
  return pattern;
}

function applyProfileScoreBoosts(scores) {
  const profile = state.profile || {};
  applyNicknameBoosts(scores, profile.nickname || "");
  applyBirthBoosts(scores, profile);
}

function applyNicknameBoosts(scores, nickname) {
  const raw = `${nickname}`.trim();
  if (!raw) return;
  const letters = [...raw.toUpperCase()].filter((char) => /^[A-Z0-9]$/.test(char));
  const tokens = letters.length ? letters : [...raw].map((char) => char.charCodeAt(0));
  tokens.slice(0, 6).forEach((token, index) => {
    const typeKey = typeof token === "number"
      ? typePriority[token % typePriority.length]
      : nicknameLetterTypes[token] || typePriority[token.charCodeAt(0) % typePriority.length];
    addScoreBoost(scores, typeKey, index < 3 ? 0.24 : 0.14);
  });
  if (/[A-Z]{2,}/.test(raw)) addScoreBoost(scores, "PRE_ROAST", 0.18);
  if (/(.)\1/.test(raw)) addScoreBoost(scores, "HOT_CLASS", 0.16);
  if (/[0-9]/.test(raw)) addScoreBoost(scores, "GUESS_HEAD", 0.16);
}

function applyBirthBoosts(scores, profile) {
  const month = Number(profile.month || 1);
  const day = Number(profile.day || 1);
  const year = Number(profile.year || 0);
  const zodiac = getZodiac(month, day);
  addScoreBoosts(scores, zodiacTypeBoosts[zodiac], [0.5, 0.32, 0.2]);
  const seed = ((Number.isFinite(year) ? year : 0) * 13 + month * 7 + day) % typePriority.length;
  addScoreBoost(scores, typePriority[seed], 0.18);
  addScoreBoost(scores, typePriority[(seed + month + day) % typePriority.length], 0.12);
}

function addScoreBoosts(scores, typeKeys = [], weights = []) {
  typeKeys.forEach((typeKey, index) => addScoreBoost(scores, typeKey, weights[index] || 0.1));
}

function addScoreBoost(scores, typeKey, points) {
  if (!typeKey || !Object.prototype.hasOwnProperty.call(scores, typeKey)) return;
  scores[typeKey] += points;
}

function getTeamGroup(team) {
  return Object.entries(teamGroups).find(([, teams]) => teams.includes(team))?.[0] || "";
}

function createEmptyStats() {
  return {
    total: 0,
    counts: Object.fromEntries(typePriority.map((key) => [key, 0]))
  };
}

function createDefaultStats() {
  return {
    total: Object.values(defaultPopularityCounts).reduce((sum, value) => sum + value, 0),
    counts: { ...createEmptyStats().counts, ...defaultPopularityCounts },
    isDefault: true
  };
}

function loadResultStats() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(statsStorageKey) || "null");
    const stats = parsed && typeof parsed === "object" ? parsed : createEmptyStats();
    stats.total = Number(stats.total || 0);
    stats.counts = { ...createEmptyStats().counts, ...(stats.counts || {}) };
    return stats;
  } catch {
    return createEmptyStats();
  }
}

function saveResultStats(stats) {
  try {
    window.localStorage.setItem(statsStorageKey, JSON.stringify(stats));
  } catch {
    // Static prototype fallback: silently keep the page usable if storage is blocked.
  }
}

function recordResultStat(resultKey) {
  if (!resultKey || state.resultRecorded || params.get("demo") === "1") return;
  const stats = loadResultStats();
  stats.total += 1;
  stats.counts[resultKey] = (stats.counts[resultKey] || 0) + 1;
  saveResultStats(stats);
  state.resultRecorded = true;
  renderCoverRanking();
}

function getRankingStats() {
  const stats = loadResultStats();
  return stats.total > 0 ? stats : createDefaultStats();
}

function renderCoverRanking() {
  if (!coverRankingTotal || !coverTopRanks || !coverRareRanks) return;
  const stats = getRankingStats();
  const ranked = typePriority
    .map((key) => ({ key, count: stats.counts[key] || 0, ...typeData[key] }))
    .sort((a, b) => b.count - a.count || typePriority.indexOf(a.key) - typePriority.indexOf(b.key));
  const maxCount = Math.max(1, ranked[0]?.count || 1);
  coverRankingTotal.textContent = stats.isDefault ? "参考热度" : `${stats.total}人已测`;
  coverTopRanks.innerHTML = ranked.slice(0, coverRankingLimit).map((item, index) => {
    const percent = stats.total ? (item.count / stats.total) * 100 : 0;
    return `
      <div class="cover-rank-row">
        <img src="./assets/characters/${characterAssets[item.key]}" alt="${item.name}">
        <div class="cover-rank-main">
          <div class="cover-rank-title"><b>${index + 1}. ${item.name}</b><span>${item.code}</span></div>
          <div class="cover-rank-bar"><span style="width:${(item.count / maxCount) * 100}%; background:${item.color}"></span></div>
        </div>
        <span class="cover-rank-percent">${percent.toFixed(1)}%</span>
      </div>
    `;
  }).join("");
  coverRareRanks.innerHTML = ranked.slice(-coverRankingLimit).reverse().map((item) => {
    const percent = stats.total ? (item.count / stats.total) * 100 : 0;
    return `<span class="cover-rare-pill">${item.name}<span>${percent.toFixed(1)}%</span></span>`;
  }).join("");
}

function renderStatsPanel(currentKey) {
  const stats = loadResultStats();
  if (!statsSummary || !statsList) return;
  const currentCount = stats.counts[currentKey] || 0;
  const currentName = typeData[currentKey]?.name || "当前球格";
  statsSummary.textContent = stats.total
    ? `本机已出号 ${stats.total} 次，${currentName}出现 ${currentCount} 次。`
    : "本机还没有统计。完成一次正式测试后，这里会开始累计。";

  const maxCount = Math.max(1, ...Object.values(stats.counts));
  statsList.innerHTML = "";
  typePriority
    .map((key) => ({ key, name: typeData[key].name, count: stats.counts[key] || 0, color: typeData[key].color }))
    .sort((a, b) => b.count - a.count || typePriority.indexOf(a.key) - typePriority.indexOf(b.key))
    .forEach((item) => {
      const row = document.createElement("div");
      row.className = "stats-row";
      row.innerHTML = `
        <span class="stats-name">${item.name}</span>
        <span class="stats-bar"><span style="width:${(item.count / maxCount) * 100}%; background:${item.color}"></span></span>
        <span class="stats-count">${item.count}次</span>
      `;
      statsList.appendChild(row);
    });
}

function getTypeStats() {
  const stats = Object.fromEntries(
    typePriority.map((key) => [key, { expected: 0, variance: 0 }])
  );
  questions.forEach((question) => {
    question.options.forEach((option) => {
      option[2].forEach((typeKey, typeIndex) => {
        const points = typeIndex === 0 ? 2 : 1;
        stats[typeKey].expected += points / question.options.length;
        stats[typeKey].variance += points * points * (1 / question.options.length) * (1 - 1 / question.options.length);
      });
    });
  });
  return stats;
}

const typeStats = getTypeStats();

function getNormalizedTypeScore(typeKey, scores) {
  const stats = typeStats[typeKey];
  let value = (scores[typeKey] - stats.expected) / Math.sqrt(stats.variance + 0.001);
  if (typeKey === rareTypeKey) {
    const rareGate = stats.expected + Math.sqrt(stats.variance) * 1.9;
    value -= scores[typeKey] >= rareGate ? 1.35 : 6.4;
  } else {
    value += typeScoreBias[typeKey] || 0;
  }
  return value;
}

function pickResultType() {
  const { scores, lateScores } = calculateScores();
  const normalizedScores = Object.fromEntries(
    typePriority.map((key) => [key, getNormalizedTypeScore(key, scores)])
  );
  const max = Math.max(...Object.values(normalizedScores));
  const tied = typePriority.filter((key) => normalizedScores[key] === max);
  if (tied.length === 1) return tied[0];

  const lateMax = Math.max(...tied.map((key) => lateScores[key]));
  const lateTied = tied.filter((key) => lateScores[key] === lateMax);
  return typePriority.find((key) => lateTied.includes(key));
}

function pickRunnerUp(mainKey) {
  const { scores } = calculateScores();
  return typePriority
    .filter((key) => key !== mainKey)
    .sort((a, b) => scores[b] - scores[a] || typePriority.indexOf(a) - typePriority.indexOf(b))[0];
}

function buildResult() {
  const mainKey = pickResultType();
  const runnerUpKey = pickRunnerUp(mainKey);
  const profile = state.profile;
  const zodiac = getZodiac(profile.month, profile.day);
  const element = zodiacElement[zodiac];
  const guardian = getGuardian(profile.day);
  const type = typeData[mainKey];
  const runnerUp = typeData[runnerUpKey];
  const team = getAssignedTeam(profile);
  const teamGroup = getTeamGroup(team);
  const ageHint = profile.year ? getAgeHint(Number(profile.year)) : "年龄不详，但看球时很有故事";
  const teamLine = `命定主队：${team}${teamGroup ? `（${teamGroup}）` : ""}。由昵称和生日抽出来，不参与人格加分。`;
  const profileSignal = buildProfileSignal(profile, zodiac, team);
  const dimensionSummary = buildDimensionSummary(calculateDimensionScores());
  const kindRoast = `精准判词：你最会靠「${type.good}」自救，也最容易死在「${type.bad}」。这话有点冒犯，但基本就是你看球时的出厂设置。`;
  const shortDiagnosis = type.shortDiagnosis || `${type.line} 你不是来安静看球的，你是来把自己的小毛病公开处刑的。`;
  const fullDiagnosis = `${type.diagnosis} ${kindRoast} ${dimensionSummary} ${profileSignal} 你的看球状态最适合靠「${type.good}」自救，也最容易被「${type.bad}」带跑。生日护身符是「${guardian}」，玄学可以带一点，但别说太绝，世界杯最爱打脸嘴硬的人。你适合做的内容不是冷冰冰分析，而是把反应做成截图、吐槽、小剧场，越像活人越容易被转发。`;
  const astroMetrics = buildAstroMetrics(mainKey, element, profile);
  const dailyRitual = buildDailyRitual(mainKey, profile, guardian, astroMetrics);
  const birthSignal = buildBirthSignal(profile, astroMetrics);
  const astroPlainSummary = buildAstroPlainSummary(astroMetrics);
  const astroListItems = buildAstroListItems(astroMetrics, runnerUp);

  return {
    key: mainKey,
    runnerUpKey,
    ...type,
    profile,
    zodiac,
    element,
    guardian,
    skin: getGenderSkin(profile),
    ageHint,
    team,
    teamGroup,
    teamLine,
    profileSignal,
    dimensionSummary,
    kindRoast,
    shortDiagnosis,
    fullDiagnosis,
    astroMetrics,
    dailyRitual,
    birthSignal,
    astroPlainSummary,
    astroListItems,
    sun: `${zodiac}太阳：${elementShortCopy[element]}`,
    rising: `备用人格：像「${runnerUp.name}」，主系统卡住时它会出来接管。`,
    share: type.shareText || `我测出来是「${type.name}」${type.code}。原来我不是爱看世界杯，我是爱在世界杯里暴露自己。`
  };
}

function getAgeHint(year) {
  if (!Number.isFinite(year) || year < 1900 || year > 2026) return "年份像补时牌，看不太清";
  const age = 2026 - year;
  if (age < 18) return "青春命盘：看球像放假，热血还没限速";
  if (age < 30) return "打工命盘：白天搬砖，晚上给世界杯续命";
  if (age < 45) return "成熟命盘：嘴上说随便看，心里有老球迷滤镜";
  return "资深命盘：你看过的名场面，比热搜懂得多";
}

function buildProfileSignal(profile, zodiac, team) {
  const nickname = `${profile.nickname || ""}`.trim();
  const letters = [...nickname.toUpperCase()].filter((char) => /^[A-Z0-9]$/.test(char));
  const nameHint = letters.length
    ? `昵称里的 ${letters.slice(0, 3).join("")} 像暗号一样参与加分`
    : "昵称的字形气质也参与了隐藏加分";
  return `${nameHint}，生日气质负责给你的观赛反应上色，命定主队「${team}」只负责给你一个看球落点，不改人格分数。`;
}

function buildDimensionSummary(dimensionScores) {
  const ranked = Object.entries(dimensionScores)
    .map(([key, item]) => ({ key, label: dimensionConfigs[key], avg: item.avg, level: item.level }))
    .sort((a, b) => b.avg - a.avg || a.label.localeCompare(b.label, "zh-CN"));
  const top = ranked.slice(0, 2);
  const low = ranked[ranked.length - 1];
  return `维度盘显示，你的「${top[0].label}」和「${top[1].label}」最容易亮灯，「${low.label}」比较低调。不是人格分裂，是世界杯把你的开关排得太清楚。`;
}

function buildAstroMetrics(mainKey, element, profile) {
  const month = Number(profile.month || 1);
  const day = Number(profile.day || 1);
  const year = Number(profile.year || 2000);
  const seed = getProfileSeed(profile, mainKey);
  const values = Object.fromEntries(
    astroAxes.map((axis, index) => [axis, 38 + ((seed + year * 3 + month * 11 + day * 7 + index * 17) % 31)])
  );
  const yearAxes = [
    astroAxes[year % astroAxes.length],
    astroAxes[(year + month + day) % astroAxes.length]
  ];
  const boosts = [
    ...(typeAxisBoosts[mainKey] || []),
    ...(elementAxisBoosts[element] || []),
    ...(birthMonthAxisBoosts[month] || []),
    ...yearAxes
  ];
  boosts.forEach((axis, index) => {
    values[axis] = Math.min(96, values[axis] + (index < 2 ? 26 : index < 4 ? 16 : 10));
  });
  return astroAxes.map((axis) => ({
    label: axis,
    value: values[axis]
  }));
}

function getAstroAxisDisplay(axis) {
  return astroAxisDisplay[axis] || axis;
}

function buildAstroPlainSummary(astroMetrics) {
  const sorted = [...astroMetrics].sort((a, b) => b.value - a.value);
  const top = sorted[0];
  const low = sorted[sorted.length - 1];
  if (!top || !low) return "今天的看球雷达很平均，适合随便看看，顺便发疯。";
  return `最高是「${getAstroAxisDisplay(top.label)}」：${astroAxisTopTips[top.label]}；最低是「${getAstroAxisDisplay(low.label)}」：${astroAxisLowTips[low.label]}`;
}

function buildAstroListItems(astroMetrics, runnerUp) {
  const sorted = [...astroMetrics].sort((a, b) => b.value - a.value);
  const top = sorted[0];
  const second = sorted[1];
  const low = sorted[sorted.length - 1];
  return [
    `主轴 ${getAstroAxisDisplay(top.label)} ${top.value}%：${astroAxisTopTips[top.label]}。`,
    `副轴 ${getAstroAxisDisplay(second.label)} ${second.value}%：${astroAxisSubTips[second.label]}。`,
    `低调轴 ${getAstroAxisDisplay(low.label)} ${low.value}%：${astroAxisLowTips[low.label]}。`,
    `隐藏副人格：像「${runnerUp.name}」。不是主菜，但会在关键时刻偷偷加戏。`
  ];
}

function buildDailyRitual(mainKey, profile, guardian, astroMetrics) {
  const sorted = [...astroMetrics].sort((a, b) => b.value - a.value);
  const topAxis = sorted[0]?.label || "太阳火力";
  const lowAxis = sorted[sorted.length - 1]?.label || "月亮破防";
  const seed = getProfileSeed(profile, mainKey);
  const good = pickBySeed(axisGoodLuck[topAxis], seed);
  const bad = pickBySeed(axisBadLuck[lowAxis], seed + 5);
  return {
    good: `${guardian}；${good}`,
    bad: `${bad}；${pickBySeed(axisBadLuck[topAxis], seed + 11)}`
  };
}

function buildBirthSignal(profile, astroMetrics) {
  const year = profile.year || "未知年份";
  const month = Number(profile.month || 1);
  const day = Number(profile.day || 1);
  const strongest = [...astroMetrics].sort((a, b) => b.value - a.value)[0];
  return `${year} 年 ${month} 月 ${day} 日给你的「${getAstroAxisDisplay(strongest.label)}」按了加速键。`;
}

function getProfileSeed(profile, mainKey = "") {
  const raw = `${profile.nickname || ""}${profile.year || ""}${profile.month || ""}${profile.day || ""}${mainKey}`;
  const textSeed = [...raw].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return textSeed + Number(profile.year || 0) * 17 + Number(profile.month || 1) * 31 + Number(profile.day || 1) * 43;
}

function pickBySeed(items = [], seed = 0) {
  if (!items.length) return "";
  return items[Math.abs(seed) % items.length];
}

function beginResult() {
  showScreen("loading");
  const lineIndex = (state.profile.month + state.profile.day + state.answers.reduce((sum, item) => sum + item, 0)) % loadingLines.length;
  loadingLine.textContent = loadingLines[lineIndex];
  window.setTimeout(async () => {
    const result = buildResult();
    await preloadCharacterImage(result);
    state.result = result;
    renderResult();
    showScreen("result");
  }, 650);
}

function renderResult() {
  const result = state.result;
  recordResultStat(result.key);
  resultCodeMini.textContent = result.code;
  if (resultName) {
    resultName.innerHTML = `<span class="result-title-cn">${result.name}</span><span class="result-title-code">${result.code}</span>`;
  }
  if (resultDiagnosis) {
    resultDiagnosis.textContent = result.fullDiagnosis;
  }
  astroList.innerHTML = result.astroListItems.map((item) => `<li>${item}</li>`).join("");
  goodLuck.textContent = result.dailyRitual.good;
  badLuck.textContent = result.dailyRitual.bad;
  renderStatsPanel(result.key);
  drawAstroCanvas(astroChart, result, { compact: false });
  drawPoster(result);
}

function restart() {
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.result = null;
  state.resultRecorded = false;
  renderQuestion();
  showScreen("start");
}

function drawAstroCanvas(canvas, result) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#f8f4ea";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#43874a";
  ctx.font = "900 30px Microsoft YaHei, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("观赛星盘分布", 34, 52);
  drawAstroRadar(ctx, result, w / 2, 232, 112, {
    labelSize: 20,
    valueSize: 17,
    lineWidth: 2.5,
    pointSize: 7
  });
}

function drawAstroRadar(ctx, result, cx, cy, radius, options = {}) {
  const metrics = result.astroMetrics;
  const n = metrics.length;
  const labelSize = options.labelSize || 24;
  const valueSize = options.valueSize || 18;
  const lineWidth = options.lineWidth || 3;
  const pointSize = options.pointSize || 8;

  function pointAt(index, scale) {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / n;
    return {
      x: cx + Math.cos(angle) * radius * scale,
      y: cy + Math.sin(angle) * radius * scale,
      angle
    };
  }

  ctx.save();
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = "rgba(67, 135, 74, .18)";
  ctx.fillStyle = "rgba(255,255,255,.32)";
  [0.25, 0.5, 0.75, 1].forEach((scale) => {
    ctx.beginPath();
    metrics.forEach((_, index) => {
      const point = pointAt(index, scale);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    if (scale === 1) ctx.fill();
    ctx.stroke();
  });

  metrics.forEach((_, index) => {
    const point = pointAt(index, 1);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
  });

  ctx.beginPath();
  metrics.forEach((metric, index) => {
    const point = pointAt(index, metric.value / 100);
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  ctx.fillStyle = hexToRgba(result.color, 0.28);
  ctx.strokeStyle = result.color;
  ctx.lineWidth = lineWidth + 1;
  ctx.fill();
  ctx.stroke();

  metrics.forEach((metric, index) => {
    const point = pointAt(index, metric.value / 100);
    ctx.fillStyle = result.color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, pointSize, 0, Math.PI * 2);
    ctx.fill();
  });

  metrics.forEach((metric, index) => {
    const labelPoint = pointAt(index, 1.32);
    ctx.textAlign = labelPoint.x < cx - 8 ? "right" : labelPoint.x > cx + 8 ? "left" : "center";
    ctx.fillStyle = "#334033";
    ctx.font = `900 ${labelSize}px Microsoft YaHei, sans-serif`;
    ctx.fillText(getAstroAxisDisplay(metric.label), labelPoint.x, labelPoint.y);
    ctx.fillStyle = "#6b716b";
    ctx.font = `800 ${valueSize}px Arial, Microsoft YaHei, sans-serif`;
    ctx.fillText(`${metric.value}%`, labelPoint.x, labelPoint.y + valueSize + 5);
  });
  ctx.restore();
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((char) => char + char).join("")
    : clean;
  const value = Number.parseInt(full, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawPoster(result) {
  const ctx = posterCanvas.getContext("2d");
  const w = posterCanvas.width;
  const h = posterCanvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = "#c995e8";
  ctx.fillRect(0, 0, w, h);
  drawPattern(ctx, w, h);

  roundRect(ctx, 72, 70, w - 144, h - 140, 44);
  ctx.fillStyle = "#fffdf7";
  ctx.fill();

  ctx.fillStyle = "#707070";
  ctx.font = "700 42px Microsoft YaHei, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("你的世界杯球格是：", w / 2, 150);

  ctx.fillStyle = "#3f443f";
  ctx.font = "900 76px Microsoft YaHei, sans-serif";
  wrapText(ctx, result.name, w / 2, 250, 780, 88, "center");

  ctx.fillStyle = result.color;
  ctx.font = "900 58px Arial, Microsoft YaHei, sans-serif";
  ctx.fillText(result.code, w / 2, 340);

  if (!drawCharacterImage(ctx, result, 190, 352, 700, 650)) {
    drawAvatar(ctx, result, w / 2, 665);
  }

  const diagnosisBoxY = 1010;
  const diagnosisTitleY = 1076;
  const diagnosisTextY = 1138;
  const diagnosisLineHeight = 52;
  ctx.font = "700 36px Microsoft YaHei, sans-serif";
  const diagnosisLines = getWrappedLines(ctx, result.shortDiagnosis, w - 336, 4);
  const astroY = diagnosisTextY + diagnosisLines.length * diagnosisLineHeight + 28;
  const diagnosisBoxHeight = Math.max(315, astroY - diagnosisBoxY + 78);

  ctx.fillStyle = "#f4f0e8";
  roundRect(ctx, 128, diagnosisBoxY, w - 256, diagnosisBoxHeight, 28);
  ctx.fill();

  ctx.textAlign = "left";
  ctx.fillStyle = result.color;
  ctx.font = "900 38px Microsoft YaHei, sans-serif";
  ctx.fillText("球格诊断", 168, diagnosisTitleY);
  ctx.fillStyle = "#383c38";
  ctx.font = "700 36px Microsoft YaHei, sans-serif";
  wrapText(ctx, result.shortDiagnosis, 168, diagnosisTextY, w - 336, diagnosisLineHeight, "left", 4);
  ctx.fillStyle = "#3e473e";
  ctx.font = "900 30px Microsoft YaHei, sans-serif";
  wrapText(ctx, `今日提示 · ${result.guardian} · 命定主队：${result.team}`, 168, astroY, w - 336, 38, "left", 1);

  ctx.textAlign = "center";
  ctx.fillStyle = "#3f443f";
  ctx.font = "800 30px Microsoft YaHei, sans-serif";
  ctx.fillText(`#对世界杯动手了 #WBTI #${result.name}`, w / 2, h - 82);
}

function drawPattern(ctx, w, h) {
  ctx.strokeStyle = "rgba(255,255,255,.28)";
  ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

function getCharacterImage(result) {
  const fileName = characterAssets[result.key];
  if (!fileName) return null;
  if (characterImageCache[result.key]) {
    return characterImageCache[result.key];
  }
  const image = new Image();
  image.loadPromise = new Promise((resolve) => {
    image.onload = () => resolve(image);
    image.onerror = () => {
      image.failed = true;
      resolve(image);
    };
  });
  image.src = `./assets/characters/${fileName}`;
  characterImageCache[result.key] = image;
  return image;
}

function preloadCharacterImage(result) {
  const image = getCharacterImage(result);
  if (!image || image.failed || (image.complete && image.naturalWidth)) {
    return Promise.resolve(image);
  }
  return image.loadPromise || Promise.resolve(image);
}

function drawCharacterImage(ctx, result, x, y, width, height) {
  const image = getCharacterImage(result);
  if (!image || image.failed || !image.complete || !image.naturalWidth) {
    return false;
  }
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const targetRatio = width / height;
  let drawWidth = width;
  let drawHeight = height;
  if (imageRatio > targetRatio) {
    drawHeight = width / imageRatio;
  } else {
    drawWidth = height * imageRatio;
  }
  const layout = characterImageLayout[result.key] || defaultCharacterLayout;
  const zoom = layout.zoom;
  drawWidth *= zoom;
  drawHeight *= zoom;
  const dx = x + (width - drawWidth) / 2 + layout.offsetX;
  const dy = y + (height - drawHeight) / 2 + layout.offsetY;
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, x, y, width, height, 24);
  ctx.clip();
  drawCharacterBackdrop(ctx, x, y, width, height);
  ctx.drawImage(image, dx, dy, drawWidth, drawHeight);
  ctx.restore();
  return true;
}

function drawCharacterBackdrop(ctx, x, y, width, height) {
  const gradient = ctx.createLinearGradient(x, y, x + width, y + height);
  gradient.addColorStop(0, "#c995e8");
  gradient.addColorStop(1, "#efc3ff");
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = "rgba(255,255,255,.22)";
  ctx.lineWidth = 2;
  for (let gx = x; gx <= x + width; gx += 42) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + height);
    ctx.stroke();
  }
  for (let gy = y; gy <= y + height; gy += 42) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + width, gy);
    ctx.stroke();
  }
}

function drawAvatar(ctx, result, cx, cy) {
  const skinTones = ["#e4b993", "#d9aa82", "#efc6a4"];
  const skin = skinTones[((result.profile.month || 1) + (result.profile.day || 1)) % skinTones.length];
  const shirt = result.color;
  const pose = getAvatarPose(result.prop);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.translate(pose.x, pose.y);
  ctx.rotate(pose.rotation);
  ctx.scale(pose.scaleX, 1);

  drawPoly(ctx, [[-150, 170], [150, 170], [98, 10], [-96, 8]], shirt);
  drawPoly(ctx, [[-90, -230], [88, -230], [128, -104], [72, 40], [-66, 42], [-126, -104]], skin);
  drawPoly(ctx, [[-118, -238], [0, -300], [118, -238], [94, -188], [-94, -188]], "#343536");
  drawPoly(ctx, [[-126, -104], [-176, -52], [-108, -28]], skin);
  drawPoly(ctx, [[126, -104], [176, -52], [108, -28]], skin);

  ctx.fillStyle = "#242424";
  ctx.beginPath();
  ctx.arc(-42, -112, 10, 0, Math.PI * 2);
  ctx.arc(42, -112, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#242424";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-46, -166);
  ctx.lineTo(-10, -154);
  ctx.moveTo(46, -166);
  ctx.lineTo(10, -154);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-34, -42);
  ctx.quadraticCurveTo(0, -18, 34, -42);
  ctx.stroke();

  drawProp(ctx, result.prop, result.color);
  ctx.restore();
}

function getAvatarPose(prop) {
  const poses = {
    coffee: { rotation: -0.04, x: -8, y: 0, scaleX: 1 },
    clock: { rotation: 0.05, x: 8, y: 0, scaleX: 1 },
    hands: { rotation: -0.02, x: 0, y: 6, scaleX: 1 },
    glass: { rotation: 0.06, x: 10, y: -2, scaleX: 1 },
    crystal: { rotation: -0.05, x: -8, y: 0, scaleX: 1 },
    arrow: { rotation: 0.08, x: 12, y: 0, scaleX: 1 },
    button: { rotation: -0.06, x: -10, y: 4, scaleX: 1 },
    phone: { rotation: 0.04, x: 8, y: 0, scaleX: 1 },
    book: { rotation: -0.05, x: -8, y: 2, scaleX: 1 },
    megaphone: { rotation: 0.1, x: 14, y: 0, scaleX: 1 },
    heart: { rotation: -0.08, x: -10, y: 2, scaleX: 1 },
    shirt: { rotation: 0.04, x: 6, y: 0, scaleX: 1 },
    board: { rotation: 0.06, x: 10, y: 0, scaleX: 1 },
    keyboard: { rotation: -0.03, x: -4, y: 6, scaleX: 1 },
    cup: { rotation: 0.07, x: 10, y: 0, scaleX: 1 },
    tissue: { rotation: -0.08, x: -8, y: 4, scaleX: 1 },
    spark: { rotation: 0.12, x: 12, y: -4, scaleX: 1 },
    post: { rotation: -0.06, x: -12, y: 0, scaleX: 1 },
    whistle: { rotation: 0.06, x: 8, y: -2, scaleX: 1 },
    mic: { rotation: -0.05, x: -8, y: 0, scaleX: 1 },
    camera: { rotation: 0.08, x: 8, y: 0, scaleX: 1 },
    ticket: { rotation: -0.07, x: -10, y: 0, scaleX: 1 },
    star: { rotation: 0.06, x: 8, y: -4, scaleX: 1 },
    lottery: { rotation: -0.04, x: -6, y: 0, scaleX: 1 },
    flag: { rotation: 0.1, x: 14, y: 0, scaleX: 1 },
    stadium: { rotation: -0.06, x: -8, y: 0, scaleX: 1 },
    archive: { rotation: 0.04, x: 8, y: 0, scaleX: 1 }
  };
  return poses[prop] || { rotation: 0, x: 0, y: 0, scaleX: 1 };
}

function drawProp(ctx, prop, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = "#343536";
  ctx.lineWidth = 8;
  if (prop === "coffee") {
    roundRect(ctx, 118, 42, 82, 104, 12);
    ctx.fill();
    ctx.strokeRect(136, 18, 48, 24);
  } else if (prop === "clock") {
    ctx.beginPath();
    ctx.arc(170, -246, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "900 34px Arial";
    ctx.textAlign = "center";
    ctx.fillText("90+", 170, -234);
  } else if (prop === "hands") {
    drawPoly(ctx, [[-158, -122], [-84, -148], [-54, -86], [-128, -56]], "#e4b993");
    drawPoly(ctx, [[158, -122], [84, -148], [54, -86], [128, -56]], "#e4b993");
  } else if (prop === "glass") {
    ctx.beginPath();
    ctx.arc(142, -92, 58, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(184, -48);
    ctx.lineTo(232, 0);
    ctx.stroke();
  } else if (prop === "crystal") {
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.arc(168, 10, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (prop === "arrow") {
    drawPoly(ctx, [[118, -24], [220, -24], [220, -74], [292, 12], [220, 98], [220, 48], [118, 48]], color);
  } else if (prop === "button") {
    ctx.fillStyle = "#ff2f4a";
    roundRect(ctx, 126, 40, 140, 82, 18);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "900 30px Microsoft YaHei";
    ctx.textAlign = "center";
    ctx.fillText("退钱", 196, 92);
  } else if (prop === "phone") {
    roundRect(ctx, 130, -34, 96, 168, 16);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(148, -12, 60, 112);
  } else if (prop === "book") {
    drawPoly(ctx, [[118, -20], [220, -60], [220, 82], [118, 122]], "#fff");
    ctx.strokeRect(118, -20, 102, 142);
  } else if (prop === "megaphone") {
    drawPoly(ctx, [[120, -80], [276, -132], [276, 16], [120, -28]], color);
    ctx.stroke();
  } else if (prop === "heart") {
    ctx.fillStyle = "#ff4d6d";
    ctx.beginPath();
    ctx.moveTo(170, 30);
    ctx.bezierCurveTo(80, -40, 80, 94, 170, 140);
    ctx.bezierCurveTo(260, 94, 260, -40, 170, 30);
    ctx.fill();
  } else if (prop === "shirt") {
    drawPoly(ctx, [[118, -20], [166, -70], [214, -20], [202, 118], [130, 118]], color);
    ctx.stroke();
  } else if (prop === "board") {
    roundRect(ctx, 120, -52, 170, 128, 12);
    ctx.fillStyle = "#133f2a";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(142, 12);
    ctx.lineTo(268, 12);
    ctx.stroke();
  } else if (prop === "keyboard") {
    roundRect(ctx, 110, 76, 210, 72, 10);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    for (let x = 132; x < 292; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 100);
      ctx.lineTo(x + 12, 100);
      ctx.stroke();
    }
  } else if (prop === "cup") {
    roundRect(ctx, 130, 12, 110, 112, 18);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(238, 60, 34, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  } else if (prop === "tissue") {
    roundRect(ctx, 118, 30, 156, 84, 12);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#dce8ff";
    ctx.fillRect(160, 8, 72, 42);
  } else if (prop === "spark") {
    drawPoly(ctx, [[176, -116], [198, -48], [268, -48], [212, -6], [236, 64], [176, 22], [116, 64], [140, -6], [84, -48], [154, -48]], color);
  } else if (prop === "post") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(134, -82);
    ctx.lineTo(236, -82);
    ctx.lineTo(236, 112);
    ctx.stroke();
    ctx.strokeStyle = "#343536";
    ctx.lineWidth = 6;
    ctx.strokeRect(134, -82, 102, 194);
  } else if (prop === "whistle") {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(184, 22, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(204, 18, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#343536";
    ctx.beginPath();
    ctx.moveTo(126, -24);
    ctx.lineTo(82, -68);
    ctx.stroke();
  } else if (prop === "mic") {
    ctx.fillStyle = color;
    roundRect(ctx, 146, -76, 74, 116, 34);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#343536";
    ctx.beginPath();
    ctx.moveTo(184, 40);
    ctx.lineTo(184, 132);
    ctx.moveTo(138, 132);
    ctx.lineTo(230, 132);
    ctx.stroke();
  } else if (prop === "camera") {
    ctx.fillStyle = color;
    roundRect(ctx, 124, -18, 162, 114, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(205, 40, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "ticket") {
    ctx.fillStyle = color;
    drawPoly(ctx, [[120, -20], [286, -56], [310, 76], [144, 112]], color);
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "900 28px Microsoft YaHei";
    ctx.textAlign = "center";
    ctx.fillText("猜", 220, 42);
  } else if (prop === "star") {
    drawPoly(ctx, [[184, -98], [210, -26], [286, -24], [224, 20], [250, 92], [184, 48], [118, 92], [144, 20], [82, -24], [158, -26]], color);
  } else if (prop === "lottery") {
    ctx.fillStyle = color;
    roundRect(ctx, 126, -46, 138, 138, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "900 34px Microsoft YaHei";
    ctx.textAlign = "center";
    ctx.fillText("签", 195, 40);
  } else if (prop === "flag") {
    ctx.strokeStyle = "#343536";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(132, -88);
    ctx.lineTo(132, 118);
    ctx.stroke();
    drawPoly(ctx, [[132, -88], [286, -44], [132, 8]], color);
  } else if (prop === "stadium") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(188, 28, 92, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillRect(112, 52, 150, 74);
  } else if (prop === "archive") {
    ctx.fillStyle = color;
    roundRect(ctx, 122, -34, 182, 134, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillRect(144, -6, 138, 18);
    ctx.fillRect(144, 28, 108, 18);
    ctx.fillRect(144, 62, 126, 18);
  }
}

function drawPoly(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function getWrappedLines(ctx, text, maxWidth, maxLines = 99) {
  const chars = [...text];
  let line = "";
  const lines = [];
  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index];
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      if (lines.length >= maxLines) {
        lines[maxLines - 1] = fitEllipsis(ctx, lines[maxLines - 1], maxWidth);
        return lines;
      }
      line = char;
    } else {
      line = testLine;
    }
  }
  if (line && lines.length < maxLines) {
    lines.push(line);
  }
  return lines;
}

function fitEllipsis(ctx, text, maxWidth) {
  let clipped = text;
  while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped}…`;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, align = "left", maxLines = 99) {
  const lines = getWrappedLines(ctx, text, maxWidth, maxLines);
  ctx.textAlign = align;
  lines.forEach((line, lineIndex) => {
    ctx.fillText(line, x, y + lineIndex * lineHeight);
  });
  return lines.length;
}

document.querySelector("#startBtn").addEventListener("click", () => showScreen("profile"));
document.querySelector("#profileBackBtn").addEventListener("click", () => showScreen("start"));
document.querySelector("#quizBackBtn").addEventListener("click", () => {
  if (state.current === 0) {
    showScreen("profile");
    return;
  }
  state.current -= 1;
  renderQuestion();
});

document.querySelector("#profileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.profile = {
    nickname: document.querySelector("#nicknameInput").value.trim() || "世界杯路人",
    gender: genderSelect.value,
    month: Number(monthSelect.value),
    day: Number(daySelect.value),
    year: document.querySelector("#birthYear").value.trim()
  };
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.result = null;
  state.resultRecorded = false;
  renderQuestion();
  showScreen("quiz");
});

monthSelect.addEventListener("change", updateDays);

document.querySelector("#downloadBtn").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `WBTI-${state.result.code}.png`;
  link.href = posterCanvas.toDataURL("image/png");
  link.click();
});

document.querySelector("#copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(`${state.result.share} 命定主队：${state.result.team}。#对世界杯动手了 #WBTI`);
    document.querySelector("#copyBtn").textContent = "已复制";
    window.setTimeout(() => (document.querySelector("#copyBtn").textContent = "复制分享文案"), 1300);
  } catch {
    document.querySelector("#copyBtn").textContent = "复制失败";
    window.setTimeout(() => (document.querySelector("#copyBtn").textContent = "复制分享文案"), 1300);
  }
});

document.querySelector("#restartBtn").addEventListener("click", restart);
document.querySelector("#restartIconBtn").addEventListener("click", restart);

populateDates();
populateYears();
renderCoverRanking();

const params = new URLSearchParams(window.location.search);
if (params.get("demo") === "1") {
  document.querySelector("#nicknameInput").value = "今晚别毒奶";
  genderSelect.value = "不想说";
  document.querySelector("#birthYear").value = "1998";
  state.profile = {
    nickname: "今晚别毒奶",
    gender: "不想说",
    month: 6,
    day: 2,
    year: "1998"
  };
  state.answers = [
    0, 0, 0, 0, 2, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 1, 1, 1, 0, 0
  ];
  const demoResult = buildResult();
  preloadCharacterImage(demoResult).then(() => {
    state.result = demoResult;
    renderResult();
    showScreen("result");
  });
} else if (params.get("profile") === "1") {
  showScreen("profile");
} else if (params.get("quiz") === "1") {
  state.current = Number(params.get("q") || 0);
  state.current = Math.max(0, Math.min(questions.length - 1, state.current));
  renderQuestion();
  showScreen("quiz");
}
