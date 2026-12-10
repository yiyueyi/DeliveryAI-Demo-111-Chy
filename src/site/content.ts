export type DishCategory = 'broth' | 'dish' | 'set'

export type DishKind = 'spicy' | 'tomato' | 'mushroom' | 'tripe' | 'beef' | 'shrimp' | 'cake' | 'dual'

export interface Dish {
  id: string
  name: string
  category: DishCategory
  kind: DishKind
  description: string
  tags: string[]
  badge?: string
  pairing: string[]
}

export interface Store {
  id: string
  city: string
  name: string
  address: string
  hours: string
  tags: string[]
  open: boolean
}

export interface ServiceHighlight {
  id: 'care' | 'party' | 'birthday'
  title: string
  subtitle: string
  description: string
  items: string[]
}

export const navLinks = [
  { id: 'story', label: '品牌故事' },
  { id: 'menu', label: '招牌锅底' },
  { id: 'services', label: '服务亮点' },
  { id: 'reserve', label: '门店预约' },
] as const

export const heroStats = [
  { value: '1994', label: '品牌创立' },
  { value: '1000+', label: '全球门店' },
  { value: '30 年+', label: '火锅匠心' },
]

export const brandStats = [
  { value: '1994', label: '创立于四川简阳' },
  { value: '1000+', label: '全球门店' },
  { value: '30 年+', label: '火锅与服务经验' },
  { value: '10 万+', label: '并肩同行的伙伴' },
]

export const timeline = [
  { year: '1994', title: '四张桌子，一口铜锅', text: '海底捞在四川简阳起步，把“让人开心”写进火锅生意。' },
  { year: '2012', title: '走出国门', text: '海外首店落地新加坡，让热气与欢笑跨越语言。' },
  { year: '2018', title: '登陆资本市场', text: '在香港联交所上市，服务体系成为行业教科书。' },
  { year: '今天', title: '全球欢聚现场', text: '千家门店，同一种热闹；每一桌，都是值得记住的相聚。' },
]

export const dishCategories: { id: 'all' | DishCategory; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'broth', label: '招牌锅底' },
  { id: 'dish', label: '必点菜品' },
  { id: 'set', label: '欢聚套餐' },
]

export const dishCategoryLabel: Record<DishCategory, string> = {
  broth: '招牌锅底',
  dish: '必点菜品',
  set: '欢聚套餐',
}

export const dishes: Dish[] = [
  {
    id: 'spicy-pot',
    name: '牛油麻辣锅',
    category: 'broth',
    kind: 'spicy',
    description: '三十余味香料与醇厚牛油慢火炒制，越煮越香，越辣越上头。',
    tags: ['镇店招牌', '麻辣过瘾'],
    badge: '镇店之宝',
    pairing: ['捞派毛肚', '手打虾滑', '冰镇酸梅汤'],
  },
  {
    id: 'tomato-pot',
    name: '番茄浓汤锅',
    category: 'broth',
    kind: 'tomato',
    description: '整颗番茄慢熬成沙，酸甜浓郁，先喝一碗汤再涮菜。',
    tags: ['酸甜开胃', '老少皆宜'],
    pairing: ['捞派滑牛肉', '手工宽粉', '田园时蔬'],
  },
  {
    id: 'mushroom-pot',
    name: '菌汤养生锅',
    category: 'broth',
    kind: 'mushroom',
    description: '山野菌菇与老鸡同煨，汤色金亮，鲜香层层铺开。',
    tags: ['鲜香清润', '先汤后涮'],
    pairing: ['山野菌菇拼盘', '鲜切牛肉', '手打虾滑'],
  },
  {
    id: 'tripe',
    name: '捞派毛肚',
    category: 'dish',
    kind: 'tripe',
    description: '七上八下十五秒，脆到听见声音，是每桌必点的开场白。',
    tags: ['爽脆弹牙', '涮煮 15 秒'],
    badge: '人气 TOP 1',
    pairing: ['牛油麻辣锅', '蒜泥香油碟'],
  },
  {
    id: 'beef',
    name: '捞派滑牛肉',
    category: 'dish',
    kind: 'beef',
    description: '现切现腌，涮足三十秒，嫩到会打滑。',
    tags: ['嫩滑多汁', '现切现腌'],
    pairing: ['番茄浓汤锅', '菌汤养生锅'],
  },
  {
    id: 'shrimp',
    name: '手打虾滑',
    category: 'dish',
    kind: 'shrimp',
    description: '九成虾肉手工摔打，Q 弹鲜甜，一勺一个满足。',
    tags: ['手打现制', '弹嫩鲜甜'],
    pairing: ['菌汤养生锅', '柠檬青桔饮'],
  },
  {
    id: 'birthday-set',
    name: '生日欢聚套餐',
    category: 'set',
    kind: 'cake',
    description: '长寿面、生日歌、灯牌与惊喜仪式，把这一天变成全场的高光。',
    tags: ['生日仪式', '惊喜氛围'],
    badge: '仪式感拉满',
    pairing: ['牛油麻辣锅', '番茄浓汤锅', '生日长寿面'],
  },
  {
    id: 'duo-set',
    name: '鸳鸯双人套餐',
    category: 'set',
    kind: 'dual',
    description: '一辣一鲜双锅底，配齐毛肚、牛肉与时蔬，两个人刚刚好。',
    tags: ['双人小聚', '鸳鸯双锅'],
    pairing: ['牛油麻辣锅', '番茄浓汤锅', '捞派毛肚'],
  },
]

