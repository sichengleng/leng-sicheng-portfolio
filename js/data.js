/* Site A — content model. All copy is written for the portfolio, 2026. */
window.A_DATA = {
  order: ["page8", "histopad", "looking"],
  works: {
    page8: {
      id: "page8",
      index: "01",
      title: "第八页",
      en: "THE EIGHTH PAGE",
      type: "第一人称档案恐怖游戏",
      year: "2026",
      cover: "assets/works/page8/diorama.webp",
      coverPos: "center 42%",
      tagline: "如果档案少了一页，记忆会不会自己补上？",
      meta: [
        ["角色", "独立完成 / 策划·叙事·程序·视觉"],
        ["媒介", "HTML5 Canvas / 单文件网页"],
        ["体量", "33×25 网格 · 12 区域 · 73 个调查点"],
        ["时长", "10—15 分钟 / 桌面端"],
        ["状态", "可在线试玩 / V2.7"]
      ],
      abstract: "《第八页》是一款第一人称档案恐怖游戏。玩家以调查员身份进入 1998 年停办的滨江市第三福利院，在 33×25 的网格空间中搜寻 73 个可调查物，拼合 12 份文档、6 盘磁带与 18 张卡牌，追问被撕去的第八页。作品把“阅读档案”变成“进入档案”：书页、物证袋、证据板与磁带界面既是叙事容器，也是操作装置。核心不是跳脸，而是让玩家在整理证据时逐渐意识到，自己也是被记录的一部分。项目以单文件 HTML 完成，使用 Canvas 2D 射线渲染、程序化噪点与 WebAudio，在没有引擎和外部素材的条件下构建完整的 15 分钟体验。体验结束后，玩家可以回看自己生成的调查记录，但无法确认哪一页是真的。",
      sections: [
        {
          type: "text",
          kicker: "01 / 问题",
          title: "让“查档案”本身成为恐惧",
          body: [
            "恐怖游戏习惯用追逐与跳脸制造强度，档案叙事则常常停留在文本阅读。这个项目想做的，是把两者接在一起：玩家不是在读一份关于失踪儿童的报告，而是在一间真实的、会消耗手电电量的房间里，逐页翻出那份报告。",
            "最初的用户测试里，最投入的时刻不是被鬼追，而是发现两条记录互相矛盾。那一刻玩家会停下来，往回翻，开始不信任自己刚才读过的内容。这成为整个设计的支点：恐惧来自注意力的回收，而不是音量的突然提高。"
          ]
        },
        {
          type: "image",
          src: "assets/works/page8/diorama.webp",
          alt: "第八页 现场勘查沙盘界面",
          caption: "2.5D 现场勘查界面。红色虚线标记 E-08 在 1998 年 3 月 8 日的最后移动路径。"
        },
        {
          type: "process",
          kicker: "02 / 过程",
          title: "先造一间可以被走完的房子",
          intro: "四个约束依次落地：空间、物件、界面、参数。每一步都先做可测试的版本，再决定要不要增加叙事。",
          steps: [
            {
              no: "A",
              title: "空间先于故事",
              body: "33×25 网格、12 个区域。先画一张能走完的平面图，再决定哪里藏信息。走廊必须足够长，让玩家有时间怀疑身后；房间必须足够小，让退出变成一种选择。",
              src: "assets/works/page8/diorama.webp"
            },
            {
              no: "B",
              title: "物件即界面",
              body: "18 张卡牌分成证据、档案、录音、工具、消耗、钥匙六类。每一类有自己的信息结构：证据是图像，档案是段落，录音是时间轴。卡牌不是收集品，是不同节奏的阅读器。",
              src: "assets/works/page8/cards.webp"
            },
            {
              no: "C",
              title: "把阅读变成动作",
              body: "档案夹、物证袋、证据板都被做成可操作界面。撕开物证袋需要按住并拖动，封条会一点点卷起；这个阻力不是装饰，它让“打开”变成一个需要负责的动作。",
              src: "assets/works/page8/bag.webp"
            },
            {
              no: "D",
              title: "用参数调压迫感",
              body: "手电电量、鬼魂距离、磁带剩余时间被放进同一张表里调。目标不是让玩家一直紧张，而是制造“安全—确认—再次不安全”的呼吸曲线。",
              src: "assets/works/page8/battery.webp"
            }
          ]
        },
        {
          type: "module",
          name: "cardfan",
          kicker: "03 / 版式",
          title: "六类卡牌，一套版式",
          intro: "把鼠标移到卡组上，抽出其中一张。每张卡都同时是道具、证据与一段可读的叙事。",
          sprite: "assets/works/page8/cards.webp"
        },
        {
          type: "quote",
          text: "我最初想做一个“很吓人”的游戏，后来发现我更想做的是一个“让人不信任自己记忆”的界面。",
          cite: "项目笔记 / 2026.02"
        },
        {
          type: "stats",
          kicker: "04 / 结果",
          title: "一个没有引擎的 15 分钟",
          items: [
            ["73", "可调查物"],
            ["18", "卡牌 / 6 类"],
            ["12", "文档与 6 盘磁带"],
            ["4", "结局 / 8 项证据"],
            ["5.9 MB", "单文件 HTML"]
          ]
        },
        {
          type: "gallery",
          kicker: "05 / 界面",
          title: "证据、档案与回声",
          items: [
            ["assets/works/page8/binder.webp", "档案夹与卡牌收藏的双页结构。左页是案件，右页是物证。"],
            ["assets/works/page8/evidence.webp", "8 项证据的连线判断。玩家需要自己决定哪两条记录可以互相作证。"],
            ["assets/works/page8/battery.webp", "3D 物件卡：旧电池。外壳上写着 1998，电量 +50%。"],
            ["assets/works/page8/title.webp", "第一人称调查员房间。所有叙事从一张桌子开始。"]
          ]
        },
        {
          type: "text",
          kicker: "06 / 反思",
          title: "把“真相”留在门外",
          body: [
            "四个结局没有一个是完整的真相。玩家能带走的只是自己选择记录下来的版本：公开、沉默、留下记录，或者写下第九个名字。",
            "如果继续做，我想把“证据之间的矛盾”做成可编辑的系统，让玩家自己给记录排序，而不是由我预设唯一的正确顺序。那样，档案才真正属于玩家。"
          ]
        },
        {
          type: "cta",
          kicker: "PLAY",
          title: "现在进入第三福利院",
          body: "建议使用桌面端 Chrome / Edge，戴上耳机。游戏包含闪烁画面与突然的音效。",
          label: "开始调查 / PLAY",
          href: "game/index.html",
          external: true
        }
      ],
      next: "histopad"
    },

    histopad: {
      id: "histopad",
      index: "02",
      title: "巴黎古监狱",
      en: "HISTOPAD / MEDIATED HISTORY",
      type: "博物馆数字中介研究",
      year: "2026",
      cover: "assets/works/histopad/histopad.webp",
      coverPos: "center 45%",
      tagline: "当历史被装进一块平板，谁在解释？",
      meta: [
        ["角色", "小组作业 / 研究·视觉·剪辑"],
        ["对象", "巴黎古监狱 Conciergerie / HistoPad"],
        ["媒介", "6 分钟影像 + 研究册"],
        ["方法", "现场观察 · 界面拆解 · 观众访谈"],
        ["状态", "课程展映 / 非公开研究"]
      ],
      abstract: "作品以巴黎古监狱的 HistoPad 为例，研究增强现实导览如何把“现场”转译为“可点击的叙事”。我们通过现场观察、界面拆解与观众访谈，提出“中介的可见性”问题：当平板同时承担地图、讲解、复原与游戏化任务时，观众是在看建筑，还是在看解释？最终以 6 分钟影像与一本研究册呈现，把 HistoPad 的界面语言拆成“定位—复原—角色—奖励”四层，并提出三项再设计建议：中介可关闭、证据可追溯、空间重新成为主角。研究册保留访谈原话与失败原型，让“中介”从透明工具变成一个可以被讨论、被关闭的角色，也让观众意识到自己始终在选择看什么。",
      sections: [
        {
          type: "text",
          kicker: "01 / 问题",
          title: "一块平板，四种互相竞争的任务",
          body: [
            "HistoPad 是巴黎古监狱提供的增强现实导览。它同时是地图、讲解器、历史复原窗口，也是集章游戏。每一项功能都合理，但放在同一块屏幕上时，它们会争夺同一种注意力。",
            "我们在现场注意到一个反复出现的动作：观众举起平板对准空房间，看屏幕里的 1789 年；然后放下平板，发现自己已经错过了眼前的石墙。这个动作本身就是研究素材。"
          ]
        },
        {
          type: "image",
          src: "assets/works/histopad/histopad.webp",
          alt: "观众使用 HistoPad 拍摄古监狱展项",
          caption: "现场观察：平板被举起时，观众的身体会自然后退半步，为屏幕让出视野。"
        },
        {
          type: "process",
          kicker: "02 / 方法",
          title: "把界面语言拆成四层",
          intro: "我们没有从“好/坏”评价 HistoPad，而是把它当成一套正在工作的叙事机器，逐层拆开。",
          steps: [
            {
              no: "01",
              title: "定位",
              body: "地图告诉你“你在哪里”，但也规定了唯一正确的观看路线。空间被压缩成一条可完成的进度条。",
              src: "assets/works/histopad/histopad.webp",
              pos: "16% 42%"
            },
            {
              no: "02",
              title: "复原",
              body: "AR 把空房间填满。复原越完整，眼前的遗址越像一块等待被覆盖的背景。",
              src: "assets/works/histopad/histopad.webp",
              pos: "58% 38%"
            },
            {
              no: "03",
              title: "角色",
              body: "历史人物以第一人称对观众说话。代入感很强，但观众很少被允许反问。",
              src: "assets/works/histopad/histopad.webp",
              pos: "88% 55%"
            },
            {
              no: "04",
              title: "奖励",
              body: "集章与动画让浏览变得可完成。完成度带来动力，也可能替代理解。",
              src: "assets/works/histopad/histopad.webp",
              pos: "42% 82%"
            }
          ]
        },
        {
          type: "module",
          name: "histopad",
          kicker: "03 / 再设计",
          title: "让中介可以被关掉",
          intro: "三个开关，对应三种观看距离。点击切换，观察同一张现场照片如何被解释层覆盖。",
          image: "assets/works/histopad/histopad.webp",
          modes: [
            ["now", "现在", "只保留现场。没有箭头，没有复原，没有任务。观众需要自己决定看哪里。"],
            ["1789", "1789", "叠回复原层。空间被填满，解释变得清晰，但现场退到后面。"],
            ["build", "建造", "把建筑拆成结构层：石墙、拱顶、加建年代。历史从“故事”变成“证据”。"]
          ]
        },
        {
          type: "video",
          kicker: "04 / 影像",
          title: "六分钟，一次观看的解剖",
          src: "assets/works/histopad/histopad-demo.mp4",
          poster: "assets/works/histopad/histopad.webp",
          caption: "课程展映版片段。完整影像与研究册为非公开课程作业，可在评审期间提供。"
        },
        {
          type: "text",
          kicker: "05 / 结论",
          title: "中介不是敌人，隐藏中介才是",
          body: [
            "我们最终提出三条建议：第一，给中介一个可见的开关，让观众能回到没有解释的现场；第二，给每一条复原信息一个来源，让“证据”可以被追溯；第三，把空间重新放回主角位置，减少全程导航，允许迷路。",
            "这项研究改变了我做交互的方式。以前我会问“这个界面还能加什么”，现在会先问“它什么时候应该消失”。"
          ]
        },
        {
          type: "stats",
          kicker: "06 / 交付",
          title: "研究册与影像",
          items: [
            ["6 min", "展映影像"],
            ["4", "界面层级"],
            ["3", "再设计原则"],
            ["1", "研究册"]
          ]
        }
      ],
      next: "looking"
    },

    looking: {
      id: "looking",
      index: "03",
      title: "观看练习",
      en: "EXERCISES IN LOOKING",
      type: "博物馆观看的四种语法",
      year: "2025",
      cover: "assets/works/looking/boat.webp",
      coverPos: "center 48%",
      tagline: "把看，变成一种可以练习的动作。",
      meta: [
        ["角色", "独立完成 / 摄影·编辑·写作"],
        ["对象", "香港故宫文化博物馆 / 中环画廊"],
        ["媒介", "影像随笔 / 网页标本视图"],
        ["方法", "近距离观察 · 现场笔记 · 展签对照"],
        ["状态", "可在线浏览"]
      ],
      abstract: "《观看练习》由四次博物馆与画廊的观看组成，对象包括一把清代玉柄腰刀、一只乾隆金胎画珐琅杯盘、一幅描绘港湾背影的油画与一件纸本抽象。作品不提供标准答案，而把“看”拆成四个动作：靠近、绕行、停留、退出。每件对象配一组细节、一段不引用展签的现场笔记与一个反问，试图把展览从“信息传递”变成“注意力训练”。网站以可切换的标本视图呈现，观众可以放大细节、读笔记，再退回全景。四次观看没有排名，也不提供作者解读；页面只记录停顿、放大与退回的路径，让观看成为一种可以被复述的经验。",
      sections: [
        {
          type: "text",
          kicker: "01 / 问题",
          title: "我们是在看作品，还是在看展签？",
          body: [
            "在展厅里，我发现自己经常先读展签，再抬头找对应物。知识让观看变得安全，也让第一眼被提前解释。这组练习想做的，是把顺序倒过来：先看，先记录，再允许展签进入。",
            "四件对象来自两次不同的观看：香港故宫文化博物馆的清代工艺，以及中环画廊里的两幅绘画。它们之间没有主题上的必然联系，唯一的共同点是：都让我在某一刻停住了。"
          ]
        },
        {
          type: "module",
          name: "specimen",
          kicker: "02 / 标本",
          title: "四件对象，四种停留",
          intro: "点击缩略图切换对象；把鼠标移到图像上可以放大细节。笔记写在读展签之前。",
          items: [
            {
              id: "knife",
              no: "01",
              title: "玉柄腰刀",
              en: "DAGGER WITH JADE HILT / QING",
              full: "assets/works/looking/knife-full.webp",
              detail: "assets/works/looking/knife-detail.webp",
              note: "我先注意到的是刀鞘上的绳子，而不是玉。绳子已经旧了，打结的方式却很讲究，像有人反复系过。展签说它是礼器，但绳结更像日常。",
              question: "如果一件器物既被供奉又被使用，它的“真实”在哪一层？"
            },
            {
              id: "cup",
              no: "02",
              title: "金胎画珐琅杯盘",
              en: "CUP AND SAUCER / QIANLONG",
              full: "assets/works/looking/cup-full.webp",
              detail: "assets/works/looking/cup-detail.webp",
              note: "杯子的内壁是白的，白得几乎把光吃掉了。外面的彩绘很满，里面却空着。这个内外反差比纹样更让我停留。",
              question: "当工艺复杂到无法一眼看完，观看是否必然变成扫描？"
            },
            {
              id: "boat",
              no: "03",
              title: "港湾里的背影",
              en: "FIGURES BY THE HARBOUR / OIL",
              full: "assets/works/looking/boat.webp",
              detail: "assets/works/looking/boat.webp",
              note: "画里的人都没有脸。他们站成一排，看同一艘船。我站的展线位置刚好也在他们背后，于是我也成了看背影的人。",
              question: "当画中人和你朝同一个方向看，谁在构图里？"
            },
            {
              id: "writing",
              no: "04",
              title: "无题",
              en: "UNTITLED / INK AND COLOUR ON PAPER",
              full: "assets/works/looking/writing.webp",
              detail: "assets/works/looking/writing.webp",
              note: "黑线很重，红块很轻。画面中间有一个圆，像被反复描过。我看了很久才意识到，自己一直在找“应该看哪里”。",
              question: "抽象作品没有入口时，观看是从哪里开始的？"
            }
          ]
        },
        {
          type: "process",
          kicker: "03 / 方法",
          title: "四个动作，一次很小的训练",
          intro: "每次观看只做四件事，不追求完整的解释。",
          steps: [
            {
              no: "01",
              title: "靠近",
              body: "先看材质与制作痕迹：裂纹、线头、笔触、反光。把展签遮住，记录第一眼最强烈的物理感受。",
              src: "assets/works/looking/knife-detail.webp"
            },
            {
              no: "02",
              title: "绕行",
              body: "改变一个角度。能绕到侧面就绕，不能就蹲下或后退。看作品如何随身体变化。",
              src: "assets/works/looking/cup-full.webp"
            },
            {
              no: "03",
              title: "停留",
              body: "在心里数到六十。什么都不做，只允许注意力自己移动。把走神的瞬间也记下来。",
              src: "assets/works/looking/boat.webp"
            },
            {
              no: "04",
              title: "退出",
              body: "离开展厅后再写一段。只保留离开后仍然记得的部分，删掉所有从展签抄来的词。",
              src: "assets/works/looking/writing.webp"
            }
          ]
        },
        {
          type: "quote",
          text: "我拍的不是文物，是我看文物时的顺序。",
          cite: "观看笔记 / 2025.11"
        },
        {
          type: "text",
          kicker: "04 / 反思",
          title: "把解释推迟一点",
          body: [
            "这组练习没有变成一篇完整的论文，它更像四个被保留下来的注意力样本。网站上的标本视图故意不把展签信息放在第一层：观众要先看图像、读笔记，才会看到年份与材质。",
            "如果继续，我想加入声音：展厅的环境声、脚步、远处小孩的提问。那些声音和作品一起构成了“看”的现场。"
          ]
        }
      ],
      next: "page8"
    }
  },

  archive: {
    rural: {
      id: "rural",
      index: "A-04",
      title: "山乡折叠",
      en: "RURAL FOLD / DATA NARRATIVE",
      type: "乡村振兴数据叙事",
      year: "2024",
      cover: "assets/archive/rural.webp",
      kind: "note",
      note: "研究助理项目。走访 3 个示范点、完成 12 份访谈、梳理 5 个产业项目，并输出 3 项可视化建议，其中 1 项被采纳。这里展示的是过程档案，不是最终成果。",
      tags: ["田野访谈", "产业地图", "研究册"]
    },
    kite: {
      id: "kite",
      index: "A-05",
      title: "磨鹰",
      en: "THE KITE / INTANGIBLE HERITAGE",
      type: "非遗纪录与书籍设计",
      year: "2024",
      cover: "assets/archive/kite.webp",
      kind: "note",
      note: "以荆州磨鹰风筝为对象，完成策划、拍摄与书籍设计。采访传承人孙宏成，记录扎制、绘样与放飞。微电影与书籍为非公开课程作品，可在评审期间提供放映。",
      tags: ["纪录片", "口述史", "书籍设计"]
    },
    maodi: {
      id: "maodi",
      index: "A-06",
      title: "毛弟",
      en: "MAODI / CITY IP",
      type: "城市 IP 与文旅视觉",
      year: "2023",
      cover: "assets/archive/maodi.webp",
      kind: "note",
      note: "贵阳云岩文旅项目。以黔金丝猴为原型完成“毛弟”IP、三视图、VI 与延展物料；参与政务礼品、抹茶包装、服饰与潮玩开发，其中一款产品已上市。",
      tags: ["IP 设计", "VI", "包装"]
    },
    index: {
      id: "index",
      index: "A-07",
      title: "指数",
      en: "INDEX / MARKET IN 20 YEARS",
      type: "金融市场数据可视化",
      year: "2025",
      cover: "assets/archive/index.webp",
      kind: "note",
      note: "华创证券机构部实习期间，将三大指数近 20 年走势整理为可讲述的视觉叙事，用于客户沟通与 3 场路演材料。此处不展示客户数据，仅保留版式与方法。",
      tags: ["数据叙事", "路演视觉", "信息设计"]
    }
  },

  timeline: [
    ["2026", "岭南大学", "艺术科技与商业理学硕士在读。研究数字媒介、文化遗产与交互叙事。", "now"],
    ["2025", "华创证券", "机构部实习。参与 2 亿元债券项目，完成三大指数 20 年对比可视化与 3 场路演视觉。", ""],
    ["2024", "湖北文投", "设计实习。参与文化项目视觉与内容整理。", ""],
    ["2024", "乡村振兴研究", "研究助理。3 个示范点、12 份访谈、5 个产业项目、3 项可视化建议。", ""],
    ["2023", "云岩文旅", "设计师 / 执行策划。“毛弟”城市 IP、VI、包装与潮玩。", ""],
    ["2021—25", "武汉理工 × UWTSD", "平面设计学士，2:1。视觉传达、书籍、影像与品牌。", ""],
    ["2018—21", "贵阳", "在印刷厂、书店与展厅之间长大。开始用相机记录城市的边角。", ""]
  ]
};
