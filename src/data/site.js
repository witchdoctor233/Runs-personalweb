// 站点内容数据 —— 改文案 / 加项目 / 换素材，只改这个文件
//
// 【素材约定】把真实文件放进 public/works/<项目 id>/ 目录，页面会自动识别并展示，
// 不需要改任何代码。文件还没放时，对应位置会显示「待放入 xxx」的占位块。
// 各项目建议的文件名见下面 media 数组里的 src。
//
// 【必填提醒】每个项目的 insight（洞察）和 bigIdea（核心创意概念）目前是 null，
// 这两项是策划岗最看重的判断依据，必须由你本人填写——别人替你编，面试一问就露。
// 填写示例见 public/works/README.md

export const profile = {
  name: '张东元',
  brand: '润舒', // 导航栏 logo 显示名
  nameEn: 'ZHANG DONGYUAN',
  role: ['广告创意', '品牌营销', '内容制作', 'AI 创作'],
  school: '天津师范大学 · 广告学 · 本科',
  grade: '2028 届',
  location: '中国 · 天津',
  phone: '18802296618',
  email: 'dyzhang2028@163.com',
  wechat: 'Fantasy611_',
  intent: '求职意向：策划 / 创意 / 运营（实习）',
  intro:
    '天津师范大学广告学 2028 届本科生。比起关在屋里憋漂亮大词，更习惯先盯住人在具体生活里的真实反应，再一路把它拍成片子、落到现场。',
  // 简历 PDF 放到 public/works/profile/张东元_简历.pdf 后自动出现下载按钮
  resumePdf: '/works/profile/resume.pdf',
  // 微信二维码图片，放到 public/works/profile/wechat-qr.jpg 后自动显示
  wechatQr: '/works/profile/wechat-qr.jpg',
}

// Hero 主标题：一句态度，比罗列能力标签记得住。可自行改成你想说的话
export const headline = {
  lines: ['做点', '有意思的'],
  accent: '而不是停在想法',
}

// 数据口径已修正：不再把「入围」混进「获奖」，也不用凑数的指标
export const stats = [
  { value: '1,000+', label: '校园地推触达用户' },
  { value: '3', label: '项赛事获奖 · 一等/三等/优秀' },
  { value: '5', label: '项赛事入围' },
  { value: '1', label: '个真实品牌服务项目' },
]

export const contactRows = [
  { label: '邮箱', value: profile.email, href: `mailto:${profile.email}` },
  { label: '电话', value: profile.phone, href: `tel:${profile.phone}` },
  { label: '微信', value: profile.wechat },
  { label: '城市', value: '中国 · 天津' },
]

export const socials = [
  { label: '微信', handle: profile.wechat, href: '#' },
  { label: '站酷', handle: 'Works / ZDY', href: '#' },
  { label: '小红书', handle: '广告学 · 张东元', href: '#' },
  { label: '抖音', handle: '视频作品', href: '#' },
]

export const education = [
  {
    period: '2024.09 — 2028.06',
    title: '天津师范大学 · 广告学 · 本科',
    desc: '主修课程：广告策划创意、广告文案、广告摄影、影视广告制作、消费者行为学、传播学概论等。',
  },
]

export const capabilities = [
  {
    no: '01',
    title: '消费者洞察',
    desc: '基于目标受众画像与传播场景分析，完成洞察报告，精准定位品牌传播切入点。',
    tags: ['受众画像', '传播场景', '洞察报告'],
  },
  {
    no: '02',
    title: '创意策划',
    desc: '从核心创意概念到整合传播策略，独立完成策划案撰写与方案路演呈现。',
    tags: ['创意概念', '整合传播', '方案路演'],
  },
  {
    no: '03',
    title: '影视广告制作',
    desc: '独立撰写广告脚本与分镜脚本，主导拍摄执行，完成后期剪辑与成片制作。',
    tags: ['脚本', '分镜', '拍摄', '剪辑'],
  },
  {
    no: '04',
    title: '品牌营销执行',
    desc: '主导校园营销活动策划，统筹现场执行流程，设计招募策略并落地地推动作。',
    tags: ['活动策划', '现场统筹', '地推执行'],
  },
  {
    no: '05',
    title: 'AI 辅助创意工作流',
    desc: '用 ChatGPT / Kimi / 豆包 / 即梦搭建「检索→分析→洞察→创意→脚本→视觉→输出」全链路工作流。',
    tags: ['ChatGPT', 'Kimi', '豆包', '即梦'],
  },
  {
    no: '06',
    title: '设计与内容工具',
    desc: '熟练使用剪映、Photoshop、Premiere Pro、Illustrator 完成视觉方案与内容输出。',
    tags: ['剪映', 'PS', 'PR', 'AI'],
  },
]

export const toolStrip = [
  '剪映',
  'Photoshop',
  'Premiere Pro',
  'Illustrator',
  'PowerPoint',
  'Excel',
  'ChatGPT',
  'Kimi',
  '豆包',
  '即梦',
]

// AI 工作流：做成可视化链路，这是你相对同龄人最大的差异化
export const aiWorkflow = [
  { no: '01', step: '资料检索', tools: 'ChatGPT / Kimi', desc: '竞品与传播环境快速扫描' },
  { no: '02', step: '市场分析', tools: 'Kimi / 豆包', desc: '品类趋势与人群特征梳理' },
  { no: '03', step: '消费者洞察', tools: 'ChatGPT', desc: '从人群痛点收敛传播切入点' },
  { no: '04', step: '创意策划', tools: 'ChatGPT', desc: '批量生成方向后人工收敛' },
  { no: '05', step: '脚本 / 文案', tools: 'ChatGPT / 豆包', desc: '广告脚本与分镜文案' },
  { no: '06', step: '视觉方案', tools: '即梦', desc: '参考图与分镜视觉稿' },
  { no: '07', step: '内容输出', tools: '剪映 / PR', desc: '成片与物料落地' },
]

export { projects, projectFilters } from './projects'
