/* ==========================================================================
   龙门石窟数字保护实验室 · 数据底座综合展示平台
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
      heroImg: './assets/lab-3d.jpg',
      icon: 'layers'
    },
    {
      id: 'repository',
      title: '文物数字资源库',
      en: 'Digital Heritage Repository',
      badge: 'HERITAGE ARCHIVE · 02',
      desc: '汇聚石窟本体、流散文物、院藏文物与考古文献等多源文物数字档案，实现标准化编目、分级授权与快速检索。',
      heroImg: './assets/wf-db-hero.jpg',
      icon: 'database'
    },
    {
      id: 'projects',
      title: '数字项目管理',
      en: 'Digital Project Management',
      badge: 'CONSERVATION PROJECTS · 03',
      desc: '统筹石窟全域测绘、重点洞窟数字化保护工程与跨机构联合科研项目，全过程可视化跟踪里程碑与成果交付。',
      heroImg: './assets/wf-collect-hero.jpg',
      icon: 'folder'
    },
    {
      id: 'outcomes',
      title: '数字化科研成果',
      en: 'Digital Research Outcomes',
      badge: 'SCIENTIFIC ACHIEVEMENTS · 04',
      desc: '以数字技术赋能石窟保护与研究，系统呈现流散文物复位、残损文物虚拟复原与微痕浅浮雕智能识别核心成果。',
      heroImg: './assets/hero-outcomes.jpg',
      icon: 'flask'
    },
    {
      id: 'security',
      title: '数字资产管理与安全',
      en: 'Asset Management & Security',
      badge: 'TRUSTED GOVERNANCE · 05',
      desc: '建立数据使用七步合规闭环、全生命周期版本溯源与“主存储+本地+异地”三级容灾备份体系，守护千年数字资产。',
      heroImg: './assets/lab-compute.jpg',
      icon: 'shield'
    }
  ],

  homeFeatured: [
    {
      title: '流散文物数据聚合',
      en: 'Data Aggregation of Dispersed Cultural Relics',
      img: './assets/home-card-1.jpg',
      target: { view: 'outcomes', topic: 'dispersed', sub: 'overview' }
    },
    {
      title: '古阳洞数字化保护工程',
      en: 'Guyang Cave Digital Conservation Project',
      img: './assets/home-card-2.jpg',
      target: { view: 'projects' }
    },
    {
      title: '虚拟复原与3D打印',
      en: 'Virtual Restoration and 3D Printing',
      img: './assets/home-card-3.jpg',
      target: { view: 'outcomes', topic: 'damaged', sub: 'highlights' }
    },
    {
      title: '微痕迹识别与研究',
      en: 'Micro-trace Identification and Research',
      img: './assets/home-card-4.jpg',
      target: { view: 'outcomes', topic: 'microtrace', sub: 'overview' }
    }
  ],

  /* ---------------- 版块一：实验室总览（六大功能空间） ---------------- */
  labIntro:
    '数字保护实验室是龙门石窟研究院推进世界文化遗产数字化保护与活化利用的核心平台，建设面积约1067平方米，涵盖二维、三维、人工智能、光谱、存储算力及数字交互六大功能单元，构建“采集—处理—存储—研究—应用”全流程体系。依托纹理采集、高精度三维建模、人工智能解析、多模态光谱检测、数据资产管理及沉浸式展示等核心技术，建立龙门石窟数字档案，实现千年石刻艺术遗产的永久保护、科学研究、活化利用与永续传承。',

  labs: [
    {
      id: '2d',
      num: '01',
      name: '二维实验室',
      en: '2D Imaging & Colorimetry Laboratory',
      icon: 'image',
      img: './assets/lab-2d.jpg',
      caption: '高分辨率纹理采集 · 拓片数字化与精准色彩校准',
      desc: '聚焦文物高分辨率纹理采集与色彩还原，承担图像采集、校色、拼接等工作。开展色彩管理与校准，使用标准色卡和分光测色计保证数据准确性，为三维模型贴图、拓片及文献数字化、学术研究提供高质量图像支撑，实现文物与文献的数字化保护与传承。',
      equipment: ['定制大幅面书画拓片扫描仪', '1亿像素中画幅无反相机', '爱色丽标准色卡', '柯尼卡美能达分光测色计', '艺卓 27″ 4K 广色域显示器', '爱普生大幅面原真打印机']
    },
    {
      id: '3d',
      num: '02',
      name: '三维实验室',
      en: '3D Spatial Documentation Laboratory',
      icon: 'cube',
      img: './assets/lab-3d.jpg',
      caption: '地面激光扫描 · 关节臂近距测绘与高精度三维重建',
      desc: '承担石窟、造像、遗址及可移动文物高精度三维数据采集、重建与模型优化工作，构建文物数字空间档案。利用激光扫描、摄影测量获取原始点云与网格数据，进行降噪、孔洞修复与拓扑优化，遵循高精度数字化规范，为考古测绘、变形监测与活化利用提供空间数据支撑。',
      equipment: ['FARO Focus 地面三维激光扫描仪', 'FaroArm 7轴关节臂扫描仪', '1亿像素摄影测量系统', '360° 全景采集与 DJI 航测', '128G 高性能图形工作站', '100寸交互展示触控屏']
    },
    {
      id: 'ai',
      num: '03',
      name: '人工智能实验室',
      en: 'Artificial Intelligence Laboratory',
      icon: 'cpu',
      img: './assets/lab-ai.jpg',
      caption: '深度学习微痕解析 · 虚拟修复与石窟知识图谱',
      desc: '搭建安全稳定的人工智能研发平台，开展文物数字资产智能解析工作。研究内容涵盖微痕识别、风格比对、残损文物虚拟修复、流散文物虚拟复位、整合考古与艺术多源数据构建龙门石窟知识图谱，并配备自动巡拍机器狗，推动文物数据从存储转向智能化应用。',
      equipment: ['RTX 5080 高算力AI图形工作站', '自动巡拍智能机器狗', 'Wacom 专业线图数位屏', 'Geomagic Wrap 精加工套件', '视觉大模型与知识图谱引擎']
    },
    {
      id: 'spec',
      num: '04',
      name: '光谱实验室',
      en: 'Multimodal Spectroscopy Laboratory',
      icon: 'activity',
      img: './assets/lab-spec.jpg',
      caption: '400–1000nm 多波段高光谱暗室检测 · 颜料与工艺揭示',
      desc: '以高光谱成像与多模态检测为核心，获取文物多波段下的隐藏信息，揭示褪色颜料、修改痕迹、内部结构与病害特征。依托严格暗室环境与专用高精度平台保障每一次数据采集的准确性与可重复性，为文物保护修复、工艺研究、遗产价值阐释提供科学依据。',
      equipment: ['彩谱 400–1000nm 高光谱成像系统', '严格光学暗室与隔振平台', '定制卤素多波段光源设备', 'Delta E < 1 艺卓专业影像屏', '光谱数据处理图形工作站']
    },
    {
      id: 'compute',
      num: '05',
      name: '存储算力中心',
      en: 'Storage & Supercomputing Center',
      icon: 'server',
      img: './assets/lab-compute.jpg',
      caption: '500TB 级可扩展存储 · RAID 容灾与分布式算力集群',
      desc: '承担数据存储、高速计算、资产管理与安全运维任务，提供可扩展海量安全存储，采用 RAID、本地加密备份与异地容灾技术，满足文物数字资产长期归档需求。通过分布式计算集群与万兆骨干网络，支撑三维重建、AI 训练与高精渲染，构建稳定、安全、高效的数据与算力底座。',
      equipment: ['500TB 级 NAS/SAN 海量存储阵列', '分布式计算与GPU渲染集群', '万兆核心骨干交换网络', '7×24h UPS 与恒温恒湿精密空调', '等保三级安全审计与气体灭火']
    },
    {
      id: 'interactive',
      num: '06',
      name: '数字交互实验室',
      en: 'Digital Interaction & Exhibition Lab',
      icon: 'glasses',
      img: './assets/lab-interactive.jpg',
      caption: 'CAVE 沉浸空间 · OLED 透明展柜与全息数字人交互',
      desc: '依托文物数字资源，聚焦数字化科研成果的转化与应用研究。综合运用三维模型、VR/AR、5.2m×4.2m×4.2m CAVE 沉浸式空间、75寸全息数字人舱、OLED 透明数字展柜及工业级多色 3D 打印等技术，探索文物可视化呈现方式，服务科研成果转化、学术交流与公众传播。',
      equipment: ['5.2m×4.2m×4.2m 四面联动 CAVE 空间', '75″ 透明 LCD 全息数字人舱', '65″ 4K 营造程序交互一体机', 'OLED 透明数字展柜', '工业级多色激光 3D 打印机']
    }
  ],

  /* ---------------- 版块二：科研流程（采集 → 建库 → 研究 → 应用） ---------------- */
  workflow: {
    collect: {
      title: '文物数据采集与处理',
      en: 'CULTURAL HERITAGE DATA ACQUISITION',
      desc: '采集并处理石窟、造像、拓片及院藏文物的多源数据，通过多手段协同作业记录几何结构、表面纹理、多波段光谱与空间地貌，为文物永久存档、科学研究与活化利用提供高精度数据基础。',
      heroImg: './assets/wf-collect-hero.jpg',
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
          img: './assets/wf-db-1.jpg',
          target: { view: 'repository' }
        },
        {
          title: '云上龙门',
          sub: '数字展示与公众传播平台',
          img: './assets/wf-db-2.jpg',
          target: { view: 'outcomes', topic: 'microtrace', sub: 'highlights' }
        },
        {
          title: '万佛洞数字资源',
          sub: '盛唐洞窟高精度数字化成果',
          img: './assets/wf-db-3.jpg',
          target: { view: 'outcomes', topic: 'damaged', sub: 'overview' }
        },
        {
          title: '浅浮雕纹饰图案数据库',
          sub: '微痕纹饰智能识别与检索',
          img: './assets/wf-db-4.jpg',
          target: { view: 'outcomes', topic: 'microtrace', sub: 'database' }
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
          img: './assets/wf-res-1.jpg',
          desc: '通过点云配准、断面几何特征比对等方法，精确分析流散造像构件与窟龛残迹的契合关系，辅助实现无接触原位确认。'
        },
        {
          title: '光谱分析',
          sub: '辅助颜料识别与色彩研究',
          img: './assets/wf-res-2.jpg',
          desc: '利用高光谱采集与波段解译分析，获取壁画、彩绘造像的光谱指纹特征，辅助识别矿物质颜料类型并开展色彩复原研究。'
        },
        {
          title: '图像增强与微痕提取',
          sub: '辅助识读浅浮雕与刻痕',
          img: './assets/wf-res-3.jpg',
          desc: '基于光度立体成像、法线增强与纹理分析方法，突出严重磨损或风化表面的细微刻痕，辅助识读浅浮雕图像与模糊题记。'
        },
        {
          title: '三维测量与形态分析',
          sub: '辅助造像测绘与比较研究',
          img: './assets/wf-res-4.jpg',
          desc: '基于高精度三维模型开展任意截面尺寸测量、比例统计与曲率形态分析，为石窟考古测绘与时代分期比较研究提供量化依据。'
        }
      ]
    },
    application: {
      title: '成果应用',
      en: 'CONSERVATION & LIVING HERITAGE APPLICATIONS',
      desc: '以文物数字资源为基础，面向文物保护、综合研究、数字考古、资源管理与展示传播等多元应用场景，推动世界文化遗产的科学保护、深入研究、精细管理与活化传播。',
      motto: '数据为根 · 应用为叶',
      nodes: [
        {
          id: 'protection',
          label: '文物保护',
          sub: ['虚拟修复', '病害分析'],
          x: 245, y: 248,
          detail: '依托高精度三维监测与多光谱检测，实现风化裂隙病害量化分析、残损造像虚拟修复推演与无接触保护评估。'
        },
        {
          id: 'study',
          label: '综合研究',
          sub: ['纹饰研究'],
          x: 345, y: 150,
          detail: '融合造像艺术史、营造程序与微痕浅浮雕纹饰智能数据库，推动跨学科综合考古研究与知识发现。'
        },
        {
          id: 'archaeology',
          label: '数字考古',
          sub: ['智能识别'],
          x: 565, y: 150,
          detail: '借助 AI 视觉大模型实现造像风格自动比对、碑刻题记智能识读与流散构件跨域精准拼合复位。'
        },
        {
          id: 'management',
          label: '资源管理',
          sub: ['资产溯源'],
          x: 655, y: 248,
          detail: '建设一体化文物数字资产底座，实现分级权限管控、合规审批流转、版本全链路溯源与三级异地容灾备份。'
        },
        {
          id: 'exhibition',
          label: '展示传播',
          sub: ['虚拟漫游', '数字展览'],
          x: 615, y: 345,
          detail: '赋能 CAVE 四面沉浸体验、OLED 透明数字展柜、全息数字人科研助理与“云上龙门”线上数字展览。'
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
        heightClass: 'h-std',
        img: './assets/repo-grotto.jpg',
        desc: '东西山洞窟群、大型摩崖造像、窟龛测绘点云与实景三维档案'
      },
      {
        id: 'dispersed',
        index: '02',
        title: '流散文物',
        en: 'Dispersed Cultural Relics',
        count: '186 件套',
        heightClass: 'h-tall',
        img: './assets/repo-dispersed.jpg',
        desc: '海外及馆藏流散造像数字采集档案、回流文物与虚拟复位成果'
      },
      {
        id: 'collection',
        index: '03',
        title: '院藏文物',
        en: 'Academy Collection',
        count: '1,420 件套',
        heightClass: 'h-mid',
        img: './assets/repo-collection.jpg',
        desc: '龙门石窟研究院库房珍藏造像残件、飞天石刻与出土石质文物'
      },
      {
        id: 'literature',
        index: '04',
        title: '文献资料',
        en: 'Archives & Literature',
        count: '8,640 卷册',
        heightClass: 'h-tall',
        img: './assets/repo-literature.jpg',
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
        '利用高精度三维建模、断面几何特征比对、历史老照片空间定位与数字拼合等方法，系统开展龙门石窟流散海外及馆藏构件的识别、比对与虚拟复位研究，探索流失国宝“身首合一”数字化回归与石窟完整性重建路径。',
      slider: {
        beforeImg: './assets/disp-before.jpg',
        afterImg: './assets/disp-after.jpg',
        beforeLabel: '文物现状 · 东壁残迹',
        afterLabel: '数字复原 · 浮雕重聚',
        caption: '宾阳中洞《皇后礼佛图》虚拟复原对比'
      },
      process: [
        { zh: '流散调查', en: 'Dispersion Investigation', img: './assets/disp-step-1.jpg' },
        { zh: '原位寻探', en: 'In-Situ Exploration', img: './assets/disp-step-2.jpg' },
        { zh: '数据采集', en: 'Data Acquisition', img: './assets/disp-step-3.jpg' },
        { zh: '比对配准', en: 'Registration & Matching', img: './assets/disp-step-4.jpg' },
        { zh: '数字复位', en: 'Digital Reassembly', img: './assets/disp-step-5.jpg' }
      ],
      /* All 7 official cases from PPTX slide 5 / slide 15! */
      cases: [
        {
          num: '01',
          name: '高树龛释迦牟尼佛首',
          loc: '古阳洞高树龛',
          type: '实物回归',
          img: './assets/dmg-extra-gaoshu.jpg',
          desc: '佛首20世纪初流失海外，2004年征集回归。创新运用高精度三维扫描与数字拼合技术，实现回归佛首与劫余窟龛“身首合一”虚拟复位，并以1:1 SLA 3D打印复制龛赴省博巡展，2024年获文旅部数字化创新示范优秀案例。'
        },
        {
          num: '02',
          name: '北魏菩萨头像',
          loc: '古阳洞D49龛',
          type: '实物回归',
          img: './assets/disp-arc-5.jpg',
          desc: '原藏美国哲敬堂，2005年征集回归。创新采用“考古学排查＋3D打印实体模型现场比对”技术路径，模型与壁面残迹契合无间，确认原位为古阳洞D49龛交脚弥勒头部。'
        },
        {
          num: '03',
          name: '唐代天王头像',
          loc: '火顶洞北壁',
          type: '实物回归',
          img: './assets/dmg-extra-tianwang.jpg',
          desc: '原藏美国纽约，2005年征集回归。经风格判定与尺寸排查锁定火顶洞，依据背面凹凸断面特征比对，3D打印模型与残迹精准契合，实现无接触原位确认。'
        },
        {
          num: '04',
          name: '故宫藏14101号佛头像',
          loc: '奉先寺N3龛',
          type: '数字化回归',
          img: './assets/disp-case-4.jpg',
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
        { id: 'DS-001', title: '皇帝礼佛图浮雕', tag: '3D 浮雕数据', img: './assets/disp-arc-1.jpg', era: '北魏', desc: '宾阳中洞东壁南侧大型浮雕数字采集档案，用于统一坐标体系拼合复原。' },
        { id: 'DS-002', title: '北魏彩绘残迹佛头', tag: '三维模型', img: './assets/disp-arc-2.jpg', era: '北魏', desc: '高精度三维网格及表面残余颜料纹理数字化记录。' },
        { id: 'DS-003', title: '皇后礼佛图浮雕', tag: '3D 浮雕数据', img: './assets/disp-arc-3.jpg', era: '北魏', desc: '宾阳中洞东壁北侧《文昭皇后礼佛图》高清数字拓模与浮雕几何档案。' },
        { id: 'DS-004', title: '尼法文法隆等造弥勒菩萨交脚像', tag: '历史档案影像', img: './assets/disp-arc-4.jpg', era: '北魏', desc: '珍贵历史影像对照档案，为流散构件原位考证提供直接视觉证据。', tall: true },
        { id: 'DS-005', title: '北魏菩萨头像（一）', tag: '实物回归 3D', img: './assets/disp-arc-5.jpg', era: '北魏', desc: '古阳洞D49龛交脚弥勒原位确认回归造像高精度三维数据。' },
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
          beforeImg: './assets/dmg-hl-zaojing-l.jpg',
          afterImg: './assets/dmg-hl-zaojing-r.jpg',
          desc: '结合高精度三维数字技术、高光谱残余颜料检测与北魏彩绘艺术研究，开展宾阳中洞窟顶莲花飞天藻井色彩复原，为洞窟彩绘工艺研究与数字展陈提供科学资料。'
        },
        {
          title: '万佛洞观世音菩萨像虚拟复原',
          en: 'Virtual Restoration of the Avalokitesvara Statue in Wanfo Cave',
          beforeImg: './assets/dmg-hl-guanyin-l.jpg',
          afterImg: './assets/dmg-hl-guanyin-r.jpg',
          desc: '依据百年历史老照片和亚毫米级三维扫描数据，结合面部结构形体塑型与颜料光谱分析，开展万佛洞窟前南壁观世音菩萨像的形体与色彩全要素虚拟复原研究。'
        }
      ],
      archives: [
        { id: 'RS-001', title: '宾阳中洞藻井现状影像', type: '高清影像', img: './assets/dmg-zaojing-orig.jpg', wide: true, desc: '宾阳中洞窟顶莲花飞天藻井高分辨率正射影像记录。' },
        { id: 'RS-002', title: '万佛洞观音造像现状影像', type: '高清影像', img: './assets/dmg-guanyin-orig.jpg', tall: true, desc: '修复前万佛洞观世音菩萨像表面风化与残损现状高清档案。' },
        { id: 'RS-003', title: '观音色彩复原图', type: '色彩复原', img: './assets/dmg-guanyin-color.jpg', desc: '基于唐代石窟矿物颜料谱系推演的观音造像彩绘复原图。' },
        { id: 'RS-004', title: '观音历史照片', type: '历史档案', img: './assets/dmg-guanyin-hist.jpg', desc: '早期历史文献照片，记录造像面部及手部原始形态特征。' },
        { id: 'RS-005', title: '藻井三维模型', type: '3D 模型', img: './assets/dmg-zaojing-3d.jpg', desc: '高密度三角网格重建的莲花藻井石刻浮雕三维几何模型。' },
        { id: 'RS-006', title: '宾阳中洞藻井飞天复原动画', type: '视频演示', img: './assets/dmg-extra-anim.jpg', desc: '藻井飞天乐舞动态复原演示影片，展现北魏石刻艺术神韵。' },
        { id: 'RS-007', title: '观音虚拟修复视频记录', type: '视频演示', img: './assets/dmg-guanyin-vid.jpg', desc: '完整记录从点云配准、缺损形体塑型到彩绘重现的科研全过程。' },
        { id: 'RS-008', title: '观音形体修复三维模型', type: '3D 模型', img: './assets/dmg-guanyin-3d.jpg', desc: '完成面部与宝瓶局部虚拟补全后的高精度三维展示模型。' },
        { id: 'RS-009', title: '藻井色彩复原长卷图', type: '色彩复原', img: './assets/dmg-zaojing-color.jpg', wide: true, desc: '莲花藻井与绕飞伎乐天人完整色彩复原展开图。' },
        { id: 'RS-010', title: '研究员 3D 打印实体比对视频', type: '视频演示', img: './assets/dmg-extra-3dprint.jpg', desc: '科研人员携带 1:1 3D 打印模型在洞窟现场进行无接触断面吻合验证实录。' }
      ]
    },

    microtrace: {
      title: '微痕浅浮雕三维建模与纹饰智能建库',
      en: '龙门石窟 · 腾讯探元计划  |  MICRO-RELIEF & PATTERN INTELLIGENCE',
      overviewDesc:
        '针对龙门石窟大量浅浮雕与碑刻题记刻痕细微、受千年风化侵蚀后肉眼难以识读等问题，项目融合光度立体成像与人工智能视觉大模型，开展亚毫米级微痕三维建模、纹饰自动分割识别与智能分类检索，为石窟精细化保护与艺术史研究提供前沿工具。',
      slider: {
        beforeImg: './assets/micro-before.jpg',
        afterImg: './assets/micro-after.jpg',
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
        { title: '皇甫公窟礼佛图浮雕', loc: '西山 · 北魏孝昌三年', left: './assets/mt-1-l.jpg', right: './assets/mt-1-r.jpg' },
        { title: '石道记碑', loc: '题记微痕识读', left: './assets/mt-2-l.jpg', right: './assets/mt-2-r.jpg' },
        { title: '皇甫公窟造像碑局部', loc: '风化刻痕增强', left: './assets/mt-3-l.jpg', right: './assets/mt-3-r.jpg' },
        { title: '破窑北壁46号龛', loc: '龛楣浅浮雕重建', left: './assets/mt-4-l.jpg', right: './assets/mt-4-r.jpg' },
        { title: '魏字洞全景壁面', loc: '北魏造像群微痕', left: './assets/mt-5-l.jpg', right: './assets/mt-5-r.jpg' },
        { title: '皇甫公窟礼佛图浮雕局部', loc: '人物衣纹细部', left: './assets/mt-6-l.jpg', right: './assets/mt-6-r.jpg' },
        { title: '魏字洞局部浮雕', loc: '火焰背光纹饰', left: './assets/mt-7-l.jpg', right: './assets/mt-7-r.jpg' },
        { title: '破窑北壁23号龛', loc: '小龛造像群增强', left: './assets/mt-8-l.jpg', right: './assets/mt-8-r.jpg' }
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

  /* ---------------- 配套完善：数字项目管理（对应导航第三项） ---------------- */
  projects: [
    {
      code: 'LM-PRJ-2025-01',
      name: '古阳洞数字化保护与测绘工程',
      status: '进行中',
      progress: 86,
      lead: '三维实验室 · 二维实验室',
      img: './assets/home-card-2.jpg',
      desc: '完成古阳洞主尊造像、北魏造像龛群及龙门二十品题记亚毫米级三维建档与病害监测基线构建。'
    },
    {
      code: 'LM-PRJ-2025-02',
      name: '流散文物三维数字复位专项研究',
      status: '已结项 · 示范案例',
      progress: 100,
      lead: '人工智能实验室 · 三维实验室',
      img: './assets/home-card-1.jpg',
      desc: '覆盖高树龛佛首、火顶洞天王头像、故宫藏佛首及《帝后礼佛图》等7项代表性复位成果。'
    },
    {
      code: 'LM-PRJ-2025-03',
      name: '“龙门智境”石窟营造程序数字推演',
      status: '进行中',
      progress: 74,
      lead: '数字交互实验室 · 三维实验室',
      img: './assets/wf-db-2.jpg',
      desc: '依托东山、西山与伊河全域航测及扫描数据，构建“整体空间—营造程序—遗迹证据—研究认识”交互体系。'
    },
    {
      code: 'LM-PRJ-2025-04',
      name: '“万佛成境”CAVE 沉浸式数字体验',
      status: '内容制作中',
      progress: 82,
      lead: '数字交互实验室 · 算力中心',
      img: './assets/wf-db-3.jpg',
      desc: '面向 5.2m×4.2m×4.2m 四面联动 CAVE 空间，打造万佛壁面、莲花藻井与盛唐造像沉浸式影片。'
    },
    {
      code: 'LM-PRJ-2025-05',
      name: '火顶洞回归唐代天王头像 OLED 专题展柜',
      status: '试运行',
      progress: 92,
      lead: '数字交互实验室 · 科研部',
      img: './assets/dmg-extra-tianwang.jpg',
      desc: '以回归唐代天王头像复制品为核心，通过 OLED 透明屏虚实叠加可视化讲述国宝流散与回归历程。'
    },
    {
      code: 'LM-PRJ-2025-06',
      name: '龙门石窟 · 腾讯探元计划微痕建库',
      status: '持续扩库',
      progress: 94,
      lead: '人工智能实验室 · 光谱实验室',
      img: './assets/home-card-4.jpg',
      desc: '融合光度立体成像与视觉大模型，突破浅浮雕与风化题记微痕自动识别及纹饰图案智能检索难题。'
    }
  ],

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
