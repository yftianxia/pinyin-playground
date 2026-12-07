// 完整汉语拼音数据与拼读词库
window.PINYIN_DATA = (() => {
  const initials = [
    { id: "i-b", symbol: "b", tts: "波", rhyme: "右下半圆 b b b", example: { emoji: "👨", pinyin: "bà ba", hanzi: "爸爸", tts: "爸爸" } },
    { id: "i-p", symbol: "p", tts: "坡", rhyme: "右上半圆 p p p", example: { emoji: "⛰️", pinyin: "shān pō", hanzi: "山坡", tts: "山坡" } },
    { id: "i-m", symbol: "m", tts: "摸", rhyme: "两个门洞 m m m", example: { emoji: "👩", pinyin: "mā ma", hanzi: "妈妈", tts: "妈妈" } },
    { id: "i-f", symbol: "f", tts: "佛", rhyme: "一根拐杖 f f f", example: { emoji: "✈️", pinyin: "fēi jī", hanzi: "飞机", tts: "飞机" } },
    { id: "i-d", symbol: "d", tts: "得", rhyme: "左下半圆 d d d", example: { emoji: "🐘", pinyin: "dà xiàng", hanzi: "大象", tts: "大象" } },
    { id: "i-t", symbol: "t", tts: "特", rhyme: "伞柄朝下 t t t", example: { emoji: "🐰", pinyin: "tù zi", hanzi: "兔子", tts: "兔子" } },
    { id: "i-n", symbol: "n", tts: "呢", rhyme: "一个门洞 n n n", example: { emoji: "🐮", pinyin: "xiǎo niú", hanzi: "小牛", tts: "小牛" } },
    { id: "i-l", symbol: "l", tts: "勒", rhyme: "一根小棍 l l l", example: { emoji: "🦌", pinyin: "xiǎo lù", hanzi: "小鹿", tts: "小鹿" } },
    { id: "i-g", symbol: "g", tts: "哥", rhyme: "9字加弯 g g g", example: { emoji: "🐶", pinyin: "xiǎo gǒu", hanzi: "小狗", tts: "小狗" } },
    { id: "i-k", symbol: "k", tts: "科", rhyme: "小蝌蚪 k k k", example: { emoji: "🐸", pinyin: "kē dǒu", hanzi: "蝌蚪", tts: "蝌蚪" } },
    { id: "i-h", symbol: "h", tts: "赫", rhyme: "一把椅子 h h h", example: { emoji: "🌸", pinyin: "huā duǒ", hanzi: "花朵", tts: "花朵" } },
    { id: "i-j", symbol: "j", tts: "基", rhyme: "竖弯加点 j j j", example: { emoji: "🐔", pinyin: "xiǎo jī", hanzi: "小鸡", tts: "小鸡" } },
    { id: "i-q", symbol: "q", tts: "欺", rhyme: "左上半圆 q q q", example: { emoji: "🎈", pinyin: "qì qiú", hanzi: "气球", tts: "气球" } },
    { id: "i-x", symbol: "x", tts: "希", rhyme: "一个大叉 x x x", example: { emoji: "🍉", pinyin: "xī guā", hanzi: "西瓜", tts: "西瓜" } },
    { id: "i-zh", symbol: "zh", tts: "知", rhyme: "z加椅子 zh zh zh", example: { emoji: "🐷", pinyin: "xiǎo zhū", hanzi: "小猪", tts: "小猪" } },
    { id: "i-ch", symbol: "ch", tts: "吃", rhyme: "c加椅子 ch ch ch", example: { emoji: "🚗", pinyin: "qì chē", hanzi: "汽车", tts: "汽车" } },
    { id: "i-sh", symbol: "sh", tts: "诗", rhyme: "s加椅子 sh sh sh", example: { emoji: "🦁", pinyin: "shī zi", hanzi: "狮子", tts: "狮子" } },
    { id: "i-r", symbol: "r", tts: "日", rhyme: "一轮红日 r r r", example: { emoji: "☀️", pinyin: "rì chū", hanzi: "日出", tts: "日出" } },
    { id: "i-z", symbol: "z", tts: "资", rhyme: "像个2字 z z z", example: { emoji: "📚", pinyin: "zhuō zi", hanzi: "桌子", tts: "桌子" } },
    { id: "i-c", symbol: "c", tts: "雌", rhyme: "小小刺猬 c c c", example: { emoji: "🌿", pinyin: "xiǎo cǎo", hanzi: "小草", tts: "小草" } },
    { id: "i-s", symbol: "s", tts: "思", rhyme: "半个8字 s s s", example: { emoji: "☂️", pinyin: "yǔ sǎn", hanzi: "雨伞", tts: "雨伞" } },
    { id: "i-y", symbol: "y", tts: "衣", rhyme: "大树叉 y y y", example: { emoji: "🦆", pinyin: "xiǎo yā", hanzi: "小鸭", tts: "小鸭" } },
    { id: "i-w", symbol: "w", tts: "乌", rhyme: "屋顶相连 w w w", example: { emoji: "🐸", pinyin: "qīng wā", hanzi: "青蛙", tts: "青蛙" } }
  ];

  const finals = [
    { id: "f-a", symbol: "a", tts: "啊", rhyme: "张大嘴巴 a a a", tones: ["ā", "á", "ǎ", "à"], toneTts: ["啊", "啊", "啊", "啊"], example: { emoji: "👧", pinyin: "ā yí", hanzi: "阿姨", tts: "阿姨" } },
    { id: "f-o", symbol: "o", tts: "喔", rhyme: "圆圆嘴巴 o o o", tones: ["ō", "ó", "ǒ", "ò"], toneTts: ["喔", "哦", "喔", "哦"], example: { emoji: "🐓", pinyin: "gōng jī ō", hanzi: "喔喔叫", tts: "喔喔叫" } },
    { id: "f-e", symbol: "e", tts: "鹅", rhyme: "扁扁嘴巴 e e e", tones: ["ē", "é", "ě", "è"], toneTts: ["阿", "鹅", "恶", "饿"], example: { emoji: "🦆", pinyin: "bái é", hanzi: "白鹅", tts: "白鹅" } },
    { id: "f-i", symbol: "i", tts: "衣", rhyme: "牙齿对齐 i i i", tones: ["ī", "í", "ǐ", "ì"], toneTts: ["衣", "姨", "椅", "意"], example: { emoji: "👕", pinyin: "yī fu", hanzi: "衣服", tts: "衣服" } },
    { id: "f-u", symbol: "u", tts: "乌", rhyme: "突出嘴巴 u u u", tones: ["ū", "ú", "ǔ", "ù"], toneTts: ["乌", "无", "五", "雾"], example: { emoji: "🐢", pinyin: "wū guī", hanzi: "乌龟", tts: "乌龟" } },
    { id: "f-v", symbol: "ü", tts: "淤", rhyme: "小鱼吐泡 ü ü ü", tones: ["ǖ", "ǘ", "ǚ", "ǜ"], toneTts: ["淤", "鱼", "雨", "玉"], example: { emoji: "🐟", pinyin: "xiǎo yú", hanzi: "小鱼", tts: "小鱼" } },

    { id: "f-ai", symbol: "ai", tts: "哀", rhyme: "挨在一起 ai ai ai", tones: ["āi", "ái", "ǎi", "ài"], toneTts: ["哀", "癌", "矮", "爱"], example: { emoji: "❤️", pinyin: "ài xīn", hanzi: "爱心", tts: "爱心" } },
    { id: "f-ei", symbol: "ei", tts: "诶", rhyme: "用力砍柴 ei ei ei", tones: ["ēi", "éi", "ěi", "èi"], toneTts: ["诶", "诶", "诶", "诶"], example: { emoji: "🥤", pinyin: "shuǐ bēi", hanzi: "水杯", tts: "水杯" } },
    { id: "f-ui", symbol: "ui", tts: "威", rhyme: "围条围巾 ui ui ui", tones: ["uī", "uí", "uǐ", "uì"], toneTts: ["威", "围", "伟", "位"], example: { emoji: "🧣", pinyin: "wéi jīn", hanzi: "围巾", tts: "围巾" } },
    { id: "f-ao", symbol: "ao", tts: "凹", rhyme: "穿件棉袄 ao ao ao", tones: ["āo", "áo", "ǎo", "ào"], toneTts: ["凹", "熬", "袄", "傲"], example: { emoji: "🐱", pinyin: "xiǎo māo", hanzi: "小猫", tts: "小猫" } },
    { id: "f-ou", symbol: "ou", tts: "欧", rhyme: "一只海鸥 ou ou ou", tones: ["ōu", "óu", "ǒu", "òu"], toneTts: ["欧", "欧", "藕", "沤"], example: { emoji: "🕊️", pinyin: "hǎi ōu", hanzi: "海鸥", tts: "海鸥" } },
    { id: "f-iu", symbol: "iu", tts: "优", rhyme: "水上游泳 iu iu iu", tones: ["iū", "iú", "iǔ", "iù"], toneTts: ["优", "由", "友", "右"], example: { emoji: "⚽", pinyin: "pí qiú", hanzi: "皮球", tts: "皮球" } },
    { id: "f-ie", symbol: "ie", tts: "椰", rhyme: "大大的椰子树 ie ie ie", tones: ["iē", "ié", "iě", "iè"], toneTts: ["椰", "爷", "野", "夜"], example: { emoji: "🥥", pinyin: "yē zi", hanzi: "椰子", tts: "椰子" } },
    { id: "f-ve", symbol: "üe", tts: "约", rhyme: "一弯新月 üe üe üe", tones: ["üē", "üé", "üě", "üè"], toneTts: ["约", "约", "约", "月"], example: { emoji: "🌙", pinyin: "yuè liang", hanzi: "月亮", tts: "月亮" } },
    { id: "f-er", symbol: "er", tts: "儿", rhyme: "两只耳朵 er er er", tones: ["ēr", "ér", "ěr", "èr"], toneTts: ["儿", "儿", "耳", "二"], example: { emoji: "👂", pinyin: "ěr duo", hanzi: "耳朵", tts: "耳朵" } },

    { id: "f-an", symbol: "an", tts: "安", rhyme: "天安门前 an an an", tones: ["ān", "án", "ǎn", "àn"], toneTts: ["安", "安", "俺", "岸"], example: { emoji: "⛰️", pinyin: "gāo shān", hanzi: "高山", tts: "高山" } },
    { id: "f-en", symbol: "en", tts: "恩", rhyme: "按按门铃 en en en", tones: ["ēn", "én", "ěn", "èn"], toneTts: ["恩", "恩", "恩", "摁"], example: { emoji: "🚪", pinyin: "dà mén", hanzi: "大门", tts: "大门" } },
    { id: "f-in", symbol: "in", tts: "音", rhyme: "树荫乘凉 in in in", tones: ["īn", "ín", "ǐn", "ìn"], toneTts: ["音", "银", "饮", "印"], example: { emoji: "🎵", pinyin: "yīn yuè", hanzi: "音乐", tts: "音乐" } },
    { id: "f-un", symbol: "un", tts: "温", rhyme: "一只蚊子 un un un", tones: ["ūn", "ún", "ǔn", "ùn"], toneTts: ["温", "文", "吻", "问"], example: { emoji: "☁️", pinyin: "bái yún", hanzi: "白云", tts: "白云" } },
    { id: "f-vn", symbol: "ün", tts: "晕", rhyme: "天上白云 ün ün ün", tones: ["ǖn", "ǘn", "ǚn", "ǜn"], toneTts: ["晕", "云", "允", "运"], example: { emoji: "☁️", pinyin: "yún duǒ", hanzi: "云朵", tts: "云朵" } },

    { id: "f-ang", symbol: "ang", tts: "昂", rhyme: "昂首挺胸 ang ang ang", tones: ["āng", "áng", "ǎng", "àng"], toneTts: ["昂", "昂", "昂", "昂"], example: { emoji: "🐑", pinyin: "xiǎo yáng", hanzi: "小羊", tts: "小羊" } },
    { id: "f-eng", symbol: "eng", tts: "翁", rhyme: "台灯亮亮 eng eng eng", tones: ["ēng", "éng", "ěng", "èng"], toneTts: ["灯", "朋", "冷", "梦"], example: { emoji: "💡", pinyin: "tái dēng", hanzi: "台灯", tts: "台灯" } },
    { id: "f-ing", symbol: "ing", tts: "英", rhyme: "老鹰飞翔 ing ing ing", tones: ["īng", "íng", "ǐng", "ìng"], toneTts: ["英", "迎", "影", "硬"], example: { emoji: "⭐", pinyin: "xīng xing", hanzi: "星星", tts: "星星" } },
    { id: "f-ong", symbol: "ong", tts: "翁", rhyme: "闹钟叮咚 ong ong ong", tones: ["ōng", "óng", "ǒng", "òng"], toneTts: ["冬", "红", "恐", "动"], example: { emoji: "🌈", pinyin: "cǎi hóng", hanzi: "彩虹", tts: "彩虹" } }
  ];

  const whole = [
    { id: "w-zhi", symbol: "zhi", tts: "知", rhyme: "整体认读：蜘蛛织网 zhi", tones: ["zhī", "zhí", "zhǐ", "zhì"], toneTts: ["知", "直", "纸", "志"], example: { emoji: "🕷️", pinyin: "zhī zhū", hanzi: "蜘蛛", tts: "蜘蛛" } },
    { id: "w-chi", symbol: "chi", tts: "吃", rhyme: "整体认读：大口吃饭 chi", tones: ["chī", "chí", "chǐ", "chì"], toneTts: ["吃", "池", "尺", "翅"], example: { emoji: "🍎", pinyin: "chī guǒ", hanzi: "吃苹果", tts: "吃苹果" } },
    { id: "w-shi", symbol: "shi", tts: "诗", rhyme: "整体认读：小狮子 shi", tones: ["shī", "shí", "shǐ", "shì"], toneTts: ["诗", "石", "使", "是"], example: { emoji: "🦁", pinyin: "shī zi", hanzi: "狮子", tts: "狮子" } },
    { id: "w-ri", symbol: "ri", tts: "日", rhyme: "整体认读：红太阳 ri", tones: ["rī", "rí", "rǐ", "rì"], toneTts: ["日", "日", "日", "日"], example: { emoji: "🌞", pinyin: "rì chū", hanzi: "日出", tts: "日出" } },
    { id: "w-zi", symbol: "zi", tts: "资", rhyme: "整体认读：写毛笔字 zi", tones: ["zī", "zí", "zǐ", "zì"], toneTts: ["资", "资", "紫", "字"], example: { emoji: "✍️", pinyin: "xiě zì", hanzi: "写字", tts: "写字" } },
    { id: "w-ci", symbol: "ci", tts: "雌", rhyme: "整体认读：小刺猬 ci", tones: ["cī", "cí", "cǐ", "cì"], toneTts: ["雌", "词", "此", "刺"], example: { emoji: "🌵", pinyin: "cì wei", hanzi: "刺猬", tts: "刺猬" } },
    { id: "w-si", symbol: "si", tts: "思", rhyme: "整体认读：春蚕吐丝 si", tones: ["sī", "sí", "sǐ", "sì"], toneTts: ["丝", "丝", "死", "四"], example: { emoji: "4️⃣", pinyin: "sì gè", hanzi: "四个", tts: "四个" } },
    { id: "w-yi", symbol: "yi", tts: "衣", rhyme: "整体认读：花衣服 yi", tones: ["yī", "yí", "yǐ", "yì"], toneTts: ["衣", "姨", "椅", "意"], example: { emoji: "1️⃣", pinyin: "yī èr sān", hanzi: "一二三", tts: "一二三" } },
    { id: "w-wu", symbol: "wu", tts: "乌", rhyme: "整体认读：小乌鸦 wu", tones: ["wū", "wú", "wǔ", "wù"], toneTts: ["乌", "无", "五", "雾"], example: { emoji: "5️⃣", pinyin: "wǔ zhī", hanzi: "五只", tts: "五只" } },
    { id: "w-yu", symbol: "yu", tts: "淤", rhyme: "整体认读：小鲤鱼 yu", tones: ["yū", "yú", "yǔ", "yù"], toneTts: ["淤", "鱼", "雨", "玉"], example: { emoji: "🐟", pinyin: "xiǎo yú", hanzi: "小鱼", tts: "小鱼" } },
    { id: "w-ye", symbol: "ye", tts: "椰", rhyme: "整体认读：绿树叶 ye", tones: ["yē", "yé", "yě", "yè"], toneTts: ["椰", "爷", "野", "叶"], example: { emoji: "🍃", pinyin: "shù yè", hanzi: "树叶", tts: "树叶" } },
    { id: "w-yue", symbol: "yue", tts: "约", rhyme: "整体认读：弯月亮 yue", tones: ["yuē", "yué", "yuě", "yuè"], toneTts: ["约", "约", "约", "月"], example: { emoji: "🌙", pinyin: "yuè liang", hanzi: "月亮", tts: "月亮" } },
    { id: "w-yuan", symbol: "yuan", tts: "冤", rhyme: "整体认读：圆圆球 yuan", tones: ["yuān", "yuán", "yuǎn", "yuàn"], toneTts: ["冤", "圆", "远", "院"], example: { emoji: "⭕", pinyin: "yuán quān", hanzi: "圆圈", tts: "圆圈" } },
    { id: "w-yin", symbol: "yin", tts: "音", rhyme: "整体认读：好音乐 yin", tones: ["yīn", "yín", "yǐn", "yìn"], toneTts: ["音", "银", "饮", "印"], example: { emoji: "🎶", pinyin: "yīn yuè", hanzi: "音乐", tts: "音乐" } },
    { id: "w-yun", symbol: "yun", tts: "晕", rhyme: "整体认读：白花云 yun", tones: ["yūn", "yún", "yǔn", "yùn"], toneTts: ["晕", "云", "允", "运"], example: { emoji: "☁️", pinyin: "bái yún", hanzi: "白云", tts: "白云" } },
    { id: "w-ying", symbol: "ying", tts: "英", rhyme: "整体认读：猫头鹰 ying", tones: ["yīng", "yíng", "yǐng", "yìng"], toneTts: ["鹰", "迎", "影", "硬"], example: { emoji: "🦉", pinyin: "māo tóu yīng", hanzi: "猫头鹰", tts: "猫头鹰" } }
  ];

  // 声调过山车专用四声词组（每组4个声调均有清晰可爱的常用字）
  const toneSets = [
    {
      base: "ma",
      label: "ma (妈麻马骂)",
      items: [
        { tone: 1, pinyin: "mā", hanzi: "妈", emoji: "👩", tts: "妈妈" },
        { tone: 2, pinyin: "má", hanzi: "麻", emoji: "🌿", tts: "麻绳" },
        { tone: 3, pinyin: "mǎ", hanzi: "马", emoji: "🐴", tts: "小马" },
        { tone: 4, pinyin: "mà", hanzi: "骂", emoji: "😠", tts: "骂" }
      ]
    },
    {
      base: "ba",
      label: "ba (八拔靶爸)",
      items: [
        { tone: 1, pinyin: "bā", hanzi: "八", emoji: "8️⃣", tts: "八" },
        { tone: 2, pinyin: "bá", hanzi: "拔", emoji: "🥕", tts: "拔萝卜" },
        { tone: 3, pinyin: "bǎ", hanzi: "靶", emoji: "🎯", tts: "靶" },
        { tone: 4, pinyin: "bà", hanzi: "爸", emoji: "👨", tts: "爸爸" }
      ]
    },
    {
      base: "tu",
      label: "tu (秃图土兔)",
      items: [
        { tone: 1, pinyin: "tū", hanzi: "秃", emoji: "👨‍🦲", tts: "秃" },
        { tone: 2, pinyin: "tú", hanzi: "图", emoji: "🖼️", tts: "图画" },
        { tone: 3, pinyin: "tǔ", hanzi: "土", emoji: "🌱", tts: "泥土" },
        { tone: 4, pinyin: "tù", hanzi: "兔", emoji: "🐰", tts: "兔子" }
      ]
    },
    {
      base: "yu",
      label: "yu (淤鱼雨玉)",
      items: [
        { tone: 1, pinyin: "yū", hanzi: "淤", emoji: "🌊", tts: "淤" },
        { tone: 2, pinyin: "yú", hanzi: "鱼", emoji: "🐟", tts: "小鱼" },
        { tone: 3, pinyin: "yǔ", hanzi: "雨", emoji: "🌧️", tts: "下雨" },
        { tone: 4, pinyin: "yù", hanzi: "玉", emoji: "💎", tts: "玉米" }
      ]
    },
    {
      base: "zhu",
      label: "zhu (猪竹煮住)",
      items: [
        { tone: 1, pinyin: "zhū", hanzi: "猪", emoji: "🐷", tts: "小猪" },
        { tone: 2, pinyin: "zhú", hanzi: "竹", emoji: "🎋", tts: "竹子" },
        { tone: 3, pinyin: "zhǔ", hanzi: "煮", emoji: "🍲", tts: "煮饭" },
        { tone: 4, pinyin: "zhù", hanzi: "住", emoji: "🏠", tts: "住" }
      ]
    }
  ];

  // 声调轨道路线配置
  const toneMeta = {
    1: { name: "一声平", desc: "高高平平走过去", path: "M 35 42 L 325 42", mark: "ˉ" },
    2: { name: "二声扬", desc: "像爬小山往上走", path: "M 35 110 Q 180 86 325 36", mark: "ˊ" },
    3: { name: "三声拐弯", desc: "先下山谷再爬坡", path: "M 35 76 Q 170 138 325 56", mark: "ˇ" },
    4: { name: "四声降", desc: "坐滑梯嗖地下来", path: "M 35 36 Q 180 72 325 118", mark: "ˋ" }
  };

  // 声调标记映射（标调歌：有a不放过，没a找o e，i u并列标在后）
  const TONE_VOWELS = {
    a: ["ā", "á", "ǎ", "à"],
    o: ["ō", "ó", "ǒ", "ò"],
    e: ["ē", "é", "ě", "è"],
    i: ["ī", "í", "ǐ", "ì"],
    u: ["ū", "ú", "ǔ", "ù"],
    "ü": ["ǖ", "ǘ", "ǚ", "ǜ"]
  };

  function applyTone(syllable, tone) {
    const idx = tone - 1;
    if (idx < 0 || idx > 3) return syllable;
    if (syllable.includes("a")) return syllable.replace("a", TONE_VOWELS.a[idx]);
    if (syllable.includes("o")) return syllable.replace("o", TONE_VOWELS.o[idx]);
    if (syllable.includes("e")) return syllable.replace("e", TONE_VOWELS.e[idx]);
    if (syllable.includes("iu")) return syllable.replace("u", TONE_VOWELS.u[idx]);
    if (syllable.includes("ui")) return syllable.replace("i", TONE_VOWELS.i[idx]);
    if (syllable.includes("i")) return syllable.replace("i", TONE_VOWELS.i[idx]);
    if (syllable.includes("u")) return syllable.replace("u", TONE_VOWELS.u[idx]);
    if (syllable.includes("ü")) return syllable.replace("ü", TONE_VOWELS["ü"][idx]);
    return syllable;
  }

  // 拼读实验室可用组合与对应常用汉字（含四声示例）
  const blendLexicon = {
    "ba": { 1: ["八", "8️⃣"], 2: ["拔", "🥕"], 3: ["把", "✊"], 4: ["爸", "👨"] },
    "bo": { 1: ["波", "🌊"], 2: ["脖", "🦒"], 3: ["跛", "🚶"], 4: ["薄", "📄"] },
    "bai": { 1: ["掰", "👐"], 2: ["白", "☁️"], 3: ["百", "💯"], 4: ["拜", "🙏"] },
    "bei": { 1: ["杯", "🥤"], 2: ["杯", "🥤"], 3: ["北", "🧭"], 4: ["背", "🎒"] },
    "bao": { 1: ["包", "🎒"], 2: ["雹", "❄️"], 3: ["宝", "💎"], 4: ["抱", "🤗"] },
    "bi": { 1: ["逼", "💨"], 2: ["鼻", "👃"], 3: ["笔", "✏️"], 4: ["闭", "🙈"] },
    "bu": { 1: ["哺", "🍼"], 2: ["捕", "🕸️"], 3: ["补", "👕"], 4: ["布", "🎀"] },
    "pa": { 1: ["趴", "🛌"], 2: ["爬", "🐢"], 3: ["怕", "😱"], 4: ["怕", "😱"] },
    "po": { 1: ["坡", "⛰️"], 2: ["婆", "👵"], 3: ["叵", "❓"], 4: ["破", "💥"] },
    "pao": { 1: ["抛", "🏀"], 2: ["袍", "👘"], 3: ["跑", "🏃"], 4: ["泡", "🎈"] },
    "pi": { 1: ["批", "📝"], 2: ["皮", "⚽"], 3: ["匹", "🐴"], 4: ["屁", "💨"] },
    "pu": { 1: ["扑", "🦋"], 2: ["葡", "🍇"], 3: ["普", "📖"], 4: ["瀑", "🌊"] },
    "ma": { 1: ["妈", "👩"], 2: ["麻", "🌿"], 3: ["马", "🐴"], 4: ["骂", "😠"] },
    "mo": { 1: ["摸", "🤚"], 2: ["蘑", "🍄"], 3: ["抹", "💧"], 4: ["墨", "🖋️"] },
    "mao": { 1: ["猫", "🐱"], 2: ["毛", "🪶"], 3: ["卯", "🌙"], 4: ["帽", "🧢"] },
    "mi": { 1: ["咪", "🐱"], 2: ["迷", "🌀"], 3: ["米", "🍚"], 4: ["蜜", "🍯"] },
    "mu": { 1: ["母", "👩"], 2: ["模", "🧩"], 3: ["母", "👩"], 4: ["木", "🌳"] },
    "fa": { 1: ["发", "🚀"], 2: ["乏", "😴"], 3: ["法", "⚖️"], 4: ["发", "💇"] },
    "fei": { 1: ["飞", "🦋"], 2: ["肥", "🐷"], 3: ["匪", "🎭"], 4: ["肺", "💨"] },
    "fu": { 1: ["夫", "👨"], 2: ["福", "🧧"], 3: ["斧", "🔨"], 4: ["父", "👨"] },
    "da": { 1: ["搭", "🧱"], 2: ["答", "🙋"], 3: ["打", "🥁"], 4: ["大", "🐘"] },
    "de": { 1: ["得", "✅"], 2: ["德", "❤️"], 3: ["得", "✅"], 4: ["的", "✨"] },
    "di": { 1: ["滴", "💧"], 2: ["笛", "🎵"], 3: ["底", "⬇️"], 4: ["弟", "👦"] },
    "du": { 1: ["都", "🏙️"], 2: ["读", "📖"], 3: ["肚", "😋"], 4: ["度", "🌡️"] },
    "dao": { 1: ["刀", "🔪"], 2: ["导", "🧭"], 3: ["岛", "🏝️"], 4: ["到", "📍"] },
    "dou": { 1: ["兜", "👜"], 2: ["抖", "🥶"], 3: ["斗", "⚔️"], 4: ["豆", "🌱"] },
    "ta": { 1: ["他", "👦"], 2: ["塔", "🗼"], 3: ["塔", "🗼"], 4: ["踏", "👣"] },
    "ti": { 1: ["梯", "🪜"], 2: ["提", "👜"], 3: ["体", "🤸"], 4: ["踢", "⚽"] },
    "tu": { 1: ["秃", "👨‍🦲"], 2: ["图", "🖼️"], 3: ["土", "🌱"], 4: ["兔", "🐰"] },
    "na": { 1: ["那", "👉"], 2: ["拿", "✊"], 3: ["哪", "❓"], 4: ["那", "👉"] },
    "ni": { 1: ["妮", "👧"], 2: ["泥", "🌱"], 3: ["你", "👋"], 4: ["逆", "🔄"] },
    "niu": { 1: ["妞", "👧"], 2: ["牛", "🐮"], 3: ["纽", "🔘"], 4: ["拗", "💪"] },
    "nü": { 1: ["女", "👧"], 2: ["女", "👧"], 3: ["女", "👧"], 4: ["女", "👧"] },
    "la": { 1: ["拉", "🚂"], 2: ["啦", "🎵"], 3: ["喇", "📢"], 4: ["蜡", "🕯️"] },
    "le": { 1: ["乐", "😄"], 2: ["勒", "🎀"], 3: ["乐", "😄"], 4: ["乐", "😄"] },
    "li": { 1: ["梨", "🍐"], 2: ["梨", "🍐"], 3: ["礼", "🎁"], 4: ["力", "💪"] },
    "lu": { 1: ["噜", "💤"], 2: ["炉", "🔥"], 3: ["鲁", "🐟"], 4: ["鹿", "🦌"] },
    "lü": { 1: ["驴", "🐴"], 2: ["驴", "🐴"], 3: ["旅", "🎒"], 4: ["绿", "💚"] },
    "ga": { 1: ["嘎", "🦆"], 2: ["嘎", "🦆"], 3: ["嘎", "🦆"], 4: ["尬", "😅"] },
    "ge": { 1: ["歌", "🎵"], 2: ["格", "📐"], 3: ["葛", "🌿"], 4: ["个", "☝️"] },
    "gu": { 1: ["姑", "👩"], 2: ["骨", "🦴"], 3: ["鼓", "🥁"], 4: ["故", "📖"] },
    "gou": { 1: ["沟", "🌊"], 2: ["狗", "🐶"], 3: ["狗", "🐶"], 4: ["够", "👌"] },
    "ka": { 1: ["咖", "☕"], 2: ["卡", "💳"], 3: ["卡", "💳"], 4: ["卡", "💳"] },
    "ke": { 1: ["颗", "🌰"], 2: ["壳", "🐚"], 3: ["渴", "🥤"], 4: ["课", "📚"] },
    "ku": { 1: ["哭", "😢"], 2: ["苦", "😣"], 3: ["苦", "😣"], 4: ["裤", "👖"] },
    "ha": { 1: ["哈", "😄"], 2: ["蛤", "🐸"], 3: ["哈", "😄"], 4: ["哈", "😄"] },
    "he": { 1: ["喝", "🥤"], 2: ["河", "🏞️"], 3: ["荷", "🌸"], 4: ["贺", "🎉"] },
    "hu": { 1: ["呼", "💨"], 2: ["狐", "🦊"], 3: ["虎", "🐯"], 4: ["护", "🛡️"] },
    "hai": { 1: ["嗨", "👋"], 2: ["孩", "👶"], 3: ["海", "🌊"], 4: ["害", "🙈"] },
    "hao": { 1: ["好", "👍"], 2: ["号", "🎺"], 3: ["好", "👍"], 4: ["号", "🔢"] },
    "ji": { 1: ["鸡", "🐔"], 2: ["集", "📦"], 3: ["几", "🔢"], 4: ["记", "📝"] },
    "ju": { 1: ["居", "🏠"], 2: ["菊", "🌼"], 3: ["举", "🙌"], 4: ["巨", "🦖"] },
    "qi": { 1: ["七", "7️⃣"], 2: ["骑", "🚲"], 3: ["起", "🌅"], 4: ["气", "🎈"] },
    "qu": { 1: ["区", "🗺️"], 2: ["渠", "🌊"], 3: ["取", "🤲"], 4: ["去", "🚶"] },
    "xi": { 1: ["西", "🍉"], 2: ["习", "✏️"], 3: ["洗", "💧"], 4: ["戏", "🎭"] },
    "xu": { 1: ["须", "👨"], 2: ["徐", "🐢"], 3: ["许", "🌠"], 4: ["序", "📋"] },
    "xing": { 1: ["星", "⭐"], 2: ["行", "🚶"], 3: ["醒", "☀️"], 4: ["杏", "🍑"] },
    "zha": { 1: ["扎", "💉"], 2: ["炸", "💥"], 3: ["眨", "😉"], 4: ["榨", "🍊"] },
    "zhe": { 1: ["遮", "☂️"], 2: ["折", "📄"], 3: ["者", "🧑"], 4: ["这", "👇"] },
    "zhi": { 1: ["知", "💡"], 2: ["直", "📏"], 3: ["纸", "📄"], 4: ["志", "🚩"] },
    "zhu": { 1: ["猪", "🐷"], 2: ["竹", "🎋"], 3: ["煮", "🍲"], 4: ["住", "🏠"] },
    "cha": { 1: ["叉", "🍴"], 2: ["茶", "🍵"], 3: ["查", "🔍"], 4: ["岔", "🔀"] },
    "che": { 1: ["车", "🚗"], 2: ["扯", "🎀"], 3: ["扯", "🎀"], 4: ["撤", "⬅️"] },
    "chi": { 1: ["吃", "🍎"], 2: ["池", "🏊"], 3: ["尺", "📏"], 4: ["翅", "🦋"] },
    "chu": { 1: ["出", "🚪"], 2: ["除", "➗"], 3: ["楚", "✨"], 4: ["处", "📍"] },
    "sha": { 1: ["沙", "🏖️"], 2: ["啥", "❓"], 3: ["傻", "🤪"], 4: ["厦", "🏢"] },
    "she": { 1: ["奢", "💎"], 2: ["蛇", "🐍"], 3: ["舍", "🏠"], 4: ["射", "🏹"] },
    "shi": { 1: ["狮", "🦁"], 2: ["石", "⛰️"], 3: ["使", "✨"], 4: ["是", "✅"] },
    "shu": { 1: ["书", "📖"], 2: ["熟", "🍚"], 3: ["鼠", "🐭"], 4: ["树", "🌳"] },
    "re": { 1: ["热", "🔥"], 2: ["热", "🔥"], 3: ["惹", "😜"], 4: ["热", "🔥"] },
    "ri": { 1: ["日", "☀️"], 2: ["日", "☀️"], 3: ["日", "☀️"], 4: ["日", "☀️"] },
    "ru": { 1: ["如", "✨"], 2: ["如", "✨"], 3: ["乳", "🥛"], 4: ["入", "🚪"] },
    "za": { 1: ["扎", "🎀"], 2: ["砸", "🔨"], 3: ["咋", "❓"], 4: ["杂", "🎨"] },
    "zi": { 1: ["滋", "💦"], 2: ["紫", "🟣"], 3: ["紫", "🟣"], 4: ["字", "✍️"] },
    "zu": { 1: ["租", "🏠"], 2: ["足", "⚽"], 3: ["祖", "👴"], 4: ["组", "🧩"] },
    "zao": { 1: ["糟", "😵"], 2: ["凿", "⛏️"], 3: ["早", "☀️"], 4: ["造", "🏗️"] },
    "ca": { 1: ["擦", "✨"], 2: ["擦", "✨"], 3: ["擦", "✨"], 4: ["擦", "✨"] },
    "cao": { 1: ["操", "🤸"], 2: ["槽", "🌊"], 3: ["草", "🌿"], 4: ["草", "🌿"] },
    "ci": { 1: ["刺", "🌵"], 2: ["词", "📖"], 3: ["此", "👇"], 4: ["刺", "🌵"] },
    "cu": { 1: ["粗", "🌳"], 2: ["促", "⚡"], 3: ["醋", "🍾"], 4: ["醋", "🍾"] },
    "sa": { 1: ["撒", "🎉"], 2: ["洒", "🚿"], 3: ["洒", "🚿"], 4: ["飒", "😎"] },
    "san": { 1: ["三", "3️⃣"], 2: ["伞", "☂️"], 3: ["伞", "☂️"], 4: ["散", "🌸"] },
    "si": { 1: ["丝", "🎀"], 2: ["死", "💀"], 3: ["四", "4️⃣"], 4: ["四", "4️⃣"] },
    "su": { 1: ["苏", "🌸"], 2: ["俗", "🎭"], 3: ["素", "🥗"], 4: ["速", "🏎️"] },
    "ya": { 1: ["鸭", "🦆"], 2: ["牙", "🦷"], 3: ["哑", "🤫"], 4: ["亚", "🏆"] },
    "ye": { 1: ["椰", "🥥"], 2: ["爷", "👴"], 3: ["野", "🏕️"], 4: ["叶", "🍃"] },
    "yi": { 1: ["衣", "👕"], 2: ["姨", "👩"], 3: ["椅", "🏠"], 4: ["意", "💡"] },
    "yu": { 1: ["淤", "🌊"], 2: ["鱼", "🐟"], 3: ["雨", "🌧️"], 4: ["玉", "💎"] },
    "yang": { 1: ["央", "🏛️"], 2: ["羊", "🐑"], 3: ["仰", "👀"], 4: ["样", "✨"] },
    "wa": { 1: ["蛙", "🐸"], 2: ["娃", "👶"], 3: ["瓦", "🧱"], 4: ["袜", "🧦"] },
    "wo": { 1: ["窝", "🏠"], 2: ["蜗", "🐌"], 3: ["我", "🙋"], 4: ["握", "🤝"] },
    "wu": { 1: ["乌", "🐦"], 2: ["无", "❌"], 3: ["五", "5️⃣"], 4: ["雾", "🌫️"] }
  };

  // 魔法任务预设（引导小朋友拼出常见动物和物品）
  const blendChallenges = [
    { initial: "m", final: "ao", tone: 1, label: "拼出可爱的小猫 🐱 (māo)" },
    { initial: "g", final: "ou", tone: 3, label: "拼出忠诚的小狗 🐶 (gǒu)" },
    { initial: "t", final: "u", tone: 4, label: "拼出蹦蹦跳的小兔 🐰 (tù)" },
    { initial: "y", final: "u", tone: 2, label: "拼出水里游的小鱼 🐟 (yú)" },
    { initial: "j", final: "ü", tone: 2, label: "考考你！拼出小菊花 🌼 (jú)" },
    { initial: "zh", final: "u", tone: 1, label: "拼出粉粉的小猪 🐷 (zhū)" },
    { initial: "sh", final: "u", tone: 1, label: "拼出爱看的图画书 📖 (shū)" },
    { initial: "ch", final: "e", tone: 1, label: "拼出跑得快的小汽车 🚗 (chē)" },
    { initial: "x", final: "ing", tone: 1, label: "拼出亮晶晶的星星 ⭐ (xīng)" },
    { initial: "b", final: "a", tone: 4, label: "拼出超棒的爸爸 👨 (bà)" }
  ];

  // 可爱贴纸商店
  const stickers = [
    { id: "st-panda", emoji: "🐼", name: "功夫熊猫", cost: 2 },
    { id: "st-dino", emoji: "🦖", name: "小恐龙", cost: 4 },
    { id: "st-unicorn", emoji: "🦄", name: "独角兽", cost: 6 },
    { id: "st-rocket", emoji: "🚀", name: "小火箭", cost: 8 },
    { id: "st-rainbow", emoji: "🌈", name: "彩虹糖", cost: 10 },
    { id: "st-whale", emoji: "🐳", name: "蓝鲸宝宝", cost: 12 },
    { id: "st-berry", emoji: "🍓", name: "甜草莓", cost: 15 },
    { id: "st-crown", emoji: "👑", name: "拼音小王冠", cost: 18 },
    { id: "st-trophy", emoji: "🏆", name: "超级冠军杯", cost: 25 }
  ];

  return {
    initials,
    finals,
    whole,
    toneSets,
    toneMeta,
    blendLexicon,
    blendChallenges,
    stickers,
    applyTone
  };
})();
