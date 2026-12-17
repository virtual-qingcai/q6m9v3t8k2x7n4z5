/* ==========================================================================
   龙门石窟数字保护实验室 · 数据底座综合平台
   Structured Official Content Dataset (Verified against all DOCX / PPTX / PNGs)
   ========================================================================== */

window.LONGMEN_DATA = {
  homeModules: [
    {
      id: 'lab-overview',
      title: '实验室总览',
      en: 'Laboratory Overview',
      badge: 'CORE PLATFORM · 01',
      desc: '以数字科技赋能石窟保护与研究，构建集二维、三维、人工智能、光谱、存储算力及数字交互于一体的综合实验平台。',
      heroImg: './assets/collection-dec/lab.webp',
      icon: 'layers'
    },
    {
      id: 'repository',
      title: '文物数字资源库',
      en: 'Digital Heritage Repository',
      badge: 'HERITAGE ARCHIVE · 02',
      desc: '汇聚石窟本体、流散文物、院藏文物与考古文献等多源文物数字档案，实现标准化编目、分级授权与快速检索。',
      heroImg: './assets/display/collection-library-main.f13ae8a3a83d.webp',
      icon: 'database'
    },
    {
      id: 'projects',
      title: '数字项目管理',
      en: 'Digital Project Management',
      badge: 'CONSERVATION PROJECTS · 03',
      desc: '统筹石窟全域测绘、重点洞窟数字化保护工程与跨机构联合科研项目，全过程可视化跟踪里程碑与成果交付。',
      heroImg: './assets/collection-dec/projects.webp',
      icon: 'folder'
    },
    {
      id: 'outcomes',
      title: '数字化科研成果',
      en: 'Digital Research Outcomes',
      badge: 'SCIENTIFIC ACHIEVEMENTS · 04',
      desc: '以数字技术赋能石窟保护与研究，系统呈现流散文物复位、残损文物虚拟复原与微痕浅浮雕智能识别核心成果。',
      heroImg: './assets/collection-dec/research.webp',
      icon: 'flask'
    },
    {
      id: 'security',
      title: '数字资产管理与安全',
      en: 'Asset Management & Security',
      badge: 'TRUSTED GOVERNANCE · 05',
      desc: '建立数据使用七步合规闭环、全生命周期版本溯源与“主存储+本地+异地”三级容灾备份体系，守护千年数字资产。',
      heroImg: './assets/display/resource-governance-main.9c054e4c074b.webp',
      icon: 'shield'
    }
  ],

  showcaseCards: [
    {
      title: '石窟联测',
      description: '石窟空间基准联测与数字化采集',
      img: './assets/showcase-hd/survey-overview.png',
      target: { view: 'showcase', showcaseTopic: 'survey' }
    },
    {
      title: '数字成果展',
      description: '龙门石窟残损及流散文物数据聚合',
      img: './assets/showcase-hd/tour-ex-3.png',
      target: { view: 'showcase', showcaseTopic: 'tour', tourView: 'map', tourActiveIdx: null }
    },
    {
      title: '腾讯探元计划',
      description: '微痕浅浮雕高精度建模与纹饰建库检索',
      img: './assets/showcase-hd/tanyuan-2.png',
      target: { view: 'showcase', showcaseTopic: 'tanyuan' }
    },
    {
      title: '成果汇鉴',
      description: '龙门石窟荣誉与奖项汇总展示',
      img: './assets/showcase-hd/honor-1.png',
      target: { view: 'showcase', showcaseTopic: 'honors', honorPage: 0 }
    }
  ],

  showcase: {
    nav: [
      { id: 'survey', title: '石窟联测', en: 'JOINT SURVEY' },
      { id: 'tour', title: '数字成果展', en: 'DIGITAL ACHIEVEMENTS EXHIBITION' },
      { id: 'tanyuan', title: '腾讯探元计划', en: 'TANYUAN PROGRAM' },
      { id: 'honors', title: '成果汇鉴', en: 'HONORS & RECOGNITION' }
    ],

    /* 01 · 石窟联测 */
    survey: {
      eyebrow: 'TOPIC 01 · JOINT SURVEY',
      title: '石窟联测',
      heroImg: './assets/showcase-hd/survey-panorama.png',
      desc: '石窟联测是以统一空间基准为核心，对石窟寺及其周边环境开展的系统性测绘与数字化采集工程。通过三维激光扫描、近景摄影测量、无人机航测等多手段协同，构建毫米级精度的石窟空间坐标基准，为文物保护、虚拟修复与数字展示提供可量测、可追溯、可复用的数据底座。',
      motto: '统一基准 · 毫米精度 · 多源协同 · 成果复用',
      workflow: [
        {
          id: 'sv-1',
          step: 'STEP 01',
          title: '现场踏勘',
          sub: '摸清分布与现状',
          img: './assets/showcase-hd/survey-work-1.jpg',
          desc: '实地踏勘龙门东西山石窟崖体走向、洞窟空间分布、通视条件与周边伊河地形环境，系统梳理重点测区与困难遮挡区域，编制科学可行的联测布点与作业实施方案。'
        },
        {
          id: 'sv-2',
          step: 'STEP 02',
          title: '控制测量',
          sub: '建立统一基准',
          img: './assets/showcase-hd/survey-work-2.jpg',
          desc: '布设高精度 GNSS 与全站仪首级及加密控制网，打通东山、西山与伊河两岸三维坐标基准，确保全窟区跨洞窟、跨尺度测绘数据在同一坐标系下无缝衔接。'
        },
        {
          id: 'sv-3',
          step: 'STEP 03',
          title: '数据采集',
          sub: '多源协同采集',
          img: './assets/showcase-hd/survey-work-3.jpg',
          desc: '协同开展无人机倾斜摄影航测、地面三维激光扫描与近景摄影测量，兼顾崖壁大场景地形地貌与窟内造像微细结构，获取毫米级高精度点云与真彩色纹理影像。'
        },
        {
          id: 'sv-4',
          step: 'STEP 04',
          title: '数据处理',
          sub: '配准与精度检验',
          img: './assets/showcase-hd/survey-work-4.jpg',
          desc: '完成海量点云去噪、多站点精确配准、空三加密与三维网格重建及纹理映射，通过检查点逐项核验平面与高程误差，确保各项成果满足毫米级文物测绘规范。'
        },
        {
          id: 'sv-5',
          step: 'STEP 05',
          title: '成果验交',
          sub: '归档共享应用',
          img: './assets/showcase-hd/survey-work-5.png',
          desc: '按照石窟寺数字化建档标准完成成果质检、元数据编目与数据底座归档验交，输出实景三维模型、正射影像图与矢量测绘图，支撑保护监测、考古研究与数字展陈复用。'
        }
      ],
      areas: [
        {
          id: 'area-1',
          title: '西山石窟',
          en: 'WEST HILL GROTTOES',
          img: './assets/showcase-hd/survey-overview.png',
          desc: '西山崖面上窟龛密布，是龙门石窟开凿最早、规模最大的一处窟区，联测在此建立起统一的坐标基准。',
          detail: '西山石窟北起潜溪寺、南至极南洞，集中了北魏至盛唐最具代表性的大型皇家洞窟（如宾阳三洞、古阳洞、万佛洞、莲花洞与奉先寺）。联测工程通过天地一体多源采集，在西山构建起贯通全崖面的统一三维空间基准网。'
        },
        {
          id: 'area-2',
          title: '奉先寺',
          en: 'FENGXIAN TEMPLE',
          img: './assets/showcase-hd/survey-detail-1.png',
          desc: '奉先寺是龙门唐代著名的露天大像龛，依崖而凿，联测对其崖面与窟龛做了高精度三维重建。',
          detail: '作为龙门石窟规模最宏伟的唐代皇家露天大像龛，奉先寺大卢舍那像龛依崖开凿、体量巍峨。联测采用无人机航测与地面长/短距三维激光扫描融合方案，实现巨型崖壁、九尊大像及题记碑刻的毫米级一体化三维重建。'
        },
        {
          id: 'area-3',
          title: '东山石窟',
          en: 'EAST HILL GROTTOES',
          img: './assets/showcase-hd/survey-detail-2.png',
          desc: '东山崖面窟龛层叠，多为唐代开凿的中小洞窟，联测完成了窟区崖壁的毫米级采集与建档。',
          detail: '东山石窟与西山隔伊河相望，崖面窟龛层叠错落，汇聚擂鼓台三洞、看经寺、千手千眼观音龛等盛唐精品。联测工程与西山共用同一空间基准，完成了东山崖壁本体及洞窟群的高精度空间建档。'
        },
        {
          id: 'area-4',
          title: '万佛沟',
          en: 'WANFOGOU AREA',
          img: './assets/showcase-hd/survey-river.png',
          desc: '东山一侧的万佛沟崖壁上密布小型佛龛，联测逐龛采集，留下了可量测、可追溯的数字底本。',
          detail: '万佛沟位于东山南侧幽谷崖壁，分布着大量体量精致、风化敏感的小型佛龛与造像遗迹。联测工作采取精细化逐龛扫描与近景摄影策略，为每一处小型龛像留存可量测、可比对、可追溯的永久数字底本。'
        }
      ]
    },

    /* 02 · 数字成果展，按开展时间排列 */
    tour: {
      eyebrow: 'TOPIC 02 · DIGITAL ACHIEVEMENTS EXHIBITION',
      title: '数字成果展',
      heroImg: './assets/showcase-hd/tour-ex-3.png',
      desc: '从北魏造像到唐代石刻，从流散文物回归到洞窟数字复原，龙门石窟研究院通过馆藏文物、历史影像、三维模型与等比例打印展件，呈现龙门石窟的艺术与保护研究成果。沿地图或时间轴选择展览，可查看各站展品、展期及场馆信息。',
      motto: '数据聚合 · 虚拟修复 · 复位合璧 · 活化展示',
      defaultExhibition: 'ex-2',
      get stats() {
        return [
          { val: this.exhibitions.length + ' 场', label: '全国专题巡展' },
          { val: new Set(this.exhibitions.map(ex => ex.city)).size + ' 座', label: '巡展城市' },
          { val: '1:1', label: 'SLA 3D打印复位' }
        ];
      },
      exhibitions: [
        {
          id: 'ex-3',
          year: '2019',
          dateTag: '2019.03',
          period: '2019年3月23日 — 2019年6月23日',
          city: '洛阳',
          shortCity: '洛阳·2019',
          venue: '洛阳博物馆',
          title: '「融合之路」',
          sub: '拓跋鲜卑与华夏文明的交融',
          honor: '中原文明交融主题大展',
          img: './assets/showcase-hd/tour-ex-2.png',
          coord: { x: 249, y: 256 },
          labelDx: -14,
          labelDy: 10,
          labelAnchor: 'end',
          desc: '展览通过展示嘎仙洞、呼伦湖、盛乐、平城和洛阳不同时期的代表性文物，以“肇源兴安 森林之子”、“南迁大泽 游骋草原”、“盛乐建都北魏立国”、“百年平城 北方霸业”、“迁都洛阳 走向融合”5个部分，展现拓跋鲜卑一个起源于森林的小部落，走出森林，跃马草原，跨过长城，饮马黄河，义无反顾地向中原进发的传奇历史。'
        },
        {
          id: 'ex-5',
          year: '2019',
          dateTag: '2019.08',
          period: '2019年8月18日 — 2019年11月24日',
          city: '中国台湾高雄',
          shortCity: '高雄',
          venue: '佛光山佛陀纪念馆',
          title: '「龙门佛光」',
          sub: '河南佛教艺术展',
          honor: '',
          img: './assets/showcase-hd/tour-kaohsiung.jpg',
          coord: { x: 700, y: 605 },
          labelDx: 17,
          labelDy: 4,
          labelAnchor: 'start',
          desc: '此次展览汇集了河南博物院、洛阳龙门石窟研究院收藏的北魏至唐代时期的67件（组）佛教文物，涵盖各式佛像石刻、造像碑、金铜佛像、法器、佛塔等，同时结合著名佛教寺院、石窟、石刻图片，描绘出河南佛教艺术的基本面貌。'
        },
        {
          id: 'ex-8',
          year: '2020',
          dateTag: '2020.04',
          period: '2020年4月28日 — 2020年8月28日',
          city: '广州',
          shortCity: '广州',
          venue: '广东省博物馆',
          title: '「魏唐佛光」',
          sub: '龙门石窟精品文物展',
          honor: '建国以来国内首次大规模外展',
          img: './assets/showcase-hd/tour-guangzhou.png',
          coord: { x: 272, y: 586 },
          labelDx: -17,
          labelDy: 4,
          labelAnchor: 'end',
          desc: '展览分为“梵影归来——流失海外回归文物”、“至善至美——北魏造像及碑刻艺术”、“莲华庄严——唐代造像艺术”三个部分，汇集了龙门石窟研究院收藏的85件（套）相关藏品，其中包含8件流失海外后回归的国宝级文物。同时结合龙门石窟、石刻图片以及3D打印模型，较为全面地描绘出龙门石窟佛教造像艺术的基本面貌和风格特征。'
        },
        {
          id: 'ex-9',
          year: '2020',
          dateTag: '2020.10',
          period: '2020年10月18日开展',
          city: '洛阳',
          shortCity: '洛阳·2020',
          venue: '洛阳博物馆',
          title: '「丝路华光」',
          sub: '敦煌、云冈、龙门石窟艺术联展',
          honor: '2020年度河南省优秀陈列展览',
          img: './assets/showcase-hd/tour-silk-road.png',
          coord: { x: 204, y: 222 },
          labelDx: -17,
          labelDy: 4,
          labelAnchor: 'end',
          desc: '作为新中国成立以来三大石窟研究院首次联袂举办的大型联展，展览恰逢龙门申遗二十周年，汇聚河西、晋北、中原三大石窟体系展品，结合洞窟复原件、数字化模型，横向对比石窟艺术脉络，阐释丝绸之路上文明互鉴、民族交融的历程，是国内石窟领域里程碑式的学术交流大展。'
        },
        {
          id: 'ex-10',
          year: '2020',
          dateTag: '2020.12',
          period: '2020年12月30日 — 2021年5月23日',
          city: '深圳',
          shortCity: '深圳',
          venue: '深圳博物馆',
          title: '「星龛奕奕翠微边」',
          sub: '洛阳龙门石窟魏唐造像艺术展',
          honor: '深圳市宣传文化事业发展专项基金项目',
          img: './assets/showcase-hd/tour-shenzhen.png',
          coord: { x: 322, y: 615 },
          labelDx: 17,
          labelDy: 4,
          labelAnchor: 'start',
          desc: '展览共展出 76 件（套）龙门藏品，珍贵文物占比极高，重磅展品宝冠佛坐像为国内现存最早初唐密宗圆雕造像、首次公开展出。展陈复刻崖壁龛窟排布意境，按照北魏孝文革新、唐代皇室造像、流失文物回归的叙事线索，完整呈现龙门魏唐造像艺术面貌，配套出版同名图录，深化公众对龙门石刻艺术的认知。'
        },
        {
          id: 'ex-1',
          year: '2021',
          dateTag: '2021.09',
          period: '2021年9月18日 — 2022年1月8日',
          city: '上海',
          shortCity: '上海',
          venue: '上海大学博物馆',
          title: '「铭心妙相」',
          sub: '龙门石窟艺术对话特展',
          honor: '古阳洞北壁三龛首赴申城',
          img: './assets/showcase-hd/tour-mingxin.jpg',
          coord: { x: 765, y: 384 },
          labelDx: 16,
          labelDy: 5,
          labelAnchor: 'start',
          desc: '展览分为“清秀奇逸-北魏造像与书法”“大唐风范-唐代龙门造像与佛教”“盛世重归-龙门流失文物的追索与保护”三部分，集有27件龙门石窟研究院特藏和16件当代艺术作品。其中龙门特藏包含北魏菩萨头像、龙门四品拓片、3D打印古阳洞三大龛、后唐及宋代刻石，以及佛坐像、立像、头像、力士像等。16件当代艺术作品则穿插其中，艺术家通过现代书法、绘画、雕塑、漆艺和玻璃艺术等形式，呈现龙门石窟与佛教艺术对他们创作的影响。'
        },
        {
          id: 'ex-2',
          year: '2023',
          dateTag: '2023.01',
          period: '2023年1月14日 — 2023年5月10日',
          city: '洛阳',
          shortCity: '洛阳·2023',
          venue: '洛阳博物馆',
          title: '「复位合璧 华光再现」',
          sub: '龙门石窟流散文物数据聚合成果专题展',
          honor: '2023年度省主题优秀展览',
          img: './assets/showcase-hd/tour-reassembly.jpg',
          coord: { x: 242, y: 188 },
          labelDx: -14,
          labelDy: -10,
          labelAnchor: 'end',
          desc: '本次展览聚焦以《文昭皇后礼佛图》等为代表的龙门石窟海内外流散文物，首次系统呈现了近年来龙门石窟研究院运用三维数字技术，通过“数据聚合”方式实现流散文物“身首合一、数字复位”的数字化成果。展览通过3D打印、三维数字、艺术再现等手段，将深藏于龙门洞窟内的建筑、道教、书法、浮雕等艺术，从洞窟搬到展馆，呈现了千年龙门石窟的建筑之美，浮雕之美、书法之美和彩绘之美。'
        },
        {
          id: 'ex-4',
          year: '2024',
          dateTag: '2024.04',
          period: '2024年4月26日 — 2024年7月26日',
          city: '信阳',
          shortCity: '信阳',
          venue: '信阳博物馆',
          title: '「一叶一菩提」',
          sub: '龙门石窟流散文物复位成果专题展',
          honor: '2024年度河南省优秀陈列展览',
          img: './assets/showcase-hd/tour-xinyang.jpg',
          coord: { x: 345, y: 337 },
          labelDx: 15,
          labelDy: 5,
          labelAnchor: 'start',
          desc: '由龙门石窟研究院与信阳博物馆联合举办，携多件流散文物数字复位与高精度 3D 打印展件走进豫南，将不可移动石窟艺术转化为可巡展、可近距离观赏的沉浸体验，荣获“2024 年度河南省优秀陈列展览”。'
        },
        {
          id: 'ex-6',
          year: '2025',
          dateTag: '2025.01',
          period: '2025年1月15日 — 2025年4月15日',
          city: '安阳',
          shortCity: '安阳',
          venue: '安阳博物馆',
          title: '「山水有清音」',
          sub: '龙门石窟流散文物复位成果专题展',
          honor: '61套复位成果豫北巡展',
          img: './assets/showcase-hd/tour-hall.jpg',
          coord: { x: 361, y: 130 },
          labelDx: 15,
          labelDy: 4,
          labelAnchor: 'start',
          desc: '由安阳市文物局与龙门石窟研究院联合主办、安阳博物馆承办。精选 61 套珍贵展品及流散文物 3D 打印复位成果，以“以物记事、以事叙史”的叙事方式再现百年国宝数字荣归历程。'
        },
        {
          id: 'ex-7',
          year: '2025',
          dateTag: '2025.07',
          period: '2025年7月3日启幕',
          city: '无锡',
          shortCity: '无锡',
          venue: '无锡灵山胜境（灵山博物馆）',
          title: '「梵境双辉」',
          sub: '龙门石窟与灵山胜境的艺术对话',
          honor: '2024–2025江苏文旅人气新项目',
          img: './assets/showcase-hd/tour-wuxi.jpg',
          coord: { x: 695, y: 365 },
          labelDx: -14,
          labelDy: -10,
          labelAnchor: 'end',
          desc: '龙门石窟研究院携手无锡灵山博物馆打造江南数字石刻艺术特展，展出 76 件（套）数字复位珍品、重生版《皇后礼佛图》及长三角首次完整亮相的《龙门二十品》拓本，入选“2024–2025 江苏文旅消费热力观察 人气新项目优秀案例”。'
        }
      ].map((ex, index) => ({ ...ex, num: String(index + 1).padStart(2, '0') }))
    },

    /* 03 · 腾讯探元计划 */
    tanyuan: {
      eyebrow: 'TOPIC 03 · TANYUAN',
      title: '腾讯探元计划',
      heroImg: './assets/showcase-hd/ty-hero.jpg',
      desc: '“龙门石窟微痕浅浮雕三维建模及纹饰图案的自动理解与建库检索”入选探元计划2024，由腾讯SSV数字文化实验室、龙门石窟研究院、武汉大学共创。针对刻痕深度小于0.05毫米的微痕浅浮雕，以精细光度立体技术实现亚毫米级建模，结合视觉大模型自动提取30余类纹饰，建成首个龙门石窟纹饰图案数据库。',
      motto: '精细光度立体 · 智能理解 · 建库检索',
      highlights: [
        {
          id: 'ty-1',
          title: '精细光度立体方法',
          sub: '亚毫米级三维建模',
          img: './assets/showcase-hd/tanyuan-1.png',
          fullImg: './assets/showcase-hd/tanyuan-1.png',
          contain: true,
          desc: '融合多方向光源影像序列与深度神经网络，攻克复杂自然石刻表面法线估计与微细几何恢复难题，对刻痕深度小于 0.05 毫米的浅浮雕实现亚毫米级高保真三维建模。'
        },
        {
          id: 'ty-2',
          title: '超高精度采集',
          sub: '兼顾整体与局部细节',
          img: './assets/showcase-hd/tanyuan-2.png',
          contain: true,
          fullImg: './assets/showcase-hd/tanyuan-2.png',
          desc: '构建“整体洞窟三维框架 + 局部微痕光度立体阵列”协同采集范式，在不接触文物本体的前提下，精准捕获大尺度造像结构与毫米以下浅刻线痕。'
        },
        {
          id: 'ty-3',
          title: '纹饰自动提取',
          sub: '人机协同智能理解',
          img: './assets/showcase-hd/tanyuan-3.png',
          contain: true,
          fullImg: './assets/showcase-hd/tanyuan-3.png',
          desc: '依托法线图增强与多模态视觉大模型，实现微痕浅浮雕轮廓分割、线图自动生成与人机协同语义标注，大幅提升传统考古线图绘制与纹饰解析效率。'
        },
        {
          id: 'ty-4',
          title: '飞天纹饰数据集',
          sub: '30余类纹饰图案检索',
          img: './assets/showcase-hd/ty-hl-4.jpg',
          fullImg: './assets/showcase-hd/ty-hl-4.jpg',
          contain: true,
          desc: '系统归类飞天、莲花、忍冬、宝相花、火焰背光等 30 余类龙门石窟特色纹饰图案，建成首个支持以图搜纹、相似度比对与断代演进分析的智能纹饰图案数据库。',
          jumpToDb: true
        },
        {
          id: 'ty-5',
          title: '世界互联网大会案例',
          sub: '优秀案例 · 2025',
          img: './assets/showcase-hd/ty-hl-5.jpg',
          fullImg: './assets/showcase-hd/ty-hl-5.jpg',
          contain: true,
          desc: '由龙门石窟研究院、武汉大学与腾讯探元计划联合共创的《龙门石窟微痕浅浮雕三维建模及纹饰图案的自动理解与建库检索》成功入选《世界互联网大会文化遗产数字化案例集（2025）》文化遗产保护方向优秀案例。'
        }
      ]
    },

    /* 04 · 成果汇鉴 */
    honors: {
      title: '成果汇鉴',
      enLine1: 'HONORS',
      enLine2: '& RECOGNITION',
      desc: '汇集实验室在文物保护、科技创新与数字应用领域获得的各级荣誉成果，涵盖国家级、省部级、行业级与国际级奖项，见证数字技术为文化遗产带来的认可与价值。',
      items: [
        {
          id: 'hn-1',
          num: '01',
          level: '国际级案例',
          title: '龙门石窟残损及流散文物数据聚合3D打印巡展',
          org: '世界互联网大会文化遗产数字化案例 · 展示利用方向优秀案例（2026年7月）',
          img: './assets/showcase-hd/honor-1.png',
          desc: '龙门石窟研究院依托数据聚合与 3D 打印技术打造的残损及流散文物巡展项目，获评世界互联网大会文化遗产数字化展示利用方向优秀案例，向世界展示了中国石窟寺数字化活化利用的创新实践。'
        },
        {
          id: 'hn-2',
          num: '02',
          level: '省部级荣誉',
          title: '「复位合璧 华光再现」系列',
          org: '2023年度“弘扬中华优秀传统文化”主题优秀展览 · 河南省文物局等（2023年3月）',
          img: './assets/showcase-hd/honor-2.png',
          desc: '“复位合璧 华光再现——龙门石窟流散文物数据聚合成果专题展”荣获河南省文物局、河南省文明办、河南省委网信办联合颁发的 2023 年度“弘扬中华优秀传统文化、培育社会主义核心价值观”主题优秀展览。'
        },
        {
          id: 'hn-3',
          num: '03',
          level: '省部级荣誉',
          title: '「一叶一菩提——龙门石窟流散文物复位成果专题展」',
          org: '2024年度河南省优秀陈列展览 · 河南省文物局（2025年5月）',
          img: './assets/showcase-hd/honor-3.png',
          desc: '由龙门石窟研究院与信阳博物馆联合呈现的“一叶一菩提——龙门石窟流散文物复位成果专题展”，以数字化复位成果与精雅策展叙事荣获“2024 年度河南省优秀陈列展览”。'
        },
        {
          id: 'hn-4',
          num: '04',
          level: '文旅示范案例',
          title: '「梵境双辉——龙门石窟与灵山胜境的艺术对话」',
          org: '2024–2025江苏文旅消费热力观察 人气新项目优秀案例 · 江苏省文化和旅游厅等（2025年12月）',
          img: './assets/showcase-hd/honor-4.png',
          desc: '龙门石窟携手无锡灵山胜境打造的跨地域数字石刻艺术对话特展，入选江苏省文化和旅游厅与新华报业传媒集团联合评选的“2024–2025 江苏文旅消费热力观察 人气新项目优秀案例”。'
        },
        {
          id: 'hn-5',
          num: '05',
          level: '国际级案例',
          title: '龙门石窟微痕浅浮雕三维建模及纹饰图案的自动理解与建库检索',
          org: '《世界互联网大会文化遗产数字化案例集（2025）》文化遗产保护方向优秀案例（2025年）',
          img: './assets/showcase-hd/ty-hl-5.jpg',
          desc: '龙门石窟研究院联合武汉大学、腾讯探元计划开展的微痕浅浮雕亚毫米级建模与纹饰智能建库项目，成功入选《世界互联网大会文化遗产数字化案例集（2025）》文化遗产保护方向优秀案例。'
        },
        {
          id: 'hn-6',
          num: '06',
          level: '省级荣誉',
          title: '「复位合璧 华光再现」系列短视频',
          org: '2023年度河南文物全媒体传播精品（新媒体）获奖项目',
          img: './assets/showcase-hd/honor-new-media.png',
          desc: '龙门石窟研究院推荐的《复位合璧 华光再现——龙门石窟流散文物数据聚合成果专题展》系列短视频，入选河南省文物局、中共河南省委网络安全和信息化委员会办公室公布的2023年度河南文物全媒体传播精品（新媒体）获奖项目。'

        }
      ]
    }
  },

  homeFeatured: [
    {
      title: '石窟联测',
      description: '石窟空间基准联测与数字化采集',
      img: './assets/collection-dec/survey.webp'
    },
    {
      title: '数字成果展',
      description: '龙门石窟残损及流散文物数据聚合',
      img: './assets/collection-dec/exhibit.webp'
    },
    {
      title: '腾讯探元计划',
      description: '微痕浅浮雕高精度建模与纹饰建库检索',
      img: './assets/collection-dec/exploration.webp'
    },
    {
      title: '成果汇鉴',
      description: '龙门石窟数字保护荣誉集',
      img: './assets/collection-dec/honors.webp'
    }
  ],

  /* ---------------- 版块一：实验室总览（六大功能空间） ---------------- */
  labIntro:
    '数字保护实验室是龙门石窟研究院推进遗产数字化保护的核心平台，涵盖二维、三维、AI等六大核心实验室，“采集-处理-存储-研究-应用”全流程体系，推动千年石刻艺术遗产在数字空间中永久保护、永续传承、共享传播。',

  labs: [
    {
      id: '2d',
      num: '01',
      name: '二维实验室',
      en: '2D Laboratory',
      shortEn: '2D Lab',
      icon: 'image',
      img: './assets/collection-dec/lab-2d.webp',
      desc: '聚焦高分辨率纹理采集与色彩还原，用标准色卡与分光测色计校色拼接，为三维贴图、拓片及文献数字化提供图像支撑。',
      equipment: ['大幅面书画拓片扫描仪', '1亿像素中画幅相机', '标准色卡与分光测色计', '艺卓 4K 广色域屏']
    },
    {
      id: '3d',
      num: '02',
      name: '三维实验室',
      en: '3D Laboratory',
      shortEn: '3D Lab',
      icon: 'cube',
      img: './assets/collection-dec/lab-3d.webp',
      desc: '承担石窟造像遗址高精度三维采集、重建与优化，借激光扫描与摄影测量构建数字档案，为保护研究与活化利用提供空间数据。',
      equipment: ['地面三维激光扫描仪', '7轴关节臂扫描仪', '摄影测量与航测系统', '高性能图形工作站']
    },
    {
      id: 'ai',
      num: '03',
      name: '人工智能实验室',
      en: 'Artificial Intelligence Laboratory',
      shortEn: 'AI Lab',
      icon: 'cpu',
      img: './assets/collection-dec/lab-ai.webp',
      desc: '搭建AI研发平台，开展微痕识别、风格比对、残损文物虚拟修复、流散文物虚拟复位与知识图谱构建，推动文物数据从存储转向智能应用。',
      equipment: ['高算力 AI 图形工作站', '自动巡拍智能机器狗', '专业线图数位屏', '视觉大模型与知识图谱']
    },
    {
      id: 'spec',
      num: '04',
      name: '光谱实验室',
      en: 'Spectroscopy Laboratory',
      shortEn: 'Spectroscopy',
      icon: 'activity',
      img: './assets/collection-dec/lab-spec.webp',
      desc: '以高光谱成像与多模态检测获取多波段隐藏信息，揭示褪色颜料、修改痕迹与内部结构，为保护修复与价值阐释提供依据。',
      equipment: ['400–1000nm 高光谱系统', '严格光学暗室平台', '定制卤素多波段光源', 'Delta E < 1 专业屏']
    },
    {
      id: 'compute',
      num: '05',
      name: '存储算力中心',
      en: 'Storage and Computing Center',
      shortEn: 'Storage & HPC',
      icon: 'server',
      img: './assets/collection-dec/lab-compute.webp',
      desc: '承担数据存储、计算与资产管理，提供200TB级可扩展存储与容灾保障，以分布式集群支撑三维重建、AI训练与渲染。',
      equipment: ['200TB+ 可扩展存储阵列', '分布式计算渲染集群', '万兆核心骨干网络', 'RAID 与异地容灾备份']
    },
    {
      id: 'interactive',
      num: '06',
      name: '数字交互实验室',
      en: 'Digital Interaction Laboratory',
      shortEn: 'Interaction',
      icon: 'glasses',
      img: './assets/collection-dec/lab-interactive.webp',
      desc: '依托文物数字资源，综合运用三维模型、VR/AR、CAVE等技术探索可视化呈现，支撑科研成果转化与学术应用。',
      equipment: ['四面联动 CAVE 沉浸空间', '75″ 全息数字人舱', '65″ 4K 交互一体机', 'OLED 透明数字展柜']
    }
  ],

  /* ---------------- 版块二：科研流程（采集 → 建库 → 研究 → 应用） ---------------- */
  workflow: {
    collect: {
      title: '文物数据采集与处理',
      en: 'CULTURAL HERITAGE DATA ACQUISITION',
      desc: '采集并处理石窟、造像、拓片及院藏文物的多源数据，通过多手段协同作业记录几何结构、表面纹理、多波段光谱与空间地貌，为文物永久存档、科学研究与活化利用提供高精度数据基础。',
      heroImg: './assets/wf-collect-main.jpg',
      types: [
        {
          title: '近景摄影采集',
          sub: '纹理色彩',
          img: './assets/wf-collect-1.jpg',
          desc: '针对石窟、造像表面进行多角度摄影，结合标准色卡与精细布光，真实记录表面纹理、色彩与雕刻细节。'
        },
        {
          title: '三维扫描',
          sub: '几何形态',
          img: './assets/wf-collect-2.jpg',
          desc: '对洞窟、造像等对象进行毫米级空间几何信息采集，以及后续点云配准、降噪与高精度网格模型处理。'
        },
        {
          title: '二维高清扫描',
          sub: '文字图像',
          img: './assets/wf-collect-3.jpg',
          desc: '面向龙门造像题记拓片、考古测绘图纸、百年历史照片等平面珍贵资料的高清无损数字化过程。'
        },
        {
          title: '高光谱数据采集',
          sub: '病害痕迹',
          img: './assets/wf-collect-4.jpg',
          desc: '利用可见光及近红外不同波段记录文物表面信息，辅助观察和分析褪色颜料、石刻材质或风化病害特征。'
        },
        {
          title: '无人机航测',
          sub: '空间地貌',
          img: './assets/wf-collect-5.jpg',
          desc: '采集东西山石窟区、伊河峡谷及周边环境的航空影像，为大尺度地形记录、空间测绘和整体场景建模提供数据。'
        }
      ]
    },
    database: {
      title: '文物数字资源建库',
      en: 'DIGITAL ARCHIVE & KNOWLEDGE BASE',
      desc: '汇聚三维模型、高清影像、拓片及文献等多模态文物数据，开展标准化分类编目与语义关联管理，构建龙门石窟文物知识图谱，支持跨专题资源检索、权限调用与长期学术研究利用。',
      heroImg: './assets/wf-db-hero.jpg',
      platforms: [
        {
          title: '文物数字资源库',
          sub: '文物数据汇聚与管理',
          img: './assets/wf-db-1.jpg'
        },
        {
          title: '云上龙门',
          sub: '数字展示与公众传播平台',
          img: './assets/wf-db-cloud-longmen.jpg'
        },
        {
          title: '拓片资源库',
          sub: '拓片数字档案',
          img: './assets/wf-db-rubbings.jpg'
        },
        {
          title: '浅浮雕纹饰图案数据库',
          sub: '微痕纹饰智能识别与检索',
          img: './assets/collection-dec/relief.jpg'
        }
      ]
    },
    research: {
      title: '数字化辅助研究',
      en: 'DIGITAL-ASSISTED ARCHAEOLOGICAL RESEARCH',
      desc: '运用高精度数字建模、多模态数据分析与人工智能视觉识别等前沿技术，辅助考古学者开展文物微痕信息提取、造像形态比较、颜料材质检测及石窟保护修复方案科学推演。',
      heroImg: './assets/wf-res-hero.jpg',
      methods: [
        {
          title: '点云配准与比对',
          sub: '辅助流散文物原位确认',
          img: './assets/collection-dec/cloud.webp',
          desc: '通过点云配准、断面几何特征比对等方法，精确分析流散造像构件与窟龛残迹的契合关系，辅助实现无接触原位确认。'
        },
        {
          title: '光谱分析',
          sub: '辅助颜料识别与色彩研究',
          img: './assets/collection-dec/spectrum.webp',
          desc: '利用高光谱采集与波段解译分析，获取壁画、彩绘造像的光谱指纹特征，辅助识别矿物质颜料类型并开展色彩复原研究。'
        },
        {
          title: '图像增强与微痕提取',
          sub: '辅助识读浅浮雕与刻痕',
          img: './assets/collection-dec/enhance.webp',
          desc: '基于光度立体成像、法线增强与纹理分析方法，突出严重磨损或风化表面的细微刻痕，辅助识读浅浮雕图像与模糊题记。'
        },
        {
          title: '三维测量与形态分析',
          sub: '辅助造像测绘与比较研究',
          img: './assets/collection-dec/measure.webp',
          desc: '基于高精度三维模型开展任意截面尺寸测量、比例统计与曲率形态分析，为石窟考古测绘与时代分期比较研究提供量化依据。'
        }
      ]
    },
    application: {
      title: '成果应用',
      en: 'CONSERVATION & LIVING HERITAGE APPLICATIONS',
      desc: '以「文物数字保护」为根基，汇聚「文物数字资源」滋养全树枝干，面向保护、综合研究、展示传承活化、管理与考古五大方向生长出 23 项数字化应用成果，推动千年石刻艺术永续传承。',
      motto: '数据为根 · 应用为叶',
      categories: [
        {
          id: 'protection',
          label: '保护',
          en: 'Conservation',
          cx: 132, cy: 332, r: 30,
          detail: '依托亚毫米级三维扫描与高光谱监测，支撑残损造像虚拟与本体修复、风化裂隙病害演变追踪、永久信息留存及微米级形体变化检测。',
          leaves: [
            { id: 'l-p1', lines: ['虚拟、本体', '修复'], en: 'Virtual & Physical Restoration', x: 146, y: 448, rot: -22, desc: '结合高精度三维模型与传统修复工艺，实现造像残缺部位的虚拟推演与科学本体修复辅助。' },
            { id: 'l-p2', lines: ['病害演变', '分析'], en: 'Analysis of Disease & Damage', x: 205, y: 404, rot: -16, desc: '基于多期三维点云与高光谱数据对比，量化分析风化、裂隙、盐析等病害的发展趋势。' },
            { id: 'l-p3', lines: ['文物信息', '留存'], en: 'Information Archiving', x: 236, y: 472, rot: 48, desc: '为龙门石窟每一窟龛与造像建立可永久保存、可溯源的高保真全要素数字档案。' },
            { id: 'l-p4', lines: ['形体变化', '检测'], en: 'Detection of Changes in Shape', x: 288, y: 382, rot: -12, desc: '通过高精度点云配准比对，监测岩体位移、表面剥落等毫米乃至亚毫米级形体变化。' }
          ]
        },
        {
          id: 'research',
          label: '综合研究',
          en: 'Research',
          cx: 196, cy: 174, r: 32,
          detail: '融合造像三维形态库、建筑测绘与颜料光谱数据，赋能艺术风格断代、石窟建筑营造演变、宗教文化考证及彩绘色彩变化综合学术研究。',
          leaves: [
            { id: 'l-r1', lines: ['艺术风格', '演变'], en: 'Transformation of Artistic Styles', x: 282, y: 214, rot: -18, desc: '基于海量造像三维几何特征统计，系统梳理北魏至盛唐龙门造像艺术风格演进脉络。' },
            { id: 'l-r2', lines: ['建筑风格', '演变'], en: 'Transformation of Architectural Styles', x: 318, y: 274, rot: -12, desc: '结合石窟营造程序与窟室空间三维测绘，研究石窟形制与佛龛建筑结构演变规律。' },
            { id: 'l-r3', lines: ['宗教文化', '研究'], en: 'Religious Studies', x: 266, y: 322, rot: -65, desc: '整合造像题材、供养人图像与题记文献知识图谱，深化中古时期佛教文化与社会史研究。' },
            { id: 'l-r4', lines: ['色彩变化', '分析'], en: 'Analysis of Changes in Color', x: 356, y: 334, rot: 68, desc: '借助高光谱与微痕检测揭示彩绘残留矿物颜料成分，还原石窟造像历史设色体系。' }
          ]
        },
        {
          id: 'showcase',
          label: '展示·传承·活化',
          en: 'Showcase · Inheritance · Revitalization',
          cx: 450, cy: 52, r: 42,
          detail: '转化数字保护科研成果，构建线上虚拟漫游、CAVE 沉浸展览、VR/AR 交互、1:1 高精复制品巡展、学术出版、研学教育与文创衍生多元活化体系。',
          leaves: [
            { id: 'l-s1', lines: ['文创', '衍生品'], en: 'Culture-inspired Design Product', x: 342, y: 126, rot: -26, desc: '提炼龙门浅浮雕纹饰与经典造像美学元素，为高品质文化创意衍生品设计提供授权素材。' },
            { id: 'l-s2', lines: ['VR、AR', '展示'], en: 'VR / AR Demonstration', x: 416, y: 204, rot: -18, desc: '运用 VR/AR 与全息透明屏技术，打造虚实融合、可交互的沉浸式石窟体验场景。' },
            { id: 'l-s3', lines: ['复制品', '展示'], en: 'Replica Display', x: 454, y: 158, rot: 8, desc: '依托 1:1 高精度 SLA 3D 打印与数控雕刻，实现流散复位窟龛与珍贵造像跨馆巡展。' },
            { id: 'l-s4', lines: ['虚拟', '漫游'], en: 'Virtual Tour', x: 484, y: 98, rot: 14, desc: '通过「云上龙门」等线上平台，让全球观众突破时空限制沉浸式漫游石窟全景。' },
            { id: 'l-s5', lines: ['展览'], en: 'Exhibition', x: 514, y: 150, rot: 10, desc: '支撑 CAVE 四面沉浸体验《万佛成境》、OLED 透明展柜及海内外专题数字特展。' },
            { id: 'l-s6', lines: ['出版'], en: 'Publication', x: 562, y: 138, rot: 22, desc: '为高保真石窟考古报告、图录画册与数字融媒体出版物提供权威影像与测绘线图。' },
            { id: 'l-s7', lines: ['教育'], en: 'Education', x: 582, y: 198, rot: 24, desc: '服务公众科普、青少年研学课程与高校数字人文教学实践，传承石刻遗产价值。' }
          ]
        },
        {
          id: 'management',
          label: '管理',
          en: 'Management',
          cx: 718, cy: 172, r: 30,
          detail: '以统一文物数据底座为核心，赋能智慧导览引导服务、全院数字资产综合管理、科研成果学术管理与软硬件技术标准管理。',
          leaves: [
            { id: 'l-m1', lines: ['引导', '服务'], en: 'Tour Guide', x: 646, y: 266, rot: 28, desc: '依托全息数字人科研助理与智慧导览系统，为来访专家与公众提供精准互动讲解服务。' },
            { id: 'l-m2', lines: ['综合', '管理'], en: 'Comprehensive Management', x: 572, y: 312, rot: -8, desc: '实现全量多源文物数字资产的编目入库、分级权限审批、版本溯源与三级容灾管理。' },
            { id: 'l-m3', lines: ['学术', '管理'], en: 'Management of Scholarly Works', x: 702, y: 300, rot: 54, desc: '统筹数字化科研项目立项、阶段成果归档、文献关联与跨机构联合研究协同。' },
            { id: 'l-m4', lines: ['技术', '管理'], en: 'Management of Technology', x: 640, y: 344, rot: 72, desc: '规范采集精度标准、算力集群调度与数据安全审计，保障实验室长期高效运转。' }
          ]
        },
        {
          id: 'archaeology',
          label: '考古',
          en: 'Archaeology',
          cx: 794, cy: 238, r: 28,
          detail: '运用数字测绘与视觉大模型技术，高效产出高精度正射影像图、考古线图、自动尺寸测量数据及风化碑刻模糊文字智能识读成果。',
          leaves: [
            { id: 'l-a1', lines: ['自动尺寸', '测量'], en: 'Automated Measurement', x: 604, y: 404, rot: 14, desc: '基于高精度三维网格自动量测造像比例、龛室进深与任意剖面几何尺寸。' },
            { id: 'l-a2', lines: ['正射', '影像图'], en: 'Orthogonal Projection', x: 718, y: 374, rot: 26, desc: '由三维模型与高清纹理自动生成无畸变正射影像图，满足规范考古测绘需求。' },
            { id: 'l-a3', lines: ['考古', '线图'], en: 'Line Drawing', x: 742, y: 418, rot: 46, desc: '融合算法轮廓提取与数位屏精修，显著提升传统石窟考古线图绘制精度与效率。' },
            { id: 'l-a4', lines: ['模糊文字', '识别'], en: 'Character Recognition', x: 726, y: 466, rot: 76, desc: '借助光度立体微痕增强与 AI 视觉大模型，辅助识读严重风化的造像题记与铭文。' }
          ]
        }
      ]
    }
  },

  /* ---------------- 版块三：文物数字资源库 ---------------- */
  repository: {
    categories: [
      {
        id: 'grotto',
        index: '01',
        title: '石窟本体',
        en: 'Grottoes & Niches',
        count: '2,345 窟龛',
        heightClass: 'pillar-grotto',
        img: './assets/repo-grotto.jpg',
        desc: '东西山洞窟群、大型摩崖造像、窟龛测绘点云与实景三维档案'
      },
      {
        id: 'dispersed',
        index: '02',
        title: '流散文物',
        en: 'Dispersed Cultural Relics',
        count: '186 件套',
        heightClass: 'pillar-dispersed',
        img: './assets/repo-dispersed.jpg',
        desc: '海外及馆藏流散造像数字采集档案、回流文物与虚拟复位成果'
      },
      {
        id: 'collection',
        index: '03',
        title: '院藏文物',
        en: 'Academy Collection',
        count: '1,420 件套',
        heightClass: 'pillar-collection',
        img: './assets/repository-covers/academy-collection-cutout.png',
        desc: '龙门石窟研究院库房珍藏造像残件、飞天石刻与出土石质文物'
      },
      {
        id: 'literature',
        index: '04',
        title: '文献资料',
        en: 'Archives & Literature',
        count: '8,640 卷册',
        heightClass: 'pillar-literature',
        img: './assets/repository-covers/literature.webp',
        desc: '龙门造像题记拓片、百年历史老照片、保护工程档案与学术专著'
      }
    ],
    sampleItems: [
      { id: 'LMGK-3D-001', cat: 'grotto', name: '奉先寺卢舍那大佛三维实景模型', era: '唐代 · 上元二年', format: 'OBJ / 点云', size: '18.4 GB', img: './assets/wf-db-2.jpg', desc: '毫米级地面激光扫描与倾斜摄影融合构建的奉先寺摩崖全景三维数据档案。' },
      { id: 'LMGK-3D-012', cat: 'grotto', name: '古阳洞主尊释迦牟尼造像龛', era: '北魏 · 太和年间', format: 'TIFF / 3D Mesh', size: '6.82 GB', img: './assets/home-card-2.jpg', desc: '古阳洞高精三维建模及表面高清正射纹理数据，涵盖北魏造像题记群。' },
      { id: 'LMGK-3D-028', cat: 'grotto', name: '万佛洞一万五千尊小佛壁面档案', era: '唐代 · 永隆元年', format: '3D / 8K 影像', size: '14.2 GB', img: './assets/wf-db-3.jpg', desc: '支撑 CAVE 沉浸空间《万佛成境》制作的高精度洞窟空间几何与纹理资产。' },
      { id: 'LMGK-DS-004', cat: 'dispersed', name: '宾阳中洞《皇帝礼佛图》浮雕', era: '北魏 · 景明至正光', format: '高精度三维网格', size: '4.15 GB', img: './assets/disp-arc-1.jpg', desc: '采集海外收藏浮雕与洞窟东壁残迹三维数据，建立统一坐标体系实现数据聚合。' },
      { id: 'LMGK-DS-005', cat: 'dispersed', name: '古阳洞高树龛释迦牟尼回归佛首', era: '北魏 · 景明三年', format: '3D 点云 / SLA', size: '2.94 GB', img: './assets/dmg-extra-gaoshu.jpg', desc: '2004年征集回归实物，完成与古阳洞高树龛劫余窟龛“身首合一”虚拟复位。' },
      { id: 'LMGK-DS-009', cat: 'dispersed', name: '火顶洞北壁唐代天王头像', era: '盛唐时期', format: '3D / 断面比对', size: '3.18 GB', img: './assets/dmg-extra-tianwang.jpg', desc: '2005年自纽约回归，通过背面凹凸断面三维特征比对实现无接触原位确认。' },
      { id: 'LMGK-AC-017', cat: 'collection', name: '唐代石雕伎乐飞天像（院藏）', era: '唐代', format: '三维模型 / 高清图', size: '1.86 GB', img: './assets/dmg-extra-feitian1.jpg', desc: '龙门石窟研究院院藏石刻飞天珍品，已建立全角度亚毫米三维数字模型。' },
      { id: 'LMGK-AC-023', cat: 'collection', name: '看经寺风格罗汉石刻造像', era: '唐代', format: '三维模型', size: '2.10 GB', img: './assets/dmg-extra-luohan.jpg', desc: '高分辨率纹理与结构光三维扫描入库档案，服务造像风格谱系研究。' },
      { id: 'LMGK-LT-041', cat: 'literature', name: '《龙门石窟研究论文选》数字化全本', era: '现代学术文献', format: 'PDF / OCR 文本', size: '640 MB', img: './assets/repo-literature.jpg', desc: '研究院历年核心考古与保护研究文献精选，支持全文语义检索与知识图谱关联。' },
      { id: 'LMGK-LT-088', cat: 'literature', name: '龙门二十品高清拓片数字卷宗', era: '北魏 · 书法拓片', format: '600DPI TIFF', size: '3.45 GB', img: './assets/lab-2d.jpg', desc: '经二维实验室标准色卡校准与大幅面无损扫描的龙门魏碑代表拓片档案。' }
    ]
  },

  /* ---------------- 版块四：数字化科研成果（三大核心专题） ---------------- */
  outcomes: {
    dispersed: {
      title: '流散文物复位研究',
      en: 'REASSEMBLY RESEARCH OF DISPERSED CULTURAL RELICS',
      overviewDesc:
        '古阳洞高树龛释迦牟尼佛首于20世纪初流失海外，2004年征集回归。研究人员利用高精度三维扫描与数字拼合技术，将回归佛首与洞窟残存造像虚拟复位，并以1:1比例3D打印复制龛用于巡展。',
      slider: {
        beforeImg: './assets/collection-dec/niche.webp',
        afterImg: './assets/collection-dec/assembled.webp',
        beforeLabel: '古阳洞高树龛 · 现状',
        afterLabel: '数字拼合 · 佛首复位',
        caption: '古阳洞高树龛释迦牟尼佛数字复位对比'
      },
      process: [
        { zh: '流散调查', en: 'Dispersion Investigation', img: './assets/disp-step-1.jpg' },
        { zh: '原位寻探', en: 'In-Situ Exploration', img: './assets/disp-step-2.jpg' },
        { zh: '数据采集', en: 'Data Acquisition', img: './assets/disp-step-3.jpg' },
        { zh: '比对配准', en: 'Registration & Matching', img: './assets/disp-step-4.jpg' },
        { zh: '数字复位', en: 'Digital Reassembly', img: './assets/disp-step-5.jpg' }
      ],
      /* 流散文物复位研究 · 七个案例 */
      cases: [
        {
          num: '01',
          name: '高树龛释迦牟尼佛首',
          loc: '古阳洞高树龛',
          type: '实物回归',
          img: './assets/collection-dec/head.webp',
          desc: '佛首20世纪初流失海外，2004年征集回归。创新运用高精度三维扫描与数字拼合技术，实现回归佛首与劫余窟龛“身首合一”虚拟复位，并以1:1 SLA 3D打印复制龛赴省博巡展，2024年获文旅部数字化创新示范优秀案例。'
        },
        {
          num: '02',
          name: '北魏菩萨头像',
          loc: '古阳洞D49龛',
          type: '实物回归',
          img: './assets/collection-dec/wei.webp',
          desc: '原藏美国哲敬堂，2005年征集回归。创新采用“考古学排查＋3D打印实体模型现场比对”技术路径，模型与壁面残迹契合无间，确认原位为古阳洞D49龛交脚弥勒头部。'
        },
        {
          num: '03',
          name: '唐代天王头像',
          loc: '火顶洞北壁',
          type: '实物回归',
          img: './assets/collection-dec/tang.webp',
          desc: '原藏美国纽约，2005年征集回归。经风格判定与尺寸排查锁定火顶洞，依据背面凹凸断面特征比对，3D打印模型与残迹精准契合，实现无接触原位确认。'
        },
        {
          num: '04',
          name: '故宫藏14101号佛头像',
          loc: '奉先寺N3龛',
          type: '数字化回归',
          img: './assets/collection-dec/n3.webp',
          desc: '2023年故宫博物院“数字化回归”文物。创新运用佛头背面L型槽型缺口与佛身断面特征数字比对技术，3D打印模型现场验证接口完全吻合，确认原位为奉先寺N3龛最西侧开元等身立佛。'
        },
        {
          num: '05',
          name: '故宫藏14102号佛头像',
          loc: '奉先寺W4龛',
          type: '数字化回归',
          img: './assets/disp-case-5.jpg',
          desc: '同批数字化回归。基于倒U型槽型缺口的数字特征比对与3D打印模型现场验证，断面吻合无间，结合百年老照片判定盗凿年代，实现流散佛头“身首合一”数字复位。'
        },
        {
          num: '06',
          name: '北魏狮子像',
          loc: '古阳洞S140龛',
          type: '保护工程清理出土',
          img: './assets/disp-case-6.jpg',
          desc: '1987年施工中出土，仅存头颈部。创新融合历史老照片定位与3D打印模型现场比对技术，轮廓与壁面契合无间，确认原位为古阳洞S140龛交脚弥勒裙摆右侧蹲狮。'
        },
        {
          num: '07',
          name: '帝后礼佛图',
          loc: '宾阳中洞东壁',
          type: '数字化复原',
          img: './assets/disp-case-7.jpg',
          desc: '浮雕1930年代被盗凿成碎块流散美国两馆，国内残留2000余块。创新将海外浮雕、残壁三维数据与历史老照片植入统一坐标体系实现数据重聚，运用数控雕刻与3D打印完成实体造型复原，重现国宝完整风采。'
        }
      ],
      archives: [
        { id: 'DS-011', title: '高树龛释迦牟尼佛首', tag: '实物照片', img: './assets/collection-dec/head.webp', era: '北魏', desc: '高树龛释迦牟尼回归佛首照片。' },
        { id: 'DS-012', title: '古阳洞高树龛', tag: '洞窟照片', img: './assets/collection-dec/niche.webp', era: '北魏', desc: '用于佛首数字复位研究的古阳洞高树龛影像。' },
        { id: 'DS-013', title: '唐代天王头像', tag: '实物照片', img: './assets/collection-dec/tang.webp', era: '唐代', desc: '火顶洞北壁唐代天王头像照片。' },
        { id: 'DS-014', title: '唐代天王像打印件', tag: '打印件照片', img: './assets/research-updates/printed-heavenly-king.webp', era: '唐代造像', desc: '唐代天王像的打印展示件。' },
        { id: 'DS-015', title: '故宫藏品 · 奉先寺N3龛', tag: '展陈照片', img: './assets/collection-dec/n3.webp', era: '唐代', desc: '与奉先寺N3龛数字化回归研究相关的故宫藏品展陈影像。' },
        { id: 'DS-001', title: '皇帝礼佛图浮雕', tag: '3D 浮雕数据', img: './assets/disp-arc-1.jpg', era: '北魏', desc: '宾阳中洞东壁南侧大型浮雕数字采集档案，用于统一坐标体系拼合复原。' },
        { id: 'DS-002', title: '北魏彩绘残迹佛头', tag: '三维模型', img: './assets/disp-arc-2.jpg', era: '北魏', desc: '高精度三维网格及表面残余颜料纹理数字化记录。' },
        { id: 'DS-003', title: '皇后礼佛图浮雕', tag: '3D 浮雕数据', img: './assets/disp-arc-3.jpg', era: '北魏', desc: '宾阳中洞东壁北侧《文昭皇后礼佛图》高清数字拓模与浮雕几何档案。' },
        { id: 'DS-004', title: '尼法文法隆等造弥勒菩萨交脚像', tag: '历史档案影像', img: './assets/disp-arc-4.jpg', era: '北魏', desc: '珍贵历史影像对照档案，为流散构件原位考证提供直接视觉证据。', tall: true },
        { id: 'DS-005', title: '北魏菩萨头像（一）', tag: '实物照片', img: './assets/collection-dec/wei.webp', era: '北魏', desc: '古阳洞D49龛交脚弥勒原位确认回归造像照片。' },
        { id: 'DS-006', title: '北魏菩萨头像（二）', tag: '实物回归 3D', img: './assets/disp-arc-6.jpg', era: '北魏', desc: '高冠精美雕刻细节三维采集数据与多视角高清影像。' },
        { id: 'DS-007', title: '唐代护法石狮（彩绘残迹）', tag: '三维模型', img: './assets/disp-arc-7.jpg', era: '唐代', desc: '流散护法狮子造像高精度激光扫描几何模型与纹理档案。' },
        { id: 'DS-008', title: '北魏蹲狮历史影像', tag: '历史档案', img: './assets/disp-arc-8.jpg', era: '北魏', desc: '用于古阳洞S140龛蹲狮残件比对定位的早期存档照片。' },
        { id: 'DS-009', title: '盛唐高髻佛首', tag: '三维模型', img: './assets/disp-arc-9.jpg', era: '唐代', desc: '造像面相饱满、白毫清晰，已建档进入流散文物特征比对库。' },
        { id: 'DS-010', title: '迦叶尊者头像', tag: '三维点云', img: './assets/disp-arc-10.jpg', era: '唐代', desc: '写实主义弟子造像代表，表面刀痕与风化细纹完整留存。', wide: true }
      ]
    },

    damaged: {
      title: '残损文物复原研究',
      en: 'RESTORATION RESEARCH OF DAMAGED CULTURAL RELICS',
      overviewDesc:
        '结合历史老照片、考古文献、高精度三维数字化与多模态颜料科学检测，系统开展残损造像形体塑型与传统矿物质色彩虚拟修复研究，在不干预文物本体的前提下重现盛唐与北魏石刻艺术原貌。',
      heroImg: './assets/dmg-hero.jpg',
      heroCaption: '龙门石窟万佛洞观世音菩萨像形体虚拟修复比对研究',
      process: [
        { zh: '现状勘察与史料研究', en: 'Site & Historical Study', img: './assets/dmg-step-1.jpg' },
        { zh: '三维采集与特征提取', en: '3D Scan & Extraction', img: './assets/dmg-step-2.jpg' },
        { zh: '形体塑型与效果评估', en: 'Shape Modeling & Eval', img: './assets/dmg-step-3.jpg' },
        { zh: '颜料检测与色彩研究', en: 'Pigment Analysis', img: './assets/dmg-step-4.jpg' },
        { zh: '色彩虚拟修复与展示', en: 'Color Restoration', img: './assets/dmg-step-5.jpg' }
      ],
      highlights: [
        {
          title: '宾阳中洞莲花藻井色彩复原',
          en: 'Color Restoration of the Lotus Caisson in Binyang Middle Cave',
          beforeImg: './assets/dmg-hl-zaojing-before.jpg',
          afterImg: './assets/dmg-hl-zaojing-after.jpg',
          fitMode: 'contain',
          bg: '#231E1A',
          aspect: '1007 / 936',
          initialSplit: 50,
          desc: '结合高精度三维数字技术、高光谱残余颜料检测与北魏彩绘艺术研究，开展宾阳中洞窟顶莲花飞天藻井色彩复原，为洞窟彩绘工艺研究与数字展陈提供科学资料。'
        },
        {
          title: '万佛洞观世音菩萨像虚拟复原',
          en: 'Virtual Restoration of the Avalokitesvara Statue in Wanfo Cave',
          beforeImg: './assets/collection-dec/wanfo-stages.png',
          afterImg: './assets/dmg-hl-guanyin-after.jpg',
          fitMode: 'contain',
          bg: '#EDE9DD',
          aspect: '719 / 1024',
          initialSplit: 56,
          desc: '依据百年历史老照片和亚毫米级三维扫描数据，结合面部结构形体塑型与颜料光谱分析，开展万佛洞窟前南壁观世音菩萨像的形体与色彩全要素虚拟复原研究。'
        }
      ],
      archives: [
        { id: 'RS-001', title: '宾阳中洞莲花藻井', type: '数字资料', img: './assets/collection-dec/lotus.webp', desc: '宾阳中洞窟顶莲花飞天藻井数字资料。' },
        { id: 'RS-002', title: '万佛洞观音造像现状影像', type: '高清影像', img: './assets/collection-dec/guanyin.webp', desc: '修复前万佛洞观世音菩萨像表面风化与残损现状高清档案。' },
        { id: 'RS-003', title: '万佛洞观世音菩萨虚拟复原', type: '复原对照', img: './assets/collection-dec/restoration.webp', desc: '万佛洞观世音菩萨造像虚拟复原各阶段对照。' },
        { id: 'RS-006', title: '宾阳中洞藻井飞天复原动画', type: '视频演示', img: './assets/collection-dec/caisson-poster.webp', video: './assets/collection-dec/caisson.mp4', desc: '藻井飞天乐舞动态复原演示影片，展现北魏石刻艺术神韵。' },
      ]
    },

    microtrace: {
      title: '微痕识别',
      en: 'MICRO-TRACE IDENTIFICATION',
      overviewDesc:
        '通过全光影采录技术、全细节立体成像技术和三维扫描技术的叠加，对石窟表面模糊部位进行微痕识别提取，使其模糊的图案、文字清晰化，让其所蕴含的丰富文物信息还原再现。',
      slider: {
        beforeImg: './assets/microtrace-comparisons/01-original.webp',
        afterImg: './assets/microtrace-comparisons/01-enhanced.webp',
        beforeLabel: '风化原貌 · 常规影像',
        afterLabel: '微痕增强 · 光度立体解译',
        caption: '皇甫公窟礼佛图浮雕 · 微痕法线增强对比'
      },
      process: [
        { zh: '微痕采集', en: 'Micro-trace Capture', img: './assets/micro-step-1.jpg' },
        { zh: '光度立体建模', en: 'Photometric Stereo', img: './assets/micro-step-2.jpg' },
        { zh: '纹饰识别', en: 'AI Pattern Detection', img: './assets/micro-step-3.jpg' },
        { zh: '分类与检索', en: 'Taxonomy & Retrieval', img: './assets/micro-step-4.jpg' }
      ],
      specimens: [
        { title: '皇甫公窟礼佛图浮雕', loc: '西山 · 北魏孝昌三年', tile: 'wide', left: './assets/microtrace-plates/1-1.webp', right: './assets/microtrace-plates/1-2.webp', sourceId: 1 },
        { title: '石道记碑', loc: '题记微痕识读', tile: 'stele', left: './assets/microtrace-plates/2-1.webp', right: './assets/microtrace-plates/2-2.webp', sourceId: 7 },
        { title: '皇甫公窟造像碑局部', loc: '风化刻痕增强', tile: 'inscription', left: './assets/microtrace-plates/3-1.webp', right: './assets/microtrace-plates/3-2.webp', sourceId: 3 },
        { title: '破窑北壁46号龛', loc: '龛楣浅浮雕重建', tile: 'niche', left: './assets/microtrace-plates/4-1.webp', right: './assets/microtrace-plates/4-2.webp', sourceId: 5 },
        { title: '皇甫公窟礼佛图浮雕局部', loc: '人物衣纹细部', tile: 'detail', left: './assets/microtrace-plates/5-1.webp', right: './assets/microtrace-plates/5-2.webp', sourceId: 2 },
        { title: '魏字洞局部', loc: '火焰背光纹饰', tile: 'pattern', left: './assets/microtrace-plates/6-1.webp', right: './assets/microtrace-plates/6-2.webp', sourceId: 9 },
        { title: '破窑北壁23号龛', loc: '小龛造像群增强', tile: 'figures', left: './assets/microtrace-plates/7-1.webp', right: './assets/microtrace-plates/7-2.webp', sourceId: 4 },
        { title: '普泰洞下方题记', loc: '题记微痕识读', tile: 'text', left: './assets/microtrace-plates/8-1.webp', right: './assets/microtrace-plates/8-2.webp', sourceId: 6 }
      ],
      patternMotifs: [
        { name: '忍冬卷草莲花纹', cave: '古阳洞 · 北魏', similarity: '98.4%', img: './assets/wf-db-4.jpg' },
        { name: '皇甫公窟礼佛仪仗纹', cave: '皇甫公窟 · 北魏', similarity: '96.7%', img: './assets/mt-1-r.jpg' },
        { name: '火焰宝珠背光纹', cave: '魏字洞 · 北魏', similarity: '95.2%', img: './assets/mt-7-r.jpg' },
        { name: '莲花飞天藻井纹', cave: '宾阳中洞 · 北魏', similarity: '97.9%', img: './assets/dmg-zaojing-color.jpg' }
      ]
    }
  },

  /* ---------------- 版块五：数字资产管理与安全 ---------------- */
  security: {
    selectableAssets: [
      { id: 'LMGK-IMG-0001', name: '宾阳中洞正壁造像群（高清）', spec: 'TIFF · 8200×5400 · 3.72 GB', img: './assets/asset-1.jpg' },
      { id: 'LMGK-IMG-0008', name: '龙门石窟佛像造像局部（高精度）', spec: 'JPEG/TIFF · 6000×4000 · 1.24 GB', img: './assets/asset-2.jpg' },
      { id: 'LMGK-3D-0114', name: '院藏唐代石刻飞天（三维纹理）', spec: 'OBJ + 8K 贴图 · 2.48 GB', img: './assets/asset-3.jpg' },
      { id: 'LMGK-IMG-0023', name: '奉先寺侧壁立佛造像龛', spec: 'TIFF · 7600×5000 · 2.95 GB', img: './assets/asset-4.jpg' }
    ],
    traceabilityRecords: [
      {
        id: 'LY-DEM-001',
        name: '古阳洞造像影像',
        type: '影像数据',
        format: '高清影像（多角度）',
        version: 'V3.0',
        updated: '2025-04-20',
        img: './assets/asset-guyang.jpg',
        desc: '龙门石窟古阳洞造像的数字影像资源，完整记录从现场采集、校色处理、质量入库、展陈调用到版本迭代的全生命周期轨迹。',
        logs: [
          { date: '2024-03-01', type: '数据采集', actor: '张明', content: '现场采集造像影像（多角度、原始 RAW 数据）' },
          { date: '2024-03-05', type: '数据处理', actor: '李华', content: '影像畸变校正、标准色卡色彩优化、去噪与全景拼接' },
          { date: '2024-03-10', type: '资源入库', actor: '王强', content: '质量审核通过，正式入库并生成哈希指纹与 V1.0 版本记录' },
          { date: '2024-06-15', type: '资源使用', actor: '陈敏', content: '经审批用于“古阳洞造像”主题展陈与实验室数字讲解大屏' },
          { date: '2025-04-20', type: '版本更新', actor: '刘刚', content: '补充亿级像素高精细节影像，完善考古元数据并发布 V3.0 版本' }
        ]
      },
      {
        id: 'LMGK-3D-001',
        name: '奉先寺卢舍那大佛三维模型',
        type: '三维点云与网格',
        format: 'OBJ / E57 / 8K 贴图',
        version: 'V2.4',
        updated: '2025-06-12',
        img: './assets/wf-db-2.jpg',
        desc: '奉先寺全景高精度三维空间档案，支撑变形监测、学术测绘与“云上龙门”沉浸展示。',
        logs: [
          { date: '2023-11-08', type: '数据采集', actor: '张明', content: 'FARO 地面激光扫描 + 无人机倾斜摄影联合采集' },
          { date: '2023-12-19', type: '数据处理', actor: '李华', content: '点云配准、孔洞修复与亿级面片拓扑优化' },
          { date: '2024-01-10', type: '资源入库', actor: '王强', content: '通过精度验收（误差 < 0.3mm），写入主存储与异地灾备' },
          { date: '2025-06-12', type: '版本更新', actor: '刘刚', content: '融合新一期病害监测点云，发布 V2.4 监测对比版' }
        ]
      }
    ],
    backupAssets: [
      {
        id: 'LMGK-IMG-0001',
        name: '古阳洞造像影像',
        project: '龙门石窟造像数字化采集项目',
        ingested: '2024-06-18 10:24:36',
        size: '3.72 GB',
        format: 'TIFF',
        version: 'V1.2',
        img: './assets/asset-guyang.jpg',
        records: [
          { tier: '主存储', location: '龙门石窟数字保护实验室数据中心', media: '数据存储服务器 (RAID 6)', time: '2024-06-18 10:30:12', status: '状态正常', admin: '张明' },
          { tier: '本地备份', location: '龙门石窟数字保护中心', media: '国密级加密冷备硬盘', time: '2024-06-18 12:05:27', status: '状态正常', admin: '李华' },
          { tier: '异地备份', location: '浙大艺术与考古图像数据实验室', media: '异地容灾数据存储服务器', time: '2024-06-19 09:18:40', status: '状态正常', admin: '王强' }
        ]
      },
      {
        id: 'LMGK-3D-028',
        name: '万佛洞高精度洞窟点云与贴图',
        project: '万佛洞沉浸式数字保护专项',
        ingested: '2025-02-14 15:10:08',
        size: '14.20 GB',
        format: 'E57 / OBJ',
        version: 'V2.0',
        img: './assets/wf-db-3.jpg',
        records: [
          { tier: '主存储', location: '龙门石窟数字保护实验室数据中心', media: '全闪存分布存储节点', time: '2025-02-14 15:16:40', status: '状态正常', admin: '张明' },
          { tier: '本地备份', location: '龙门石窟数字保护中心', media: 'LTO-9 归档磁带库', time: '2025-02-14 18:40:12', status: '状态正常', admin: '李华' },
          { tier: '异地备份', location: '浙大艺术与考古图像数据实验室', media: '异地容灾数据存储服务器', time: '2025-02-15 08:32:55', status: '状态正常', admin: '王强' }
        ]
      }
    ]
  },

  /* ---------------- AI 科研助理预设问答（对应皇后礼佛图侍女数字人） ---------------- */
  aiAssistant: {
    name: '龙门数字科研助理',
    role: '《皇后礼佛图》侍女数字人 · 私有文物知识库驱动',
    greeting: '您好，欢迎来到龙门石窟数字保护实验室。我是以北魏《皇后礼佛图》侍女为原型的数字科研助理，可为您介绍六大实验室能力、重点保护项目与最新数字化科研成果。',
    qa: [
      {
        q: '实验室包含哪些核心功能空间？',
        a: '实验室总面积约 1067㎡，涵盖六大核心功能单元：二维实验室（高精纹理与色彩校准）、三维实验室（激光扫描与三维建模）、人工智能实验室（微痕解析与虚拟修复）、光谱实验室（400–1000nm 多波段暗室检测）、存储算力中心（500TB 级存储与分布算力）以及数字交互实验室（CAVE 空间、全息数字人舱与 OLED 透明展柜）。'
      },
      {
        q: '流散文物复位有哪些代表性成果？',
        a: '目前已形成 7 项极具代表性的复位案例：包括古阳洞高树龛释迦牟尼佛首（2024 年获文旅部数字化创新示范优秀案例）、古阳洞 D49 龛北魏菩萨头像、火顶洞北壁唐代天王头像、故宫藏 14101/14102 号奉先寺佛头像、古阳洞 S140 龛北魏蹲狮，以及宾阳中洞《帝后礼佛图》数字化重聚复原。'
      },
      {
        q: '文物数字资产如何保障安全与溯源？',
        a: '数据底座建立了三大防线：① 数据使用须经“选择数据→确定用途→数据加工水印→内部审批→下载→使用完成→归档”七步闭环；② 每件数字资产均具备完整版本溯源日志；③ 实施“实验室数据中心主存储 + 保护中心本地加密备份 + 浙大艺术与考古图像数据实验室异地容灾备份”三级存储体系。'
      },
      {
        q: '“万佛成境”CAVE 空间与营造程序系统是什么？',
        a: '“万佛成境”依托 5.2m×4.2m×4.2m 四面联动 CAVE 沉浸空间，带领观众由龙门山水步入唐代万佛洞欣赏万佛壁面与莲花藻井；“龙门智境”则依托 65 英寸 4K 触控一体机，基于东西山与伊河全域扫描数据，呈现“整体空间—营造程序—遗迹证据—研究认识”的交互推演路径。'
      }
    ]
  }
};
