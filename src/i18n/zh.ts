/**
 * Simplified Chinese for the site's data (products, regions, certifications, process).
 * Interface text lives next to the English in each component, as t("English", "中文").
 * Fish and shrimp names follow the trade names Chinese importers use.
 */

export const ZH_PRODUCTS: Record<string, { name: string; description: string }> = {
  grouper: { name: "石斑鱼", description: "肉质紧实、呈蒜瓣状的岩礁鱼，是高端宴席的主菜之选。" },
  wahoo: { name: "刺鲅", description: "游速极快的远洋鱼，肉质瘦而细腻，非常适合炙烤。" },
  "goat-fish": { name: "羊鱼", description: "细嫩鲜甜的岩礁鱼，深受南亚与海湾地区厨房喜爱。" },
  emperor: { name: "龙占鱼", description: "白肉紧实、味道清爽的岩礁鱼，清蒸、炙烤皆宜。" },
  trevally: { name: "鲹鱼", description: "肌肉发达、肉质厚实，是亚洲市场稳定可靠的出口品种。" },
  "mahi-mahi": { name: "鲯鳅鱼", description: "色彩鲜艳的远洋鱼，肉质紧实微甜，是全球流行的炙烤用鱼。" },
  "sea-tiger-shrimp": { name: "海捕虎虾", description: "个大、带斑纹，肉质紧实、味道浓郁，是顶级出口虾种。" },
  "black-tiger-shrimp": { name: "黑虎虾", description: "经典的黑纹虎虾，以个头、色泽和口感闻名全球。" },
  "red-ring-shrimp": { name: "深海红虾", description: "深海虾种，色泽鲜红，味道清甜细腻。" },
  "bamboo-flower-shrimp": { name: "竹花虾", description: "体型纤细、花纹细密的近海虾，以清甜口感著称。" },
  "sea-white-shrimp": { name: "海捕白虾", description: "色泽洁白、肉质细嫩，味道温和清甜，适合各国菜系。" },
  "vannamei-shrimp": { name: "南美白对虾", description: "全球养殖量最大的虾种：规格统一、味道清甜、供应稳定。" },
  "flower-shrimp": { name: "短沟对虾（花虾）", description: "带环纹、风味浓郁、肉质紧实，是出口市场的抢手品种。" },
  "kavikadi-shrimp": { name: "角突仿对虾", description: "喀拉拉近海的小型虾，味道清甜，是当地菜肴的常用食材。" },
  "naran-shrimp": { name: "印度白对虾", description: "经典的印度白虾，肉质细嫩，甜度适中。" },
  "khoodan-shrimp": { name: "独角新对虾", description: "近海虾种，口感弹牙，适合传统做法与出口加工。" },
  "poovalan-shrimp": { name: "道氏新对虾", description: "来自喀拉拉回水区的小型虾，风味鲜美，天然清甜。" },
  "reef-cod": { name: "双棘石斑鱼", description: "白肉温和、脂肪少，用途广泛，深受各地厨师青睐。" },
  "sea-bream": { name: "金头鲷", description: "带粉色光泽的地中海经典鱼种，在阿拉伯海洋流中长成，品质出众。" },
  "pearl-spot": { name: "珍珠斑鱼", description: "喀拉拉人钟爱的 Karimeen，一种细嫩的咸淡水特产鱼。" },
  mullet: { name: "鲻鱼", description: "河口经典鱼种，风味独特，为全球高端市场精心捕捞。" },
  sardine: { name: "沙丁鱼", description: "马拉巴尔海岸的银色鱼群，富含鱼油营养，可规模化供应。" },
  anchovy: { name: "凤尾鱼", description: "小而鲜、味道浓郁，是众多菜系的鲜味之源。" },
  barracuda: { name: "金梭鱼", description: "瘦而紧实的顶级掠食鱼，肉质有个性，装盘效果出众。" },
  "leather-jacket": { name: "马面鱼", description: "低调的好鱼：白肉细嫩清甜，越来越受厨房欢迎。" },
  scad: { name: "圆鲹", description: "色泽明亮、风味饱满的远洋鱼，是南亚与东亚的常用品种。" },
  marlin: { name: "枪鱼", description: "名贵的旗鱼类，肉质厚实如牛肉，专供高端餐饮。" },
  swordfish: { name: "剑鱼", description: "经典的炙烤用鱼，肉厚味淡，全球需求稳定。" },
  cuttlefish: { name: "虎斑乌贼", description: "肉厚雪白、口感细致，是烩饭和炙烤的首选。" },
  octopus: { name: "章鱼", description: "按规格和品质人工分级，主要销往地中海与日本市场。" },
  tuna: { name: "黄鳍金枪鱼", description: "捕自阿拉伯海的优质黄鳍金枪鱼。" },
  "seer-fish": { name: "马鲛鱼", description: "优质康氏马鲛，肉质丰厚饱满。" },
  "red-snapper": { name: "红鲷鱼", description: "白肉清甜细嫩，全球广受欢迎。" },
  pomfret: { name: "银鲳", description: "银色鲳鱼，国际市场上的热门佳品。" },
  "black-pomfret": { name: "黑鲳", description: "银鲳的近亲，风味浓郁，肉色更深、更紧实。" },
  mackerel: { name: "鲭鱼", description: "富含 Omega-3，捕自喀拉拉海域。" },
  "ribbon-fish": { name: "带鱼", description: "身形修长、通体银白，出口市场的热门品种。" },
  shrimp: { name: "Thelly 虾（道氏新对虾）", description: "喀拉拉的招牌虾，味道清甜，出口品质上乘。" },
  squid: { name: "鱿鱼", description: "优质鱿鱼，按国际海产品市场标准加工包装。" },
};

