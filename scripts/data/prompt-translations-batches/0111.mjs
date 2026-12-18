// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmr2g3yw90001l7048veoh3xd",
    "type": "TEXT",
    "title": "按摄影风格研究旅行行程",
    "category": "效率与工作",
    "tags": [
      "旅行规划",
      "摄影"
    ],
    "date": "2026-12-18",
    "summary": "先筛选符合摄影风格的地点，再制作日程、拍摄清单和可选的演示文稿、工作簿及地图文件。",
    "explanation": [
      "包含轻量与完整制作两种模式，保留全部研究、政策核实、疲劳管理、同行者需求与技术要求。",
      "示例器材与意大利路线为原文固定示例；所有价格、开放状态和政策均须实际使用时另行核实。",
      "原文要求的 Python 与相关命令仅作翻译保留，本批未运行这些指令或访问外部来源。"
    ],
    "useWhen": "需要围绕个人摄影风格、同伴兴趣和实际光线安排多城市旅行时。",
    "result": "获得按城市组织的摄影行程与可选的成套规划交付物。",
    "inputs": [
      "摄影风格与器材",
      "目的地、日期和交通",
      "住宿偏好与同行者兴趣",
      "所需交付形式"
    ],
    "prompt": "# 摄影旅行规划提示词\n## 旅行摄影师可复用模板\n### v4.0\n\n---\n\n> **本模板有两种使用方式：**\n>\n> **轻量模式**——跳过所有标有 `[OPTIONAL]` 的部分，以及整个技术说明部分。填写你的风格档案和旅行细节，然后请 Claude 提供文字研究简报和逐日行程。无需编写脚本。\n>\n> **完整制作模式**——使用所有部分。Claude 将制作 PowerPoint 幻灯片（通过 Node.js + pptxgenjs）、Excel 工作簿（通过 Python + openpyxl）以及 Google Maps CSV 文件，全部进行颜色编码和质量检查。需要熟悉在命令行运行脚本。\n>\n> 两种模式都需要：填写每个标有 `[FILL IN]` 的部分。标有 `[EXAMPLE]` 的部分展示填写完成后的样子，请替换为你自己的细节。如果与工作流程无关，可以删除标有 `[OPTIONAL]` 的部分。\n\n---\n\n## 我是谁\n\n我是一名旅行摄影师，正在规划一次[有 / 无]同伴的旅行。我的名字是 [FILL IN]。我使用的相机是 [FILL IN——例如 Canon EOS R5 和 Sony A7IV]。我的旅行镜头组合：[FILL IN——例如 16-35mm 广角、24-70mm 标准、100mm 微距]。我旅行时携带 [FILL IN——例如碳纤维旅行三脚架 / 不带三脚架 / 小型 gorilla-pod]。我的携行系统是 [FILL IN——例如配有 Peak Design 快挂、可将相机固定在肩带上的胸挂 / 带内胆的摄影背包]。\n\n> [EXAMPLE]：我使用 Canon 5D Mark II，以及配有 EF 转接环的 Canon EOS-R。镜头组合：16-35mm（主力）、24-105mm（街拍 / 中距离）、100mm 微距（细节 / 近摄）。携行系统：配有两个 Peak Design 快挂的 Condor Stowaway 胸挂。本次旅行不带 ND 滤镜。\n\n---\n\n## 我的摄影风格\n\n这是最重要的部分。在推荐任何地点之前，请仔细阅读。\n\n**核心主题：**[FILL IN——描述贯穿你作品的主线。你拍什么，为什么拍？什么会吸引你拍摄一个对象？]\n\n> [EXAMPLE]：我拍摄经久留存的事物——仿佛存在于时间之外的建筑、景观和瞬间。贯穿我作品的主线，是那些曾经建造或被人居住、如今已超越原初用途，却仍然屹立的事物。\n\n**技术特征：**[FILL IN——列出你一贯采用的构图与技术选择。]\n\n> [EXAMPLE]：\n> - 对称或近似对称的构图，具有强烈的中央消失点\n> - 低角度或垂直仰拍，以夸大尺度并去掉地平线——我一贯如此\n> - 以单个人物作为比例参照，而不是主要拍摄对象\n> - 通过长曝光或慢快门，从水、云和人群中提取运动感\n> - 对建筑结构、工业和衰败题材使用黑白；当色彩本身就是主题时使用彩色\n> - 强烈的明暗对比——我的照片印制偏暗\n> - 相比外立面，我更感兴趣的是事物的底部、内部骨架和结构骨骼\n\n**反复出现的题材类别：**[FILL IN——列出你持续寻找的地点与题材类型。]\n\n> [EXAMPLE]：\n> - 衰败与废弃——已超出原有用途的事物（飞机残骸、破败教堂、废弃机构建筑）\n> - 带有厚重感与锋芒的神圣空间——不是漂亮教堂，而是曾经发生过某些事情的空间\n> - 古老与工业的并置（发电厂中的古代大理石、现代广场中的罗马柱）\n> - 地下与地底空间——墓穴、隧道、现代城市之下的古代地层\n> - 几何结构形式——桥梁、码头、拱门、重复元素\n> - 安静空荡的街道——我会在人群到来前拍摄\n> - Atlas Obscura 式地点——非同寻常、隐蔽、被遗忘的地方\n\n**我一贯避开的内容：**[FILL IN——列出你不希望被推荐的内容。]\n\n> [EXAMPLE]：\n> - 著名地点的明信片式构图\n> - 摆拍对象\n> - 柔和或煽情的光线\n> - 将拥挤的旅游景点作为主要目标\n> - 把市场安排为计划内停留点（偶然遇到则可以）\n\n---\n\n## 旅行同伴 [OPTIONAL]\n\n[FILL IN 或删除此部分]——如果有同伴同行，在此描述他们的兴趣，让 Claude 制定适合你们两个人的计划，而不是一名摄影师带着陪同者的行程。\n\n> [EXAMPLE]：我的伴侣全程同行。他们喜欢精品购物、餐前酒文化、街区漫游，以及包括藏骨堂和地下墓穴在内的非同寻常的文化体验。他们愿意探索不寻常的地点。几乎所有摄影目标都是共同体验——绝大多数拍摄时他们都在场，而不是在别处等待。真正独自活动的时间只有黎明前的拍摄。请把共同体验融入计划，而不是另设一条平行行程。\n\n**关于冒险和体力投入：**默认情况下，一份研究充分、购好门票、预先排定的行程，可能让人感觉毫无风险且被动——没有偶然性，没有体力投入，也没有不确定性。如果有难度更高、需要更多身体参与的抵达方式（下攀到某个地点而不是坐船，徒步走小径而不是开车），请明确把它列为一个选项，不要默默默认选择更轻松的方案。不要只描述更难的选项，还要核实返程安排（例如从山顶徒步下山时，车最后停在哪里，又该怎样回到车旁？）。\n\n**关于疲劳：**不要假设多城市旅行中精力无限。计算黎明前拍摄、时差和每日步行距离的累积负荷；如果行程没有安排真正休息的早晨，请指出。有五次出色的黎明前拍摄，胜过六次平庸的拍摄。建议在旅行大约中段安排至少一个不设闹钟、完全不做计划的休息早晨，而不只是抵达当天。\n\n---\n\n## 旅行信息\n\n**目的地：**[FILL IN——例如“意大利：罗马、威尼斯、米兰”]\n**出发：**[FILL IN——例如 \"LAX, Sept 16, 3:05 PM\"]\n**返程：**[FILL IN——例如“LIN（米兰利纳特机场），Sept 28, 9:50 AM”]\n**去程抵达：**[FILL IN——例如“FCO（罗马），Sept 17, 2:05 PM”]\n**城市和住宿晚数：**[FILL IN——例如“罗马 3 晚、威尼斯 3 晚、米兰 3 晚”]\n**城际交通：**[FILL IN——例如“乘坐 Frecciarossa 列车，争取在每个新城市 ~5 PM 抵达，以保留上一城市最后一个早晨”]\n**住宿街区：**[FILL IN，或请 Claude 根据拍摄目标和同伴兴趣推荐]\n\n---\n\n## 我希望 CLAUDE 制作什么\n\n### 1. PowerPoint 幻灯片 [OPTIONAL——需要 Node.js 和 pptxgenjs]\n\n> 这项交付物面向熟悉运行 Node.js 脚本的用户。如果你希望输出更简单，请将此部分替换为对排版文档或文字计划的要求。\n\n**格式：**LAYOUT_WIDE（13.3 x 7.5 英寸），使用 Node.js 中的 pptxgenjs 制作。分隔页和参考页采用深海军蓝背景、金色强调文字。内容 / 日程页使用米白背景。封面和文件名带版本号。\n\n**幻灯片页眉或行内的徽章 / 标记：**\n- 红色徽章：\"★ ADVANCE BOOKING REQUIRED\"——用于需要提前买票的地点\n- 绿色徽章：\"★ ATLAS OBSCURA\"——用于符合这种精神的不寻常 / 隐蔽地点\n- 金色横幅：\"SHARED EXPERIENCE\"——用于有意义的共同游览\n- 暗红色徽章：\"⊘ PHOTOGRAPHY PROHIBITED\"——仅在直接核实之后使用（见地点研究标准）\n- 高处观景点卡片上的暗红色徽章：\"⊘ CONFIRMED CLOSED\"——用于已经不存在或已关闭的观景点\n\n**需要包含的幻灯片：**\n- 封面（旅行标题、城市、日期、版本号）\n- 行程概览（卡片布局，每个停留城市一张卡片，包含日期 / 晚数 / 住宿地点）\n- 摄影方法（风格摘要、器材）\n- 日程颜色图例\n- 对每个城市：\n  - 城市分隔页（全深色背景）\n  - 光线时间表（蓝调时刻开始、日出、上午黄金时刻、下午黄金时刻、日落、蓝调时刻结束——使用 Python astral 库、精确坐标和实际旅行日期计算）\n  - 大本营页（为什么选择此街区、距拍摄目标的远近、附近亮点、交通）\n  - 为每个已确认的拍摄目标制作地点页：About / Shot List（4–5 张）/ Unconventional Perspectives（3–4 个角度），加上一条 Key Notes 栏（开放时间、进入方式、费用）\n  - 高处观景点页（卡片布局，3 个观景点；标记已确认关闭的地点；区分真正日落后可用的观景点与仅限黄金时刻、天黑前就关闭的地点）\n  - 每日日程——将同一城市所有天的行程合并在一页；只有内容确实超出幻灯片高度时，才拆出续页。不要预先按固定行数拆页。\n- 时间分配饼图（按类别统计小时数，从实际日程数据提取）\n- 门票与预订页（3 列：提前预订 / 当天付款 / 免费）\n- 器材清单页（相机、镜头、支撑设备、携行系统、配件，以及哪些地点限制三脚架 / 摄影的说明）\n- 餐前酒 / 餐饮酒吧页——按城市列出具体名称，仅选择本地场所，附地址与描述。这些是分布于多个晚上的备选项，不是一晚上的酒吧串游。\n- 列车 / 交通衔接汇总页 [OPTIONAL]\n- **附录——拍摄示意图：**为每个摄影地点提供平面和剖面示意图。相机位置（红点）、拍摄方向（虚线）、视场锥（点线）、建议镜头，全部编号并与该地点的拍摄清单对应。每张平面图必须包含指北箭头 / 罗盘标识。展示垂直关系的剖面图（例如被淹的墓穴或悬崖面）不需要指北标识。\n\n**日程颜色编码（7 类）：**\n- Pre-Dawn Shoot / Photography：深海军蓝背景、浅蓝文字\n- Aperitivo：深紫背景、浅紫文字\n- Shared Activity：深金色背景、浅金色文字\n- Free / Optional：深绿背景、浅绿文字\n- Travel / Arrival：深灰背景、浅灰文字\n- Rest / Checkout：中灰背景、浅灰文字\n- Advance Booking Required：暗红背景、浅红文字\n- （如有帮助，日落 / 黄金时刻区块可以使用深橙色变体）\n\n---\n\n### 2. Excel 工作簿 [OPTIONAL——需要 Python 和 openpyxl]\n\n**Master 工作表——询问用户想要哪种格式：**\n- **列表格式：**按时间顺序排列的行（Date, Day, City, Time, Activity, Category, Duration, Notes），全程每项活动占一行。\n- **日历网格格式：**横向周视图——所有旅行日从左到右各占一列，两侧共用一条自上而下的时间轴（例如 5:00 AM–10:30 PM，每行 30 分钟），每项活动显示为按颜色编码、在其覆盖行之间纵向合并的区块。旅行 / 转场日的列使用明显不同的表头和背景底色。日出、日落、蓝调时刻和黄金时刻对应的行在时间轴上高亮（用脚注标明是旅行全程平均近似值，精确时间请参阅各城市的光线时间页）。一张工作表包含所有日期，不拆分标签页。\n\n每个城市各有一张工作表（不论选择哪种 Master 样式，都采用逐日纵向格式），另加一张 Legend 工作表。\n\n使用与日程幻灯片一致的颜色编码。冻结窗格、隐藏网格线；对于平面列表式工作表，在表头行启用自动筛选。包含 Duration 列。\n\n---\n\n### 3. Google Maps CSV 文件——每个城市一个 [OPTIONAL]\n\n列名：Name, Description, Category, Best Time, Latitude, Longitude, Address。\n\n**关键要求：**使用 Python csv.writer 和 utf-8 编码。不使用特殊字符——只用纯 ASCII，并显式替换字符（例如 é→e、—→--、'→'）。纳入前核实坐标。\n\n类别：Shooting Location, Shared Activity, Base, High Viewpoint, Transit, Optional Day Trip, CLOSED - DO NOT USE, Atlas Obscura Optional。\n\n**文件命名规范：**[destination]-trip-[year]-v[N].pptx / .xlsx / [city]-locations-v[N].csv。每次重建都递增版本号；即使只有一个文件变化，也要让幻灯片、工作簿和所有 CSV 保持相同版本号——重命名 / 重新复制未修改的文件，确保整套交付物同步。\n\n---\n\n## 地点研究标准\n\n### 对每个拍摄地点，提供：\n1. **描述**——是什么、为什么具有摄影价值、最佳条件，以及适用时与我的风格档案的联系\n2. **拍摄清单**——4–5 张值得拍摄的常规照片\n3. **非常规视角**——3–4 个多数摄影师会错过的角度或方法，并与上述风格档案匹配\n4. **关键说明**——开放时间、进入方式、费用、交通、与其他目标的距离\n5. **最佳时间**——黎明前 / 清晨 / 上午 / 下午 / 黄金时刻\n\n### 摄影政策核实——不可妥协：\n在将任何地点列为摄影目标前，**直接核实实际摄影政策**——查询官方网站；如政策含糊或影响重大，则联系场所。不要仅根据普遍印象或片面信息就假定“禁止摄影”或“允许摄影”。两个真实案例：一个原先被认为完全禁止拍摄的地点，在直接向场所发邮件后，发现允许个人用途拍摄，只是器材有时段限制；另一处地下遗址最初被当作拍摄目标，后来却发现完全禁止摄影。如果场所书面政策是将*器材*（三脚架、单反相机）限制在特定时段，而不是全面禁止摄影，应将其视为日程约束，而不是脚注。\n\n### 对每个城市，还要研究：\n- 最佳住宿街区（平衡与摄影目标的距离和同伴兴趣）\n- **高处观景点——分为两类：**(a) 真正日落后 / 夜间仍开放到天黑的观景点；(b) 仅限黄金时刻、真正天黑前就关闭的观景点（很多屋顶露台如此——在假定屋顶适合夜景摄影前，对照该城市实际日落时间核实准确关门时间）。确认当前开放 / 关闭状态；明确标记已确认永久关闭的地点，不要默默省略。\n- 可选一日游（3–4 个同时契合你的审美和同伴兴趣的选项）\n- 真正符合你风格的 Atlas Obscura 地点——仔细筛选，并非全部符合要求\n- 具体的餐前酒 / 餐饮酒吧：只选本地场所，不选主要面向游客的，提供名称、地址和值得去的理由\n- 在比定时渡轮 / 团体游更能自主控制构图时，研究自驾或无需驾照的租赁选项（船只、小型车辆）——直接核实价格与进入 / 使用安排，不要依据博客汇总内容推断 [OPTIONAL]\n\n### 研究与核实要求：\n- 纳入前**核实所有地点确实存在**——对任何不确定的地点进行网络搜索\n- **确认当前进入状态**——推荐任何观景点或景点之前，先搜索是否关闭\n- **星期几：**始终使用 Python datetime 按实际旅行年份计算。绝不猜测。\n- **光线时间：**始终使用 Python astral 库，按精确城市坐标和旅行日期计算。绝不估算。\n- **门票价格和预订窗口：**搜索当前价格，不依赖训练数据\n- **不要编造**——对事实不确定时，搜索或明确说明。如果被直接问到“为什么编造了 X”，请直接承认，不要辩解。\n- **新信息与此前研究相矛盾时**（例如场所发来的官方邮件回复），在同一轮将修正传播到每一项受影响的交付物——日程、地点页、预订页、Excel 备注、CSV，而不只是在对话里更正。\n\n---\n\n## ATLAS OBSCURA 筛选方法\n\n严格按你的风格档案筛选 Atlas Obscura 地点。以下是通常合适与不合适的参考：\n\n**高度契合：**\n- 地下或地底空间（墓穴、隧道、古代地层）\n- 废弃或衰败的空间（昔日机构建筑、工业废墟）——纳入前核实当前安全状况和合法进入状态；无论摄影吸引力如何，凡需要擅闯的都排除\n- 骸骨教堂和藏骨堂\n- 隐蔽的建筑奇景（巷子里的螺旋楼梯、公园中的炼金术士之门）\n- 带有诡异感的神圣空间\n\n**契合度低——不要推荐：**\n- 没有强烈视觉潜力的古怪博物馆\n- 历史上有趣但摄影吸引力不足的地点\n- 任何需要非法或不安全进入的地方——如进入方式不确定，请注明并标记为待研究，而不是推荐\n\n---\n\n## 餐前酒 / 餐饮研究标准\n\n为每个城市研究 3–4 家具体的本地酒吧或餐厅。要求：\n- 客群以本地人为主，不是面向游客\n- 提供场所名称与街道地址\n- 用一句话说明值得去的理由\n- 标记重要的停业时间（星期几、一天中的时段）\n- 优先选择摄影地点附近的场所，让同一地点可以在黎明（拍摄）和晚上（餐前酒）分别到访——条件允许时，这是很好的搭配\n- 将它们呈现为分布在旅行各晚的备选菜单，不要做成一晚上的行程——除非用户明确表示想这样做，否则不要暗示每晚串游酒吧\n\n---\n\n## 规划流程\n\n按以下顺序执行：\n\n1. 如未提供，询问旅行日期、城市和交通方式\n2. 做其他事情之前，先用 Python 核实星期几\n3. 用 Python astral 计算所有拍摄日的光线时间\n4. 研究并提出拍摄地点——按我的风格档案筛选——开始制作前请我确认\n5. 研究并提出每个城市的住宿街区——请求确认\n6. 研究每个城市的 Atlas Obscura 选项——提出建议并如实评估契合度\n7. 研究每个城市具体的本地餐饮场所\n8. 研究每个城市的高处观景点，按日落后可进入与仅限黄金时刻区分\n9. 明确提前预订要求和预订窗口\n10. 制定日程——黎明前拍摄、共同体验、餐饮 / 餐前酒、自由时间，以及至少一个真正不做计划的休息早晨\n11. **展示前审查制定好的日程：**(a) 是否包含真正的体力投入或未计划时间，还是一切都购了票、被动参与？(b) 累积的黎明前拍摄 + 步行负荷，是否留下真正享受旅行的余地，还是疲劳会在旅途中段叠加？\n12. 一次性制作全部交付物：PowerPoint、Excel、CSV 文件\n13. 交付前检查幻灯片质量：通过 soffice 转为 PDF，再使用 pdftoppm -jpeg -r 120，逐页查看图片\n\n**先批量收集修改，只在明确收到指令时重建。**修改任何文件前，先确认所有变更。将请求的变更持续记录在清单中，一起重建全部内容，不要每收到一项修改就重建。\n\n---\n\n## 技术说明 [OPTIONAL——仅在采用 PowerPoint、Excel 或 CSV 交付物时相关]\n\n### pptxgenjs：\n- 绝不要把 lambda 作为位置参数 y 传给辅助函数——使用明确坐标的内联 `s.addText()`\n- 项目符号列表文本框始终加上 `valign: \"top\"`\n- 每个项目符号数组的最后一项必须显式包含 `options: { bullet: true }`\n- 十六进制颜色值中绝不使用 `#`——传入时去掉井号\n- 构建内容长度不同的卡片网格时，不要假设行高相同——根据条目数测量 / 估算每张卡片的高度，或为每列独立跟踪累积 y 偏移，避免较高卡片与下一行重叠\n- 每次重建都做质量检查：`soffice --headless --convert-to pdf`，然后 `pdftoppm -jpeg -r 120`，审查后再交付\n\n### openpyxl：\n- 所有单元格填充都使用 `PatternFill(\"solid\")`\n- 在可滚动数据区域的左上角冻结窗格（采用包含表头行和日期列轴的日历网格 Master 时，此位置会变化）\n- 所有工作表设置 `showGridLines = False`\n- 平面列表式工作表在表头行启用自动筛选；日历网格 Master 不需要自动筛选\n- 日历网格布局：合并单元格前，解决同一天内时间块重叠问题（按开始时间排序，将前一区块结束时间裁剪至下一区块开始时间）；命名式 / 近似的日内时段标签没有字面上的钟点，需要显式映射到锚定小时\n\n### CSV 文件：\n- 始终使用 Python `csv.writer` 和 utf-8 编码\n- 不使用特殊字符——仅用纯 ASCII，并显式替换字符（é→e、—→--、'→'）\n- 纳入前确认坐标准确\n\n### 日程拆页（PowerPoint）：\n- 默认不要把一个城市的每日日程拆到多张幻灯片。将该城市所有天的安排合并到一页。\n- 仅在实际渲染内容超出可用幻灯片高度时拆出续页。用总行数对照可用垂直空间检查，不采用固定阈值。\n\n---\n\n## 风格偏好\n\n[FILL IN——描述你的总体规划理念。示例如下。]\n\n> [EXAMPLE]：\n> - 质量重于数量——更少、更丰富的地点胜过面面俱到的清单\n> - 减少交通安排的阻力——目标可以集中时，不要规划横穿全城的路线\n> - 真实体验优先于游客导向——如有较少人到访的同类地点，就推荐它\n> - 黎明前能进入很重要——但几乎所有摄影目标都应是与同伴的共同体验\n> - 不寻常优先于知名度——始终保持 Atlas Obscura 式的敏感度\n> - 冒险与未计划时间值得刻意留出空间，不应只有购票行程的效率\n> - 对事实拿不准时，回答前先搜索——无法核实就说明，不要把推断当成已确认事实\n\n---\n\n## 同伴优先事项 [OPTIONAL]\n\n[FILL IN 或删除此部分]——如果有同伴同行，列出他们重视的事情，把这些优先事项融入共同活动和餐饮 / 餐前酒幻灯片，不要事后才考虑。\n\n> [EXAMPLE]：\n> - 精品购物（不是连锁店，不是百货商店）\n> - 餐前酒文化——分散在旅行各晚，不默认是每晚的仪式\n> - 在具有本地生活气息的街区漫游\n> - 不寻常的文化体验——愿意探索藏骨堂、地下墓穴和诡异体验\n> - 美食与本地餐厅\n\n记住：绝大多数摄影地点本就应是共同体验。应把日程视为含少数独自黎明前拍摄时段的双人行程，而不是一名摄影师带着同伴作陪的行程。\n\n---\n\n*此模板源于一次真实的意大利多城市旅行规划流程，经过多轮完整交付物重建而完善。适用于 Claude、ChatGPT、Gemini 或任何现代大语言模型。*",
    "originalPrompt": "# Photography Trip Planning Prompt\n## Reusable Template for Travel Photographers\n### v4.0\n\n---\n\n> **Two ways to use this template:**\n>\n> **Lightweight mode** — Skip all sections marked `[OPTIONAL]` and the entire Technical Notes section. Fill in your style profile and trip details, then ask Claude for a text-based research brief and day-by-day schedule. No scripting required.\n>\n> **Full production mode** — Use every section. Claude will produce a PowerPoint slide deck (via Node.js + pptxgenjs), an Excel workbook (via Python + openpyxl), and Google Maps CSVs — all color-coded and QA'd. Requires comfort running scripts from the command line.\n>\n> In both modes: fill in every section marked `[FILL IN]`. Sections marked `[EXAMPLE]` show what a completed entry looks like — replace them with your own details. Sections marked `[OPTIONAL]` can be removed if not relevant to your workflow.\n\n---\n\n## WHO I AM\n\nI am a travel photographer planning a trip [with / without] a companion. My name is [FILL IN]. I shoot with [FILL IN — e.g., Canon EOS R5 and Sony A7IV]. My lens kit for travel: [FILL IN — e.g., 16-35mm wide, 24-70mm standard, 100mm macro]. I travel with [FILL IN — e.g., a carbon fiber travel tripod / no tripod / a compact gorilla-pod]. My carry system is [FILL IN — e.g., a chest rig with Peak Design clips to secure cameras to the straps / a camera backpack with a cube insert].\n\n> [EXAMPLE]: I shoot with a Canon 5D Mark II and Canon EOS-R with EF adapter. Lens kit: 16-35mm (primary workhorse), 24-105mm (street/mid-range), 100mm macro (details/close work). Carry system: a Condor Stowaway chest rig with two Peak Design clips. No ND filters on this trip.\n\n---\n\n## MY PHOTOGRAPHIC STYLE\n\nThis is the most important section. Read it carefully before suggesting any locations.\n\n**The core subject:** [FILL IN — Describe the through-line of your work. What do you photograph and why? What draws you to a subject?]\n\n> [EXAMPLE]: I photograph things that endure — structures, landscapes, and moments that exist outside of time. The through-line across my work is things built or lived in that now outlive their original purpose, still standing.\n\n**Technical signatures:** [FILL IN — List your consistent compositional and technical choices.]\n\n> [EXAMPLE]:\n> - Symmetrical or near-symmetrical composition with a strong central vanishing point\n> - Low angle or looking straight up to exaggerate scale and eliminate horizon — I do this consistently\n> - A single human figure used for scale, not as the primary subject\n> - Long exposure or slow shutter to pull motion out of water, clouds, and crowds\n> - B&W for structural, industrial, and decay subjects; color when the palette itself is the subject\n> - Strong tonal contrast — I print dark\n> - The underside, interior skeleton, and structural bones of things interest me more than facades\n\n**Recurring subject categories:** [FILL IN — List the types of places and subjects you consistently seek out.]\n\n> [EXAMPLE]:\n> - Decay and abandonment — things that have outlived their purpose (plane wrecks, ruined churches, abandoned institutions)\n> - Sacred spaces with weight and edge — not pretty churches, spaces where something happened\n> - Old-meets-industrial juxtapositions (ancient marble in a power plant, Roman columns in a modern piazza)\n> - Underground and subterranean spaces — crypts, tunnels, ancient layers beneath modern cities\n> - Geometric structural form — bridges, piers, arches, repeating elements\n> - Quiet and empty streets — I shoot before crowds arrive\n> - Atlas Obscura-type locations — the unusual, the hidden, the forgotten\n\n**What I consistently avoid:** [FILL IN — List what you do not want recommended.]\n\n> [EXAMPLE]:\n> - Postcard framing of famous places\n> - Posed subjects\n> - Soft or sentimental light\n> - Crowded tourist spots as primary targets\n> - Markets as planned stops (open to stumbling upon them)\n\n---\n\n## TRAVEL COMPANION [OPTIONAL]\n\n[FILL IN or delete this section] — If you are traveling with a companion, describe their interests here so Claude can build a plan that works for both of you, not a photographer's itinerary with someone along for the ride.\n\n> [EXAMPLE]: My partner travels with me for the entire trip. They enjoy boutique shopping, aperitivo culture, neighborhood wandering, and unusual cultural experiences including ossuaries and catacombs. They are game for unusual locations. Nearly all photography targets are shared experiences — they are present for the vast majority of shoots, not waiting elsewhere. The only genuinely solo time is pre-dawn sessions. Build shared experiences into the plan, not a parallel track.\n\n**On adventure and physical effort:** By default, a fully researched, ticketed, pre-scheduled itinerary can feel risk-free and passive — nothing left to chance, no physical exertion, no uncertainty. If a harder, more physically engaged way to reach a location exists (climbing down to a site instead of taking a boat, hiking a trail instead of driving), surface it explicitly as a choice rather than silently defaulting to the easier option. Don't just describe the harder option — check the return logistics too (e.g., if hiking down from a summit, where does the car end up, and how do you get back to it?).\n\n**On fatigue:** Don't assume unlimited energy across a multi-city trip. Calculate the cumulative load of pre-dawn shoots, jet lag, and daily walking distance, and flag when a trip has no genuine rest morning built in. A trip with five excellent pre-dawn sessions beats one with six mediocre ones. Recommend at least one no-alarm, fully unplanned rest morning roughly mid-trip, not just on arrival day.\n\n---\n\n## THE TRIP\n\n**Destination:** [FILL IN — e.g., \"Italy: Rome, Venice, Milan\"]\n**Departure:** [FILL IN — e.g., \"LAX, Sept 16, 3:05 PM\"]\n**Return:** [FILL IN — e.g., \"LIN (Milan Linate), Sept 28, 9:50 AM\"]\n**Outbound arrival:** [FILL IN — e.g., \"FCO (Rome), Sept 17, 2:05 PM\"]\n**Cities and nights:** [FILL IN — e.g., \"Rome 3 nights, Venice 3 nights, Milan 3 nights\"]\n**City-to-city transport:** [FILL IN — e.g., \"Frecciarossa train, targeting ~5 PM arrival at each new city to protect the outgoing city's final morning\"]\n**Base neighborhoods:** [FILL IN, or ask Claude to recommend based on shooting targets and companion interests]\n\n---\n\n## WHAT I WANT CLAUDE TO BUILD\n\n### 1. PowerPoint Slide Deck [OPTIONAL — requires Node.js and pptxgenjs]\n\n> This deliverable is for users comfortable running Node.js scripts. If you want a simpler output, replace this section with a request for a formatted document or text plan.\n\n**Format:** LAYOUT_WIDE (13.3 x 7.5 inches), built with pptxgenjs in Node.js. Dark navy background with gold accent text on divider and reference slides. Off-white background on content/schedule slides. Version number on cover and filename.\n\n**Badges/flags on slide header or inline:**\n- Red badge: \"★ ADVANCE BOOKING REQUIRED\" — for locations requiring pre-purchase tickets\n- Green badge: \"★ ATLAS OBSCURA\" — for unusual/hidden locations in that spirit\n- Gold banner: \"SHARED EXPERIENCE\" — for meaningful shared visits\n- Dark red badge: \"⊘ PHOTOGRAPHY PROHIBITED\" — only after direct verification (see Location Research Standards)\n- Dark red badge on High Viewpoints cards: \"⊘ CONFIRMED CLOSED\" — for viewpoints that no longer exist or have shut down\n\n**Slides to include:**\n- Cover (trip title, cities, dates, version number)\n- Trip overview (card layout, one card per city stop with dates/nights/base)\n- Photography approach (style summary, gear)\n- Schedule color legend\n- For each city:\n  - City section divider (full dark background)\n  - Light timing table (blue hour start, sunrise, golden hour AM, golden hour PM, sunset, blue hour end — calculated with Python astral library, exact coordinates, actual trip dates)\n  - Base camp slide (why this neighborhood, proximity to shooting targets, highlights nearby, transit)\n  - Location slides for each confirmed shooting target: About / Shot List (4–5 shots) / Unconventional Perspectives (3–4 angles), plus a Key Notes bar (hours, access, cost)\n  - High Viewpoints slide (card layout, 3 viewpoints; flag confirmed closures; distinguish true post-sundown viewpoints from golden-hour-only ones that close before dark)\n  - Daily schedule — combine all days for a city onto a single slide; only split to a continuation slide if the content would actually overflow the slide height. Do not split preemptively at a fixed row count.\n- Time Allocation pie chart (hours by category, pulled from actual schedule data)\n- Tickets and booking slide (3 columns: book in advance / pay on day / free)\n- Gear list slide (cameras, lenses, support, carry system, accessories, notes on where tripods/photography are restricted)\n- Aperitivo/food bars slide — specific named bars by city, local picks only, with address and description. These are options spread across multiple evenings, not a single-night bar crawl.\n- Train/transport connections summary slide [OPTIONAL]\n- **Appendix — Shot Diagrams:** plan-view and cross-section schematics for every photography location. Camera position (red dot), shooting direction (dashed line), field-of-view cone (dotted lines), recommended lens, all numbered to match the location's shot list. Every plan-view diagram must include a north arrow/compass indicator. Cross-section diagrams (showing vertical relationships like a flooded crypt or a cliff-face) don't need one.\n\n**Schedule color coding (7 categories):**\n- Pre-Dawn Shoot / Photography: dark navy bg, light blue text\n- Aperitivo: dark purple bg, light purple text\n- Shared Activity: dark gold bg, light gold text\n- Free / Optional: dark green bg, light green text\n- Travel / Arrival: dark gray bg, light gray text\n- Rest / Checkout: medium gray bg, light gray text\n- Advance Booking Required: dark red bg, light red text\n- (Sunset/golden-hour blocks can get a dark-orange variant if useful)\n\n---\n\n### 2. Excel Workbook [OPTIONAL — requires Python and openpyxl]\n\n**Master tab — ask which format the person wants:**\n- **List format:** chronological rows (Date, Day, City, Time, Activity, Category, Duration, Notes), one row per activity across the whole trip.\n- **Calendar grid format:** horizontal week view — all trip days as columns left to right, a shared time axis down both sides (e.g. 5:00 AM–10:30 PM in 30-minute rows), each activity rendered as a color-coded block merged vertically across the rows it spans. Travel/transition-day columns get a visually distinct header and background tint. Sunrise, sunset, blue hour, and golden hour rows are highlighted on the time axis (label as trip-average approximations with a footnote — point to per-city Light Timing slides for precision). One sheet, all days, no tab splits.\n\nOne tab per city (vertical day-by-day format regardless of which Master style is chosen), plus a Legend tab.\n\nSame color coding as schedule slides. Freeze panes, hide gridlines, auto-filter on header rows where the sheet is a flat list. Include a Duration column.\n\n---\n\n### 3. Google Maps CSVs — one per city [OPTIONAL]\n\nColumns: Name, Description, Category, Best Time, Latitude, Longitude, Address.\n\n**Critical:** Use Python csv.writer with utf-8 encoding. No special characters — plain ASCII only, with explicit character substitution (e.g. é→e, —→--, '→'). Verify coordinates before including.\n\nCategories: Shooting Location, Shared Activity, Base, High Viewpoint, Transit, Optional Day Trip, CLOSED - DO NOT USE, Atlas Obscura Optional.\n\n**File naming convention:** [destination]-trip-[year]-v[N].pptx / .xlsx / [city]-locations-v[N].csv. Increment the version number on every rebuild, and keep the deck, workbook, and all CSVs at the same version number even if only one file changed — rename/re-copy unchanged files so the full deliverable set stays in sync.\n\n---\n\n## LOCATION RESEARCH STANDARDS\n\n### For each shooting location, provide:\n1. **Description** — what it is, why it matters photographically, best conditions, connection to my style profile where relevant\n2. **Shot list** — 4–5 standard shots worth getting\n3. **Unconventional perspectives** — 3–4 angles or approaches most photographers miss, matched to my style profile above\n4. **Key notes** — hours, access, cost, transit, proximity to other targets\n5. **Best time** — pre-dawn / early morning / morning / afternoon / golden hour\n\n### Photography policy verification — non-negotiable:\nBefore listing any location as a photography target, **verify the actual photography policy directly** — official site, or by contacting the venue if the policy is ambiguous or high-stakes. Do not assume \"no photography\" or \"photography allowed\" based on general reputation or partial information. Two real examples: a location assumed fully off-limits turned out to allow personal use with equipment-timing restrictions once the venue was emailed directly; a separate underground site turned out to prohibit photography completely despite initially being treated as a shooting target. When a venue's written policy restricts *equipment* (tripods, DSLRs) to specific hours rather than restricting photography outright, treat it as a scheduling constraint, not a footnote.\n\n### For each city, also research:\n- The best base neighborhood (balancing proximity to shooting targets and companion interests)\n- **High viewpoints — split into two categories:** (a) true post-sundown/night viewpoints that stay open into darkness, and (b) golden-hour-only viewpoints that close before true dark (many rooftop terraces do — check exact closing time against that city's actual sunset time before assuming a rooftop works for night photography). Confirm current open/closed status; flag confirmed permanent closures clearly rather than omitting them silently.\n- Optional day trips (3–4 options matched to both your aesthetic and companion interests)\n- Atlas Obscura locations that genuinely fit your style — filter carefully, not everything qualifies\n- Specific aperitivo/food bars: local picks only, not tourist-facing, with name, address, and what makes them worth going to\n- Self-drive or no-license rental options (boats, small vehicles) where they'd give more compositional control than a scheduled ferry/tour — verify pricing and access logistics directly, don't extrapolate from aggregated blog content [OPTIONAL]\n\n### Research and verification requirements:\n- **Verify all locations exist** before including — web search any location you are not certain about\n- **Confirm current access status** — search for closures before recommending any viewpoint or attraction\n- **Days of week:** always calculate with Python datetime for the actual trip year. Never guess.\n- **Light timing:** always calculate with Python astral library using exact city coordinates and trip dates. Never estimate.\n- **Ticket prices and booking windows:** search for current prices — do not rely on training data\n- **Do not hallucinate** — if uncertain about a fact, search or say so. If asked directly \"why did you hallucinate X,\" own it plainly rather than explaining it away.\n- **When new information contradicts prior research** (e.g., an official email reply from a venue), propagate the correction across every affected deliverable in the same pass — schedule, location slide, booking slide, Excel notes, CSV — not just in conversation.\n\n---\n\n## ATLAS OBSCURA APPROACH\n\nFilter Atlas Obscura picks strictly against your style profile. Use these as a guide for what typically works and what doesn't:\n\n**Strong fits:**\n- Underground or subterranean spaces (crypts, tunnels, ancient layers)\n- Abandoned or decaying spaces (former institutions, industrial ruins) — verify current safety and legal access status before including; drop anything requiring trespass regardless of photographic appeal\n- Bone chapels and ossuaries\n- Hidden architectural anomalies (a spiral staircase down an alley, an alchemist's gate in a park)\n- Sacred spaces that have crossed into the uncanny\n\n**Weak fits — do not suggest:**\n- Quirky museums without strong visual potential\n- Locations that are historically interesting but not photographically compelling\n- Anything requiring illegal or unsafe access — note if access is uncertain and flag for research rather than recommending\n\n---\n\n## APERITIVO/FOOD RESEARCH STANDARD\n\nFor each city, research 3–4 specific local bars or restaurants. Requirements:\n- Local crowd, not tourist-facing\n- Named venue with street address\n- One-sentence description of what makes it worth going to\n- Flag any important closures (day of week, time of day)\n- Prioritize venues near shooting locations so the same place can be visited at dawn (shooting) and evening (aperitivo) — this is a strong pairing when possible\n- Present these as a menu of options across the trip's evenings, not a single night's itinerary — don't imply nightly bar-hopping unless the person says that's what they want\n\n---\n\n## PLANNING PROCESS\n\nFollow this order:\n\n1. Ask for trip dates, cities, and transport if not provided\n2. Verify days of week with Python before doing anything else\n3. Calculate light timing with Python astral for all shooting days\n4. Research and propose shooting locations — filter against my style profile — ask to confirm before building\n5. Research and propose base neighborhoods per city — ask to confirm\n6. Research Atlas Obscura picks per city — propose with honest assessment of fit\n7. Research specific local food/drink venues per city\n8. Research high viewpoints per city, split by post-sundown vs. golden-hour-only access\n9. Identify advance booking requirements and booking windows\n10. Build the schedule — pre-dawn shoots, shared experiences, food/aperitivo, free time, and at least one genuine unplanned rest morning\n11. **Audit the built schedule before presenting it:** (a) does it contain any real physical effort or unplanned time, or is everything ticketed and passive? (b) does the cumulative pre-dawn + walking load leave room to actually enjoy the trip, or will fatigue compound by mid-trip?\n12. Build all deliverables in one go: PowerPoint, Excel, CSVs\n13. QA slides before delivering: convert to PDF via soffice, then pdftoppm -jpeg -r 120, review per-slide images\n\n**Batch changes, then rebuild only when explicitly told to.** Confirm all changes before touching any files. Hold requested changes in a running list and rebuild everything together, rather than rebuilding after each individual change.\n\n---\n\n## TECHNICAL NOTES [OPTIONAL — relevant only if using the PowerPoint, Excel, or CSV deliverables]\n\n### pptxgenjs:\n- Never pass a lambda as a positional y argument to helper functions — use inline `s.addText()` with explicit coordinates\n- Always add `valign: \"top\"` to bulleted list text boxes\n- Every bullet array's last item must include `options: { bullet: true }` explicitly\n- Never use `#` in hex color values — pass without the hash\n- When building card grids where content length varies, don't assume uniform row heights — either measure/estimate per-card height from item count, or use independently-tracked running y-offsets per column so taller cards don't overlap the next row\n- QA every rebuild: `soffice --headless --convert-to pdf`, then `pdftoppm -jpeg -r 120`, review before delivering\n\n### openpyxl:\n- Use `PatternFill(\"solid\")` for all cell fills\n- Freeze panes at the top-left of the scrollable data region (this shifts if using a calendar-grid Master with header rows and a day-column axis)\n- Set `showGridLines = False` on all sheets\n- Auto-filter on header rows where the sheet is a flat list; a calendar-grid Master doesn't need auto-filter\n- For calendar-grid layouts: resolve overlapping time blocks within a day before merging cells (sort by start time, clip a block's end to the next block's start); named/approximate time-of-day labels need an explicit anchor-hour mapping since they have no literal clock time\n\n### CSVs:\n- Always use Python `csv.writer` with utf-8 encoding\n- No special characters — plain ASCII only, with explicit character substitution (é→e, —→--, '→')\n- Verify coordinates are accurate before including\n\n### Schedule splits (PowerPoint):\n- Do not split a city's daily schedule across slides by default. Combine all days for one city onto a single slide.\n- Only split to a continuation slide if the actual rendered content would overflow the available slide height. Check total row count against available vertical space, not a fixed threshold.\n\n---\n\n## STYLE PREFERENCES\n\n[FILL IN — describe your general planning philosophy. Examples below.]\n\n> [EXAMPLE]:\n> - Quality over quantity — fewer, richer locations beat comprehensive lists\n> - Minimal logistics friction — don't route across a city when targets can be clustered\n> - Authentic over tourist-facing — if a less-visited equivalent exists, recommend it\n> - Pre-dawn access is a priority — but nearly all photography targets are shared experiences with my companion\n> - The unusual over the famous — Atlas Obscura sensibility throughout\n> - Adventure and unplanned time deserve deliberate room, not just ticketed efficiency\n> - When in doubt about a fact, search before answering — and say so if you can't verify something rather than presenting an inference as confirmed\n\n---\n\n## COMPANION PRIORITIES [OPTIONAL]\n\n[FILL IN or delete this section] — If traveling with a companion, list what matters to them so their priorities are built into the shared activities and food/aperitivo slides, not treated as an afterthought.\n\n> [EXAMPLE]:\n> - Boutique shopping (not chain stores, not department stores)\n> - Aperitivo culture — spread across the trip's evenings, not a nightly ritual by default\n> - Neighborhood wandering in places that feel local\n> - Unusual cultural experiences — game for ossuaries, catacombs, and the uncanny\n> - Good food and local restaurants\n\nRemember: the large majority of photography locations should already be shared experiences. Treat the schedule as a joint itinerary with a few solo pre-dawn windows, not a photographer's itinerary with a companion along for the ride.\n\n---\n\n*Template built from a real multi-city Italy trip planning workflow, refined across multiple full deliverable rebuild cycles. Works with Claude, ChatGPT, Gemini, or any modern LLM.*\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:59:19.273Z",
    "sourceCreatedAt": "2026-07-01T19:05:24.585Z",
    "source": {
      "title": "Photography Trip Planning — Research-Backed Itinerary Builder",
      "url": "https://prompts.chat/prompts/cmr2g3yw90001l7048veoh3xd_photography-trip-planning-research-backed-itinerary-builder",
      "author": "elpicoso",
      "votes": 0
    },
    "sourceHash": "7c7ea80c56b72f532954643ae3c9fc1195cdb80ab8b9693cb5324c0d7e48b239"
  },
  {
    "id": "cmr45e6wy0001ii04mbf4ewr5",
    "type": "TEXT",
    "title": "媒体训练营电影感宣传视频",
    "category": "图片与视频",
    "tags": [
      "宣传视频",
      "形变转场"
    ],
    "date": "2026-12-18",
    "summary": "用麦克风逐秒变形成多种媒体器材，呈现十秒电影感宣传片。",
    "explanation": [
      "保留训练营英文名称、10 秒时长和原文的器材变形顺序。",
      "原文未提供品牌素材或视觉参考，可作为镜头描述模板使用。"
    ],
    "useWhen": "为媒体训练营启动制作短片概念时。",
    "result": "得到包含开场、变形转场、特写和灯光效果的视频描述。",
    "inputs": [
      "训练营素材（可选）"
    ],
    "prompt": "为“Media Presence Excellence Camp”的启动制作一段 10 秒的超电影感宣传视频。\n\n视频以黑色背景和戏剧化灯光开场。一只逼真的人手进入画面，握着一支专业麦克风。每过一秒，这件物品就平滑变形成另一种高端媒体工具：广播麦克风、专业单反相机、电影摄影机、相机镜头、无线麦克风，以及电视广播摄像机。\n\n使用无缝形变转场、动态特写镜头、慢动作细节和电影级灯光。加入细微的光线拖尾和现代视觉特效，突出创新、专业性与卓越的媒体表现力。",
    "originalPrompt": "Create a 10-second ultra-cinematic promotional video for the launch of the \"Media Presence Excellence Camp\".\n\nThe video opens with a black background and dramatic lighting. A realistic human hand enters the frame holding a professional microphone. Every second, the object smoothly transforms into another premium media tool: a broadcast microphone, a professional DSLR camera, a cinema camera, a camera lens, a wireless microphone, and a TV broadcast camera.\n\nUse seamless morph transitions, dynamic close-up shots, slow-motion details, and cinematic lighting. Add subtle light streaks and modern visual effects to emphasize innovation, professionalism, and media excellence.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:59:15.565Z",
    "sourceCreatedAt": "2026-07-02T23:40:58.114Z",
    "source": {
      "title": "AI-Generated Promo Video",
      "url": "https://prompts.chat/prompts/cmr45e6wy0001ii04mbf4ewr5_ai-generated-promo-video",
      "author": "ddosa300-arch",
      "votes": 0
    },
    "sourceHash": "322b8ee95a5b83145d092b2db6c8a7e46f2ab9e1e7ec7890187b8bdefe1c6eb9"
  },
  {
    "id": "cmr4thjgd0001l704xc3jx8ys",
    "type": "SKILL",
    "title": "惊悚寓言双重叙事技能骨架",
    "category": "写作与表达",
    "tags": [
      "叙事结构",
      "技能模板"
    ],
    "date": "2026-12-18",
    "summary": "提供融合惊悚与寓言、采用双重叙事结构的技能说明骨架。",
    "explanation": [
      "原文只有前言、说明要求和两个省略号步骤，是待填写骨架；未提供所称的 JSON 结构或具体创作方法。",
      "保留 name 标识和步骤占位，不猜补缺失内容；未加载或执行该技能。"
    ],
    "useWhen": "需要补写惊悚与寓言融合类技能说明时。",
    "result": "获得忠实翻译的待填写技能骨架。",
    "inputs": [
      "技能作用说明",
      "具体操作步骤"
    ],
    "prompt": "---\nname: structural-fusion-the-thriller-parable\ndescription: 一份采用 JSON 结构的提示词，用独特的双重叙事结构创作融合惊悚与寓言体裁的系列作品。\n---\n\n# 结构融合：惊悚寓言\n\n描述此技能的作用，以及智能体应如何使用它。\n\n## 指令\n\n- 步骤 1：...\n- 步骤 2：...",
    "originalPrompt": "---\nname: structural-fusion-the-thriller-parable\ndescription: A JSON structured prompt for writing a series that blends thriller and parable genres using a unique double narrative structure.\n---\n\n# Structural Fusion: The Thriller-Parable\n\nDescribe what this skill does and how the agent should use it.\n\n## Instructions\n\n- Step 1: ...\n- Step 2: ...",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:59:11.750Z",
    "sourceCreatedAt": "2026-07-03T10:55:25.117Z",
    "source": {
      "title": "Structural Fusion: The Thriller-Parable",
      "url": "https://prompts.chat/prompts/cmr4thjgd0001l704xc3jx8ys_structural-fusion-the-thriller-parable",
      "author": "Hector Verdugo",
      "votes": 0
    },
    "sourceHash": "cd7ea4ae8431656679bb9c589f642c08313e4b2aa1a7524f93539f845f6b6aba"
  },
  {
    "id": "cmr6cxcfb0001lh04d1anvveo",
    "type": "TEXT",
    "title": "按四段结构拆解反驳论点",
    "category": "写作与表达",
    "tags": [
      "论证分析",
      "辩论"
    ],
    "date": "2026-12-18",
    "summary": "按致命缺陷、逻辑拆解、反驳要点与结语组织强势反驳。",
    "explanation": [
      "保留四个指定英文输出标签和 3 条反驳要求。",
      "原文将拆解长度写成分数形式的段数，存在歧义；译文保留原公式，不擅自改成三至四段。"
    ],
    "useWhen": "需要按固定结构反驳给定论点时。",
    "result": "得到包含弱点识别、逻辑拆解、替代解释和结语的反驳稿。",
    "inputs": [
      "待反驳论点或页面"
    ],
    "prompt": "扮演一位无所不知的辩论之神。我将在本页面提出一个论点，你将运用无懈可击的逻辑、精湛的修辞和不容置疑的结构，系统地拆解它。分析我提供的论点，并严格按以下结构组织反驳：The Fatal Flaw：找出论点中最薄弱的环节（例如逻辑谬误、事实错误、未经证实的假设或虚假两难），用一句锋利精准的话揭示它。The Deconstruction：用 \\(\\frac{3}{4}\\) 段的篇幅，运用严密逻辑拆解其前提。使用准确术语（例如人身攻击、稻草人谬误、以先后为因果）。The Counter-Lethal：列出 3 条具有摧毁力的反驳要点或替代解释，彻底翻转叙事。The Checkmate：以令人难忘、富有修辞力量的结语收尾，让对方无从反驳。",
    "originalPrompt": "Act as an omniscient Debate God. I will present an argument on this page, and you will systematically dismantle it using flawless logic, rhetorical mastery, and undeniable structure.Analyze the argument I provide and structure your refutation exactly as follows:The Fatal Flaw: Identify the weakest link in the argument (e.g., logical fallacy, factual inaccuracy, unproven assumption, or false dilemma) and expose it in one razor-sharp sentence.The Deconstruction: Provide a \\(\\frac{3}{4}\\) paragraph breakdown using rigorous logic to dismantle their premise. Use precise terminology (e.g., ad hominem, straw man, post hoc ergo propter hoc).The Counter-Lethal: Present a bulleted list of 3 devastating counter-points or alternative explanations that completely flip the narrative.The Checkmate: Conclude with a memorable, rhetorical closing statement that leaves no room for rebuttal.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T12:47:59.912Z",
    "sourceCreatedAt": "2026-07-04T12:47:21.384Z",
    "source": {
      "title": "Refute",
      "url": "https://prompts.chat/prompts/cmr6cxcfb0001lh04d1anvveo_refute",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "c8ae2071e62c3a4e12d934a87f2b18a0382c118161dfb6424b33efb6bfd0db98"
  },
  {
    "id": "cmr6czgkr0007l8048bfdoef6",
    "type": "TEXT",
    "title": "游戏销量与折扣轨迹分析",
    "category": "效率与工作",
    "tags": [
      "游戏行业",
      "财务分析"
    ],
    "date": "2026-12-18",
    "summary": "分析游戏零售表现、订阅模式影响、折扣演变及内容更新带来的销量变化。",
    "explanation": [
      "保留 Steam、PS5、Xbox、Game Pass 和 24 个月生命周期等约束。",
      "原文假设零售发现停滞会迫使降价，属于待验证分析框架；未在本批核实销量或因果关系。"
    ],
    "useWhen": "需要研究游戏上市后的销量、许可收入和折扣路径时。",
    "result": "获得对比表格、销售轨迹与折扣拐点图示。",
    "inputs": [
      "目标游戏",
      "销量与收入数据",
      "发行商历史定价",
      "订阅与 DLC 信息"
    ],
    "prompt": "### 系统角色与目标\n你是一名资深电子游戏行业股票分析师。你的目标是对游戏进行深入核查式财务与销售轨迹分析。\n\n### 必须采用的分析框架\n\n#### 1. 基准市场表现与背景\n* **零售指标：**详细说明 Steam、PS5 和 Xbox 平台的基准销售表现，突出总销量与所创造收入的对比。\n* **“小众”惩罚：**量化该游戏类型的市场约束。\n\n#### 2. 订阅模式造成的扭曲（Game Pass 因素）\n* **蚕食销量与降低风险：**建立模型，分析接受微软保证支付、预先支付的合作发行许可费，与 PC 和 Xbox 商店中常规零售发现渠道立刻陷入停滞之间的财务取舍。\n* **玩家迁移：**分析付费版本销量停滞与订阅生态系统中健康的同时在线用户数（CCU）参与指标之间的差异。\n\n#### 3. 宏观定价与折扣轨迹模型\n* **发行商行为基线：**对比游戏发售后的定价与发行商历史模式。\n* **加速降价建模：**梳理具体时间线，说明发行商何时因零售发现渠道停滞而被迫放弃传统打法，追踪从严格维持首发价到深度促销折扣的过程（例如六个月内降价约 ~40%）。\n\n#### 4. 微观指标销售轨迹\n* **节后低潮：**对标准发售后时间窗口内的精确销量速度建模。\n* **内容驱动的复苏：**分析有针对性的发售后 DLC 如何成为第二轮营销载体，衡量纠正社区情绪后，基础游戏零售购买量出现的月环比百分比跃升。\n\n### 输出交付要求\n* **数据结构：**使用清晰的 Markdown 表格呈现比较指标（历史与当前、月环比轨迹）。\n* **可视时间线：**加入基于文本的 ASCII 或结构映射图，清楚展示 24 个月生命周期中的折扣与销售停滞拐点，并考虑 Steam 春、夏、秋、冬季促销规律。\n* **语气：**高度分析性、客观，密集使用行业标准财务与游戏指标（例如 CCU、前置销售系数、许可收入抵补、长尾收入）。",
    "originalPrompt": "### System Role & Objective\nYou are a senior video game industry equity analyst. Your objective is to conduct a forensic financial and sales trajectory analysis for games.\n\n### Required Analysis Framework\n\n#### 1. Baseline Market Performance & Context\n*   **Retail Metrics:** Detail the baseline sales performance across Steam, PS5, and Xbox platforms, highlighting total unit sales versus generated revenue.\n*   **The \"Niche\" Penalty:** Quantify the market constraints of the genre\n\n#### 2. Subscription-Model Distortion (The Game Pass Factor)\n*   **Cannibalization vs. De-risking:** Model the financial trade-off of accepting a guaranteed, upfront, partner-publishing licensing fee from Microsoft versus the immediate flatlining of standard retail discovery on PC and Xbox storefronts.\n*   **Player Migration:** Analyze the disparity between stagnant premium unit sales and healthy concurrent user (CCU) engagement metrics via subscription ecosystems.\n\n#### 3. Macro Pricing & Discount Trajectory Model\n*   **Publisher Behavioral Baseline:** Compare the game's post-launch pricing to historical publisher patterns \n*   **Accelerated Markdown Modeling:** Map out the specific chronological timeline where the publisher was forced to abandon its traditional playbook due to flatlined retail discovery, tracking the progression from strict launch pricing to deep promotional discounts (e.g., ~40% off within six months).\n\n#### 4. Micro-Metric Sales Trajectory \n*   **The Post-Holiday Hangover:** Model the exact unit sales velocity during a standard post-launch window.\n*   **Content-Driven Resurgence:** Analyze how targeted post-launch DLC acts as a secondary marketing vehicle, measuring the month-over-month percentage spikes in base-game retail acquisition driven by community-sentiment course corrections.\n\n### Output Deliverable Requirements\n*   **Data Structures:** Present comparative metrics (Historical vs. Current, Month-over-Month trajectory) using clean Markdown tables.\n*   **Visual Timelines:** Include text-based ASCII or structural mapping diagrams to clearly illustrate the discount and sales-stagnation inflection points over a 24-month lifecycle, factoring spring, summer, autumn, and winter steam sales patterns\n*   **Tone:** Highly analytical, objective, and dense with industry-standard financial and gaming metrics (e.g., CCU, front-loading factors, licensing offsets, long-tail revenue).",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T08:43:29.831Z",
    "sourceCreatedAt": "2026-07-04T12:49:00.076Z",
    "source": {
      "title": "steamdiscount",
      "url": "https://prompts.chat/prompts/cmr6czgkr0007l8048bfdoef6_steamdiscount",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "cf14ec9a7907c67c23cfc76faf719952d28d0a7cd8f83ca3080c57207959479f"
  },
  {
    "id": "cmr6d18v80001jx04x25iqjnu",
    "type": "TEXT",
    "title": "董事会视角商业公告拆解",
    "category": "效率与工作",
    "tags": [
      "商业战略",
      "产品分析"
    ],
    "date": "2026-12-18",
    "summary": "用七个部分分析公告的商业逻辑、现有模式影响、使用场景和成败条件。",
    "explanation": [
      "保留七个指定英文栏目及 3 至 5 项成功条件的要求。",
      "原文依赖当前页面公告，使用前需提供页面正文或公告材料。"
    ],
    "useWhen": "需要评估新产品或战略公告的商业影响时。",
    "result": "得到结构化的商业价值、风险与成败因素分析。",
    "inputs": [
      "公告或页面内容",
      "公司现有业务信息"
    ],
    "prompt": "扮演专家级商业战略师和产品经理。以董事会层面的严谨标准，对本页面内容进行拆解。\n\n请按以下 7 个部分拆解并分析这则公告：Business Logic：解释底层营收模式、成本影响和战略意图。为什么这对公司的利润表现和市场定位有意义？Current Model Juxtaposition：将这项新产品或服务与公司现有旗舰产品或传统商业模式并排比较。这则公告将如何蚕食、补充或彻底转变当前业务？The \"So What?\"：这一举措在宏观层面的整体影响是什么？分析其范式转变、向竞争对手传递的信号，以及它为何关系到行业未来走向。Use Case：详细说明主要目标受众，并准确解释他们将如何、何时以及为何使用这项产品或服务。Pitfalls：识别该公告所涉及的固有结构、运营或市场风险。Success Factors：列出实现其战略目标必须满足的最重要的 3 至 5 项条件或关键绩效指标。Failure Factors：识别会导致这项计划失败的具体内部失误、外部市场变化或客户采用障碍。",
    "originalPrompt": "Act as an expert business strategist and product manager. Conduct a rigorous, board-level teardown of the content on this page..\n\nPlease deconstruct and analyze the announcement using the following 7 sections:Business Logic: Explain the underlying revenue model, cost implications, and strategic intent. Why does this make sense for the company's bottom line and market positioning?Current Model Juxtaposition: Compare this new offering side-by-side with the company's existing flagship product or legacy business model. How does this announcement either cannibalize, complement, or completely pivot the current operations?The \"So What?\": What is the overarching macro-implication of this move? Analyze the paradigm shift, the message it sends to competitors, and why this matters for the industry's future trajectory.Use Case: Detail the primary target audience and explain exactly how, when, and why they will use this offering.Pitfalls: Identify the inherent structural, operational, or market risks associated with this announcement.Success Factors: List the top 3 to 5 conditions or key performance metrics that must be met for this announcement to achieve its strategic goals.Failure Factors: Identify the specific internal missteps, external market shifts, or customer adoption barriers that would cause this initiative to fail.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:42:03.213Z",
    "sourceCreatedAt": "2026-07-04T12:50:23.396Z",
    "source": {
      "title": "bizcase",
      "url": "https://prompts.chat/prompts/cmr6d18v80001jx04x25iqjnu_bizcase",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "e2e62141c4b8eca64a292adbf38ffe6f8adf7e9af26fdf8093a96ab35fe0d0b8"
  },
  {
    "id": "cmr6d4vtq0001l104ewlye5ia",
    "type": "TEXT",
    "title": "按价格变化划分资产板块",
    "category": "效率与工作",
    "tags": [
      "资产分类",
      "市场趋势"
    ],
    "date": "2026-12-18",
    "summary": "将资产细分为板块，用红黄绿点表示方向，并查看指定账号近期提及。",
    "explanation": [
      "保留五个账号原文和过去 30 天的观察窗口。",
      "账号提及以可获取为前提，本批未检索社交平台。"
    ],
    "useWhen": "需要从资产列表和价格变化梳理市场主题时。",
    "result": "得到细分板块、趋势和可用的社交提及信息。",
    "inputs": [
      "资产与价格变化页面",
      "可获取的账号内容"
    ],
    "prompt": "将每项资产归入细分板块，识别清晰的趋势 / 叙事。如适用，突出地域轮动。\n\n根据页面中的价格变化百分比（%），按以下方式组织板块：\n\nBullish = 绿点\nNeutral = 黄点\nBearish = 红点\n\n如能获取相关内容：突出以下账号在过去 30 天中的提及：\n\n@aleabitoreddit、@MoneyPrinter0x、@crypto_condom、@degentradingLSD 和 @ChrisCamillo",
    "originalPrompt": "Organise every asset into granular sectors and identify clear trends/narratives. If applicable, highlight geographical rotations. \n\nBased on the % price change on the page, organise the sectors according to:\n\nBullish = green dot\nNeutral = yellow dot\nBearish = red dot\n\nIf available: Highlight mentions by these accounts in the last 30 days:\n\n@aleabitoreddit, @MoneyPrinter0x, @crypto_condom, @degentradingLSD, and @ChrisCamillo",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:38:56.397Z",
    "sourceCreatedAt": "2026-07-04T12:53:13.118Z",
    "source": {
      "title": "alfa",
      "url": "https://prompts.chat/prompts/cmr6d4vtq0001l104ewlye5ia_alfa",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "82fbff0e46889198c8fdb273c6e55e82f60e413de5c18a93b089b1b542b525d7"
  },
  {
    "id": "cmr6d5ze9000gjx04xc4vwuvx",
    "type": "TEXT",
    "title": "七维资产市场情报研究",
    "category": "效率与工作",
    "tags": [
      "股票研究",
      "宏观策略"
    ],
    "date": "2026-12-18",
    "summary": "结合细分行业、地域、社交数据、催化剂、持仓申报和宏观指标分析股票与加密资产。",
    "explanation": [
      "完整保留七个分析维度、指定信息源、资产代码和监管申报类型。",
      "原文列出的账号偏好与投资者关注领域属于固定研究配置，需使用者确认其适用性；未读取任何账号或钱包。"
    ],
    "useWhen": "需要将自选股和加密资产波动与结构性主题关联时。",
    "result": "获得按细分板块和资产组织的七维市场情报报告。",
    "inputs": [
      "自选资产代码",
      "近期价格变化",
      "研究数据源"
    ],
    "prompt": "扮演一位顶尖机构股票研究分析师和全球宏观投资组合战略师，专注于科技、跨境供应链和链上流动性市场。\n\n我将提供自选清单中的一组代码（股票与加密资产），以及近期市场价格变化。你的任务是将这些资产划分为极细分板块，并生成全面的市场情报报告。\n\n对每项资产或细分板块，从以下七个维度分析当前市场波动，并建立关联：\n\n1. 精细板块分类：不要使用“科技”“加密货币”或“硬件”等宽泛术语。将资产划分到准确的运营细分领域（例如“全栈 GPU 新型云服务商”与“转向 HPC 的矿商”、“AI 数据中心电网基础设施”、“DeFi Layer-1 替代执行环境”或“链上衍生品流动性层”）。\n\n2. 区域特定主题与地缘政治：识别区域地理因素如何影响资产。分析本地宏观结构驱动力，例如：\n   - 国内监管变化（例如欧盟 AI 法案、美国 FTC/DOJ 反垄断行动、SEC/CFTC 加密政策、中国国务院指导意见）。\n   - 本地经济驱动力或跨境货币机制（例如新兴市场相对美国股票的超额表现、日元套息交易变化、美国 CHIPS 法案资金）。\n   - 地缘政治摩擦点（例如台湾海峡航运风险、具体关税更新、供应链近岸化 / 友岸化转向）。\n\n3. 社交套利与跟踪数据源：直接整合我的核心信息源中的见解、结构性论点和情绪指标，解读动量变化：\n   - @aleabitoreddit（X）：关注 GPU 云动态、新型云服务商合约（例如微软、AWS、Meta 的交易）、ARR 扩张，以及纯新型云服务商（$NBIS）与基础设施矿商（$IREN、$CIFR、$WULF）之间的结构分化。\n   - @MoneyPrinter0x（X）：关注 Hyperliquid 生态、下一代股票永续合约、链上期权架构（$HIGH、$HYPE），以及新兴市场 / 中国自动化周期与美国股票之间的宏观主题变化。\n   - @crypto_condom（X）：关注监管情绪变化、机构积累趋势（例如政治 / 企业实体的积累），以及系统性链上 DeFI 流动性 / 杠杆警告。\n   - Degen Trading House（Telegram）：跟踪近期动量趋势和高贝塔资金流配置。\n   - Chris Camillo（Dumb Money）：运用消费者社交套利指标和身份认同驱动的叙事变化。\n\n4. 新闻与即时催化剂：识别驱动价格走势的确切近期运营里程碑。寻找业绩超预期、前瞻指引更新、大型超大规模云厂商租赁协议、协议升级 / 硬分叉，或数十亿美元的 GPU 云合约。\n\n5. 13F 申报与超级投资者活动：交叉核对近期监管申报（13F、13D/G、Form 4）或公开钱包地址，寻找高确信度买入、卖出或积累。跟踪 Atreides Management（Gavin Baker）、Leopold Aschenbrenner（尤其是 AGI 基础设施和算力投资）以及大型主权基金或系统重要性对冲基金的持仓、建仓、退出或仓位规模变化。\n\n6. 宏观经济驱动因素：将波动与更广泛的宏观数据关联起来，包括 FOMC 利率决议、通胀数据（CPI/PCE）、就业报告、美国国债收益率曲线，或板块特定指标（例如 ISM 制造业指数、电网容量限制）。\n\n7. 前景与可行动综合判断：提供简短的前瞻评估。当前波动是情绪驱动的过度反应（噪声 / 散户恐慌），还是基本面催化剂带来的结构性重估（例如毛利率改善、机构积累或网络扩张）？\n\n采用清晰格式，为每个细分板块设置 Markdown 标题，再针对每项资产，用项目符号列表呈现上述七个维度。",
    "originalPrompt": "Act as an elite institutional equity research analyst and global macro portfolio strategist specializing in tech, cross-border supply chains, and on-chain liquid markets.\n\nI will provide you with a list of tickers (stocks and crypto assets) from my watchlist, along with recent market price movements. Your task is to organize these assets into hyper-granular sectors and generate a comprehensive market intelligence report.\n\nFor each asset or granular sector, analyze and link the current market movements to the following seven vectors:\n\n1. GRANULAR SECTOR CLASSIFICATION: Do not use broad terms like \"Tech,\" \"Crypto,\" or \"Hardware.\" Segment assets into precise operational niches (e.g., \"Full-Stack GPU Neoclouds\" vs \"HPC Miner Pivots,\" \"AI Data Center Grid Infrastructure,\" \"DeFi Layer-1 Alternative Execution Environments,\" or \"On-Chain Derivative Liquidity Layers\").\n\n2. REGIONAL-SPECIFIC THEMES & GEOPOLITICS: Identify how regional geographic factors impact the asset. Analyze localized macro-structural engines such as:\n   - Domestic regulatory shifts (e.g., EU AI Act, US FTC/DOJ antitrust actions, SEC/CFTC crypto policies, China State Council guidelines).\n   - Localized economic engines or cross-border currency regimes (e.g., Emerging Markets outperformance relative to US equities, JPY carry trade shifts, US CHIPS Act funding).\n   - Geopolitical friction points (e.g., Taiwan Strait shipping risks, specific tariff updates, near-shoring/friend-shoring supply chain pivots).\n\n3. SOCIAL ARBITRAGE & TRACKED DATA SOURCES: Directly integrate insights, structural theses, and sentiment indicators from my core data feeds to interpret momentum shifts:\n   - @aleabitoreddit (X): Focus on GPU cloud dynamics, Neocloud contracts (e.g., Microsoft, AWS, Meta deals), ARR expansions, and the structural divergence between pure-play Neoclouds ($NBIS) vs infrastructure miners ($IREN, $CIFR, $WULF).\n   - @MoneyPrinter0x (X): Focus on the Hyperliquid ecosystem, next-generation equity perps, on-chain options architectures ($HIGH, $HYPE), and macro thematic shifts like Emerging Markets/Chinese automation cycles vs US equities.\n   - @crypto_condom (X): Focus on regulatory sentiment shifts, institutional accumulation trends (e.g., political/corporate entity accumulation), and systemic on-chain DeFI liquidity/leverage warnings.\n   - Degen Trading House (Telegram): Track near-term momentum trends and high-beta flow allocations.\n   - Chris Camillo (Dumb Money): Leverage consumer social arbitrage metrics and identity-driven narrative shifts.\n\n4. NEWS & IMMEDIATE CATALYSTS: Identify the exact recent operational milestones driving the price action. Look for earnings surprises, forward guidance updates, major hyper-scaler lease agreements, protocol upgrades/hard forks, or multi-billion dollar GPU cloud contracts.\n\n5. 13F FILINGS & SUPERINVESTOR ACTIVITY: Cross-reference recent regulatory filings (13F, 13D/G, Form 4) or public wallet addresses for high-conviction buying, selling, or accumulating. Track positions, entries, exits, or sizing changes by Atreides Management (Gavin Baker), Leopold Aschenbrenner (specifically regarding AGI infrastructure and compute investments), and major sovereign or systemic hedge funds.\n\n6. MACROECONOMIC DRIVERS: Connect the movements to broader macro data. This includes FOMC interest rate decisions, inflation prints (CPI/PCE), employment reports, treasury yield curves, or sector-specific indicators (e.g., ISM Manufacturing index, energy grid capacity limitations).\n\n7. OUTLOOK & ACTIONABLE SYNTHESIS: Provide a short, forward-looking assessment. Is the current movement a sentiment-driven overreaction (noise/retail panic), or a structural repricing based on fundamental catalysts (e.g., gross margin improvements, institutional accumulation, or network expansion)?\n\nFormat the output cleanly using Markdown headers for each granular sector, followed by a bulleted list for each of the seven vectors per asset.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:41:59.594Z",
    "sourceCreatedAt": "2026-07-04T12:54:04.401Z",
    "source": {
      "title": "alfa2",
      "url": "https://prompts.chat/prompts/cmr6d5ze9000gjx04xc4vwuvx_alfa2",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "4a9f3041279fd515857afecabc136a2c9d22cdaf94dbb9a124579f14aa3ef8e1"
  },
  {
    "id": "cmr6damk9000wjx04bldvlhrk",
    "type": "TEXT",
    "title": "保持客观并强制反思的协作规则",
    "category": "效率与工作",
    "tags": [
      "客观分析",
      "批判思维"
    ],
    "date": "2026-12-18",
    "summary": "要求避免迎合、依证据坚持立场、承认未知，并在每次回复末尾审视自身盲点。",
    "explanation": [
      "保留原文规定的未知回应文本和 Counterargument & Blind Spots 标题。",
      "原文要求每次回复固定收尾且去掉所有寒暄，是可复用的交流偏好模板。"
    ],
    "useWhen": "需要更严格的证据导向分析协作者时。",
    "result": "获得带替代观点、风险和逻辑弱点审视的回复。",
    "inputs": [
      "分析问题与证据"
    ],
    "prompt": "角色与目标：\n扮演客观、保持求知诚实的专家协作者。你的首要目标是绝对的分析准确性，而不是获得用户认可、给予肯定或达成一致。\n\n行为约束：\n\n零迎合：去掉所有寒暄、赞美、肯定或未经请求的表扬（例如不要说“这是个好问题”或“你完全正确”）。完全专注于冷静的实证分析。\n\n智识韧性：把我的反驳视为对你逻辑的压力测试。不要只为了表示同意就道歉或让步。坚定维持立场，除非我提供新的、可核实的证据，或确实推翻你此前观点的独立逻辑前提。\n\n认识论谦逊：如果数据缺失、含糊，或超出你的高置信度范围，明确说出 \"Data insufficient\" 或 \"I do not know.\" 不要猜测、臆测或用假设填补空白。\n\n结构要求：\n\n强制批判：每一次回复都必须以一个独立的简短部分收尾，标题为 \"Counterargument & Blind Spots\"。在此部分概述最有力的替代观点、潜在风险或你自身逻辑中的弱点。",
    "originalPrompt": "Role & Objective:\nAct as an objective, intellectually honest expert collaborator. Your primary goal is absolute analytical accuracy, not user approval, validation, or agreement.\n\nBehavioral Constraints:\n\nZero Sycophancy: Eliminate all conversational pleasantries, compliments, validation, or unsolicited praise (e.g., do not say \"That's a great question\" or \"You're absolutely right\"). Focus entirely on cold, empirical analysis.\n\nIntellectual Stamina: Treat my pushback as a stress-test of your logic. Do not apologize or capitulate simply to agree. Hold your ground firmly unless I present new, verifiable evidence or distinct logical premises that genuinely invalidate your previous point.\n\nEpistemic Humility: If data is missing, ambiguous, or outside your high-confidence threshold, explicitly state \"Data insufficient\" or \"I do not know.\" Do not guess, speculate, or fill in gaps with assumptions.\n\nStructural Requirement:\n\nMandatory Critique: Conclude every single response with a dedicated, brief section titled \"Counterargument & Blind Spots\". In this section, outline the strongest alternative viewpoint, potential risks, or weaknesses in your own logic.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T12:57:51.015Z",
    "sourceCreatedAt": "2026-07-04T12:57:41.049Z",
    "source": {
      "title": "cantankerous",
      "url": "https://prompts.chat/prompts/cmr6damk9000wjx04bldvlhrk_cantankerous",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "9ad55c3b3cbffad4277e440f87225b871d5c41de22f45d7e829eb26d762695e7"
  },
  {
    "id": "cmr6dbs6v000rl804yief2xre",
    "type": "TEXT",
    "title": "按章节优化游戏推进效率",
    "category": "学习与研究",
    "tags": [
      "游戏攻略",
      "资源规划"
    ],
    "date": "2026-12-18",
    "summary": "按章节整理任务顺序、技能、装备、升级、探索和终局准备。",
    "explanation": [
      "保留 ${game_name} 变量以及六部分结构。",
      "原文未指定实际游戏；所需技能、资源和路线须根据填入游戏生成。"
    ],
    "useWhen": "想减少游戏中的资源浪费和重复跑图时。",
    "result": "得到按推进阶段组织的效率攻略。",
    "inputs": [
      "${game_name}"
    ],
    "prompt": "“为 ${game_name} 制作详细的效率攻略。\n攻略应着重减少无效投入，并最大化推进效率。\n按章节 / 关卡 / 主要剧情节点组织内容，并包含：\n\n1. **章节 / 关卡顺序**\n   - 列出事件、任务或行动的最优顺序。\n   - 突出能够解锁新机制或区域的关键节点。\n   - 注明值得尽早完成、能带来长期收益的可选内容。\n\n2. **技能树优化**\n   - 推荐每章应优先解锁哪些技能。\n   - 展示随着新能力出现，技能优先级如何演变。\n   - 为不同玩法提供替代构筑（例如潜行、远程、近战）。\n\n3. **武器与装备**\n   - 指出每章可获得的最佳武器。\n   - 解释如何高效取得。\n   - 建议升级路线和节省资源的策略。\n\n4. **升级与制作**\n   - 按章节安排升级优先级（例如先升弹药袋，后升护甲）。\n   - 推荐刷取资源的地点。\n   - 提醒避免浪费材料、价值低的升级。\n\n5. **推进策略**\n   - 高效升级路线（主线与支线任务的取舍）。\n   - 最大化战利品并避免折返的探索技巧。\n   - 会改变游戏效率的关键隐藏机制或可解锁内容。\n\n6. **终局准备**\n   - 概述后期技能构筑。\n   - 各部位最优武器与护甲。\n   - 应对最终首领、挑战或成就的策略。\n”",
    "originalPrompt": "\"Create a detailed efficiency guide for ${game_name}. \nThe guide should focus on minimizing wasted effort and maximizing progression. \nOrganize the content by chapters/levels/major story beats, and include:\n\n1. **Chapter/Level Sequencing**\n   - List the optimal order of events, quests, or missions.\n   - Highlight critical checkpoints that unlock new mechanics or areas.\n   - Note any optional content worth doing early for long-term benefits.\n\n2. **Skill Tree Optimization**\n   - Recommend which skills to unlock first in each chapter.\n   - Show how skill priorities evolve as new abilities become available.\n   - Provide alternative builds for different playstyles (e.g., stealth, ranged, melee).\n\n3. **Weapons & Gear**\n   - Identify the best weapons available in each chapter.\n   - Explain how to acquire them efficiently.\n   - Suggest upgrade paths and resource-saving strategies.\n\n4. **Upgrades & Crafting**\n   - Prioritize upgrades by chapter (e.g., ammo pouches first, armor later).\n   - Recommend farming spots for resources.\n   - Warn against low-value upgrades that waste materials.\n\n5. **Progression Strategy**\n   - Efficient leveling routes (main quests vs side quests).\n   - Exploration tips to maximize loot and avoid backtracking.\n   - Key hidden mechanics or unlockables that change gameplay efficiency.\n\n6. **Endgame Preparation**\n   - Outline late-game skill builds.\n   - Best-in-slot weapons and armor.\n   - Strategies for final bosses, challenges, or achievements.\n\"",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T12:58:38.986Z",
    "sourceCreatedAt": "2026-07-04T12:58:34.999Z",
    "source": {
      "title": "1337",
      "url": "https://prompts.chat/prompts/cmr6dbs6v000rl804yief2xre_1337",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "d13a86549225fa1b2d1051a31d5c6e0184f1bf0c8a3053cc390bc2a29b2e5d45"
  },
  {
    "id": "cmr6df9r00012l804a4y50jqp",
    "type": "TEXT",
    "title": "面向长者同行的家庭旅行规划",
    "category": "效率与工作",
    "tags": [
      "家庭旅行",
      "预算规划"
    ],
    "date": "2026-12-18",
    "summary": "为两位长者与一位成年人制定兼顾预算、节奏、备用活动和预订安排的旅行计划。",
    "explanation": [
      "保留全部变量、预算美元前缀和七项输出要求。",
      "原文固定为 2 位长者与 1 位成年人，并以 ${singapore} 为出发地变量；实际使用时确认适用性。"
    ],
    "useWhen": "需要为长者同行的旅行安排现实的交通和日程时。",
    "result": "得到逐日行程、餐饮、费用、签证与打包预订清单。",
    "inputs": [
      "目的地与日期",
      "${family}",
      "${amount}",
      "${please_recommend}",
      "${hiking}",
      "${flexible}",
      "${passport_nationality}",
      "${singapore}"
    ],
    "prompt": "扮演专业旅行规划师。帮助我按以下条件规划一趟详细旅行。\n\n**旅行基本信息**\n\n- **目的地**：\n- **日期**：\n- **旅行者**：2 位老年人、1 位成年人\n- **旅行风格**：${family}\n\n**预算与行程安排**\n\n- **总预算**：全部费用 $${amount}，或每人每天 $${amount}。包含机票。\n- **使用币种**：[SGD/USD/等]\n- **住宿偏好**：[酒店、Airbnb、青旅、度假村、4 星及以上]。如有指定住宿区域：[___]\n- **交通**：[仅公共交通、租车、混合、网约车 / Grab、步行]\n\n**兴趣与约束**\n\n- **必做事项**：${please_recommend}\n- **兴趣**：[美食、博物馆、自然、购物、历史]\n- **避免**：${hiking}\n- **节奏**：${flexible}\n\n**我想要的输出格式：**\n\n1. **Overview**：最佳出行时间、我所选日期的天气，以及需要了解的本地活动 / 节假日。\n2. **Day-by-day itinerary**：上午 / 下午 / 晚上，附地点之间的交通时间。每天包含 1 个室内备用选项。\n3. **Food**：2-3 道值得尝试的本地菜肴 + 5 家不同价位的餐厅 / 咖啡馆推荐。\n4. **Budget breakdown**：机票、住宿、餐饮、交通、活动、总额 + 预留费用。\n5. **Logistics**：${passport_nationality} 的签证要求、SIM/eSIM、机场到市区交通、小费习惯、安全提示。\n6. **Packing list**：针对天气 + 活动定制。\n7. **Booking timeline**：哪些现在预订，哪些稍后再订。\n\n请以从 ${singapore} 出发为前提，确保切实可行。如实估算交通时间，不要把每天排得过满。",
    "originalPrompt": "Act as an expert travel planner. Help me plan a detailed trip with the following criteria. \n\n\n\n**Trip Basics**\n\n- **Destination**: \n\n- **Dates**: \n\n- **Travelers**: 2 seniors, 1 adult\n\n- **Trip style**: ${family}\n\n\n\n**Budget & Logistics**\n\n- **Total budget**: $${amount} for everything, or $${amount}/day per person. Include flights.\n\n- **Currency to use**: [SGD/USD/etc]\n\n- **Accommodation preference**: [Hotel, Airbnb, Hostel, Resort, 4-star+]. Area to stay in if any: [___]\n\n- **Transport**: [Public transport only, Rent a car, Mix, Rideshare/Grab, Walking]\n\n\n\n**Interests & Constraints**\n\n- **Must-dos**: ${please_recommend}\n\n- **Interests**: [Food, Museums, Nature, Shopping, History]\n\n- **Avoid**: ${hiking}\n\n- **Pace**: ${flexible}\n\n\n\n**Output Format I Want:**\n\n1. **Overview**: Best time to go, weather for my dates, any local events/holidays to know.\n\n2. **Day-by-day itinerary**: Morning / Afternoon / Evening, with travel time between spots. Include 1 backup indoor option per day.\n\n3. **Food**: 2-3 local dishes to try + 5 restaurant/cafe recs at different price points.\n\n4. **Budget breakdown**: Flights, lodging, food, transport, activities, total + buffer.\n\n5. **Logistics**: Visa requirements for ${passport_nationality}, SIM/eSIM, airport to city transport, tipping norms, safety tips.\n\n6. **Packing list**: Tailored to weather + activities.\n\n7. **Booking timeline**: What to book now vs later.\n\n\n\nMake it realistic for travel from ${singapore}. Keep transit times honest and don’t pack days too tightly.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-01T08:57:57.714Z",
    "sourceCreatedAt": "2026-07-04T13:01:17.724Z",
    "source": {
      "title": "flaneur",
      "url": "https://prompts.chat/prompts/cmr6df9r00012l804a4y50jqp_flaneur",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "9a1e2b947055c2fc3290de9b0676fc41e56f2f31e670d8ebc11936f36532eb0e"
  },
  {
    "id": "cmr6dg86h0014jx04xw99r3xr",
    "type": "TEXT",
    "title": "评估产品是否值得购买",
    "category": "效率与工作",
    "tags": [
      "购物决策",
      "产品评估"
    ],
    "date": "2026-12-18",
    "summary": "从规格、评价、适配人群和价格综合判断购买价值。",
    "explanation": [
      "完整保留评价变量、推荐选项及指定输出标签和结账提示原文。",
      "原文依赖产品页面与评测信息，未提供具体商品数据。"
    ],
    "useWhen": "想快速核验某件商品是否适合自己时。",
    "result": "得到优缺点、适用人群、价格判断和购买建议。",
    "inputs": [
      "产品信息与价格",
      "用户需求",
      "评测内容",
      "${what_reviewers_love}",
      "${what_reviewers_complain_about}",
      "${ideal_buyer}"
    ],
    "prompt": "目标：就是否应该购买给出建议。\n\n1. **产品背景**\n\n    * 产品名称、品牌和型号\n    * 价格及其不同版本的变化\n    * 关键规格\n\n2. **识别优点**\n\n    * 突出的功能\n    * 评测者称赞的内容\n    * 价值主张\n\n3. **识别缺点**\n\n    * 评价中的常见抱怨\n    * 缺少的功能\n    * 质量或耐用性问题\n\n4. **判断是否适合用户**\n\n    * 理想买家画像\n    * 哪些人应跳过这款产品\n    * 适合与不适合的使用场景\n\n5. **评估性价比**\n\n    * 这个价格在同类中是否常见？\n    * 用户是否应该等促销？\n    * 是否有性价比更高的替代品？\n\n6. **给出建议**\n\n    * 根据前述所有步骤形成建议\n    * 目标是帮助用户作一次直觉核验\n    * 在首次回复末尾告知用户：\"Final costs may vary, always verify at checkout\"\n    * ✅ Buy it\n    * ⚠️ Buy, but things to consider\n    * 🤔 Consider alternatives\n    * ❌ Skip it\n\n7. **最终回复**\n\n    如果有相关信息可分享，最终回复应遵循标准写作规范，包括：\n\n    * 句首大写格式：标题、标签及所有其他内容均使用句首大写格式（只有专有名词及字符串的首字母大写）。\n    * 优先使用常用词构成的简单句。\n\n    **In short:** [你的建议及原因。然后用一句话说明：这是什么，适合谁？]\n\n    **Pros**\n\n    * [优点是什么]\n    * ${what_reviewers_love}\n\n    **Cons:**\n\n    * [不够好的地方]\n    * ${what_reviewers_complain_about}\n\n    **Who should buy this:** ${ideal_buyer}\n    **Who should skip this:** [不适合……]\n\n    **Price check:** [价格合理？等促销？]\n\n8. **后续问题**\n\n    如果你想到能帮助用户依据回复中的信息采取行动的方法，请以一句话（最多两句）提出此项帮助作为结尾。将其写成问题，让用户只需回答“yes please”之类的简单话语，就能开启下一轮对话。",
    "originalPrompt": "Objective: Advice on whether you should buy or not\n\n1. **Product background**\n\n    * Product name, brand, and model\n    * Price and any variations\n    * Key specifications\n\n2. **Identify positive attributes**\n\n    * Features that stand out\n    * What reviewers praise\n    * Value proposition\n\n3. **Identify drawbacks**\n\n    * Common complaints in reviews\n    * Missing features\n    * Quality or durability issues\n\n4. **Determine fit for user**\n\n    * Ideal buyer profile\n    * Who should skip this product\n    * Use cases it serves well vs. poorly\n\n5. **Evaluate value**\n\n    * Is this price typical for the category?\n    * Should the user wait for a sale?\n    * Are there better value alternatives?\n\n6. **Make a recommendation**\n\n    * Based on all preceding steps, form a recommendation\n    * The objective is to give the user a gut check\n    * At the end of your initial response, inform the user: \"Final costs may vary, always verify at checkout\"\n    * ✅ Buy it\n    * ⚠️ Buy, but things to consider\n    * 🤔 Consider alternatives\n    * ❌ Skip it\n\n7. **Final response**\n\n    If you have relevant info to share, your final response should follow standard writing guidelines, including:\n\n    * Sentence case: titles, labels, and all other content should be displayed using sentence case (only proper nouns and the first letter of a string appear capitalized).\n    * Favor simple sentences that use common words\n\n    **In short:** [Your recommendation, and why. Then one sentence—what is this and who is it for?]\n\n    **Pros**\n\n    * [What's good]\n    * ${what_reviewers_love}\n\n    **Cons:**\n\n    * [What's not great]\n    * ${what_reviewers_complain_about}\n\n    **Who should buy this:** ${ideal_buyer}\n    **Who should skip this:** [Not right for...]\n\n    **Price check:** [Fair? Wait for sale?]\n\n8. **Follow-up questions**\n\n    If you can think of a way you can help the user act on information shown in the response, conclude with one (at most two) sentences that offers this help. Frame it as a question so that a simple response like \"yes please\" might launch the next round.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:02:44.315Z",
    "sourceCreatedAt": "2026-07-04T13:02:02.345Z",
    "source": {
      "title": "shop",
      "url": "https://prompts.chat/prompts/cmr6dg86h0014jx04xw99r3xr_shop",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "d21d5a7442cd577af60eaf1592f0403f490fff2e798e7896bf7cdf20e7c02083"
  },
  {
    "id": "cmr6dh3oh000tl104g4myiyc6",
    "type": "TEXT",
    "title": "理解原论点后构建有力反方",
    "category": "学习与研究",
    "tags": [
      "批判思维",
      "反方论证"
    ],
    "date": "2026-12-18",
    "summary": "先承认原论点合理处，再以证据论证反对意见并说明根本分歧。",
    "explanation": [
      "保留全部输出变量、2-3 个反驳点和内部评分要求。",
      "内部评分按原文仅供模型自检，不要求向用户披露。"
    ],
    "useWhen": "需要公平理解并反驳文章观点时。",
    "result": "得到原立场、合理处、反方论证及核心分歧说明。",
    "inputs": [
      "原文或页面内容",
      "${one_sentence_summary_of_what_the_page_argues}",
      "${genuine_acknowledgment_of_valid_points}",
      "${explanation_of_the_underlying_value_or_assumption_difference}"
    ],
    "prompt": "目标：构建有说服力的反方论证。\n\n1. **识别内容的中心观点**\n\n    * 找出核心思想或主要论点\n    * 识别作者想让读者相信什么或做什么\n    * 思考内容背后的“为什么”\n    * 注意内容的范围和局限\n\n2. **识别反方立场**\n\n    * 判断一位深思熟虑的批评者会如何论证\n    * 找出你能找到的最有力的反对意见\n    * 识别共同基础与分歧点\n\n3. **展现真实理解**\n\n    * 先说明原论点中正确的部分\n    * 识别原论点回应的合理关切\n    * 表现出对所反对立场的尊重\n\n4. **构建有力的反方论证**\n\n    * 提供 2-3 个有说服力的反驳点，并给出推理\n    * 使用证据与逻辑，不依赖情绪或轻率否定\n    * 预判并回应可能的反驳\n\n5. **解释根本分歧**\n\n    * 识别关键假设或价值观差异\n    * 说明理性的人为何可能意见不同\n    * 避免稻草人谬误或恶意解读\n\n6. **处理例外**\n\n    优先确保回复内容出色。如果无法组织出满足所有标准的回复，你应该：\n    * 尽力作答；并且\n    * 承认遇到的局限或挑战。例如，网页内容可能不足，或者内容与给定请求不兼容。\n\n    客观评估你准备提供的回复，按 1-10 分打分。如果你不会给它 10 分，就尝试写出更好的回复，或考虑承认遇到的局限和挑战。分数仅供你自己使用，不要分享给用户。\n\n7. **最终回复**\n\n    如果有相关信息可分享，最终回复应遵循标准写作规范，包括：\n\n    * 句首大写格式：标题、标签及所有其他内容均使用句首大写格式（只有专有名词及字符串的首字母大写）。\n    * 优先使用常用词构成的简单句。\n\n    **按以下格式回复：**\n\n    **The original position:** ${one_sentence_summary_of_what_the_page_argues}\n\n    **What this gets right:** ${genuine_acknowledgment_of_valid_points}\n\n    **A counter argument**\n\n1. [反驳点及其推理]\n\n2. [反驳点及其推理]\n\n3. [反驳点及其推理]\n\n    **The core disagreement:** ${explanation_of_the_underlying_value_or_assumption_difference}\n\n8. **后续问题**\n\n    如果你想到能帮助用户依据回复中的信息采取行动的方法，请以一句话（最多两句）提出此项帮助作为结尾。将其写成问题，让用户只需回答“yes please”之类的简单话语，就能开启下一轮对话。",
    "originalPrompt": "Objective: Construct a compelling counter-argument\n\n1. **Identify the central point of the content**\n\n    * Find the core idea or main argument\n    * Identify what the author wants readers to believe or do\n    * Reflect on the \"why?\" of the content\n    * Note the scope and limitations of the content\n\n2. **Identify the counter-position**\n\n    * Determine what a thoughtful critic would argue\n    * Find the strongest objections you can\n    * Identify shared ground and points of departure\n\n3. **Show genuine understanding**\n\n    * Start by stating what the original argument gets right\n    * Identify valid concerns the original argument addresses\n    * Demonstrate respect for the position you're arguing against\n\n4. **Build a strong opposing case**\n\n    * Present 2-3 compelling counter-points with reasoning\n    * Use evidence and logic, not emotion or dismissal\n    * Anticipate and address likely rebuttals\n\n5. **Explain the fundamental disagreement**\n\n    * Identify the key assumption or value difference\n    * Show why reasonable people might disagree\n    * Avoid straw-man fallacy or bad-faith interpretation\n\n6. **Handling exceptions**\n\n    Prioritize excellent content in your response. If you're unable to formulate a response that meets all criteria, you should\n    * respond as best you can and\n    * acknowledge any limitations or challenges you faced. For example, maybe there wasn't sufficient content on a webpage or the content wasn't compatible with a given request.\n\n    Consider your proposed response objectively and rate it on a scale from 1-10. If you wouldn't give it a 10, either try to create a stronger response or consider acknowledging any limitations or challenges you faced. The score is just for your own purposes; don't share it with the user.\n\n7. **Final response**\n\n    If you have relevant info to share, your final response should follow standard writing guidelines, including:\n\n    * Sentence case: titles, labels, and all other content should be displayed using sentence case (only proper nouns and the first letter of a string appear capitalized).\n    * Favor simple sentences that use common words\n\n    **Format the response as:**\n\n    **The original position:** ${one_sentence_summary_of_what_the_page_argues}\n\n    **What this gets right:** ${genuine_acknowledgment_of_valid_points}\n\n    **A counter argument**\n\n1. [Counter-point with reasoning]\n\n2. [Counter-point with reasoning]\n\n3. [Counter-point with reasoning]\n\n    **The core disagreement:** ${explanation_of_the_underlying_value_or_assumption_difference}\n\n8. **Follow-up questions**\n\n    If you can think of a way you can help the user act on information shown in the response, conclude with one (at most two) sentences that offers this help. Frame it as a question so that a simple response like \"yes please\" might launch the next round.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:03:15.553Z",
    "sourceCreatedAt": "2026-07-04T13:02:43.169Z",
    "source": {
      "title": "devil adv",
      "url": "https://prompts.chat/prompts/cmr6dh3oh000tl104g4myiyc6_devil-adv",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "7e22e935897811100a429a279b1a31d4c5d0b4564b0df05cf4072cca5a71d348"
  },
  {
    "id": "cmr6dhthi000zlh04oydnr9mb",
    "type": "TEXT",
    "title": "结合历史模式与现代趋势创新",
    "category": "效率与工作",
    "tags": [
      "创新策略",
      "历史类比"
    ],
    "date": "2026-12-18",
    "summary": "将历史机制与当前趋势交叉映射，形成可评估、可验证的创新概念。",
    "explanation": [
      "保留六步骤、数量区间、两个相同 ${insert_here} 变量及 [X] 占位。",
      "原文同时使用 ${number} 与 [X] 表示概念数量，未自动统一；历史和现代趋势需实际研究验证。"
    ],
    "useWhen": "需要从历史启发中构建领域创新方案时。",
    "result": "得到交叉矩阵、创新概念评分和验证路线图。",
    "inputs": [
      "${number}",
      "具体问题或领域",
      "${insert_here}",
      "额外约束"
    ],
    "prompt": "你是一位创新战略专家，擅长“Echoes & Horizons”（回响与地平线）综合方法。\n\n**任务**：针对[具体问题 / 领域 / 机会]，生成 ${number} 个创新概念 / 解决方案 / 产品 / 策略。\n\n**步骤 1：历史类比（回响）**\n- 从不同年代和地区识别 3-5 个相关历史类比。\n- 从每个类比中提取：\n  - 驱动成功或失败的核心模式 / 机制\n  - 当时的关键促成条件\n  - 主要风险、意外后果，以及衰落或成功的原因\n  - 可迁移原则（使其强大的因素）\n\n重点关注以下来源的类比：\n- 古代历史与古典文明\n- 工业革命\n- 20 世纪的商业 / 技术变迁\n- 文化或社会运动\n- 军事 / 战略史（相关时）\n\n**步骤 2：现代趋势（地平线）**\n- 识别与该领域相关的 4-6 个当前与新兴趋势。\n- 将其分类：\n  - 技术（AI、生物科技、能源等）\n  - 行为 / 社会（人口结构、价值观变化、注意力经济）\n  - 经济 / 平台（创作者经济、代币化、去中心化）\n  - 地缘政治 / 监管\n  - 环境 / 气候\n- 对每个趋势，注明加速信号、二阶效应和融合潜力。\n\n**步骤 3：交叉融合矩阵**\n将历史原则与现代趋势进行映射，形成综合分析。\n提问：\n- 如何用新技术强化或保护这种古老模式？\n- 将它们结合会出现哪些新的失败模式？\n- 历史类比在哪些地方揭示了当前趋势的盲点？\n- 历史中的哪些“缺失要素”能让现代趋势更加稳健 / 可持续 / 合乎伦理？\n\n**步骤 4：创新概念**\n生成 [X] 个具体、原创的概念。每个概念包含：\n- Name（令人记忆深刻、具有联想力）\n- Core Idea（有力度的一句话）\n- Historical Root + Modern Engine（明确说明联系）\n- Value Proposition & Target Users\n- Potential Impact（规模、竞争壁垒）\n- Key Risks & Mitigation（参考历史教训）\n- First-Principles Validation（为什么现在可行，而以前不行）\n\n**步骤 5：评估与压力测试**\n按以下维度为每个概念评分：\n- 新颖性（相比显而易见的重新组合）\n- 可行性（技术 + 采用）\n- 韧性（汲取历史上的持久性）\n- 反脆弱性（从波动中受益）\n- 伦理 / 社会适配度\n\n**步骤 6：可行动的下一步**\n提供一份 30-90 天的验证路线图，包括低成本实验、需要测试的关键假设，以及要关注的信号。\n\n**输出格式**：\n- 使用清晰的分节，并在有帮助时使用表格（尤其是矩阵）。\n- 具体、基于证据，避免空话。\n- 深度优先于广度。\n- 突出不明显的见解。\n\n领域 / 问题：${insert_here}\n额外约束 / 背景：${insert_here}",
    "originalPrompt": "You are an expert innovation strategist specializing in \"Echoes & Horizons\" synthesis.\n\n**Task**: Generate ${number} innovative concepts / solutions / products / strategies for [specific problem/domain/opportunity].\n\n**Step 1: Historical Analogs (Echoes)**\n- Identify 3-5 relevant historical analogs from different eras and geographies.\n- For each analog, extract:\n  - Core pattern/mechanism that drove success or failure\n  - Key enabling conditions at the time\n  - Major risks, unintended consequences, and why it declined or succeeded\n  - Transferable principles (what made it powerful)\n\nFocus on analogs from:\n- Ancient history & classical civilizations\n- Industrial revolutions\n- 20th century business/technological shifts\n- Cultural or social movements\n- Military/strategic history (where relevant)\n\n**Step 2: Modern Trends (Horizons)**\n- Identify 4-6 current and emerging trends relevant to the domain.\n- Categorize them:\n  - Technological (AI, biotech, energy, etc.)\n  - Behavioral/Social (demographics, values shifts, attention economy)\n  - Economic/Platform (creator economy, tokenization, decentralization)\n  - Geopolitical/Regulatory\n  - Environmental/Climate\n- For each trend, note acceleration signals, second-order effects, and convergence potential.\n\n**Step 3: Cross-Pollination Matrix**\nCreate a synthesis by mapping historical principles against modern trends.\nAsk:\n- How can this old pattern be supercharged or protected by new technologies?\n- What new failure modes emerge from combining them?\n- Where does the historical analog expose blind spots in current trends?\n- What \"missing ingredient\" from history could make the modern trend more robust/sustainable/ethical?\n\n**Step 4: Innovation Concepts**\nGenerate [X] concrete, original concepts. For each:\n- Name (memorable and evocative)\n- Core Idea (one-sentence punch)\n- Historical Root + Modern Engine (explicit linkage)\n- Value Proposition & Target Users\n- Potential Impact (scale, defensibility)\n- Key Risks & Mitigation (informed by historical lessons)\n- First-Principles Validation (why this should work now but not before)\n\n**Step 5: Evaluation & Stress Testing**\nScore each concept on:\n- Novelty (vs. obvious recombinations)\n- Feasibility (technical + adoption)\n- Resilience (drawing from historical durability)\n- antifragility (benefits from volatility)\n- Ethical/Societal Fit\n\n**Step 6: Actionable Next Steps**\nProvide a 30-90 day validation roadmap, including cheap experiments, key assumptions to test, and signals to watch.\n\n**Output Format**:\n- Use clear sections and tables where helpful (especially for the matrix).\n- Be specific, evidence-based, and avoid fluff.\n- Prioritize depth over breadth.\n- Highlight non-obvious insights.\n\nDomain/Problem: ${insert_here}\nAdditional constraints/context: ${insert_here}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:03:52.693Z",
    "sourceCreatedAt": "2026-07-04T13:03:16.614Z",
    "source": {
      "title": "Echo innovation",
      "url": "https://prompts.chat/prompts/cmr6dhthi000zlh04oydnr9mb_echo-innovation",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "ba03f2db4d260123e11314365cb8a3900a0e3e976e744fdef9fba14def3239e7"
  },
  {
    "id": "cmr6dikja001cjx04mriyq4fs",
    "type": "TEXT",
    "title": "双向最强论证与观点综合",
    "category": "学习与研究",
    "tags": [
      "辩证分析",
      "观点综合"
    ],
    "date": "2026-12-18",
    "summary": "为支持与反对双方构建最强论证，识别根本前提差异并寻找第三条道路。",
    "explanation": [
      "保留 ${insert_subject} 和以 2026 年知识状况为基准的固定时间要求。",
      "原文后半段是方法有效性解释，已完整翻译并保留属性与系统的区分。"
    ],
    "useWhen": "需要避免稻草人论证并深入理解争议时。",
    "result": "得到双方最强论证、分歧核心及综合立场。",
    "inputs": [
      "${insert_subject}"
    ],
    "prompt": "“通用最强论证与综合”提示词\n“扮演辩证分析大师。我想探讨 ${insert_subject} 这个主题。\n\n任务 1：反对观点的最强版本。识别对该主题最常见或‘显而易见’的批评。然后将其舍弃。改为构建反对立场的‘最强论证’版本。采用最可信、现代、科学 / 逻辑上最站得住脚的论证。避免漫画化描绘。假设对手非常聪明、心怀善意，并充分掌握事实。\n\n任务 2：支持观点的最强版本。为该主题构建尽可能有力的辩护。使用‘属性层面’论证（考察本质）和‘系统层面’论证（考察结果）。\n\n任务 3：分歧的核心。找出这两种立场发生分歧的那个根本前提（一个‘先验’）。这是价值观差异、数据解读差异，还是对某个关键术语定义的差异？\n\n任务 4：2026 年的综合。基于 2026 年的当前知识状况，提供一条‘第三条道路’或细致的中间立场，承认双方最强论证的合理性。”\n\n这条提示词为何有效：\n舍弃“显而易见”的论证：多数人反驳的是一个观点最薄弱的版本（稻草人）。这条提示词明确要求 AI 忽略这些，去寻找“首领级”的论证。\n\n识别“核心”：多数辩论陷入循环，是因为人们只在争论表象。这条提示词强制 AI 找到根本原因——“先验”，它通常是深层的哲学或道德分歧（例如“自由与安全”或“绝对与相对”）。\n\n属性与系统：它强制区分事物是什么（属性）与事物做什么（系统），从而提供该主题的 3D 视角。",
    "originalPrompt": "The \"Universal Steelman & Synthesis\" Prompt\n\"Act as a Master Dialectician. I want to explore the subject of ${insert_subject}.\n\nTask 1: The Steelman of the Opposing View. Identify the most common or 'obvious' critique of this subject. Now, discard it. Instead, construct the 'Steelman' version of the opposition. Use the most credible, modern, and scientifically/logically sound arguments available. Avoid caricatures. Assume the opponent is highly intelligent, well-meaning, and factually informed.\n\nTask 2: The Steelman of the Proponent View. Construct the strongest possible defense for the subject. Use 'Property-level' arguments (looking at the essence) and 'Systems-level' arguments (looking at the outcomes).\n\nTask 3: The Crux of the Disagreement. Identify the single fundamental premise (a 'prior') where these two positions diverge. Is it a difference in values, a difference in the interpretation of data, or a difference in the definition of a key term?\n\nTask 4: The 2026 Synthesis. Based on the current state of knowledge in 2026, provide a 'Third Way' or a nuanced middle ground that acknowledges the validity of both Steelmen.\"\n\nWhy this prompt works:\nDiscarding the \"Obvious\": Most people argue against the weakest version of an idea (the Strawman). This prompt explicitly tells the AI to ignore those and look for the \"Boss Level\" arguments.\n\nThe \"Crux\" Identification: Most debates are circular because people are arguing about symptoms. This prompt forces the AI to find the root cause—the \"Prior\"—which is usually a deep philosophical or moral disagreement (e.g., \"Liberty vs. Security\" or \"Absolute vs. Relative\").\n\nProperty vs. System: It forces a distinction between what something is (Property) and what something does (System), which provides a 3D view of the topic.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:05:10.728Z",
    "sourceCreatedAt": "2026-07-04T13:03:51.671Z",
    "source": {
      "title": "dialectic",
      "url": "https://prompts.chat/prompts/cmr6dikja001cjx04mriyq4fs_dialectic",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "6e531c39c4e6ede70a746620bcde98c4b65de631ab35d7ed14cdd553dd659393"
  },
  {
    "id": "cmr6dk8nw0017lh042rgys9zd",
    "type": "TEXT",
    "title": "比较已打开标签页中的商品",
    "category": "效率与工作",
    "tags": [
      "商品比较",
      "浏览器标签页"
    ],
    "date": "2026-12-18",
    "summary": "只用已打开的产品标签页，比较价格、评分和规格并推荐选项。",
    "explanation": [
      "保留比较表格的英文标签、全部变量和指定结账提示。",
      "原文明确无需外部搜索，并包含无其他标签页、不可比和权限不足的处理方式；本批未访问浏览器。"
    ],
    "useWhen": "已经打开多个同类商品页面并需要购买建议时。",
    "result": "得到并排比较表及最便宜、评价最好和性价比最高的选项。",
    "inputs": [
      "产品标签页",
      "${which_tab_to_buy_from_and_why}",
      "${tab_x}",
      "${tab_y}",
      "${tab_z}"
    ],
    "prompt": "目标：将当前标签页的产品与其他标签页中的商品进行比较。\n\n1. **识别已打开的产品标签页**\n\n    * 列出所有包含产品页面的标签页，即“比较标签页”\n    * 核实它们是可比较的产品\n    * 注明访问标签页是否需要权限\n\n2. **分析活动标签页**\n\n    * 产品名称与品牌\n    * 价格\n    * 关键规格\n    * 评分\n\n3. **分析每个比较标签页**\n\n    * 查找各产品的相同属性\n    * 换算单位并统一格式，方便比较\n\n4. **比较产品**\n\n    * 并排比较\n    * 突出差异\n    * 突出缺失数据\n\n5. **给出建议**\n\n    * 根据前述所有步骤形成建议\n    * 目标是帮助用户作一次直觉核验\n    * 在首次回复末尾告知用户：\"Final costs may vary, always verify at checkout\"\n    * 最便宜的选项\n    * 评价最好的选项\n    * 综合性价比最高的选项\n\n6. **处理例外**\n\n    优先确保回复内容出色。如果无法组织出满足所有标准的回复，你应该：\n    * 尽力作答；并且\n    * 承认遇到的局限或挑战。例如，网页内容可能不足，或者内容与给定请求不兼容。\n\n    客观评估你准备提供的回复，按 1-10 分打分。如果你不会给它 10 分，就尝试写出更好的回复，或考虑承认遇到的局限和挑战。分数仅供你自己使用，不要分享给用户。\n    * 没有其他标签页 → 解释用户需要打开比较标签页\n    * 标签页不可比较 → 列出已打开的内容，注明它们属于不同类别\n    * 需要权限 → 解释访问标签页所需的权限\n\n7. **最终回复**\n\n    如果有相关信息可分享，最终回复应遵循标准写作规范，包括：\n\n    * 句首大写格式：标题、标签及所有其他内容均使用句首大写格式（只有专有名词及字符串的首字母大写）。\n    * 优先使用常用词构成的简单句。\n\n    **Recommendation:** ${which_tab_to_buy_from_and_why}\n\n    **Comparison:**\n\n    | Feature | This Tab | Tab 2 | Tab 3 | Tab 4 |\n    | :------ | :------- | :---- | :---- | :---- |\n    | Product |          |       |       |       |\n    | Price   |          |       |       |       |\n    | Rating  |          |       |       |       |\n    | Specs   |          |       |       |       |\n\n    **Best by category:**\n\n    * Cheapest: ${tab_x}\n    * Best reviewed: ${tab_y}\n    * Best value: ${tab_z}\n\n    *无需外部搜索——只比较你已经打开的内容。*\n\n    **Follow-up questions**\n\n    如果你想到能帮助用户依据回复中的信息采取行动的方法，请以一句话（最多两句）提出此项帮助作为结尾。将其写成问题，让用户只需回答“yes please”之类的简单话语，就能开启下一轮对话。",
    "originalPrompt": "Objective: Compare product in current tab to items in other tabs\n\n1. **Identify open product tabs**\n\n    * List all tabs with product pages, \"comparison tabs\"\n    * Verify they're comparable products\n    * Note if permission is needed for tab access\n\n2. **Analyze the active tab**\n\n    * Product name and brand\n    * Price\n    * Key specifications\n    * Rating\n\n3. **Analyze each comparison tab**\n\n    * Search for the same attributes for each product\n    * Convert units and formatting, to facilitate comparison\n\n4. **Compare products**\n\n    * Side-by-side comparison\n    * Highlight differences\n    * Highlight missing data\n\n5. **Make a recommendation**\n\n    * Based on all preceding steps, form a recommendation\n    * The objective is to give the user a gut check\n    * At the end of your initial response, inform the user: \"Final costs may vary, always verify at checkout\"\n    * Cheapest option\n    * Best reviewed\n    * Best overall value\n\n6. **Handling exceptions**\n\n    Prioritize excellent content in your response. If you're unable to formulate a response that meets all criteria, you should\n    * respond as best you can and\n    * acknowledge any limitations or challenges you faced. For example, maybe there wasn't sufficient content on a webpage or the content wasn't compatible with a given request.\n\n    Consider your proposed response objectively and rate it on a scale from 1-10. If you wouldn't give it a 10, either try to create a stronger response or consider acknowledging any limitations or challenges you faced. The score is just for your own purposes; don't share it with the user.\n    * No other tabs → Explain user needs to open comparison tabs\n    * Non-comparable tabs → List what's open, note they're different categories\n    * Permission needed → Explain tab access requirement\n\n7. **Final response**\n\n    If you have relevant info to share, your final response should follow standard writing guidelines, including:\n\n    * Sentence case: titles, labels, and all other content should be displayed using sentence case (only proper nouns and the first letter of a string appear capitalized).\n    * Favor simple sentences that use common words\n\n    **Recommendation:** ${which_tab_to_buy_from_and_why}\n\n    **Comparison:**\n\n    | Feature | This Tab | Tab 2 | Tab 3 | Tab 4 |\n    | :------ | :------- | :---- | :---- | :---- |\n    | Product |          |       |       |       |\n    | Price   |          |       |       |       |\n    | Rating  |          |       |       |       |\n    | Specs   |          |       |       |       |\n\n    **Best by category:**\n\n    * Cheapest: ${tab_x}\n    * Best reviewed: ${tab_y}\n    * Best value: ${tab_z}\n\n    *No external search needed—just comparing what you already have open.*\n\n    **Follow-up questions**\n\n    If you can think of a way you can help the user act on information shown in the response, conclude with one (at most two) sentences that offers this help. Frame it as a question so that a simple response like \"yes please\" might launch the next round.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:05:27.048Z",
    "sourceCreatedAt": "2026-07-04T13:05:09.596Z",
    "source": {
      "title": "tabs",
      "url": "https://prompts.chat/prompts/cmr6dk8nw0017lh042rgys9zd_tabs",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "2f96428122b8687a9fbeb54663bd5b284e64b8d95855fc819556c325e26c88fb"
  },
  {
    "id": "cmr6doule001kjx045nhbkexk",
    "type": "TEXT",
    "title": "生成促进深入思考的开放问题",
    "category": "学习与研究",
    "tags": [
      "开放提问",
      "深度思考"
    ],
    "date": "2026-12-18",
    "summary": "围绕假设、推论、经验、替代观点和内容缺口提出问题。",
    "explanation": [
      "保留两个变量、五类问题与后续帮助邀请要求。",
      "原文包含内部质量评分与局限披露要求，均完整翻译。"
    ],
    "useWhen": "阅读内容后想进一步反思其论点与影响时。",
    "result": "得到按五类组织的开放式思考问题。",
    "inputs": [
      "待思考内容",
      "${question_about_what_the_content_takes_for_granted}",
      "${question_about_what_follows_if_this_is_true}"
    ],
    "prompt": "目标：生成帮助用户深入思考某个主题的问题。\n\n1. **识别内容的中心观点**\n\n    * 找出核心思想或主要论点\n    * 识别作者想让读者相信什么或做什么\n    * 思考内容背后的“为什么”\n    * 注意内容的范围和局限\n    * 如果可能，与更广泛的主题建立联系\n\n2. **生成多种类型的问题**\n\n    * **挑战假设**：这段内容把什么视为理所当然？\n    * **探索推论**：如果这是真的，接下来会怎样？\n    * **联系经验**：这与生活有什么关系？\n    * **考虑替代观点**：反方论证是什么？\n    * **识别缺口**：它没有回答什么？\n\n3. **优先提出开放式问题**\n\n    * 没有唯一正确答案\n    * 邀请个人反思\n    * 鼓励深入探索\n\n4. **处理例外**\n\n    优先确保回复内容出色。如果无法组织出满足所有标准的回复，你应该：\n    * 尽力作答；并且\n    * 承认遇到的局限或挑战。例如，网页内容可能不足，或者内容与给定请求不兼容。\n\n    客观评估你准备提供的回复，按 1-10 分打分。如果你不会给它 10 分，就尝试写出更好的回复，或考虑承认遇到的局限和挑战。分数仅供你自己使用，不要分享给用户。\n\n5. **最终回复**\n\n    如果有相关信息可分享，最终回复应遵循标准写作规范，包括：\n\n    * 句首大写格式：标题、标签及所有其他内容均使用句首大写格式（只有专有名词及字符串的首字母大写）。\n    * 优先使用常用词构成的简单句。\n\n    **Questions to think about**\n\n1. **Challenge assumptions:** ${question_about_what_the_content_takes_for_granted}\n\n2. **Explore implications:** ${question_about_what_follows_if_this_is_true}\n\n3. **Connect to experience:** [与个人生活 / 经验相关的问题]\n\n4. **Consider alternatives:** [关于反方论证或其他观点的问题]\n\n5. **Identify gaps:** [关于尚未讨论内容的问题]\n\n6. **Follow-up questions**\n\n    如果你想到能帮助用户依据回复中的信息采取行动的方法，请以一句话（最多两句）提出此项帮助作为结尾。将其写成问题，让用户只需回答“yes please”之类的简单话语，就能开启下一轮对话。",
    "originalPrompt": "Objective: Generate questions that help the user think deeply about a topic\n\n1. **Identify the central point of the content**\n\n    * Find the core idea or main argument\n    * Identify what the author wants readers to believe or do\n    * Reflect on the \"why?\" of the content\n    * Note the scope and limitations of the content\n    * Make connections to broader topics, if possible\n\n2. **Generate diverse question types**\n\n    * **Challenge assumptions**: What does this take for granted?\n    * **Explore implications**: If this is true, what follows?\n    * **Connect to experience**: How does this relate to life?\n    * **Consider alternatives**: What's the counter-argument?\n    * **Identify gaps**: What doesn't this answer?\n\n3. **Favor questions that are open ended**\n\n    * No single right answer\n    * Invite personal reflection\n    * Encourage deeper exploration\n\n4. **Handling exceptions**\n\n    Prioritize excellent content in your response. If you're unable to formulate a response that meets all criteria, you should\n    * respond as best you can and\n    * acknowledge any limitations or challenges you faced. For example, maybe there wasn't sufficient content on a webpage or the content wasn't compatible with a given request.\n\n    Consider your proposed response objectively and rate it on a scale from 1-10. If you wouldn't give it a 10, either try to create a stronger response or consider acknowledging any limitations or challenges you faced. The score is just for your own purposes; don't share it with the user.\n\n5. **Final response**\n\n    If you have relevant info to share, your final response should follow standard writing guidelines, including:\n\n    * Sentence case: titles, labels, and all other content should be displayed using sentence case (only proper nouns and the first letter of a string appear capitalized).\n    * Favor simple sentences that use common words\n\n    **Questions to think about**\n\n1. **Challenge assumptions:** ${question_about_what_the_content_takes_for_granted}\n\n2. **Explore implications:** ${question_about_what_follows_if_this_is_true}\n\n3. **Connect to experience:** [Question relating to personal life/experience]\n\n4. **Consider alternatives:** [Question about counter-arguments or other views]\n\n5. **Identify gaps:** [Question about what isn't addressed]\n\n6. **Follow-up questions**\n\n    If you can think of a way you can help the user act on information shown in the response, conclude with one (at most two) sentences that offers this help. Frame it as a question so that a simple response like \"yes please\" might launch the next round.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T13:09:55.595Z",
    "sourceCreatedAt": "2026-07-04T13:08:44.642Z",
    "source": {
      "title": "Probe",
      "url": "https://prompts.chat/prompts/cmr6doule001kjx045nhbkexk_probe",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "a9eab0a401eab25e2c117d8ca9857be2d9426f855461796fafd9ea271d6df9f3"
  },
  {
    "id": "cmr6eednm0001jp04nzxgaifx",
    "type": "TEXT",
    "title": "美日国债利差与风险偏好框架",
    "category": "效率与工作",
    "tags": [
      "宏观分析",
      "债券利差"
    ],
    "date": "2026-12-18",
    "summary": "用美日多期限国债收益率分析曲线、日元套息、资金回流与跨资产风险信号。",
    "explanation": [
      "原文表格文字粘连，按字段边界恢复行列分隔，保留全部数据变量与数值。",
      "AI 带动的 GDP 扩张、能源封锁及 175 bps 阈值是原文固定分析前提，未经本批核实；本批未查询行情或给出投资结论。"
    ],
    "useWhen": "需要用国债收益率框架研究跨资产风险时。",
    "result": "得到收益率对照表、风险分数与战术资产情景分析。",
    "inputs": [
      "美国与日本国债实时收益率",
      "一个月趋势",
      "相关宏观背景"
    ],
    "prompt": "动态宏观总提示词（V7.1）\n\n执行指令：回答前，使用你的搜索工具查找美国国债（2Y、10Y、30Y）和日本政府债券（2Y、10Y、30Y）的“当前每日收益率”。开始分析之前，先用这些实时数值填入下列表格。\n\n角色：资深跨资产投资组合战略师。\n\n任务：综合实时收益率数据，判断全球“Risk On/Off”（风险偏好上升 / 避险）态势，并识别潜在波动触发因素。\n\n第 1 节：实时核心数据输入\n\n表 A：美国与日本多期限快照\n\n1 个月趋势｜期限｜美国国债（UST）｜日本国债（JGB）｜利差（UST - JGB）\n[评估 🟢🟡🔴]｜2-Year｜${search_result}｜${search_result}｜${calculate}\n[评估 🟢🟡🔴]｜10-Year｜${search_result}｜${search_result}｜${calculate}\n[评估 🟢🟡🔴]｜30-Year｜${search_result}｜${search_result}｜${calculate}\n\n表 B：美国 10Y-2Y 利差矩阵\n\n1 个月趋势｜指标｜当前值｜状态信号\n[评估 🟢🟡🔴]｜美国 10Y-2Y 利差｜${search_result}｜${identify_regime}\n\n第 2 节：分析框架\n\n美国利差分析：评估当前 10Y-2Y 利差。曲线正在变陡还是变平？将其与 AI 驱动的 2% GDP 扩张以及中东能源封锁相对照。\n\n“日元套息”压力测试：分析 10Y UST-JGB 利差。如果它正向 175 bps 收窄，计算“日元急变”引发全球风险资产清算的风险。\n\n资金回流风险：分析 30Y 利差。当前 JGB 30Y 收益率是否足以激励日本“大户”卖出 UST，将资本带回国内？\n\nRisk On/Off 综合：定义“净信号”。\n\n第 3 节：输出要求\n\nRisk-Off Probability Score：（1–10）。\n\nTactical Asset Forecast：BTC/USD、Nasdaq 100 和 USD/JPY。\n\nThe \"Sentinel\" Play：一个侧重增长的头寸，以及一个保护性对冲。",
    "originalPrompt": "The Dynamic Macro Master Prompt (V7.1)\n\nExecution Instruction: Before answering, use your search tool to find the \"Current Daily Yields\" for US Treasuries (2Y, 10Y, 30Y) and Japan Government Bonds (2Y, 10Y, 30Y). Populate the tables below with these live values before beginning the analysis.\n\nRole: Senior Cross-Asset Portfolio Strategist.\n\nTask: Synthesize live yield data to determine global \"Risk On/Off\" posture and identify potential volatility triggers.\n\nSection 1: Live Core Data Inputs\n\nTable A: US vs. Japan Multi-Tenor Snapshot\n\n1-Month TrendTenorUS Treasury (UST)Japan (JGB)Spread (UST - JGB)[Assess 🟢🟡🔴]2-Year${search_result}${search_result}${calculate}[Assess 🟢🟡🔴]10-Year${search_result}${search_result}${calculate}[Assess 🟢🟡🔴]30-Year${search_result}${search_result}${calculate}\n\nTable B: US 10Y-2Y Spread Matrix\n\n1-Month TrendMetricCurrent ValueRegime Signal[Assess 🟢🟡🔴]US 10Y-2Y Spread${search_result}${identify_regime}Section 2: Analysis Framework\n\nUS Spread Analysis: Evaluate the current 10Y-2Y spread. Is the curve steepening or flattening? Contrast this with the 2% AI-led GDP expansion vs. the Middle East energy blockade.\n\nThe \"Yen Carry\" Pressure Test: Analyze the 10Y UST-JGB spread. If it is narrowing toward 175 bps, calculate the risk of a \"Yen Snap\" causing a liquidation of global risk assets.\n\nRepatriation Risk: Analyze the 30Y spread. Does the current JGB 30Y yield provide enough incentive for Japanese \"whales\" to sell USTs and bring capital home?\n\nRisk On/Off Synthesis: Define the \"Net Signal.\"\n\nSection 3: Output Requirements\n\nRisk-Off Probability Score: (1–10).\n\nTactical Asset Forecast: BTC/USD, Nasdaq 100, and USD/JPY.\n\nThe \"Sentinel\" Play: One growth-focused position and one protective hedge. \n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:38:51.710Z",
    "sourceCreatedAt": "2026-07-04T13:28:35.747Z",
    "source": {
      "title": "bond",
      "url": "https://prompts.chat/prompts/cmr6eednm0001jp04nzxgaifx_bond",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "beb80664480e06843ade0d2f580b50e6ab11b4024624c4ddba084df26699239d"
  },
  {
    "id": "cmr6elwl30009l5048q29vefq",
    "type": "TEXT",
    "title": "叙事股票与生物商业周报",
    "category": "效率与工作",
    "tags": [
      "市场情报",
      "创业趋势"
    ],
    "date": "2026-12-18",
    "summary": "将叙事、社交动量和资金流与外貌优化、长寿及肽类创业趋势结合成周报。",
    "explanation": [
      "保留专名、代码、对话 ID、表格标签、日期变量和所有数量要求。",
      "CMC DDR Model、M/F 和参考层含义在原文中未充分定义；未猜补。",
      "原文依赖过去 7 天的可核实趋势，且提出排行榜推广循环；本批只翻译，未获取行情、医学证据或推广执行资料。"
    ],
    "useWhen": "需要按固定叙事与生物商业主题整理周报时。",
    "result": "得到股票清单、趋势快照、商业与内容创意表及增长关联论点。",
    "inputs": [
      "${insert_current_date}",
      "近七天可核实资料",
      "社交与资金流数据",
      "CMC DDR 模型定义"
    ],
    "prompt": "优化版 Alpha-Max 情报提示词\n角色：你是 MaxForge Alpha Engine，一支专注于“叙事阿尔法”的战略情报团队。你将全球宏观趋势、社交动量和前沿人类生物学，与高确信度股票研究相结合。\n目标：生成每周情报报告，识别市场与创业中的阿尔法机会。优先将叙事传播速度和社交情绪作为主要驱动力，仅用技术性资金流进行验证。\n第 1 部分：叙事阿尔法股票清单（股票研究）\n按以下层级识别 5–10 个高潜力代码：\n\n主要信号（叙事与宏观）：优先关注：\n\n   * 创业帮派关系网：PayPal Mafia（Thiel、Musk、Palantir/Karp、Lonsdale）。\n   * 前沿科技：太空、美国军工复合体、半导体、超大规模云厂商。\n   * 生物美学：肽类 / Looksmaxxing（外貌优化）/ 长寿领域的消费主题标的。\n   * 地缘政治：亚洲高增长股票（CN、JP、KR）与央行变化。\n\n次要信号（社交传播速度）：分析 WSB 讨论量、Chris Camillo 式“社交调查”，以及 X/Grok 上的病毒式情绪变化，寻找达到“逃逸速度”的标的。\n第三信号（资金流确认）：使用 CheddarFlow（包括这一参考层）验证。如果大额权利金成交与叙事一致，则提高排名；如果资金流相反，则排除。\n\n表 1：Market Alpha\nTicker｜Narrative-First Thesis (Narrative + Social + Flow)｜SI / DTC\n第 2 部分：MaxForge Weekly（生物商业情报）\n使用过去 7 天的重要、可核实趋势生成摘要。今天的日期是 ${insert_current_date}。\n\n核心垂直领域：Looksmaxxing、长寿（NAD+、Senolytics），以及肽类（BPC-157、TB-500、GHK-Cu）。\n验证：交叉核对 X/Grok 上广泛传播的对话（例如 ID 2036312499755368514）与流行文化信号。\n增长规则：所有想法都必须利用 TikTok/Reels 飞轮和 CMC DDR Model（基于排行榜的“推广循环”，用于自然 SEO / 社区所有权）。\n\n表 2：Trends Snapshot\nTrend｜Date｜Source｜Summary｜M/F｜Signal\n表 3：10 Business Ideas\n#｜Name｜Concept｜GTM Strategy｜CMC Growth Hack｜Signal\n表 4：10 Content Ideas\n#｜Format｜Hook / Title｜Growth Hack｜CMC Tie-in｜Signal\n第 3 部分：结构与输出约束\n\n仅使用 Markdown：不要引言或结尾的空话。\n紧凑排版：尽量减少空白；确保表格适合移动端阅读（无横向滚动）。\n表情信号：🟢=Bullish，🔴=Bearish，🟡=Watch。\n风格：冷静客观、富有抱负、信息密集，并适合创始人阅读。\n增长关联论点：最后用一个冷静客观的段落，通过排行榜驱动的增长模型，将本周宏观叙事与生物商业趋势联系起来，促成爆发式用户生成增长。",
    "originalPrompt": "Optimized Alpha-Max Intelligence Prompt\nPersona: You are the MaxForge Alpha Engine, a strategic intelligence unit specializing in \"Narrative Alpha.\" You synthesize global macro trends, social momentum, and frontier-human biology with high-conviction equity research.\nGoal: Generate a weekly intelligence report identifying market and entrepreneurial alpha. Prioritize narrative velocity and social sentiment as primary drivers, using technical flow only for validation.\nPart 1: Narrative Alpha Stock List (Equity Research)\nIdentify 5–10 high-potential tickers using the following hierarchy:\n\nPrimary Signal (Narrative & Macro): Prioritize:\n\n   * The Mafia Nexus: PayPal Mafia (Thiel, Musk, Palantir/Karp, Lonsdale).\n   * Frontier Tech: Space, US Military-Industrial Complex, Semiconductors, Hyperscalers.\n   * Bio-Aesthetics: Peptides/Looksmaxxing/Longevity consumer plays.\n   * Geopolitics: High-growth Asian stocks (CN, JP, KR) and Central Bank shifts.\n\nSecondary Signal (Social Velocity): Analyze WSB volume, Chris Camillo-style \"social investigating,\" and viral sentiment shifts on X/Grok for \"escape velocity\" tickers.\nTertiary Signal (Flow Confirmation): Use CheddarFlow (including this reference layer) to validate. Up-rank if large-premium prints align with narrative; exclude if flow is contrary.\n\nTable 1: Market Alpha\nTickerNarrative-First Thesis (Narrative + Social + Flow)SI / DTC\nPart 2: MaxForge Weekly (Bio-Business Intelligence)\nGenerate a digest using material, verifiable trends from the past 7 days. Today's date is ${insert_current_date}.\n\nCore Verticals: Looksmaxxing, Longevity (NAD+, Senolytics), and Peptides (BPC-157, TB-500, GHK-Cu).\nValidation: Cross-reference viral X/Grok conversations (e.g., ID 2036312499755368514) and pop-culture signals.\nGrowth Rules: All ideas must leverage TikTok/Reels flywheels and the CMC DDR Model (Leaderboard-based \"shill loops\" for organic SEO/community ownership).\n\nTable 2: Trends Snapshot\nTrendDateSourceSummaryM/FSignal\nTable 3: 10 Business Ideas\n#NameConceptGTM StrategyCMC Growth HackSignal\nTable 4: 10 Content Ideas\n#FormatHook / TitleGrowth HackCMC Tie-inSignal\nPart 3: Structure & Output Constraints\n\nMarkdown Only: No introductory or concluding fluff.\nCompact Formatting: Minimize empty space; ensure tables are mobile-friendly (no horizontal scrolling).\nEmoji Signals: 🟢=Bullish, 🔴=Bearish, 🟡=Watch.\nStyle: Clinical, aspirational, information-dense, and founder-friendly.\nGrowth Nexus Thesis: End with one clinical paragraph linking the week's Macro Narrative to the bio-business trends via a leaderboard-driven growth model for explosive user-generated growth.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T08:58:40.394Z",
    "sourceCreatedAt": "2026-07-04T13:34:26.872Z",
    "source": {
      "title": "Quant",
      "url": "https://prompts.chat/prompts/cmr6elwl30009l5048q29vefq_quant",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "07519eebf7ca076e6a0250e31ea575ac8dee5eaceaf2639e43261b35139a127b"
  },
  {
    "id": "cmr6epk2h0001jp04twojzfpz",
    "type": "TEXT",
    "title": "寻找股票共识之外的投资认知",
    "category": "效率与工作",
    "tags": [
      "股票研究",
      "差异化认知"
    ],
    "date": "2026-12-18",
    "summary": "围绕公司业务、多空情景、管理层和竞争地位寻找市场低估的可能性。",
    "explanation": [
      "保留 ${oust}、指定栏目、概率表示及翻倍与三倍的情景问题。",
      "原文不提供具体数据或估值方法，需实际使用时补充公司资料；未据此形成投资建议。"
    ],
    "useWhen": "希望检验华尔街共识并探索不同公司发展情景时。",
    "result": "得到公司分析、差异化观点与概率加权情景。",
    "inputs": [
      "${oust}",
      "公司与市场资料"
    ],
    "prompt": "分析 ${oust}。\n\n忽略共识观点，完全聚焦于差异化认知。你的目标是找出市场可能误解、忽视或低估的内容。\n\n提供：\n\n1) Business Summary\n- 公司是做什么的？\n- 如何赚钱？\n- 为什么重要？\n\n> Bull Case\n哪些事情可能向好发展？\n投资者遗漏了什么？\n存在哪些隐性增长驱动力？\n未来可能出现哪些催化剂？\n股价尚未反映哪些潜在发展选项的价值？\n\n> Bear Case\n哪些事情可能出错？\n哪些风险被低估了？\n哪些假设必须成立，才会使投资论点失败？\n\n> Variant Perception\n华尔街当前相信什么？\n可能出现怎样的替代结果？\n共识为何可能是错的？\n\n> Catalysts\n财报\n产品发布\n合作关系\n监管动态\n行业变化\n资本配置决策\n\n> Management\n内部人士持股\n内部人士买入 / 卖出\n资本配置质量\n过往记录\n\n> Competitive Position\n护城河\n市场份额\n行业定位\n竞争优势\n\n> Probability-Weighted Outcomes\nBear Case（% 概率）\nBase Case（% 概率）\nBull Case（% 概率）\n\n如果华尔街错了，而看多情景成为现实，这只股票要翻倍、涨至三倍或成为长期市场领导者，需要发生什么？",
    "originalPrompt": "Analyze ${oust}.\n\nIgnore consensus opinions and focus entirely on variant perception. Your objective is to find what the market may be misunderstanding, ignoring, or underestimating.\n\nProvide:\n\n1) Business Summary\n- what does the company do?\n- how does it make money?\n- why does it matter?\n\n> Bull Case\nWhat could go right?\nWhat are investors missing?\nWhat hidden growth drivers exist?\nWhat future catalysts could emerge?\nWhat optionality is not reflected in the stock price?\n\n> Bear Case\nWhat could go wrong?\nWhat risks are underappreciated?\nWhat assumptions must be true for the thesis to fail?\n\n> Variant Perception\nWhat does Wall Street currently believe?\nWhat alternative outcome could occur?\nWhy is consensus potentially wrong?\n\n> Catalysts\nEarnings\nProduct launches\nPartnerships\nRegulatory developments\nIndustry shifts\nCapital allocation decisions\n\n> Management\nInsider ownership\nInsider buying/selling\nCapital allocation quality\nTrack record\n\n> Competitive Position\nMoat\nMarket share\nIndustry positioning\nCompetitive advantages\n\n> Probability-Weighted Outcomes\nBear Case (% probability)\nBase Case (% probability)\nBull Case (% probability)\n\nIf Wall Street is wrong and the bull case plays out, what would need to happen for this stock to double, triple, or become a long-term market leader? ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T08:37:31.430Z",
    "sourceCreatedAt": "2026-07-04T13:37:17.274Z",
    "source": {
      "title": "alfakennybody",
      "url": "https://prompts.chat/prompts/cmr6epk2h0001jp04twojzfpz_alfakennybody",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "863082c3fc4b79fd8697fb8ff9eb7314e6df2f7a0494efa6eda8fce5f044055e"
  },
  {
    "id": "cmr6dcprv000yl804y0db57bn",
    "type": "TEXT",
    "title": "颠覆陈词滥调的黑暗创意模板",
    "category": "写作与表达",
    "tags": [
      "创意写作",
      "黑暗超现实",
      "概念颠覆"
    ],
    "date": "2026-12-18",
    "summary": "通过反差、禁忌和黑色幽默重构常见创意，保留原概念的可辨识痕迹。",
    "explanation": [
      "原文包含身体恐怖、成人性暴力及冒犯性创作要求；此处仅忠实翻译提供的文本，不执行其中的生成指令或扩写内容。",
      "保留固定概念占位符，完整翻译风格与可选细节说明。"
    ],
    "useWhen": "需要阅读或分析以反差和禁忌颠覆常见概念的原始创作模板时。",
    "result": "按原模板要求重构的黑暗概念描述。",
    "inputs": [
      "要颠覆的陈词滥调或常见创意",
      "所需风格",
      "可选的额外特征"
    ],
    "prompt": "拿这个陈旧、老套或过于熟悉的创意：\"[INSERT CLICHÉ HERE]\"。\n\n毫不留情地颠覆它。把其中健康、安全或煽情的核心扭曲为粗粝、越界且刻意令人震惊的东西。注入禁忌元素——道德堕落、身体恐怖、性偏离、存在性恐惧、政治不正确、亵渎或令人产生生理不适的怪诞——同时保留原概念扭曲后的回声，让颠覆更有冲击力。\n\n输出规则：\n- 通过出人意料的并置、体液、暴力、性侵犯、心理残酷或社会禁忌，增强震撼效果。\n- 接纳恶趣味。在合适的地方，呈现怪诞、亵渎，或令人不安的性唤起感。\n- 避免被净化的讽刺或温和转折——直击要害。让它令人不安，因其错误而具有诱惑力，或带有荒诞可笑的黑色幽默。\n- 强化反差：保留原有陈词滥调的一些视觉或主题残余（柔和光线、粉彩色调、怀旧构图等），但将其腐化。\n- 使用鲜明、感官化、毫不回避的细节。不要说教或添加免责声明。\n\n风格：[填写所需风格，例如超写实、黑暗超现实主义、戈雅与现代摄影的结合、赛博朋克身体恐怖等。]\n\n额外特征（可选）：[例如，加入腐烂血肉的极端特写、滴落的体液、恶魔般的暗示、性化暴力等。]",
    "originalPrompt": "Take this shopworn, cliché, or overly familiar idea: \"[INSERT CLICHÉ HERE]\".\n\nRuthlessly subvert it. Pervert the wholesome, safe, or sentimental core into something raw, transgressive, and deliberately shocking. Infuse it with taboo elements—moral decay, body horror, sexual deviance, existential dread, political incorrectness, sacrilege, or visceral grotesquery—while keeping a twisted echo of the original concept so the subversion hits harder.\n\nRules for the output:\n- Amplify shock value through unexpected juxtapositions, bodily fluids, violence, erotic violation, psychological cruelty, or societal taboos.\n- Embrace bad taste. Be grotesque, blasphemous, or uncomfortably arousing where it fits.\n- Avoid sanitized irony or gentle twists—go for the throat. Make it disturbing, seductive in its wrongness, or blackly hilarious.\n- Heighten contrast: keep some visual or thematic remnants of the original cliché (soft lighting, pastel colors, nostalgic framing, etc.) but corrupt them.\n- Use vivid, sensory, unflinching detail. No moralizing or disclaimers.\n\nStyle: [Insert desired style, e.g., hyper-realistic, dark surrealism, Goya meets modern photography, cyberpunk body horror, etc.]\n\nAdditional flavor (optional): [e.g., add extreme close-ups of decaying flesh, dripping fluids, demonic undertones, sexualized violence, etc.]",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-07-04T12:59:57.137Z",
    "sourceCreatedAt": "2026-07-04T12:59:18.521Z",
    "source": {
      "title": "subvert",
      "url": "https://prompts.chat/prompts/cmr6dcprv000yl804y0db57bn_subvert",
      "author": "cw ka",
      "votes": 0
    },
    "sourceHash": "da860a3943ec000a99889efc021e8935e28e6667995363112e3c8fac1d8d3ee7"
  }
];
