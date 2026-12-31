const glossary=new Map(),families=new Map(),extraForms=new Map()
for(const [en,entry,family,extra] of [
 [
  "a variety of",
  {
   "pos": "短语",
   "zh": "各种各样的，多种的",
   "phrases": "a wide variety of 多种多样的；a variety of factors 多种因素",
   "sentence": "The wetland supports a variety of plants and animals."
  },
  {
   "pos": "短语",
   "relation": "同族词",
   "word": "various",
   "meaning": "adj. 各种各样的",
   "example": "The team tested the samples under ___ conditions.",
   "more": "vary v. 变化；variation n. 差异；variety n. 多样性"
  },
  {
   "word": "variation",
   "meaning": "名词 · 差异",
   "example": "There is considerable ___ in rainfall across the region.",
   "note": "variation in 指某方面的差异，a variety of 表示多种。",
   "relation": "用法拓展"
  }
 ],
 [
  "adaptation",
  {
   "pos": "n.",
   "zh": "适应，适应性特征；改编，改编作品",
   "phrases": "adaptation to 对…的适应；an evolutionary adaptation 进化形成的适应性特征",
   "sentence": "A waxy leaf surface is an adaptation that reduces water loss."
  },
  {
   "pos": "n.",
   "word": "adapt",
   "meaning": "v. 适应，改编",
   "example": "Some species can ___ to changes in their environment.",
   "more": "adaptations 复数；adaptive adj. 适应性的；adaptable adj. 能适应的；adaptability n. 适应能力。注意区别 adoption 采用、收养。",
   "relation": "同族词"
  },
  {
   "word": "adaptive",
   "meaning": "形容词 · 适应性的",
   "example": "Camouflage can provide an ___ advantage in the wild.",
   "note": "adaptive 描述有助于适应的特征，adaptable 描述适应能力强的生物或事物。"
  }
 ],
 [
  "adjust",
  {
   "pos": "v.",
   "zh": "调整；适应",
   "phrases": "adjust to 适应；adjust for 校正、计入…的影响",
   "sentence": "Plants gradually adjust to lower light levels."
  },
  {
   "pos": "v.",
   "word": "adjustment",
   "meaning": "n. 调整，适应",
   "example": "The instrument requires a small ___ before use.",
   "more": "adjustable adj. 可调节的；adjusted 过去式",
   "relation": "同族词"
  },
  null
 ],
 [
  "agriculture",
  {
   "pos": "n.",
   "zh": "农业，农耕",
   "phrases": "sustainable agriculture 可持续农业；intensive agriculture 集约农业",
   "sentence": "Reliable rainfall supported agriculture in the valley."
  },
  {
   "pos": "n.",
   "word": "agricultural",
   "meaning": "adj. 农业的",
   "example": "Irrigation increased ___ productivity.",
   "more": "agriculturist n. 农业专家；agriculture 通常不可数",
   "relation": "同族词"
  },
  null
 ],
 [
  "alliance",
  {
   "pos": "n.",
   "zh": "同盟，联盟",
   "phrases": "form an alliance with 与…结盟；a strategic alliance 战略联盟",
   "sentence": "The two cities formed an alliance to protect trade routes."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "ally",
   "meaning": "n. 盟友",
   "example": "The nation sought a reliable ___ during the conflict.",
   "more": "allied adj. 结盟的；ally v. 结盟"
  },
  {
   "word": "allied",
   "meaning": "形容词 · 结盟的",
   "example": "The two ___ nations shared access to the port.",
   "note": "ally → allied；form an alliance with 与…结盟。",
   "relation": "用法拓展"
  }
 ],
 [
  "an",
  {
   "pos": "冠词",
   "zh": "一个，用于元音音素前",
   "phrases": "an important factor 一个重要因素；an hour 一小时",
   "sentence": "The discovery provided an unexpected clue."
  },
  {
   "pos": "冠词",
   "word": "a",
   "meaning": "冠词 · 用于辅音音素前",
   "example": "The town has ___ university near the river.",
   "more": "按发音选择 a 或 an。university 以辅音音素开头，hour 的 h 不发音。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "appear",
  {
   "pos": "v.",
   "zh": "出现；似乎，显得",
   "phrases": "appear to do 似乎做…；appear in 出现在…中",
   "sentence": "New leaves appear after the first warm days."
  },
  {
   "pos": "v.",
   "word": "appears",
   "meaning": "第三人称单数 · 出现",
   "example": "A small bud ___ at the tip of each branch in spring.",
   "more": "appearance n. 出现、外观；disappear v. 消失。主语为单数时用 appears。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "archaeological",
  {
   "pos": "adj.",
   "zh": "考古学的，与考古有关的",
   "phrases": "an archaeological site 考古遗址；archaeological evidence 考古证据",
   "sentence": "Charred seeds from an archaeological site reveal what early farmers grew."
  },
  {
   "pos": "adj.",
   "word": "archaeology",
   "meaning": "名词 · 考古学",
   "example": "The study of past human societies through material remains is called ___.",
   "more": "archaeologist n. 考古学家；archaeologically adv. 从考古学角度看；美式拼写也可用 archeological。",
   "relation": "同族词"
  },
  null
 ],
 [
  "archaeologist",
  {
   "pos": "n.",
   "zh": "考古学家",
   "phrases": "a field archaeologist 田野考古学家；a team of archaeologists 考古队",
   "sentence": "The archaeologist uncovered a stone tool at the site."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "archaeology",
   "meaning": "n. 考古学",
   "example": "She studied ___ to learn how artifacts reveal past cultures.",
   "more": "archaeological adj. 考古学的"
  },
  {
   "word": "archaeological",
   "meaning": "形容词 · 考古的",
   "example": "The team uncovered ___ evidence of early trade.",
   "note": "archaeological evidence 考古证据。美式也可写作 archeological。",
   "relation": "用法拓展"
  }
 ],
 [
  "astronomer",
  {
   "pos": "n.",
   "zh": "天文学家",
   "phrases": "an amateur astronomer 业余天文学家；a team of astronomers 天文学家团队",
   "sentence": "An astronomer detected a distant planet."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "astronomy",
   "meaning": "n. 天文学",
   "example": "The scientific study of stars and planets is called ___.",
   "more": "astronomical adj. 天文学的"
  },
  {
   "word": "astronomical",
   "meaning": "形容词 · 天文学的",
   "example": "The observatory houses a collection of ___ instruments.",
   "note": "astronomical costs 表示极高的费用。",
   "relation": "用法拓展"
  }
 ],
 [
  "astronomy",
  {
   "pos": "n.",
   "zh": "天文学",
   "phrases": "observational astronomy 观测天文学；radio astronomy 射电天文学",
   "sentence": "Early astronomy relied on observations of the night sky."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "astronomical",
   "meaning": "adj. 天文学的",
   "example": "The observatory collects ___ data every night.",
   "more": "astronomer n. 天文学家；astronomically adv. 极其"
  },
  {
   "word": "astronomers",
   "meaning": "复数 · 天文学家",
   "example": "Several ___ independently observed the comet.",
   "note": "-er 表示人。astronomy 是学科名称。",
   "relation": "用法拓展"
  }
 ],
 [
  "atmospheric",
  {
   "pos": "adj.",
   "zh": "大气的，大气层的；有氛围的",
   "phrases": "atmospheric pressure 大气压；atmospheric carbon dioxide 大气中的二氧化碳",
   "sentence": "As a balloon rises, atmospheric pressure decreases."
  },
  {
   "pos": "adj.",
   "word": "atmosphere",
   "meaning": "名词 · 大气层，气氛",
   "example": "Earth’s ___ contains more nitrogen than oxygen.",
   "more": "atmospheres 大气层（复数）；atmospheric conditions 大气状况；atmospherically adv. 在大气方面。",
   "relation": "同族词"
  },
  null
 ],
 [
  "be",
  {
   "pos": "动词",
   "zh": "是，处于；构成被动语态或进行时",
   "phrases": "are formed 被形成；be composed of 由…组成",
   "sentence": "The samples may be stored in separate containers."
  },
  {
   "pos": "动词",
   "word": "are",
   "meaning": "一般现在时 · 复数主语",
   "example": "The particles ___ held together by weak forces.",
   "more": "am、is、are 用于现在时；was、were 用于过去时；过去分词是 been。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "become",
  {
   "pos": "v.",
   "zh": "变成，成为",
   "phrases": "become available 开始可用；become aware of 意识到",
   "sentence": "Isolated regions can become centers of trade."
  },
  {
   "pos": "v.",
   "word": "became",
   "meaning": "过去式 · 成为",
   "example": "In the nineteenth century, the town ___ a major port.",
   "more": "become → became → become。become 后可接形容词或名词。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "beneath",
  {
   "pos": "prep./adv.",
   "zh": "在…下方；在下面",
   "phrases": "beneath the surface 在表面之下；deep beneath 深藏于…之下",
   "sentence": "Groundwater collects beneath the surface."
  },
  {
   "pos": "prep./adv.",
   "word": "underneath",
   "meaning": "介词 · 在…下面",
   "example": "A layer of clay lies ___ the sand.",
   "more": "介词本身无屈折变化。underneath 是近义词，below 常用于比较位置或数值。",
   "relation": "近义词"
  },
  null
 ],
 [
  "bronze",
  {
   "pos": "n. / adj.",
   "zh": "青铜，青铜制品；青铜制的，古铜色的",
   "phrases": "the Bronze Age 青铜时代；a bronze sculpture 青铜雕塑",
   "sentence": "Ancient artisans poured molten bronze into clay molds."
  },
  {
   "pos": "n. / adj.",
   "word": "bronzes",
   "meaning": "复数 · 青铜艺术品",
   "example": "The museum displays ancient Chinese ___ alongside pottery.",
   "more": "作材料名时不可数，指青铜制品时可数；bronzed adj. 晒成古铜色的。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "cabinet",
  {
   "pos": "n.",
   "zh": "柜子，橱柜；内阁",
   "phrases": "a storage cabinet 储物柜；a cabinet minister 内阁部长",
   "sentence": "The specimens are stored in a glass cabinet."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "cabinetry",
   "meaning": "n. 橱柜的总称",
   "example": "The kitchen features custom oak ___.",
   "more": "cabinetmaker n. 家具木工"
  },
  {
   "word": "cabinets",
   "meaning": "复数 · 储物柜",
   "example": "The specimens are kept in three separate ___.",
   "note": "cabinet 也可指政府内阁，留意政治学语境。",
   "relation": "用法拓展"
  }
 ],
 [
  "carbohydrate",
  {
   "pos": "n.",
   "zh": "碳水化合物，糖类",
   "phrases": "complex carbohydrates 复合碳水化合物；carbohydrate metabolism 糖类代谢",
   "sentence": "Starch is a carbohydrate stored by many plants."
  },
  {
   "pos": "n.",
   "word": "carbohydrates",
   "meaning": "复数 · 碳水化合物",
   "example": "Starch and cellulose are both ___.",
   "more": "carbohydrate-rich adj. 富含碳水化合物的",
   "relation": "词形变化"
  },
  null
 ],
 [
  "carve",
  {
   "pos": "v.",
   "zh": "雕刻，切割；侵蚀形成",
   "phrases": "carve out a valley 冲刷出山谷；carve into 在…上雕刻",
   "sentence": "Glaciers can carve deep valleys into bedrock."
  },
  {
   "pos": "v.",
   "word": "carved",
   "meaning": "过去分词 · 切割形成",
   "example": "The canyon was ___ by flowing water.",
   "more": "carving n. 雕刻品；carving 现在分词",
   "relation": "词形变化"
  },
  null
 ],
 [
  "caught",
  {
   "pos": "v. 过去式 / 过去分词",
   "zh": "抓住，捕获；被困住；听清，领会",
   "phrases": "be caught in 被困在…中；catch sight of 突然看见",
   "sentence": "Spores caught in air currents can travel long distances."
  },
  {
   "pos": "v. 过去式 / 过去分词",
   "word": "catch",
   "meaning": "动词原形 · 捕捉",
   "example": "Fine hairs on the leaves can ___ airborne particles.",
   "more": "catch → caught → caught；catches 第三人称单数；catching 现在分词；I didn’t catch that 表示我没听清。",
   "relation": "词形变化"
  },
  {
   "word": "catching",
   "meaning": "现在分词 · 捕捉",
   "example": "The bats were ___ insects above the lake.",
   "note": "caught in air currents 表示被气流裹挟，caught 在这里是过去分词。"
  }
 ],
 [
  "celestial",
  {
   "pos": "adj.",
   "zh": "天空的，天体的",
   "phrases": "celestial bodies 天体；celestial navigation 天文导航",
   "sentence": "Ancient sailors used celestial objects to navigate."
  },
  {
   "pos": "adj.",
   "relation": "固定搭配",
   "word": "celestial body",
   "meaning": "n. 天体",
   "example": "A planet is a ___ that orbits a star.",
   "more": ""
  },
  {
   "word": "celestial sphere",
   "meaning": "名词搭配 · 天球",
   "example": "Ancient observers imagined the stars fixed to a vast ___ surrounding Earth.",
   "note": "celestial body 天体；celestial sphere 天球。",
   "relation": "用法拓展"
  }
 ],
 [
  "climate",
  {
   "pos": "n.",
   "zh": "气候；社会氛围，环境",
   "phrases": "climate change 气候变化；a climate of uncertainty 不确定的氛围",
   "sentence": "The region has a dry climate with mild winters."
  },
  {
   "pos": "n.",
   "word": "climatic",
   "meaning": "adj. 气候的",
   "example": "Long-term ___ changes altered the distribution of forests.",
   "more": "climates n. 各种气候；climatically adv. 从气候上看；climactic 意为高潮的",
   "relation": "同族词"
  },
  null
 ],
 [
  "colony",
  {
   "pos": "n.",
   "zh": "殖民地；群体，菌落",
   "phrases": "a colony of ants 蚁群；a bacterial colony 菌落",
   "sentence": "The entire colony depends on a steady supply of food."
  },
  {
   "pos": "n.",
   "word": "colonies",
   "meaning": "复数 · 群体，殖民地",
   "example": "Several penguin ___ occupy the rocky coast.",
   "more": "colonial adj. 殖民的；colonize v. 定居、开辟殖民地；colonization n. 定殖",
   "relation": "词形变化"
  },
  null
 ],
 [
  "common",
  {
   "pos": "adj.",
   "zh": "常见的，共同的",
   "phrases": "be common among 在…中常见；have in common 有共同之处",
   "sentence": "Seasonal flooding is common in this area."
  },
  {
   "pos": "adj.",
   "word": "commonly",
   "meaning": "副词 · 通常，普遍地",
   "example": "This species is ___ found near rivers.",
   "more": "uncommon adj. 不常见的；it is common for someone to do 某人做某事很常见。",
   "relation": "同族词"
  },
  null
 ],
 [
  "composer",
  {
   "pos": "n.",
   "zh": "作曲家，作曲者",
   "phrases": "a classical composer 古典音乐作曲家；a film composer 电影配乐作曲家",
   "sentence": "The composer used flutes to imitate the calls of birds."
  },
  {
   "pos": "n.",
   "word": "compose",
   "meaning": "动词 · 作曲，创作",
   "example": "The director asked her to ___ music for the film.",
   "more": "composers 作曲家（复数）；composition n. 乐曲，作品，组成；be composed of 由…组成。",
   "relation": "同族词"
  },
  null
 ],
 [
  "compost",
  {
   "pos": "n./v.",
   "zh": "堆肥；把…制成堆肥",
   "phrases": "a compost pile 堆肥堆；compost organic waste 把有机废弃物制成堆肥",
   "sentence": "Gardeners use compost to improve soil quality."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "compostable",
   "meaning": "adj. 可制成堆肥的",
   "example": "The packaging is certified ___ under industrial conditions.",
   "more": "composting n. 堆肥处理"
  },
  {
   "word": "composting",
   "meaning": "动名词 · 堆肥处理",
   "example": "The city reduces landfill waste by ___ food scraps.",
   "note": "by 后接动名词。compost 也可作动词。",
   "relation": "用法拓展"
  }
 ],
 [
  "condense",
  {
   "pos": "v.",
   "zh": "凝结，浓缩；压缩文字",
   "phrases": "condense into 凝结成；condense a report into 把报告缩写为",
   "sentence": "Water vapor can condense on a cold surface."
  },
  {
   "pos": "v.",
   "relation": "派生词",
   "word": "condensation",
   "meaning": "n. 凝结",
   "example": "Water droplets on a cold window form through ___.",
   "more": "condensed adj. 浓缩的；condenser n. 冷凝器"
  },
  {
   "word": "condensed",
   "meaning": "过去分词 · 精简",
   "example": "The main findings were ___ into a single paragraph.",
   "note": "condense A into B 把 A 浓缩成 B，既可指物质也可指信息。",
   "relation": "用法拓展"
  }
 ],
 [
  "consciousness",
  {
   "pos": "n.",
   "zh": "意识，知觉；觉悟",
   "phrases": "lose consciousness 失去知觉；raise public consciousness 提高公众意识",
   "sentence": "Scientists study how sleep affects consciousness."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "conscious",
   "meaning": "adj. 有意识的",
   "example": "The patient remained ___ throughout the procedure.",
   "more": "consciously adv. 有意识地；unconscious adj. 失去知觉的"
  },
  {
   "word": "unconscious",
   "meaning": "形容词 · 失去知觉的",
   "example": "The injured climber remained ___ until help arrived.",
   "note": "lose consciousness 失去知觉；regain consciousness 恢复知觉。",
   "relation": "用法拓展"
  }
 ],
 [
  "construction",
  {
   "pos": "n.",
   "zh": "建造，施工；构造，结构",
   "phrases": "under construction 在建；the construction of …的建造",
   "sentence": "The road was still under construction in May."
  },
  {
   "pos": "n.",
   "word": "construct",
   "meaning": "v. 建造，构建",
   "example": "The researchers plan to ___ a model of the ecosystem.",
   "more": "constructed 过去分词；constructive adj. 建设性的；reconstruction n. 重建",
   "relation": "同族词"
  },
  null
 ],
 [
  "consume",
  {
   "pos": "v.",
   "zh": "消耗，消费；吃，喝",
   "phrases": "consume energy 消耗能量；time-consuming 耗时的",
   "sentence": "Large mammals consume considerable amounts of water."
  },
  {
   "pos": "v.",
   "word": "consumption",
   "meaning": "n. 消耗，消费量",
   "example": "Improved insulation reduced energy ___.",
   "more": "consumer n. 消费者；consumed 过去式；consuming 现在分词",
   "relation": "同族词"
  },
  null
 ],
 [
  "consumer",
  {
   "pos": "n.",
   "zh": "消费者；生态系统中的消费者",
   "phrases": "consumer demand 消费者需求；primary consumer 初级消费者",
   "sentence": "A rabbit is a primary consumer in this food chain."
  },
  {
   "pos": "n.",
   "word": "consumers",
   "meaning": "复数 · 消费者",
   "example": "Higher prices can affect the choices of individual ___.",
   "more": "consumers’ 指多个消费者的，撇号放在复数 s 后。consume v. 消耗。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "contemporaneous",
  {
   "pos": "adj.",
   "zh": "同时发生的，同一时期存在的（较正式）",
   "phrases": "be contemporaneous with 与…发生在同一时期；contemporaneous records 事件发生时的记录",
   "sentence": "The pottery found in the two villages suggests that the settlements were contemporaneous."
  },
  {
   "pos": "adj.",
   "word": "contemporaneously",
   "meaning": "副词 · 同期，同时",
   "example": "The two settlements developed ___ on opposite sides of the river.",
   "more": "contemporaneous 强调时间重合，不要求发生在同一瞬间。副词形式在词尾加 ly。",
   "relation": "同族词"
  },
  null
 ],
 [
  "contemporary",
  {
   "pos": "adj. / n.",
   "zh": "当代的，现代的；同时期的；同代人",
   "phrases": "contemporary art 当代艺术；be contemporary with 与…处于同一时期；a contemporary of Mozart 莫扎特的同代人",
   "sentence": "Historians rely on contemporary accounts to understand how people reacted to the eruption."
  },
  {
   "pos": "adj. / n.",
   "word": "contemporaries",
   "meaning": "复数 · 同时代的人",
   "example": "Unlike many of her ___, the painter preferred to work outdoors.",
   "more": "作名词时，复数把 y 变为 ies。历史语境中的 contemporary accounts 指事件发生时的记述。相关词 contemporaneous adj. 同时期的。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "cottage",
  {
   "pos": "n.",
   "zh": "小屋，乡间住宅",
   "phrases": "a stone cottage 石砌小屋；cottage industry 家庭手工业",
   "sentence": "The family lived in a small cottage by the lake."
  },
  {
   "pos": "n.",
   "relation": "固定搭配",
   "word": "cottage industry",
   "meaning": "n. 家庭手工业",
   "example": "Weaving began as a ___ before factories appeared.",
   "more": ""
  },
  {
   "word": "cottages",
   "meaning": "复数 · 小屋",
   "example": "A row of stone ___ stood along the coast.",
   "note": "cottage industry 是家庭手工业，不能按小屋逐字翻译。",
   "relation": "用法拓展"
  }
 ],
 [
  "cultivation",
  {
   "pos": "n.",
   "zh": "耕作，栽培；培养",
   "phrases": "under cultivation 在耕种中；the cultivation of crops 作物栽培",
   "sentence": "Rice cultivation requires careful water management."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "cultivate",
   "meaning": "v. 栽培",
   "example": "Farmers ___ rice on flooded terraces.",
   "more": "cultivator n. 耕种者；cultivated adj. 栽培的"
  },
  {
   "word": "cultivated",
   "meaning": "过去分词 · 栽培",
   "example": "Rice has been ___ in the valley for centuries.",
   "note": "has been 加过去分词，表示现在完成时的被动语态。",
   "relation": "用法拓展"
  }
 ],
 [
  "decay",
  {
   "pos": "v./n.",
   "zh": "腐烂，衰退；腐朽，衰变",
   "phrases": "organic decay 有机物腐烂；radioactive decay 放射性衰变",
   "sentence": "Fallen leaves decay slowly in cold environments."
  },
  {
   "pos": "v./n.",
   "word": "decaying",
   "meaning": "现在分词 · 正在腐烂的",
   "example": "Fungi obtain nutrients from ___ wood.",
   "more": "decayed adj. 已腐烂的；decays 第三人称单数；decay 本身不是形容词",
   "relation": "词形变化"
  },
  null
 ],
 [
  "depict",
  {
   "pos": "v.",
   "zh": "描绘，描述，刻画",
   "phrases": "depict A as B 将 A 描绘成 B；depict a scene 描绘场景",
   "sentence": "The paintings depict animals that once inhabited the region."
  },
  {
   "pos": "v.",
   "word": "depiction",
   "meaning": "n. 描绘，刻画",
   "example": "The mural offers a detailed ___ of daily life.",
   "more": "depicted 过去分词；depicting 现在分词",
   "relation": "同族词"
  },
  null
 ],
 [
  "describe",
  {
   "pos": "v.",
   "zh": "描述，说明",
   "phrases": "describe A as B 将 A 描述为 B；describe in detail 详细说明",
   "sentence": "The diagrams describe how the engine works."
  },
  {
   "pos": "v.",
   "word": "description",
   "meaning": "名词 · 描述",
   "example": "The report contains a detailed ___ of the site.",
   "more": "descriptive adj. 描述性的；described 过去分词。",
   "relation": "同族词"
  },
  null
 ],
 [
  "domestication",
  {
   "pos": "n.",
   "zh": "驯化，驯养",
   "phrases": "the domestication of animals 动物驯养；crop domestication 作物驯化",
   "sentence": "The domestication of horses changed how people traveled."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "domesticate",
   "meaning": "v. 驯化",
   "example": "It took many generations to ___ wild cattle.",
   "more": "domestic adj. 家养的；domesticated adj. 被驯化的"
  },
  {
   "word": "domesticated",
   "meaning": "形容词 · 已驯化的",
   "example": "Unlike their wild ancestors, these ___ animals depend on humans.",
   "note": "domestic 也有国内的、家庭的含义。",
   "relation": "用法拓展"
  }
 ],
 [
  "dominate",
  {
   "pos": "v.",
   "zh": "支配，占主导地位；在…中占优势",
   "phrases": "dominate the market 主导市场；be dominated by 以…为主",
   "sentence": "A few species dominate the forest canopy."
  },
  {
   "pos": "v.",
   "word": "dominant",
   "meaning": "adj. 占优势的，主要的",
   "example": "Oak is the ___ tree species in this region.",
   "more": "dominance n. 优势；domination n. 控制、统治",
   "relation": "同族词"
  },
  null
 ],
 [
  "durability",
  {
   "pos": "n.",
   "zh": "耐久性，耐用性",
   "phrases": "test the durability of 测试…的耐久性；long-term durability 长期耐久性",
   "sentence": "Engineers tested the durability of the new bridge material."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "durable",
   "meaning": "adj. 耐用的",
   "example": "Bridges require materials that are both light and ___.",
   "more": "durably adv. 持久地"
  },
  {
   "word": "durably",
   "meaning": "副词 · 持久地",
   "example": "The components are ___ constructed to withstand repeated use.",
   "note": "durable → durably，词尾 le 变为 ly。",
   "relation": "用法拓展"
  }
 ],
 [
  "efficiently",
  {
   "pos": "adv.",
   "zh": "高效地，有效率地",
   "phrases": "use resources efficiently 高效利用资源；operate efficiently 高效运行",
   "sentence": "The new system distributes heat efficiently."
  },
  {
   "pos": "adv.",
   "word": "efficiency",
   "meaning": "名词 · 效率",
   "example": "Better insulation improves energy ___.",
   "more": "efficient adj. 效率高的；effective 强调有效果。",
   "relation": "同族词"
  },
  null
 ],
 [
  "elasticity",
  {
   "pos": "n.",
   "zh": "弹性，弹力；经济学中的反应程度",
   "phrases": "price elasticity of demand 需求价格弹性；income elasticity of demand 需求收入弹性",
   "sentence": "The elasticity of a material determines how well it regains its shape."
  },
  {
   "pos": "n.",
   "word": "elastic",
   "meaning": "adj. 有弹性的，对变化敏感的",
   "example": "Demand is price ___ when the absolute value of its price elasticity exceeds one.",
   "more": "inelastic adj. 缺乏弹性的；elasticities n. 多种弹性系数",
   "relation": "同族词"
  },
  null
 ],
 [
  "emerge",
  {
   "pos": "v.",
   "zh": "出现，兴起；显现",
   "phrases": "emerge from 从…中出现；emerge as 逐渐成为",
   "sentence": "New patterns emerge as more data become available."
  },
  {
   "pos": "v.",
   "word": "emerged",
   "meaning": "过去式 · 兴起",
   "example": "A new field of research ___ in the 1980s.",
   "more": "emergence n. 出现；emerging adj. 新兴的。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "emit",
  {
   "pos": "v.",
   "zh": "发出，释放，排放",
   "phrases": "emit radiation 发出辐射；emit carbon dioxide 排放二氧化碳",
   "sentence": "Certain minerals emit light when heated."
  },
  {
   "pos": "v.",
   "relation": "派生词",
   "word": "emission",
   "meaning": "n. 排放、发射",
   "example": "The device measures the ___ of light from a sample.",
   "more": "emitter n. 发射体；emitted 过去式、过去分词"
  },
  {
   "word": "emitted",
   "meaning": "过去分词 · 发出",
   "example": "The light ___ by distant stars carries information about their composition.",
   "note": "emit → emitted / emitting，双写 t。emissions 常指排放物。",
   "relation": "用法拓展"
  }
 ],
 [
  "employment",
  {
   "pos": "n.",
   "zh": "就业，工作；雇用；使用",
   "phrases": "full employment 充分就业；employment opportunities 就业机会",
   "sentence": "The growth of the port created new employment opportunities."
  },
  {
   "pos": "n.",
   "word": "employ",
   "meaning": "动词 · 雇用，使用",
   "example": "Researchers often ___ several methods to verify their findings.",
   "more": "employee n. 雇员；employer n. 雇主；unemployment n. 失业；employed adj. 有工作的。",
   "relation": "同族词"
  },
  null
 ],
 [
  "encompass",
  {
   "pos": "v.",
   "zh": "包含，涵盖；环绕",
   "phrases": "encompass a range of 涵盖多种；encompass both A and B 同时包括两者",
   "sentence": "The term can encompass several types of behavior."
  },
  {
   "pos": "v.",
   "word": "encompasses",
   "meaning": "第三人称单数 · 涵盖",
   "example": "The reserve ___ several distinct habitats.",
   "more": "encompassed 过去式；encompassing 现在分词",
   "relation": "词形变化"
  },
  null
 ],
 [
  "exert",
  {
   "pos": "v.",
   "zh": "施加，发挥；尽力",
   "phrases": "exert influence on 对…施加影响；exert oneself 努力",
   "sentence": "Ocean currents exert a strong influence on coastal climates."
  },
  {
   "pos": "v.",
   "word": "exertion",
   "meaning": "n. 用力，努力",
   "example": "Physical ___ raises the heart rate.",
   "more": "exerted 过去式；exerting 现在分词",
   "relation": "同族词"
  },
  null
 ],
 [
  "external",
  {
   "pos": "adj.",
   "zh": "外部的，外来的",
   "phrases": "external factors 外部因素；external pressure 外部压力",
   "sentence": "An external frame supports the roof."
  },
  {
   "pos": "adj.",
   "word": "externally",
   "meaning": "副词 · 在外部",
   "example": "In many fish species, eggs are fertilized ___.",
   "more": "internal 内部的；external structure 外部结构。",
   "relation": "同族词"
  },
  null
 ],
 [
  "fabricate",
  {
   "pos": "v.",
   "zh": "制造，装配；捏造，伪造",
   "phrases": "fabricate evidence 伪造证据；fabricate metal parts 制造金属零件",
   "sentence": "Engineers use lasers to fabricate tiny sensors."
  },
  {
   "pos": "v.",
   "word": "fabrication",
   "meaning": "名词 · 制造，捏造",
   "example": "The ___ of computer chips requires extremely clean conditions.",
   "more": "fabricated adj. 虚构的，人造的；fabricating 现在分词。结合宾语区分制造实物和捏造信息。",
   "relation": "同族词"
  },
  null
 ],
 [
  "falcon",
  {
   "pos": "n.",
   "zh": "隼",
   "phrases": "a peregrine falcon 游隼；a falcon nest 隼巢",
   "sentence": "The falcon folded its wings and dived toward its prey."
  },
  {
   "pos": "n.",
   "word": "falcons",
   "meaning": "复数 · 隼",
   "example": "Several ___ nested on the cliffs above the river.",
   "more": "falconer n. 驯隼人；falconry n. 驯鹰术。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "faucet",
  {
   "pos": "n.",
   "zh": "水龙头（美式英语）",
   "phrases": "a leaky faucet 漏水的水龙头；turn off the faucet 关掉水龙头",
   "sentence": "A dripping faucet can waste several liters of water a day."
  },
  {
   "pos": "n.",
   "word": "faucets",
   "meaning": "复数 · 水龙头",
   "example": "The university installed water-saving ___ in all residence halls.",
   "more": "英式英语常用 tap；a dripping faucet 指滴水的水龙头。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "feat",
  {
   "pos": "n.",
   "zh": "壮举，了不起的成就",
   "phrases": "a feat of engineering 工程壮举；no small feat 绝非易事",
   "sentence": "Building the bridge was a remarkable feat of engineering."
  },
  {
   "pos": "n.",
   "word": "feats",
   "meaning": "复数 · 壮举",
   "example": "The aqueducts were remarkable ___ of engineering.",
   "more": "与 feet 同音，feet 是 foot 的复数",
   "relation": "词形变化"
  },
  null
 ],
 [
  "filament",
  {
   "pos": "n.",
   "zh": "细丝，丝状物；灯丝，花丝",
   "phrases": "a thin filament 一根细丝；a tungsten filament 钨丝",
   "sentence": "A single filament can be thinner than a human hair."
  },
  {
   "pos": "n.",
   "word": "filamentous",
   "meaning": "adj. 丝状的",
   "example": "The fungus forms a network of ___ structures.",
   "more": "filaments n. 复数；植物学中 filament 可指雄蕊的花丝",
   "relation": "同族词"
  },
  null
 ],
 [
  "forager",
  {
   "pos": "n.",
   "zh": "觅食者，采集者",
   "phrases": "a group of foragers 一群采集者；a solitary forager 独自觅食的动物",
   "sentence": "A skilled forager can recognize many edible plants."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "forage",
   "meaning": "v. 觅食",
   "example": "Bees ___ for nectar near the hive.",
   "more": "foraging n. 觅食活动"
  },
  {
   "word": "foraging",
   "meaning": "现在分词 · 觅食",
   "example": "The birds were ___ for insects beneath the leaves.",
   "note": "forage for food 外出寻找食物。",
   "relation": "用法拓展"
  }
 ],
 [
  "fruiting body",
  {
   "pos": "n.",
   "zh": "子实体，真菌形成孢子的结构",
   "phrases": "form a fruiting body 形成子实体；fungal fruiting bodies 真菌子实体",
   "sentence": "The fruiting body develops from a network of fungal threads."
  },
  {
   "pos": "n.",
   "word": "fruiting",
   "meaning": "现在分词作定语 · 形成子实体的",
   "example": "The fungus produces a visible ___ body in autumn.",
   "more": "fruit 在生物学中可作动词。fruiting body 的复数是 fruiting bodies。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "glacier",
  {
   "pos": "n.",
   "zh": "冰川",
   "phrases": "retreating glacier 消退中的冰川；glacier movement 冰川运动",
   "sentence": "The glacier flows slowly toward the sea."
  },
  {
   "pos": "n.",
   "word": "glacial",
   "meaning": "adj. 冰川的，冰期的",
   "example": "The valley contains deposits of ___ origin.",
   "more": "glaciation n. 冰川作用；glaciers n. 冰川复数",
   "relation": "同族词"
  },
  null
 ],
 [
  "hierarchy",
  {
   "pos": "n.",
   "zh": "等级制度，层级结构",
   "phrases": "a social hierarchy 社会等级体系；a hierarchy of needs 需求层次",
   "sentence": "The group has a social hierarchy based on age."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "hierarchical",
   "meaning": "adj. 分等级的",
   "example": "The organization has a strictly ___ structure.",
   "more": "hierarchically adv. 按等级地"
  },
  {
   "word": "hierarchies",
   "meaning": "复数 · 等级体系",
   "example": "Different species form different social ___.",
   "note": "hierarchy → hierarchies，注意中间的 arch。",
   "relation": "用法拓展"
  }
 ],
 [
  "hub",
  {
   "pos": "n.",
   "zh": "中心，枢纽",
   "phrases": "a hub for trade 贸易中心；a transportation hub 交通枢纽",
   "sentence": "The port became a major hub for international trade."
  },
  {
   "pos": "n.",
   "relation": "固定搭配",
   "word": "transport hub",
   "meaning": "n. 交通枢纽",
   "example": "Several rail lines meet at this regional ___.",
   "more": ""
  },
  {
   "word": "hubs",
   "meaning": "复数 · 枢纽",
   "example": "Several port cities became major ___ of international trade.",
   "note": "a hub of activity 活动中心；a hub for trade 贸易枢纽。",
   "relation": "用法拓展"
  }
 ],
 [
  "in real time",
  {
   "pos": "介词短语",
   "zh": "实时地，即时地",
   "phrases": "monitor in real time 实时监测；real-time data 实时数据",
   "sentence": "The sensor transmits measurements in real time."
  },
  {
   "pos": "介词短语",
   "word": "real-time",
   "meaning": "形容词 · 实时的",
   "example": "Satellites provide ___ images of the storm.",
   "more": "作前置定语通常加连字符，in real time 中不用连字符。",
   "relation": "同族词"
  },
  null
 ],
 [
  "in response to",
  {
   "pos": "介词短语",
   "zh": "作为对…的反应，为回应…",
   "phrases": "in response to changes 随变化而作出反应；respond to 对…作出反应",
   "sentence": "Animals alter their behavior in response to seasonal changes."
  },
  {
   "pos": "介词短语",
   "word": "response",
   "meaning": "名词 · 反应",
   "example": "Some plants close their leaves in ___ to touch.",
   "more": "respond v. 回应；responsive adj. 反应敏捷的。此处 to 是介词。",
   "relation": "同族词"
  },
  null
 ],
 [
  "in search of",
  {
   "pos": "介词短语",
   "zh": "寻找，寻求",
   "phrases": "go in search of 出发寻找；search for 寻找",
   "sentence": "Herders moved inland in search of fresh water."
  },
  {
   "pos": "介词短语",
   "word": "searching",
   "meaning": "现在分词 · 寻找",
   "example": "The birds were ___ for food along the shore.",
   "more": "search n./v. 搜寻；search an area 搜查一个区域",
   "relation": "词形变化"
  },
  null
 ],
 [
  "incorporate",
  {
   "pos": "v.",
   "zh": "纳入，包含，使成为一部分",
   "phrases": "incorporate A into B 将 A 纳入 B；incorporate feedback 吸收反馈",
   "sentence": "Engineers incorporate cooling systems into the design."
  },
  {
   "pos": "v.",
   "word": "incorporation",
   "meaning": "名词 · 纳入，合并",
   "example": "The ___ of recycled material reduced costs.",
   "more": "incorporated 过去分词；incorporating 现在分词。",
   "relation": "同族词"
  },
  null
 ],
 [
  "infer",
  {
   "pos": "v.",
   "zh": "推断，推论",
   "phrases": "infer A from B 根据 B 推断 A；infer that 推断出…",
   "sentence": "Researchers infer past climates from tree rings."
  },
  {
   "pos": "v.",
   "relation": "派生词",
   "word": "inference",
   "meaning": "n. 推断、推论",
   "example": "The researchers drew an ___ from the fossil evidence.",
   "more": "inferential adj. 推理的；inferred 过去式、过去分词"
  },
  {
   "word": "inferred",
   "meaning": "过去式 · 推断",
   "example": "From the distribution of fossils, scientists ___ that the area was once underwater.",
   "note": "infer → inferred / inferring，双写 r。作者暗示用 imply，读者推断用 infer。",
   "relation": "用法拓展"
  }
 ],
 [
  "influx",
  {
   "pos": "n.",
   "zh": "大量涌入，流入",
   "phrases": "an influx of visitors 游客大量涌入；a sudden influx of capital 资金突然流入",
   "sentence": "The discovery of gold led to an influx of miners into the region."
  },
  {
   "pos": "n.",
   "word": "influxes",
   "meaning": "复数 · 多次涌入",
   "example": "Seasonal ___ of tourists put pressure on local water supplies.",
   "more": "常用 an influx of 加人或事物；反义词 outflow 指流出。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "inherent",
  {
   "pos": "adj.",
   "zh": "固有的，内在的",
   "phrases": "be inherent in …所固有的；an inherent limitation 固有的局限",
   "sentence": "Some uncertainty is inherent in any estimate of past temperatures."
  },
  {
   "pos": "adj.",
   "word": "inherently",
   "meaning": "副词 · 本质上，内在地",
   "example": "Estimates based on small samples are ___ uncertain.",
   "more": "inherent 修饰名词，inherently 常修饰形容词。注意区别 inherited 遗传的、继承的。",
   "relation": "同族词"
  },
  null
 ],
 [
  "inhibit",
  {
   "pos": "v.",
   "zh": "抑制，阻碍",
   "phrases": "inhibit growth 抑制生长；inhibit the development of 阻碍…的发展",
   "sentence": "Low temperatures can inhibit plant growth."
  },
  {
   "pos": "v.",
   "relation": "派生词",
   "word": "inhibition",
   "meaning": "n. 抑制",
   "example": "The study measured the ___ of bacterial growth.",
   "more": "inhibitor n. 抑制剂；inhibitory adj. 抑制性的"
  },
  {
   "word": "inhibitory",
   "meaning": "形容词 · 抑制性的",
   "example": "The compound had an ___ effect on plant growth.",
   "note": "an inhibitory effect on 对…的抑制作用。",
   "relation": "用法拓展"
  }
 ],
 [
  "intimate",
  {
   "pos": "adj.",
   "zh": "亲密的，密切的；深入的",
   "phrases": "an intimate connection 密切联系；intimate knowledge of 对…的深入了解",
   "sentence": "The letters reveal an intimate friendship between the two poets."
  },
  {
   "pos": "adj.",
   "relation": "同族词",
   "word": "intimacy",
   "meaning": "n. 亲密",
   "example": "Shared experiences can foster emotional ___.",
   "more": "intimately adv. 密切地"
  },
  {
   "word": "intimately",
   "meaning": "副词 · 密切地",
   "example": "The two ecological processes are ___ linked.",
   "note": "intimately linked 意为密切相关。",
   "relation": "用法拓展"
  }
 ],
 [
  "intruder",
  {
   "pos": "n.",
   "zh": "闯入者，侵入者",
   "phrases": "drive away intruders 赶走闯入者；an unwelcome intruder 不速之客",
   "sentence": "A worker ant may attack an intruder near the nest."
  },
  {
   "pos": "n.",
   "word": "intrusion",
   "meaning": "n. 闯入，侵入",
   "example": "The birds reacted to the ___ of a rival into their territory.",
   "more": "intrude on 侵扰；intrusive adj. 打扰的、侵入的",
   "relation": "同族词"
  },
  null
 ],
 [
  "investigation",
  {
   "pos": "n.",
   "zh": "调查，研究，探究",
   "phrases": "conduct an investigation 开展调查；an investigation into 对…的研究",
   "sentence": "The investigation revealed a link between diet and migration."
  },
  {
   "pos": "n.",
   "word": "investigations",
   "meaning": "名词复数 · 多项研究",
   "example": "Several independent ___ reached similar conclusions.",
   "more": "investigate v. 调查；investigator n. 调查者、研究人员。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "layer",
  {
   "pos": "n./v.",
   "zh": "层，层次；分层放置",
   "phrases": "a layer of 一层…；sedimentary layers 沉积层",
   "sentence": "A layer of snow protects the roots from frost."
  },
  {
   "pos": "n./v.",
   "word": "layers",
   "meaning": "名词复数 · 多层",
   "example": "The cliff exposes several ___ of rock.",
   "more": "layered adj. 分层的；layering n. 分层。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "leave",
  {
   "pos": "v.",
   "zh": "离开；留下，使处于某状态",
   "phrases": "leave behind 留下；leave a trace 留下痕迹",
   "sentence": "Retreating glaciers leave piles of rock behind."
  },
  {
   "pos": "v.",
   "word": "leaving",
   "meaning": "现在分词 · 留下",
   "example": "The lake dried up, ___ a layer of salt on the ground.",
   "more": "leave → left → left。句末 leaving 常引出前面动作的结果。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "legitimate",
  {
   "pos": "adj.",
   "zh": "合法的，正当的；合理的",
   "phrases": "legitimate concerns 合理的担忧；a legitimate claim 正当的要求",
   "sentence": "Residents raised legitimate concerns about the project."
  },
  {
   "pos": "adj.",
   "relation": "派生词",
   "word": "legitimacy",
   "meaning": "n. 合法性、正当性",
   "example": "The court questioned the ___ of the claim.",
   "more": "legitimately adv. 合法地；legitimize v. 使合法化"
  },
  {
   "word": "legitimize",
   "meaning": "动词 · 使获得正当性",
   "example": "The ruler used religious symbols to ___ his authority.",
   "note": "也可写作 legitimise。legitimate 作形容词时意为正当的。",
   "relation": "用法拓展"
  }
 ],
 [
  "lime",
  {
   "pos": "n.",
   "zh": "石灰；酸橙",
   "phrases": "add lime to soil 给土壤施石灰；slaked lime 熟石灰",
   "sentence": "Farmers add lime to reduce soil acidity."
  },
  {
   "pos": "n.",
   "relation": "复合词",
   "word": "limestone",
   "meaning": "n. 石灰岩",
   "example": "Many caves form when acidic water dissolves ___.",
   "more": "quicklime n. 生石灰"
  },
  {
   "word": "liming",
   "meaning": "名词 · 施石灰",
   "example": "Farmers can reduce soil acidity through regular ___.",
   "note": "在土壤科学中，lime 也可作动词，表示给土壤施石灰。",
   "relation": "用法拓展"
  }
 ],
 [
  "literacy",
  {
   "pos": "n.",
   "zh": "读写能力；特定领域的素养",
   "phrases": "literacy rate 识字率；digital literacy 数字素养",
   "sentence": "Public libraries played a role in promoting literacy."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "literate",
   "meaning": "adj. 识字的",
   "example": "The program helps adults become fully ___.",
   "more": "illiterate adj. 不识字的；illiteracy n. 文盲状态"
  },
  {
   "word": "illiteracy",
   "meaning": "名词 · 文盲现象",
   "example": "The adult education program aims to reduce ___.",
   "note": "il- 表否定。digital literacy 意为数字素养。",
   "relation": "用法拓展"
  }
 ],
 [
  "living space",
  {
   "pos": "n.",
   "zh": "生活空间，居住空间",
   "phrases": "limited living space 有限的生活空间；compete for space 争夺空间",
   "sentence": "Population growth reduced the available living space."
  },
  {
   "pos": "n.",
   "word": "living",
   "meaning": "现在分词作定语 · 生活的",
   "example": "The renovation created more ___ space for the family.",
   "more": "living organisms 生物；living conditions 生活条件。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "lounge",
  {
   "pos": "n./v.",
   "zh": "休息室；懒洋洋地坐卧",
   "phrases": "a student lounge 学生休息室；lounge around 慵懒地闲坐",
   "sentence": "Students often meet in the campus lounge."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "lounger",
   "meaning": "n. 躺椅",
   "example": "She rested on a sun ___ beside the pool.",
   "more": "lounge v. 懒洋洋地躺着"
  },
  {
   "word": "lounging",
   "meaning": "现在分词 · 悠闲地坐着",
   "example": "Several students were ___ on the sofas after class.",
   "note": "去掉词尾 e 再加 ing。student lounge 指学生休息室。",
   "relation": "用法拓展"
  }
 ],
 [
  "lump",
  {
   "pos": "n./v.",
   "zh": "块，团；把…归在一起",
   "phrases": "a lump of clay 一团黏土；lump A and B together 把两者归为一类",
   "sentence": "The potter shaped a lump of clay into a bowl."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "lumpy",
   "meaning": "adj. 有块状物的",
   "example": "Without stirring, the sauce becomes ___.",
   "more": "lumpiness n. 结块状态"
  },
  {
   "word": "lumps",
   "meaning": "复数 · 块",
   "example": "The researchers broke the clay into small ___.",
   "note": "a lump of clay 一块黏土；a lump sum 一次性支付的款项。",
   "relation": "用法拓展"
  }
 ],
 [
  "mascot",
  {
   "pos": "n.",
   "zh": "吉祥物，代表团队的形象",
   "phrases": "a team mascot 球队吉祥物；the official mascot 官方吉祥物",
   "sentence": "The students chose a falcon as their school mascot."
  },
  {
   "pos": "n.",
   "word": "mascots",
   "meaning": "复数 · 吉祥物",
   "example": "Many universities choose local animals as their ___.",
   "more": "mascot 常指代表学校或球队的人、动物或卡通形象。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "material",
  {
   "pos": "n./adj.",
   "zh": "材料，物质；物质的",
   "phrases": "raw materials 原材料；organic material 有机物质",
   "sentence": "The sample contains volcanic material."
  },
  {
   "pos": "n./adj.",
   "word": "materials",
   "meaning": "名词复数 · 多种材料",
   "example": "The builders tested three different ___.",
   "more": "指物质时 material 可作不可数名词，指不同种类的材料时可数。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "meditation",
  {
   "pos": "n.",
   "zh": "冥想，静思",
   "phrases": "practice meditation 练习冥想；a meditation on 对…的沉思",
   "sentence": "The study examined the effects of meditation on attention."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "meditate",
   "meaning": "v. 冥想",
   "example": "Some students ___ before an exam to calm their minds.",
   "more": "meditative adj. 沉思的"
  },
  {
   "word": "meditative",
   "meaning": "形容词 · 冥想的",
   "example": "Breathing exercises helped participants enter a ___ state.",
   "note": "a meditative state 冥想状态。",
   "relation": "用法拓展"
  }
 ],
 [
  "meteorologist",
  {
   "pos": "n.",
   "zh": "气象学家",
   "phrases": "a research meteorologist 气象研究人员；meteorologists predict 气象学家预测",
   "sentence": "A meteorologist uses satellite images to track storms."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "meteorology",
   "meaning": "n. 气象学",
   "example": "The study of weather is called ___.",
   "more": "meteorological adj. 气象的"
  },
  {
   "word": "meteorological",
   "meaning": "形容词 · 气象的",
   "example": "The station collects ___ data every hour.",
   "note": "meteorology 去掉词尾 y 再加 ical。",
   "relation": "用法拓展"
  }
 ],
 [
  "millennia",
  {
   "pos": "n. 复数",
   "zh": "数千年，多个千年",
   "phrases": "over the millennia 数千年来；for millennia 长达数千年",
   "sentence": "The river carved the canyon over many millennia."
  },
  {
   "pos": "n. 复数",
   "relation": "单数",
   "word": "millennium",
   "meaning": "n. 一千年",
   "example": "A ___ spans ten centuries.",
   "more": "millennial adj. 千年的"
  },
  {
   "word": "millenniums",
   "meaning": "另一种复数 · 千年",
   "example": "The process took two ___ to complete.",
   "note": "millennia 和 millenniums 都是 millennium 的复数。学术阅读中注意识别 millennia。",
   "relation": "用法拓展"
  }
 ],
 [
  "mimic",
  {
   "pos": "v.",
   "zh": "模仿，模拟；拟态",
   "phrases": "mimic the behavior of 模仿…的行为；mimic natural conditions 模拟自然条件",
   "sentence": "Some harmless insects mimic the appearance of wasps."
  },
  {
   "pos": "v.",
   "relation": "同族词",
   "word": "mimicry",
   "meaning": "n. 拟态、模仿",
   "example": "The resemblance between these insects is an example of ___.",
   "more": "mimetic adj. 模仿的"
  },
  {
   "word": "mimicking",
   "meaning": "现在分词 · 模仿",
   "example": "The insect avoids detection by ___ the shape of a leaf.",
   "note": "mimic → mimicking / mimicked，先加 k 再接词尾。",
   "relation": "用法拓展"
  }
 ],
 [
  "moral",
  {
   "pos": "adj./n.",
   "zh": "道德的，伦理的；寓意",
   "phrases": "moral conflict 道德冲突；a moral dilemma 道德困境",
   "sentence": "The novel explores a difficult moral choice."
  },
  {
   "pos": "adj./n.",
   "word": "morality",
   "meaning": "名词 · 道德，道德观",
   "example": "The play raises questions about duty and ___.",
   "more": "morally adv. 道德上；morale n. 士气，注意末尾多 e。",
   "relation": "同族词"
  },
  null
 ],
 [
  "municipality",
  {
   "pos": "n.",
   "zh": "自治市镇，市政当局",
   "phrases": "a local municipality 当地市政当局；neighboring municipalities 相邻市镇",
   "sentence": "The municipality manages local parks and roads."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "municipal",
   "meaning": "adj. 市政的",
   "example": "The project received funding from the ___ government.",
   "more": ""
  },
  {
   "word": "municipalities",
   "meaning": "复数 · 自治市",
   "example": "Several nearby ___ agreed to share a water supply.",
   "note": "辅音加 y 结尾，复数改为 ies。",
   "relation": "用法拓展"
  }
 ],
 [
  "mycelium",
  {
   "pos": "n.",
   "zh": "菌丝体，由菌丝构成的网络",
   "phrases": "fungal mycelium 真菌菌丝体；a network of hyphae 菌丝网络",
   "sentence": "The mycelium spreads through decaying wood."
  },
  {
   "pos": "n.",
   "word": "mycelia",
   "meaning": "复数 · 菌丝体",
   "example": "The ___ of several fungi spread through the soil.",
   "more": "mycelial adj. 菌丝体的；hypha 单根菌丝，hyphae 是其复数",
   "relation": "词形变化"
  },
  null
 ],
 [
  "natural",
  {
   "pos": "adj.",
   "zh": "自然的，天然的",
   "phrases": "natural resources 自然资源；natural selection 自然选择",
   "sentence": "Rainfall is part of a natural cycle."
  },
  {
   "pos": "adj.",
   "word": "naturally",
   "meaning": "副词 · 自然地，天然地",
   "example": "This mineral occurs ___ in volcanic rocks.",
   "more": "nature n. 自然、本质；naturally 中保留原词尾 l，再加 ly。",
   "relation": "同族词"
  },
  null
 ],
 [
  "nectar",
  {
   "pos": "n.",
   "zh": "花蜜",
   "phrases": "feed on nectar 以花蜜为食；collect nectar 采集花蜜",
   "sentence": "Flowers produce nectar to attract pollinators."
  },
  {
   "pos": "n.",
   "word": "nectaries",
   "meaning": "复数 · 蜜腺",
   "example": "Flowers produce nectar in specialized glands called ___.",
   "more": "nectary n. 蜜腺；nectar-rich adj. 富含花蜜的",
   "relation": "词形变化"
  },
  null
 ],
 [
  "network",
  {
   "pos": "n.",
   "zh": "网络，网状结构",
   "phrases": "a network of …构成的网络；a transport network 交通网",
   "sentence": "Roots form a network beneath the forest floor."
  },
  {
   "pos": "n.",
   "word": "networks",
   "meaning": "名词复数 · 多个网络",
   "example": "The study compares two river ___.",
   "more": "network of 后接复数名词时，谓语仍取决于中心词 network 的单复数。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "nucleic",
  {
   "pos": "adj.",
   "zh": "核酸的，常见于 nucleic acid",
   "phrases": "nucleic acid 核酸；nucleic acid sequence 核酸序列",
   "sentence": "DNA is a nucleic acid that stores genetic information."
  },
  {
   "pos": "adj.",
   "word": "nucleic acids",
   "meaning": "名词短语复数 · 核酸",
   "example": "DNA and RNA are the two main types of ___.",
   "more": "nucleus n. 细胞核；nuclei 复数；nuclear adj. 核的",
   "relation": "词组"
  },
  null
 ],
 [
  "nutrient",
  {
   "pos": "n.",
   "zh": "营养物质，养分",
   "phrases": "absorb nutrients 吸收养分；nutrient cycling 养分循环",
   "sentence": "Nitrogen is an essential nutrient for plants."
  },
  {
   "pos": "n.",
   "word": "nutrients",
   "meaning": "复数 · 营养物质",
   "example": "Roots absorb essential ___ from the soil.",
   "more": "nutrition n. 营养、营养学；nutritional adj. 营养的；nutritious adj. 有营养的",
   "relation": "词形变化"
  },
  null
 ],
 [
  "occupy",
  {
   "pos": "v.",
   "zh": "占据，占用；居住于",
   "phrases": "occupy space 占用空间；occupy a niche 占据生态位",
   "sentence": "Different species occupy different parts of the forest."
  },
  {
   "pos": "v.",
   "word": "occupied",
   "meaning": "过去式 · 占据",
   "example": "Early settlers ___ the fertile land near the river.",
   "more": "occupy → occupies → occupied；occupation n. 占领、职业。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "often",
  {
   "pos": "adv.",
   "zh": "经常，往往",
   "phrases": "more often than not 多半；as often as 每当，同样频繁地",
   "sentence": "Plants often grow faster in warmer soil."
  },
  {
   "pos": "adv.",
   "word": "frequently",
   "meaning": "副词 · 频繁地",
   "example": "These storms occur ___ during summer.",
   "more": "often 可用 more often 和 most often 比较频率，frequently 是近义词。",
   "relation": "近义词"
  },
  null
 ],
 [
  "patron",
  {
   "pos": "n.",
   "zh": "赞助人，资助者；顾客，使用者",
   "phrases": "a patron of the arts 艺术赞助人；library patrons 图书馆读者",
   "sentence": "A wealthy patron financed the construction of the theater."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "patronage",
   "meaning": "n. 资助、赞助",
   "example": "Royal ___ enabled the artist to work full time.",
   "more": "patronize v. 惠顾；以高人一等的态度对待"
  },
  {
   "word": "patrons",
   "meaning": "复数 · 赞助人",
   "example": "Wealthy ___ financed the construction of the theater.",
   "note": "图书馆语境中的 library patrons 指读者或使用者。",
   "relation": "用法拓展"
  }
 ],
 [
  "pharmacology",
  {
   "pos": "n.",
   "zh": "药理学，研究药物作用的学科",
   "phrases": "clinical pharmacology 临床药理学；study pharmacology 学习药理学",
   "sentence": "The course in pharmacology examines how drugs interact with cells."
  },
  {
   "pos": "n.",
   "word": "pharmacological",
   "meaning": "adj. 药理学的",
   "example": "The compound has several known ___ effects.",
   "more": "pharmacologist n. 药理学家；pharmacy n. 药房、药学",
   "relation": "同族词"
  },
  null
 ],
 [
  "pioneer",
  {
   "pos": "v./n.",
   "zh": "开创，率先采用；先驱",
   "phrases": "pioneer a method 开创一种方法；a pioneer in …领域的先驱",
   "sentence": "These engineers helped pioneer the use of solar power."
  },
  {
   "pos": "v./n.",
   "word": "pioneered",
   "meaning": "过去式 · 开创",
   "example": "In the 1950s, researchers ___ a new technique for measuring rainfall.",
   "more": "pioneering adj. 开创性的；pioneers n. 先驱。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "place emphasis on",
  {
   "pos": "动词短语",
   "zh": "重视，强调",
   "phrases": "place emphasis on safety 重视安全；place great emphasis on 高度重视；put emphasis on 强调",
   "sentence": "The courses place emphasis on independent research."
  },
  {
   "pos": "动词短语",
   "word": "emphasize",
   "meaning": "v. 强调",
   "example": "The authors wish to ___ the need for further research.",
   "more": "emphasis n. 重点；emphases 复数；emphatic adj. 强调的",
   "relation": "同族词"
  },
  null
 ],
 [
  "pollen",
  {
   "pos": "n.",
   "zh": "花粉",
   "phrases": "pollen grains 花粉粒；transfer pollen 传播花粉",
   "sentence": "Bees carry pollen from one flower to another."
  },
  {
   "pos": "n.",
   "word": "pollination",
   "meaning": "n. 授粉",
   "example": "In many flowering plants, insects facilitate ___.",
   "more": "pollinate v. 给…授粉；pollinator n. 传粉者",
   "relation": "同族词"
  },
  null
 ],
 [
  "portrait",
  {
   "pos": "n.",
   "zh": "肖像，画像；生动的描述",
   "phrases": "a portrait of …的肖像；paint a portrait of 生动描绘",
   "sentence": "The museum acquired a portrait of a local merchant."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "portraiture",
   "meaning": "n. 肖像画艺术",
   "example": "The museum specializes in eighteenth-century ___.",
   "more": "portray v. 描绘；portrayal n. 描绘"
  },
  {
   "word": "portrayal",
   "meaning": "名词 · 描绘",
   "example": "The novel offers a detailed ___ of rural life.",
   "note": "a portrayal of 可指文字、影像等对事物的描绘。",
   "relation": "用法拓展"
  }
 ],
 [
  "prank",
  {
   "pos": "n. / v.",
   "zh": "恶作剧；对…搞恶作剧",
   "phrases": "play a prank on someone 对某人搞恶作剧；a practical joke 恶作剧",
   "sentence": "Students hid the school mascot’s costume as a prank."
  },
  {
   "pos": "n. / v.",
   "word": "prankster",
   "meaning": "名词 · 爱搞恶作剧的人",
   "example": "The ___ secretly replaced the classroom clock with a toy.",
   "more": "pranks 复数；pranked 过去式和过去分词。",
   "relation": "同族词"
  },
  null
 ],
 [
  "precipitation",
  {
   "pos": "n.",
   "zh": "降水，降水量；沉淀作用",
   "phrases": "annual precipitation 年降水量；chemical precipitation 化学沉淀",
   "sentence": "Annual precipitation varies across the mountain range."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "precipitate",
   "meaning": "v. 使沉淀",
   "example": "A chemical reaction can cause minerals to ___ from water.",
   "more": "precipitate n. 沉淀物（注意与降水义区分）"
  },
  {
   "word": "precipitated",
   "meaning": "过去式 · 促成、引发",
   "example": "The sudden collapse of the bank ___ a financial crisis.",
   "note": "动词 precipitate 也可表示促成事件突然发生，注意与降水义区分。",
   "relation": "用法拓展"
  }
 ],
 [
  "predatory",
  {
   "pos": "adj.",
   "zh": "捕食性的；掠夺性的",
   "phrases": "predatory behavior 捕食行为；predatory lending 掠夺性放贷",
   "sentence": "Many predatory birds have excellent eyesight."
  },
  {
   "pos": "adj.",
   "relation": "同族词",
   "word": "predation",
   "meaning": "n. 捕食",
   "example": "Camouflage reduces the risk of ___ by birds.",
   "more": "predator n. 捕食者"
  },
  {
   "word": "predators",
   "meaning": "复数 · 捕食者",
   "example": "In the absence of natural ___, the rabbit population increased.",
   "note": "predator 捕食者；prey 猎物；predation 捕食行为。",
   "relation": "用法拓展"
  }
 ],
 [
  "predict",
  {
   "pos": "v.",
   "zh": "预测，预言",
   "phrases": "predict the outcome 预测结果；predict that 预测…",
   "sentence": "Scientists use ocean temperatures to predict changes in rainfall."
  },
  {
   "pos": "v.",
   "word": "prediction",
   "meaning": "名词 · 预测，预言",
   "example": "The team tested its ___ against observations from satellites.",
   "more": "predicted 过去式和过去分词；predictable adj. 可预测的；predictive adj. 有预测作用的；unpredictable adj. 难以预测的。",
   "relation": "同族词"
  },
  null
 ],
 [
  "press",
  {
   "pos": "v.",
   "zh": "压，挤，按",
   "phrases": "press together 压合；be pressed into 被压成",
   "sentence": "The machines press loose fibers into flat panels."
  },
  {
   "pos": "v.",
   "word": "pressed",
   "meaning": "过去分词 · 被压紧的",
   "example": "The fibers were ___ together to form sheets.",
   "more": "press → pressed；pressure n. 压力。注意 be 加过去分词的被动结构。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "process",
  {
   "pos": "n./v.",
   "zh": "过程，工序；处理，加工",
   "phrases": "a gradual process 渐进过程；process data 处理数据",
   "sentence": "Turning waste into fuel is a complex process."
  },
  {
   "pos": "n./v.",
   "word": "processing",
   "meaning": "名词 · 处理",
   "example": "The signal requires further ___ before analysis.",
   "more": "processes 复数或第三人称单数；processed 过去式。注意双写的 ss。",
   "relation": "同族词"
  },
  null
 ],
 [
  "product",
  {
   "pos": "n.",
   "zh": "产品；产物，结果",
   "phrases": "a finished product 成品；a product of …的产物",
   "sentence": "The mineral is a product of volcanic activity."
  },
  {
   "pos": "n.",
   "word": "production",
   "meaning": "名词 · 生产",
   "example": "The factory increased its annual ___ of steel.",
   "more": "produce v. 生产；productive adj. 高产的；productivity n. 生产率。",
   "relation": "同族词"
  },
  null
 ],
 [
  "protein",
  {
   "pos": "n.",
   "zh": "蛋白质",
   "phrases": "protein synthesis 蛋白质合成；a source of protein 蛋白质来源",
   "sentence": "A protein consists of one or more chains of amino acids."
  },
  {
   "pos": "n.",
   "word": "proteins",
   "meaning": "复数 · 多种蛋白质",
   "example": "Many ___ act as enzymes inside cells.",
   "more": "protein-rich adj. 富含蛋白质的；protein 可作物质名词",
   "relation": "词形变化"
  },
  null
 ],
 [
  "pull off",
  {
   "pos": "短语动词",
   "zh": "成功做到难事；扯下，脱下",
   "phrases": "pull off a victory 艰难取胜；pull it off 成功办到",
   "sentence": "The drama club managed to pull off an ambitious production on a small budget."
  },
  {
   "pos": "短语动词",
   "word": "pulled off",
   "meaning": "过去式 · 成功完成",
   "example": "Despite the short notice, the students ___ a successful concert.",
   "more": "pulled off 是过去式和过去分词。They pulled it off. 他们成功做到了。She pulled off her gloves. 她脱下了手套。代词放在中间，如 pull it off。",
   "relation": "词组"
  },
  null
 ],
 [
  "rapid",
  {
   "pos": "adj.",
   "zh": "迅速的，快速的",
   "phrases": "rapid growth 快速增长；at a rapid rate 以很快的速度",
   "sentence": "The city experienced rapid expansion after the war."
  },
  {
   "pos": "adj.",
   "word": "rapidly",
   "meaning": "adv. 迅速地",
   "example": "The population grew ___ after the introduction of farming.",
   "more": "rapidity n. 迅速；rapids n. 急流",
   "relation": "同族词"
  },
  null
 ],
 [
  "recruit",
  {
   "pos": "v. / n.",
   "zh": "招募，招聘，吸收新成员；新兵，新成员",
   "phrases": "recruit volunteers 招募志愿者；recruit participants for a study 为研究招募参与者；a new recruit 新成员",
   "sentence": "Researchers plan to recruit students to take part in a study of sleep habits."
  },
  {
   "pos": "v. / n.",
   "word": "recruitment",
   "meaning": "名词 · 招募，招聘",
   "example": "The research team began the ___ of volunteers in September.",
   "more": "recruited 过去式和过去分词；recruiting 现在分词；recruiter n. 招聘人员；recruits n. 新成员（复数）。",
   "relation": "同族词"
  },
  null
 ],
 [
  "redirect",
  {
   "pos": "v.",
   "zh": "使改道，转移，引导到别处",
   "phrases": "redirect water into 将水引入；redirect attention to 把注意力转向",
   "sentence": "Engineers built channels to redirect water into the fields."
  },
  {
   "pos": "v.",
   "word": "redirected",
   "meaning": "过去分词 · 改道",
   "example": "Traffic was ___ to a nearby bridge.",
   "more": "redirection n. 重新定向；redirecting 现在分词",
   "relation": "词形变化"
  },
  null
 ],
 [
  "reduce",
  {
   "pos": "v.",
   "zh": "减少，降低",
   "phrases": "reduce by 减少了…；reduce to 减少到…",
   "sentence": "Trees reduce the amount of sunlight reaching the ground."
  },
  {
   "pos": "v.",
   "word": "reduction",
   "meaning": "名词 · 减少",
   "example": "The new policy led to a ___ in waste.",
   "more": "reduced 过去式；reducing 现在分词。by 表示差值，to 表示终值。",
   "relation": "同族词"
  },
  null
 ],
 [
  "release",
  {
   "pos": "v./n.",
   "zh": "释放，排放；发布",
   "phrases": "release spores 释放孢子；the release of energy 能量的释放",
   "sentence": "Some seeds release oils when crushed."
  },
  {
   "pos": "v./n.",
   "word": "releases",
   "meaning": "第三人称单数 · 释放",
   "example": "Each capsule ___ its contents when the outer layer dissolves.",
   "more": "released 过去式；releasing 现在分词。注意词尾 e 后加 s。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "resident",
  {
   "pos": "n./adj.",
   "zh": "居民，住户；居住的，常驻的",
   "phrases": "local residents 当地居民；be resident in 居住在",
   "sentence": "Each resident received a notice about the water supply."
  },
  {
   "pos": "n./adj.",
   "word": "residential",
   "meaning": "adj. 住宅的，居住的",
   "example": "The factory was moved away from a ___ area.",
   "more": "reside v. 居住；residence n. 住所；indigenous people 才指原住民",
   "relation": "同族词"
  },
  null
 ],
 [
  "rival",
  {
   "pos": "n./v.",
   "zh": "竞争对手；与…匹敌",
   "phrases": "a rival theory 竞争性理论；rival A in B 在 B 方面与 A 媲美",
   "sentence": "The company faced a new rival in the market."
  },
  {
   "pos": "n.",
   "relation": "派生词",
   "word": "rivalry",
   "meaning": "n. 竞争",
   "example": "A long-standing ___ developed between the two universities.",
   "more": "rival v. 与…匹敌；unrivaled adj. 无可匹敌的"
  },
  {
   "word": "rivals",
   "meaning": "第三人称单数 · 与…媲美",
   "example": "The new telescope ___ the older model in precision.",
   "note": "作动词时直接接比较对象；作名词时指对手。",
   "relation": "用法拓展"
  }
 ],
 [
  "rivalry",
  {
   "pos": "n.",
   "zh": "竞争，敌对关系",
   "phrases": "intense rivalry 激烈竞争；rivalry between species 物种间的竞争",
   "sentence": "Trade rivalry between the two ports intensified during the eighteenth century."
  },
  {
   "pos": "n.",
   "word": "rival",
   "meaning": "名词 · 竞争对手",
   "example": "The male bird sings to warn a ___ away from its territory.",
   "more": "rivalries 复数；rival v. 与…匹敌；rival adj. 竞争的。",
   "relation": "同族词"
  },
  null
 ],
 [
  "sanitation",
  {
   "pos": "n.",
   "zh": "环境卫生，公共卫生设施",
   "phrases": "basic sanitation 基本卫生设施；poor sanitation 卫生条件差",
   "sentence": "Improved sanitation reduced the spread of disease."
  },
  {
   "pos": "n.",
   "relation": "同族词",
   "word": "sanitary",
   "meaning": "adj. 卫生的",
   "example": "Clean water helps maintain ___ conditions.",
   "more": "sanitize v. 给…消毒；unsanitary adj. 不卫生的"
  },
  {
   "word": "unsanitary",
   "meaning": "形容词 · 不卫生的",
   "example": "A lack of clean water led to ___ living conditions.",
   "note": "un- 表否定。sanitation 常指公共卫生设施和措施。",
   "relation": "用法拓展"
  }
 ],
 [
  "scatter",
  {
   "pos": "v.",
   "zh": "分散，撒播；使散射",
   "phrases": "scatter seeds 撒播种子；scatter light 散射光线",
   "sentence": "Strong winds scatter seeds across the valley."
  },
  {
   "pos": "v.",
   "relation": "派生词",
   "word": "scattered",
   "meaning": "adj. 零散的",
   "example": "The survey covered several widely ___ settlements.",
   "more": "scattering n. 散射"
  },
  {
   "word": "scattering",
   "meaning": "名词 · 散射",
   "example": "The blue color of the sky results from the ___ of light.",
   "note": "the scattering of light 光的散射。",
   "relation": "用法拓展"
  }
 ],
 [
  "scraps",
  {
   "pos": "n. 复数",
   "zh": "碎片，残余物",
   "phrases": "food scraps 厨余；scraps of evidence 零星证据",
   "sentence": "Researchers found scraps of cloth near the ancient hearth."
  },
  {
   "pos": "n. 复数",
   "relation": "单数",
   "word": "scrap",
   "meaning": "n. 碎片",
   "example": "A tiny ___ of cloth survived the fire.",
   "more": "scrap v. 废弃"
  },
  {
   "word": "scrapped",
   "meaning": "过去分词 · 废弃",
   "example": "The original plan was ___ after costs doubled.",
   "note": "scrap → scrapped，双写 p。注意与 scraped 刮擦区分。",
   "relation": "用法拓展"
  }
 ],
 [
  "seedlings",
  {
   "pos": "n. 复数",
   "zh": "幼苗，实生苗",
   "phrases": "seedling growth 幼苗生长；transplant seedlings 移栽幼苗",
   "sentence": "Young seedlings need enough light to grow."
  },
  {
   "pos": "n. 复数",
   "relation": "单数",
   "word": "seedling",
   "meaning": "n. 幼苗",
   "example": "Each ___ needs enough light to grow.",
   "more": "seed n. 种子；seedless adj. 无籽的"
  },
  {
   "word": "seeds",
   "meaning": "复数 · 种子",
   "example": "Before the seedlings appeared, the ___ absorbed water and began to germinate.",
   "note": "seed 是种子，seedling 是种子萌发后的幼苗。",
   "relation": "用法拓展"
  }
 ],
 [
  "sensory",
  {
   "pos": "adj.",
   "zh": "感官的，感觉的",
   "phrases": "sensory input 感觉输入；sensory receptors 感觉受体",
   "sentence": "The brain combines sensory information from several sources."
  },
  {
   "pos": "adj.",
   "relation": "同族词",
   "word": "sensation",
   "meaning": "n. 感觉",
   "example": "The cooling gel produces a tingling ___ on the skin.",
   "more": "sense n. 感官；sensitive adj. 敏感的"
  },
  {
   "word": "sensitive",
   "meaning": "形容词 · 敏感的",
   "example": "These receptors are highly ___ to changes in pressure.",
   "note": "sensory input 感觉输入；sensitive to 对…敏感。",
   "relation": "用法拓展"
  }
 ],
 [
  "sewage",
  {
   "pos": "n.",
   "zh": "生活污水，污水中的废物",
   "phrases": "raw sewage 未经处理的污水；sewage treatment 污水处理",
   "sentence": "Untreated sewage can reduce oxygen levels in rivers."
  },
  {
   "pos": "n.",
   "word": "sewer",
   "meaning": "名词 · 下水道",
   "example": "The city built a new ___ to carry wastewater to the treatment plant.",
   "more": "sewage 是不可数名词，指污水；sewer 指管道，sewerage 指排污系统。",
   "relation": "相关词"
  },
  null
 ],
 [
  "signal",
  {
   "pos": "n. / v.",
   "zh": "信号，迹象；发信号，表明",
   "phrases": "a warning signal 警示信号；signal a change 表明发生变化",
   "sentence": "A sudden drop in air pressure can signal an approaching storm."
  },
  {
   "pos": "n. / v.",
   "word": "signaling",
   "meaning": "现在分词 · 发出信号",
   "example": "The bees were ___ the location of food to other workers.",
   "more": "signals 信号（复数），表明（第三人称单数）；signaled 过去式和过去分词；英式拼写为 signalling、signalled。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "societal",
  {
   "pos": "adj.",
   "zh": "社会的，涉及整个社会的",
   "phrases": "societal norms 社会规范；societal change 社会变迁",
   "sentence": "Researchers examine how societal attitudes shape public policy."
  },
  {
   "pos": "adj.",
   "word": "society",
   "meaning": "n. 社会",
   "example": "Industrialization transformed British ___.",
   "more": "social adj. 社会的、社交的；societies n. 复数",
   "relation": "同族词"
  },
  null
 ],
 [
  "soil",
  {
   "pos": "n.",
   "zh": "土壤，土地",
   "phrases": "soil erosion 水土流失；soil fertility 土壤肥力",
   "sentence": "Plant roots anchor the soil on steep slopes."
  },
  {
   "pos": "n.",
   "word": "soils",
   "meaning": "复数 · 不同种类的土壤",
   "example": "Sandy and clay-rich ___ retain different amounts of water.",
   "more": "soil 泛指土壤时通常不可数，指土壤类型时可数。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "solid",
  {
   "pos": "adj./n.",
   "zh": "固体的，坚实的；固体",
   "phrases": "solid rock 坚硬的岩石；solid evidence 可靠的证据",
   "sentence": "As the temperature drops, the liquid becomes solid."
  },
  {
   "pos": "adj./n.",
   "word": "solidify",
   "meaning": "动词 · 凝固",
   "example": "Molten rock begins to ___ as it cools.",
   "more": "solidification n. 凝固；solidly adv. 牢固地。",
   "relation": "同族词"
  },
  null
 ],
 [
  "sophisticated",
  {
   "pos": "adj.",
   "zh": "复杂精密的，先进的；老练的，有品位的",
   "phrases": "sophisticated equipment 精密设备；a sophisticated technique 一种先进的技术；a sophisticated audience 阅历丰富的观众",
   "sentence": "Researchers use sophisticated instruments to detect tiny changes in atmospheric pressure."
  },
  {
   "pos": "adj.",
   "word": "sophistication",
   "meaning": "名词 · 精密程度，老练",
   "example": "The design of the ancient irrigation system reveals a high degree of technical ___.",
   "more": "more sophisticated 更先进的；unsophisticated adj. 简单的，不谙世故的。形容设备时强调技术精密，形容人时强调阅历或品位。",
   "relation": "同族词"
  },
  null
 ],
 [
  "squirrel",
  {
   "pos": "n.",
   "zh": "松鼠",
   "phrases": "a ground squirrel 地松鼠；squirrel away 储藏起来",
   "sentence": "A squirrel buried several acorns beneath the tree."
  },
  {
   "pos": "n.",
   "relation": "固定搭配",
   "word": "squirrel away",
   "meaning": "短语动词 悄悄储存",
   "example": "Some animals ___ food for the winter.",
   "more": ""
  },
  {
   "word": "squirrels",
   "meaning": "复数 · 松鼠",
   "example": "Several gray ___ buried acorns near the oak tree.",
   "note": "squirrel away 也可表示把钱或物品存起来。",
   "relation": "用法拓展"
  }
 ],
 [
  "stuffy",
  {
   "pos": "adj.",
   "zh": "闷的，不通风的；鼻塞的",
   "phrases": "a stuffy room 闷热的房间；a stuffy nose 鼻塞",
   "sentence": "The crowded lecture hall felt stuffy after an hour."
  },
  {
   "pos": "adj.",
   "relation": "派生词",
   "word": "stuffiness",
   "meaning": "n. 闷热不通风",
   "example": "Better ventilation reduced the ___ of the room.",
   "more": ""
  },
  {
   "word": "stuffier",
   "meaning": "比较级 · 更闷的",
   "example": "The room felt ___ than usual with the vents closed.",
   "note": "辅音加 y，改 y 为 i 再加 er。",
   "relation": "用法拓展"
  }
 ],
 [
  "substantial",
  {
   "pos": "adj.",
   "zh": "大量的，显著的；坚固的",
   "phrases": "a substantial increase 大幅增长；a substantial amount of 大量的",
   "sentence": "The new process led to substantial savings in energy."
  },
  {
   "pos": "adj.",
   "word": "substantially",
   "meaning": "adv. 大幅度地，在很大程度上",
   "example": "The cost of transport fell ___ after the railway opened.",
   "more": "substance n. 物质、实质；stable 才表示稳定的",
   "relation": "同族词"
  },
  null
 ],
 [
  "swap out",
  {
   "pos": "短语动词",
   "zh": "换掉，替换",
   "phrases": "swap out A for B 用 B 换下 A；swap it out 把它换掉",
   "sentence": "Technicians swap out damaged sensors before each flight."
  },
  {
   "pos": "短语动词",
   "relation": "同义表达",
   "word": "replace",
   "meaning": "v. 替换",
   "example": "Engineers will ___ the faulty sensor tomorrow.",
   "more": "replacement n. 替代品"
  },
  {
   "word": "swapped out",
   "meaning": "过去式 · 更换",
   "example": "Yesterday the technicians ___ the faulty sensors.",
   "note": "swap → swapped，双写 p 再加 ed。",
   "relation": "用法拓展"
  }
 ],
 [
  "symphony",
  {
   "pos": "n.",
   "zh": "交响曲；交响乐团（简称）",
   "phrases": "a symphony orchestra 交响乐团；perform a symphony 演奏交响曲",
   "sentence": "The final movement of the symphony returns to the opening theme."
  },
  {
   "pos": "n.",
   "word": "symphonic",
   "meaning": "形容词 · 交响乐的",
   "example": "The orchestra performed a ___ poem inspired by the sea.",
   "more": "symphonies 是复数，注意 y 变为 ies。symphony 指作品时，movement 指其中的乐章。",
   "relation": "同族词"
  },
  null
 ],
 [
  "technique",
  {
   "pos": "n.",
   "zh": "技术，方法，技巧",
   "phrases": "a research technique 研究方法；develop a technique 开发一种技术",
   "sentence": "The technique allows researchers to measure tiny changes."
  },
  {
   "pos": "n.",
   "word": "techniques",
   "meaning": "名词复数 · 多种技巧",
   "example": "Several dating ___ were used to estimate the age of the site.",
   "more": "technique 强调具体方法；technology 指技术体系。注意 que 结尾。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "temperature",
  {
   "pos": "n.",
   "zh": "温度，气温；体温",
   "phrases": "ambient temperature 环境温度；a rise in temperature 温度升高",
   "sentence": "Water temperature affects the amount of dissolved oxygen."
  },
  {
   "pos": "n.",
   "word": "temperatures",
   "meaning": "复数 · 多个温度值",
   "example": "Nighttime ___ often fall below freezing.",
   "more": "temperature-sensitive adj. 对温度敏感的；temperate 意为温带的、温和的",
   "relation": "词形变化"
  },
  null
 ],
 [
  "test",
  {
   "pos": "v./n.",
   "zh": "检验，测试；试验",
   "phrases": "test a hypothesis 检验假设；put to the test 使接受检验",
   "sentence": "Researchers test the theory against new evidence."
  },
  {
   "pos": "v./n.",
   "word": "testing",
   "meaning": "动名词 · 测试",
   "example": "The instrument requires careful ___ before use.",
   "more": "test 在研究语境常指检验观点或假设。",
   "relation": "同族词"
  },
  null
 ],
 [
  "that",
  {
   "pos": "关系代词/连词",
   "zh": "引导限定性定语从句或内容从句",
   "phrases": "evidence that 表明…的证据；so that 以便",
   "sentence": "The cells that absorb water are near the root tip."
  },
  {
   "pos": "关系代词/连词",
   "word": "that",
   "meaning": "关系代词 · 连接先行词与从句",
   "example": "The molecules ___ bind to these receptors vary in size.",
   "more": "that 作从句主语时不可省略。先行词为物时也可用 which。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "the",
  {
   "pos": "定冠词",
   "zh": "特指已知的事物或上下文限定的对象",
   "phrases": "the price of …的价格；the same as 和…一样",
   "sentence": "The amount of rainfall varies by region."
  },
  {
   "pos": "定冠词",
   "word": "the",
   "meaning": "定冠词 · 回指已提到的对象",
   "example": "A new bridge opened in May. By June, ___ bridge was carrying heavy traffic.",
   "more": "the 没有单复数变化。再次提到同一个事物时常用 the。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "they",
  {
   "pos": "代词",
   "zh": "他们，她们，它们",
   "phrases": "they are 它们是；they can 它们能够",
   "sentence": "As glaciers move, they reshape the landscape."
  },
  {
   "pos": "代词",
   "word": "them",
   "meaning": "宾格 · 它们",
   "example": "The currents carry ___ downstream.",
   "more": "they 主格；them 宾格；their 形容词性物主代词。先找前文复数指代对象。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "thin",
  {
   "pos": "adj./v.",
   "zh": "薄的，细的；变稀疏",
   "phrases": "a thin layer 薄层；thin out 逐渐稀疏",
   "sentence": "Water moves through thin channels in the rock."
  },
  {
   "pos": "adj./v.",
   "word": "thinner",
   "meaning": "比较级 · 更薄的",
   "example": "The ice became ___ as spring approached.",
   "more": "thin → thinner → thinnest。thinning 表示变薄或疏伐。",
   "relation": "同族词"
  },
  null
 ],
 [
  "thousand",
  {
   "pos": "数词/n.",
   "zh": "千，千个；大量",
   "phrases": "three thousand years 三千年；thousands of 数以千计的",
   "sentence": "The settlement dates back nearly a thousand years."
  },
  {
   "pos": "数词/n.",
   "word": "thousands",
   "meaning": "复数 · 数千",
   "example": "The island is home to ___ of seabirds.",
   "more": "thousandth 第千、千分之一；确数后 thousand 不加 s",
   "relation": "词形变化"
  },
  null
 ],
 [
  "transportation",
  {
   "pos": "n.",
   "zh": "运输，交通运输系统",
   "phrases": "public transportation 公共交通；a means of transportation 交通方式",
   "sentence": "Railroads transformed transportation across the continent."
  },
  {
   "pos": "n.",
   "word": "transport",
   "meaning": "v. 运送，运输",
   "example": "Rivers can ___ sediment over long distances.",
   "more": "transport n. 运输；transported 过去式；transportation 通常不可数",
   "relation": "同族词"
  },
  null
 ],
 [
  "unearth",
  {
   "pos": "v.",
   "zh": "挖掘出；发现，揭露",
   "phrases": "unearth artifacts 发掘文物；unearth evidence 发现证据",
   "sentence": "Excavations may unearth evidence of earlier settlements."
  },
  {
   "pos": "v.",
   "relation": "词根词",
   "word": "earth",
   "meaning": "n. 泥土",
   "example": "The ruins lay beneath several meters of ___.",
   "more": "un- 表示移除覆盖物"
  },
  {
   "word": "unearthed",
   "meaning": "过去分词 · 发掘出",
   "example": "Several bronze tools were ___ during the excavation.",
   "note": "unearth evidence 还可表示发现证据。",
   "relation": "用法拓展"
  }
 ],
 [
  "valley",
  {
   "pos": "n.",
   "zh": "山谷，河谷",
   "phrases": "valley floor 谷底；river valley 河谷",
   "sentence": "Sediment gradually accumulated on the valley floor."
  },
  {
   "pos": "n.",
   "word": "valleys",
   "meaning": "复数 · 河谷",
   "example": "Rivers cut deep ___ into the plateau.",
   "more": "元音加 y 直接加 s；valley wall 谷壁",
   "relation": "词形变化"
  },
  null
 ],
 [
  "vanish",
  {
   "pos": "v.",
   "zh": "消失，突然不见；灭绝",
   "phrases": "vanish from sight 从视野中消失；vanish without a trace 消失得无影无踪",
   "sentence": "Small ponds may vanish during a prolonged drought."
  },
  {
   "pos": "v.",
   "word": "vanished",
   "meaning": "过去式 · 消失了",
   "example": "The island ___ beneath the waves during the eruption.",
   "more": "vanishes 第三人称单数；vanishing 现在分词；vanish 通常是不及物动词。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "variation",
  {
   "pos": "n.",
   "zh": "变化，差异；变体",
   "phrases": "variation in …方面的差异；genetic variation 遗传变异",
   "sentence": "The study revealed considerable variation in leaf size."
  },
  {
   "pos": "n.",
   "word": "vary",
   "meaning": "v. 变化，因…而异",
   "example": "Rainfall patterns ___ from region to region.",
   "more": "variable adj. 可变的；varied adj. 多样的；variety n. 种类",
   "relation": "同族词"
  },
  null
 ],
 [
  "verbatim",
  {
   "pos": "adv./adj.",
   "zh": "逐字地；一字不差的",
   "phrases": "quote verbatim 逐字引用；a verbatim account 逐字记录",
   "sentence": "The historian quoted the letter verbatim."
  },
  {
   "pos": "adv./adj.",
   "word": "verbatim transcript",
   "meaning": "名词搭配 · 逐字稿",
   "example": "The researcher prepared a ___ of the interview.",
   "more": "副词和形容词同形；word for word 逐字地",
   "relation": "词组"
  },
  null
 ],
 [
  "while",
  {
   "pos": "连词",
   "zh": "而，然而；当…时；尽管",
   "phrases": "while others 而其他人或事物；while doing 在做…时",
   "sentence": "The coast is humid, while the interior is dry."
  },
  {
   "pos": "连词",
   "word": "while",
   "meaning": "连词 · 表示对比",
   "example": "Some species migrate, ___ others remain in place.",
   "more": "此处表对比，可替换为 whereas。表示同时发生时译为当…时。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "will",
  {
   "pos": "情态动词",
   "zh": "将会，表示预期结果",
   "phrases": "will change 将改变；will be 将会是",
   "sentence": "A rise in temperature will increase evaporation."
  },
  {
   "pos": "情态动词",
   "word": "would",
   "meaning": "情态动词 · 假设的结果",
   "example": "Without sunlight, most plants ___ stop growing.",
   "more": "will 后接动词原形，不随主语单复数而改变。",
   "relation": "语法用法"
  },
  null
 ],
 [
  "work",
  {
   "pos": "n./v.",
   "zh": "作品，工作；运转，起作用",
   "phrases": "works of art 艺术作品；work on 从事",
   "sentence": "The work combines music and spoken dialogue."
  },
  {
   "pos": "n./v.",
   "word": "works",
   "meaning": "名词复数 · 作品",
   "example": "The gallery displays several early ___ by the same artist.",
   "more": "表示工作时通常不可数，指文学艺术作品时可数。",
   "relation": "词形变化"
  },
  null
 ],
 [
  "worker bee",
  {
   "pos": "n.",
   "zh": "工蜂",
   "phrases": "a female worker bee 一只雌性工蜂；worker bees 工蜂群体；a colony of bees 蜂群",
   "sentence": "A worker bee may spend hours gathering food."
  },
  {
   "pos": "n.",
   "word": "worker",
   "meaning": "名词作定语 · 工蜂的",
   "example": "A ___ bee performs many tasks inside the hive.",
   "more": "worker 作定语保持单数，复数是 worker bees。",
   "relation": "同族词"
  },
  null
 ]
]){
 glossary.set(en,entry)
 families.set(en,family)
 if(extra)extraForms.set(en,extra)
}
const familyOf=w=>families.get(norm(w.en))
function familyView(w,fold=false){
  const f=familyOf(w)
  if(!f)return ''
  const body=`<div class="family"><small>${esc(f.relation)}</small>　<b>${esc(w.en)}</b> <span>${esc(f.pos)}</span> → <strong>${esc(f.word)}</strong>　${esc(f.meaning)}
  <p>${esc(f.example).replace('___','<b>'+esc(f.word)+'</b>')}</p>${f.more?'<span>'+esc(f.more)+'</span>':''}</div>`
  return fold?`<details><summary>${esc(f.relation)} · ${esc(f.word)}</summary>${body}${contextHtml(w)}</details>`:body
}

const usageForms=new Map(Object.entries({
 "adaptation": {
  "word": "adaptations",
  "meaning": "复数 · 改编作品，适应性特征",
  "example": "Several stage ___ of the novel premiered that year.",
  "note": "艺术语境常指改编作品，生物学语境可指适应性特征。"
 },
 "dominate": {
  "word": "dominated",
  "meaning": "过去式 · 占主导地位",
  "example": "For decades, two companies ___ the industry.",
  "note": "dominate 以 e 结尾，过去式直接加 d。"
 },
 "exert": {
  "word": "exerted",
  "meaning": "过去式 · 施加",
  "example": "The expanding gas ___ pressure on the walls of the container.",
  "note": "exert pressure on 对…施加压力。"
 },
 "resident": {
  "word": "residents",
  "meaning": "名词复数 · 居民",
  "example": "Many local ___ opposed the proposal.",
  "note": "注意 resident 和 residential 的区别。"
 },
 "in search of": {
  "word": "search",
  "meaning": "名词 · 寻找",
  "example": "The animals traveled in ___ of shelter.",
  "note": "in search of 中的 search 不加冠词。"
 },
 "intruder": {
  "word": "intruders",
  "meaning": "复数 · 闯入者",
  "example": "The guards kept ___ away from the nest.",
  "note": "intrude → intruder → intruders。"
 },
 "adjust": {
  "word": "adjusts",
  "meaning": "第三人称单数 · 调整",
  "example": "The device automatically ___ the light level.",
  "note": "主语为单数时，adjust 后加 s。"
 },
 "place emphasis on": {
  "word": "placing",
  "meaning": "现在分词 · 给予",
  "example": "The school is ___ more emphasis on writing.",
  "note": "place 去 e 再加 ing。"
 },
 "climate": {
  "word": "climates",
  "meaning": "复数 · 不同气候",
  "example": "The two islands have very different ___.",
  "note": "气候类型可数。注意区别 climate 与 weather。"
 },
 "variation": {
  "word": "variations",
  "meaning": "复数 · 差异",
  "example": "Seasonal ___ in rainfall affect the harvest.",
  "note": "variation in 后接发生变化的方面。"
 }
}))
const usageOf=w=>usageForms.get(norm(w.en))
const extraOf=w=>extraForms.get(norm(w.en))
const variants={that:['which'],while:['whereas'],emphasize:['emphasise'],mycelia:['myceliums'],archaeological:['archeological'],legitimize:['legitimise'],millenniums:['millennia']}
function formsFor(w){
  const f=familyOf(w)
  return [canTransform(w)&&f,extraOf(w),usageOf(w)].filter(Boolean)
}
function nextForm(w){
  const entries=formsFor(w)
  if(!entries.length)return
  const history=w.log.filter(l=>l.mode===6)
  const last=history.at(-1)
  if(last&&!last.ok)return entries.find(x=>x.word===last.target)||entries[0]
  return entries.find(x=>!history.some(l=>l.target===x.word))||entries[(entries.findIndex(x=>x.word===last?.target)+1)%entries.length]
}
function contextHtml(w){
  return [extraOf(w),usageOf(w)].filter(Boolean).map(x=>`<div class="usage"><b>${esc(x.word)}</b>　${esc(x.meaning)}<p>${esc(x.example).replace('___','<b>'+esc(x.word)+'</b>')}</p><span>${esc(x.note)}</span></div>`).join('')
}

function studyWord(w){
  const entry=glossary.get(norm(w.en))
  if(!entry)return w
  const custom=w.zh&&w.zh!==entry.zh
  return {...w,zh:custom?w.zh:entry.zh,sentence:w.sentence||entry.sentence||'',entry}
}
const usageContrast=new Map([
  ['contemporary','contemporary art 指当代艺术，a contemporary of Mozart 指莫扎特的同代人。表示“同时期的”时，也可以用较正式的 contemporaneous。'],
  ['contemporaneous','contemporaneous 强调时间重合，如两座古村落在同一时期存在。表示“当代的”或用名词表示“同代人”时，用 contemporary。']
])
function phraseView(w){
  if(!w.entry)return ''
  const contrast=usageContrast.get(norm(w.en))
  return '<div class="phrases">'+w.entry.phrases.split('；').map(pair=>{
    const [en,zh]=pair.split(/ (?=[一-龥…])/)
    return '<div><b>'+esc(en)+'</b> '+esc(zh)+'</div>'
  }).join('')+'</div>'+(contrast?'<p><b>易混词辨析</b>　'+esc(contrast)+'</p>':'')
}
function wordRow(raw,i){
  const w=studyWord(raw),entry=w.entry
  const note=raw.zh&&raw.zh!==w.zh?'<p>原笔记 · '+esc(raw.zh)+'</p>':''
  const reference=entry&&entry.zh!==w.zh?'<p>参考释义 · '+esc(entry.zh)+'</p>':''
  return `<article><div><b>${esc(w.en)}</b>　<span>${esc(entry?.pos)}</span> ${esc(w.zh)||'待补释义'}
    ${w.log.length?'<p><small>'+errorSummary(w)+'</small></p>':''}
    ${phraseView(w)}<p>${esc(w.sentence)}</p>
    ${entry?`<details><summary>词形与用法 · ${esc(familyOf(w).word)}</summary>${familyView(w)}${contextHtml(w)}${note}${reference}<span>${esc(w.source)}</span></details>`:'<span>'+esc(w.source)+'</span>'}
    </div><button data-i="${i}">编辑</button></article>`
}
function wordMatches(w,needle){
  const fields=[w.en,w.zh,w.source,w.sentence,...Object.values(glossary.get(norm(w.en))||{}),...Object.values(familyOf(w)||{}),...Object.values(extraOf(w)||{}),...Object.values(usageOf(w)||{})]
  return fields.some(x=>x&&norm(x).includes(needle))
}


const seedData=read()
let changed=false
const existing=new Set(seedData.words.map(w=>norm(w.en)))
for(const [en,{zh,sentence}] of glossary){
 if(!existing.has(en)){
  seedData.words.push({en,zh,sentence,source:'',level:0,log:[],due:0})
  changed=true
 }
}
if(changed)localStorage.setItem(key,JSON.stringify(seedData))