/** Cut and pack names. Shrimp trade codes stay, with the Chinese meaning. */
export const ZH_FORMS: Record<string, string> = {
  Whole: "整条",
  "Whole Round": "原条",
  Fillet: "鱼片",
  Portions: "分切块",
  "H&G": "去头去脏",
  Steak: "鱼排",
  Steaks: "鱼排",
  Loin: "鱼柳",
  Cubes: "切块",
  WGGS: "去鳃去脏去鳞",
  Cleaned: "已清理",
  Skinless: "去皮",
  Dried: "干品",
  Cut: "切段",
  IQF: "IQF 单冻",
  Block: "块冻",
  HOSO: "HOSO 带头带壳",
  HLSO: "HLSO 去头带壳",
  PUD: "PUD 去壳未去肠",
  PD: "PD 去壳去肠",
  PDTO: "PDTO 去壳留尾",
  Tubes: "筒",
  Rings: "圈",
  "T&T": "筒和须",
  Tentacles: "须",
};

export const ZH_CERTS: Record<string, { name: string; note: string }> = {
  BRCGS: { name: "BRCGS 食品安全", note: "全球食品安全标准" },
  "ISO 22000": { name: "ISO 22000:2018", note: "食品安全管理体系" },
  HACCP: { name: "HACCP", note: "危害分析与关键控制点" },
  USFDA: { name: "USFDA", note: "美国食品药品监督管理局" },
  SFDA: { name: "SFDA", note: "沙特食品药品管理局" },
  FSSAI: { name: "FSSAI", note: "印度食品安全与标准局" },
};

export const ZH_DIRECTORS: Record<string, { role: string; experience: string }> = {
  "Ismail Manoj": { role: "董事总经理", experience: "30 余年国际海产品贸易经验" },
  "Mohammed Nahid": { role: "运营总监", experience: "负责运营、物流与全球合规" },
};

export const ZH_STAGES = [
  { title: "捕捞", body: "来自阿拉伯海持证船队的渔获。" },
  { title: "分级", body: "上岸即按品种、规格和鲜度人工分级。" },
  { title: "加工", body: "在温控、符合 HACCP 的车间内清洗、分切和处理。" },
  { title: "冷冻", body: "数小时内完成速冻或 IQF 单冻，锁住口感与色泽。" },
  { title: "检验", body: "感官、物理、微生物及金属探测检验。" },
  { title: "包装", body: "按买家和目的国要求镀冰衣、真空包装并装入外箱。" },
  { title: "发运", body: "每周经科钦港以冷藏集装箱发运。" },
];

/** Where each temperature in the cold chain is measured. */
export const ZH_COLD_WHERE = ["海水表层", "片冰上", "加工车间", "速冻机", "产品中心", "冷库", "冷藏集装箱"];

export const ZH_CONTINENTS: Record<string, { name: string; tagline: string }> = {
  asia: { name: "亚洲", tagline: "我们规模最大、合作最久的出口区域" },
  europe: { name: "欧洲", tagline: "高端零售与餐饮渠道" },
  africa: { name: "非洲", tagline: "快速增长的海产品出口市场" },
  americas: { name: "北美及加勒比", tagline: "特色海产品市场" },
  oceania: { name: "大洋洲", tagline: "高端太平洋市场" },
};

export const ZH_COUNTRIES: Record<string, { name: string; note: string }> = {
  CN: { name: "中国", note: "上海港" },
  IR: { name: "伊朗", note: "阿巴斯港" },
  IL: { name: "以色列", note: "海法港" },
  MY: { name: "马来西亚", note: "巴生港" },
  PH: { name: "菲律宾", note: "马尼拉港" },
  SA: { name: "沙特阿拉伯", note: "吉达港" },
  KR: { name: "韩国", note: "釜山港" },
  TW: { name: "中国台湾", note: "高雄港" },
  TH: { name: "泰国", note: "林查班港" },
  TR: { name: "土耳其", note: "梅尔辛港" },
  AE: { name: "阿联酋", note: "杰贝阿里港" },
  VN: { name: "越南", note: "胡志明港" },
  FR: { name: "法国", note: "勒阿弗尔港" },
  DE: { name: "德国", note: "汉堡港" },
  GR: { name: "希腊", note: "比雷埃夫斯港" },
  IT: { name: "意大利", note: "热那亚港" },
  LT: { name: "立陶宛", note: "克莱佩达港" },
  NL: { name: "荷兰", note: "鹿特丹港" },
  PT: { name: "葡萄牙", note: "里斯本港" },
  ES: { name: "西班牙", note: "瓦伦西亚港" },
  DZ: { name: "阿尔及利亚", note: "阿尔及尔港" },
  CM: { name: "喀麦隆", note: "杜阿拉港" },
  MU: { name: "毛里求斯", note: "路易港" },
  RE: { name: "留尼汪岛", note: "勒波尔港" },
  TN: { name: "突尼斯", note: "拉德斯港" },
  DO: { name: "多米尼加共和国", note: "考塞多港" },
  GP: { name: "瓜德罗普", note: "皮特尔角城" },
  MQ: { name: "马提尼克", note: "法兰西堡" },
  AU: { name: "澳大利亚", note: "墨尔本港" },
};