export const services: ServiceHighlight[] = [
  {
    id: 'care',
    title: '贴心服务',
    subtitle: '等位不无聊，落座即照顾',
    description: '从一杯热饮到一副眼镜布，把细小的需要提前想到。',
    items: ['等位小吃与饮品', '免费美甲 · 擦鞋', '围裙 · 手机袋 · 儿童乐园'],
  },
  {
    id: 'party',
    title: '聚会场景',
    subtitle: '无论几人，都能尽兴',
    description: '家庭聚餐、朋友小聚、商务宴请，都有合适的锅与桌。',
    items: ['多人圆桌与包间', '定制菜品组合', '安静商务包间'],
  },
  {
    id: 'birthday',
    title: '生日体验',
    subtitle: '把生日，过成全场的高光',
    description: '灯牌、生日歌与长寿面，一起把祝福喊得足够大声。',
    items: ['生日灯牌与祝福', '长寿面 · 小蛋糕', '惊喜仪式与合影'],
  },
]

export const cities = ['北京', '上海', '成都', '深圳'] as const

export const stores: Store[] = [
  { id: 'bj-1', city: '北京', name: '海底捞火锅（王府井店）', address: '东城区王府井大街 138 号 6 层', hours: '10:00 – 次日 02:00', tags: ['可订包间', '等位美甲'], open: true },
  { id: 'bj-2', city: '北京', name: '海底捞火锅（望京 SOHO 店）', address: '朝阳区望京街 10 号 SOHO 塔 1 三层', hours: '10:30 – 23:30', tags: ['商务包间', '停车便利'], open: true },
  { id: 'bj-3', city: '北京', name: '海底捞火锅（西单店）', address: '西城区西单北大街 131 号 7 层', hours: '11:00 – 24:00', tags: ['近地铁', '生日仪式'], open: true },
  { id: 'sh-1', city: '上海', name: '海底捞火锅（人民广场店）', address: '黄浦区南京西路 288 号 5 层', hours: '10:00 – 次日 01:00', tags: ['可订包间', '近地铁'], open: true },
  { id: 'sh-2', city: '上海', name: '海底捞火锅（徐家汇店）', address: '徐汇区漕溪北路 88 号 4 层', hours: '10:30 – 24:00', tags: ['等位美甲', '亲子友好'], open: true },
  { id: 'sh-3', city: '上海', name: '海底捞火锅（陆家嘴店）', address: '浦东新区世纪大道 8 号 6 层', hours: '11:00 – 次日 01:30', tags: ['江景包间', '商务宴请'], open: true },
  { id: 'cd-1', city: '成都', name: '海底捞火锅（春熙路店）', address: '锦江区春熙路南段 8 号 5 层', hours: '10:00 – 次日 02:00', tags: ['旗舰门店', '等位小吃'], open: true },
  { id: 'cd-2', city: '成都', name: '海底捞火锅（天府三街店）', address: '高新区天府三街 69 号 3 层', hours: '10:30 – 24:00', tags: ['可订包间', '停车便利'], open: true },
  { id: 'cd-3', city: '成都', name: '海底捞火锅（建设路店）', address: '成华区建设路 26 号 4 层', hours: '11:00 – 次日 01:00', tags: ['夜宵热门', '生日仪式'], open: true },
  { id: 'sz-1', city: '深圳', name: '海底捞火锅（福田 COCO Park 店）', address: '福田区福华三路 269 号 3 层', hours: '10:00 – 次日 01:00', tags: ['可订包间', '近地铁'], open: true },
  { id: 'sz-2', city: '深圳', name: '海底捞火锅（南山海岸城店）', address: '南山区文心五路 33 号 4 层', hours: '10:30 – 24:00', tags: ['等位美甲', '亲子友好'], open: true },
  { id: 'sz-3', city: '深圳', name: '海底捞火锅（罗湖万象城店）', address: '罗湖区宝安南路 1881 号 5 层', hours: '11:00 – 次日 01:30', tags: ['商务包间', '生日仪式'], open: true },
]

export const timeSlots = ['11:30', '12:00', '12:30', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00']

export const guestOptions = ['1 人', '2 人', '3–4 人', '5–6 人', '7–8 人', '8 人以上']

export const marqueeWords = ['沸腾', '欢聚', '服务', '匠心', '热闹', '惊喜', '陪伴', '尽兴']
