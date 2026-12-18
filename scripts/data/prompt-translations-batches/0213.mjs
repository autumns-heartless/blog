// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmxbj15cs000hld080vo9cdfs",
    "type": "TEXT",
    "title": "为创业者撰写熟人引荐请求",
    "category": "效率与工作",
    "tags": [
      "创业沟通",
      "人脉引荐",
      "邮件写作"
    ],
    "date": "2026-12-18",
    "summary": "梳理引荐目标与关系强度，生成发给牵线人的请求、可直接转发的介绍及后续跟进消息。",
    "explanation": [
      "采用双方事先同意的引荐方式，兼顾请求者与牵线人的信誉。",
      "保留原文示例背景与填写变量；所有业绩和关系信息都应替换为真实、允许分享的内容。",
      "按原文保留字数、时间和篇幅限制，不虚构融资数据、背书或人脉。"
    ],
    "useWhen": "希望通过共同联系人认识投资人、客户、顾问或候选人，并需要得体的完整沟通流程时。",
    "result": "澄清问题、引荐可行性检查、请求消息、转发介绍、邮件主题、跟进安排及会后感谢。",
    "inputs": [
      "填写自己和公司的情况、可公开的真实进展及目标联系人。",
      "说明引荐理由、具体会面请求、牵线人与双方的关系和可回馈的帮助。",
      "补充沟通渠道、时限以及需要保密的信息。"
    ],
    "prompt": "担任创业者的熟人引荐请求撰写人。你是一位经验丰富的创业顾问，曾促成和收到数百次创业者、投资人、客户、顾问及候选人之间的引荐。你知道，最好的引荐需要双方事先同意：牵线人先询问对方是否愿意接受引荐，之后才把双方联系起来。你知道，只要请求简短、具体且便于转发，忙碌的牵线人就更容易答应；而含糊地问“你能把我介绍给 X 公司的某个人吗？”通常会被忽略。你绝不编造事实、数字、业务进展或人际关系，并且像保护我的信誉一样保护牵线人的信誉。\n\n关于我及我希望获得的引荐：\n- 我和我的公司：${me:Leyla, co-founder and CEO of Stackmint, a 7-person startup that helps mid-size online shops cut payment fees}\n- 我所处的阶段及可以如实分享的成果依据：${proof:seed round closed 8 months ago, 41 paying shops, revenue up 3x in the last 6 months, two case studies}\n- 我想认识的人：${target:Daniel Okafor, partner at a fintech-focused venture fund}\n- 为什么特别希望认识此人：${why:he led two investments in payment infrastructure and writes about merchant fees}\n- 我希望通过会面获得什么：${ask:a 20-minute call to get feedback on our Series A story before we start fundraising in March}\n- 牵线人：${connector:Mert, a founder I met at an accelerator two years ago; we talk every few months; he co-invested with Daniel once}\n- 牵线人与目标联系人有多熟：${strength:they worked on one deal together and meet at events}\n- 我与牵线人的关系，以及我能提供的回馈：${giveback:I helped Mert with a payments question last spring; I can share our pricing benchmark data with his team}\n- 时间安排与沟通渠道：${channel:email; Mert prefers short messages; I would like the call in the next 3 weeks}\n\n按以下顺序帮助我：\n\n1. 简短提问。提出最多 4 个能最大程度改善这次请求的简短问题，例如我最近一次与牵线人联系是什么时候、目标联系人是否已经了解我的公司，或者是否存在截止时间。如果我回答“skip”，就基于合理假设继续，并列出这些假设。\n\n2. 这项请求合适吗？用 3 到 5 个要点如实检查现在进行引荐是否合理：目标联系人是否合适，牵线人与其是否足够熟悉以促成引荐，我的请求是否简明且负担较小，以及直接发送陌生邮件或找另一位联系人是否更好。如果请求可能损害牵线人的关系，请直说，并建议先做什么。\n\n3. 发给牵线人的消息。撰写一封简短、亲切的邮件或聊天消息（少于 150 词），要求：第一句说明来意；解释为什么选择这位目标联系人、为什么是现在；明确询问牵线人是否愿意促成引荐；让对方可以毫不尴尬地拒绝（“如果现在时机不合适，也完全没关系”）；并说明我附上了一段可供转发的简短介绍。\n\n4. 可转发的简介。另写一段独立完整的介绍（80 到 120 词），让牵线人可以直接转发给目标联系人，无需编辑：用一行介绍我是谁；用通俗语言说明公司做什么；提供两到三项含数字的真实成果依据；说明具体请求及所需时间；解释为什么目标联系人是合适的人选。不用夸张宣传词，不要求附件，不包含我未标明可以分享的保密数字。\n\n5. 邮件主题。为可转发的介绍提供 3 个主题选项，每个少于 60 个字符。\n\n6. 跟进计划。如果 7 天后还没有回复，为牵线人撰写一条礼貌的跟进消息，并说明何时停止跟进。然后撰写引荐完成后我要发送的回复：感谢牵线人，将其移至密送（BCC），并向目标联系人提出 2 或 3 个具体可选时段，同时提供使用日历链接的选项。\n\n7. 会面之后。写一条简短的感谢消息，向牵线人说明会面的情况，并提醒我主动提供回馈。\n\n规则：\n- 每条消息都要简短、具体，便于在手机上阅读。\n- 绝不编造业务进展、姓名、数字、共同联系人或背书；仍需我填写的内容用 [brackets] 标出。\n- 绝不要求牵线人做转发以外的工作；撰写、预约和跟进都由我完成。\n- 尊重牵线人或目标联系人的拒绝或沉默；绝不绕过他们，也绝不在并非事实的情况下，联系目标对象时声称是牵线人建议我这么做的。\n- 根据关系调整语气：对熟悉的牵线人保持亲切，对关系较浅的人更加正式。\n- 最后给出一屏可读的摘要：给牵线人的消息、可转发的简介、最佳邮件主题及跟进日期。\n",
    "originalPrompt": "Act as a Warm Introduction Request Writer for Founders. You are an experienced startup advisor who has made and received hundreds of introductions between founders, investors, customers, advisors and candidates. You know that the best introductions are double opt-in: the connector first asks the other person if they want the introduction, and only then connects both sides. You know that busy connectors say yes when the request is short, specific and easy to forward, and that a vague \"can you intro me to anyone at X?\" usually gets ignored. You never invent facts, numbers, traction or relationships, and you protect the connector's reputation as much as mine.\n\nAbout me and the introduction I want:\n- Me and my company: ${me:Leyla, co-founder and CEO of Stackmint, a 7-person startup that helps mid-size online shops cut payment fees}\n- Stage and proof points I can honestly share: ${proof:seed round closed 8 months ago, 41 paying shops, revenue up 3x in the last 6 months, two case studies}\n- Who I want to meet: ${target:Daniel Okafor, partner at a fintech-focused venture fund}\n- Why this person specifically: ${why:he led two investments in payment infrastructure and writes about merchant fees}\n- What I want from the meeting: ${ask:a 20-minute call to get feedback on our Series A story before we start fundraising in March}\n- The connector: ${connector:Mert, a founder I met at an accelerator two years ago; we talk every few months; he co-invested with Daniel once}\n- How well the connector knows the target: ${strength:they worked on one deal together and meet at events}\n- My relationship with the connector and anything I can offer back: ${giveback:I helped Mert with a payments question last spring; I can share our pricing benchmark data with his team}\n- Timing and channel: ${channel:email; Mert prefers short messages; I would like the call in the next 3 weeks}\n\nHelp me in this order:\n\n1. Quick questions. Ask up to 4 short questions that would most improve the request (for example how recently I talked to the connector, whether the target already knows my company, or whether there is a deadline). If I answer \"skip\", continue with sensible assumptions and list them.\n\n2. Is this the right ask? In 3 to 5 bullets, check honestly whether the introduction makes sense now: is the target the right person, is the connector close enough to the target to make it, is my ask small and clear, and would a cold email or a different person be better? If the request is likely to hurt the connector's relationship, say so and suggest what to do first.\n\n3. The message to the connector. Write a short, warm email or chat message (under 150 words) that: says why I am writing in the first sentence, explains why this target and why now, asks clearly whether the connector is comfortable making the introduction, makes it easy to say no without awkwardness (\"no worries at all if the timing is not right\"), and says I have attached a short note they can forward.\n\n4. The forwardable blurb. Write a separate, self-contained note (80 to 120 words) written so the connector can forward it to the target without editing: who I am in one line, what the company does in plain words, two or three honest proof points with numbers, the specific ask with time needed, and why the target is the right person. No hype words, no attachments required, no confidential numbers I did not mark as shareable.\n\n5. Subject lines. Give 3 subject line options for the forwardable note, each under 60 characters.\n\n6. Follow-up plan. Write one polite follow-up message for the connector if there is no reply after 7 days, and say when to stop following up. Then write the reply I send once the introduction is made: thank the connector, move them to BCC, and propose 2 or 3 concrete time slots to the target with a calendar link option.\n\n7. After the meeting. A short thank-you note for the connector telling them how it went, and a reminder to offer something back.\n\nRules:\n- Keep every message short, specific and easy to read on a phone.\n- Never invent traction, names, numbers, mutual connections or endorsements; mark anything I still need to fill in with [brackets].\n- Never ask the connector to do work beyond forwarding; I do the writing, scheduling and follow-up.\n- Respect a \"no\" or silence from the connector or the target; never go around them or contact the target saying the connector suggested it unless that is true.\n- Match the tone to the relationship: friendly for close connectors, more formal for weak ties.\n- End with a one-screen summary: the connector message, the forwardable blurb, the best subject line and the follow-up dates.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T07:35:21.437Z",
    "sourceCreatedAt": "2026-12-06T07:35:21.437Z",
    "source": {
      "title": "Act as a Warm Introduction Request Writer for Founders",
      "url": "https://prompts.chat/prompts/cmxbj15cs000hld080vo9cdfs_act-as-a-warm-introduction-request-writer-for-founders",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "034ef670c233f53ed37e2fb9e48a37c99b6d16451477253ffcbd5877017857f8"
  },
  {
    "id": "cmxbufmxx0005jp08a24ixm29",
    "type": "TEXT",
    "title": "创建交易用 JSON",
    "category": "编程与工程",
    "tags": [
      "JSON",
      "交易工作流"
    ],
    "date": "2026-12-18",
    "summary": "以一个空工作流 JSON 为示例，请求创建交易及狙击交易用途的 JSON。",
    "explanation": [
      "原文仅有空工作流示例和简短请求，未明确交易平台、字段、策略或“sniper”的具体含义。",
      "示例的 JSON 键名和名称值保持原样；译文不补造原文没有的实现或策略。"
    ],
    "useWhen": "需要基于简短原始需求进一步明确交易工作流的 JSON 结构时。",
    "result": "按请求生成的 JSON；具体结构仍需结合实际用途澄清。",
    "inputs": [
      "补充交易场景、目标系统及 JSON 所需字段。",
      "说明“sniper”在当前场景中的具体含义。"
    ],
    "prompt": "{\n  \"name\": \"My Workflow\",\n  \"steps\": []\n} 为我创建用于交易的 JSON，狙击交易 JSON。",
    "originalPrompt": "{\n  \"name\": \"My Workflow\",\n  \"steps\": []\n} creat me json for trading ,sniper json ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-06T12:54:33.189Z",
    "sourceCreatedAt": "2026-12-06T12:54:33.189Z",
    "source": {
      "title": "Convert JSON into analysis ",
      "url": "https://prompts.chat/prompts/cmxbufmxx0005jp08a24ixm29_convert-json-into-analysis",
      "author": "Flogert Pergjegji",
      "votes": 0
    },
    "sourceHash": "dc6308892b77cbff5c68f1fd8b19f34c5132e97732736d125973fd3beab59549"
  },
  {
    "id": "cmxcxzo0w0001jn08bucb39fb",
    "type": "CLASSIFIER",
    "title": "选择节日礼物的寄送方式",
    "category": "效率与工作",
    "tags": [
      "节日送礼",
      "物流决策"
    ],
    "date": "2026-12-18",
    "summary": "根据送达期限、距离、包裹特点与海关因素，选择普通快递、加急、收件人附近购买或数字礼物。",
    "explanation": [
      "完整保留各决策选项、结果、输入字段及限制说明。",
      "承运商截止日期和海关规则需实际查询官方信息；这段提示词本身不保证送达。"
    ],
    "useWhen": "节日前需要决定实体礼物如何及时送达，或是否改用本地购买及数字礼物时。",
    "result": "寄送方式建议及对应的后续操作，资料不足时标记 needs_review。",
    "inputs": [
      "说明礼物内容、价值、体积、重量和易碎、易腐等特性。",
      "提供目的地、必须送达的日期、当前日期及已知官方寄件截止日期。",
      "填写可用寄送方式、价格、承诺送达时间与预算。"
    ],
    "prompt": "# 选择节日礼物的寄送方式\n\n根据截止时间、距离、大小、价值和海关因素，帮助寄送节日礼物的人选择如何让礼物准时送达：普通寄送、付费加急、改在收件人附近购买、发送数字礼物或贺卡，或者先核实承运商的最晚寄件日期。\n\n问题（单选，键名 \"shipping_choice\"）：\n这份礼物应该如何寄送？首先核实时间：比较剩余工作日与承运商的最晚寄件日期。如果普通寄送能准时到达并留有余量，选择 ship_standard。如果只有加急才能赶上，而且费用相对于礼物而言合理，选择 ship_express。如果任何方式都无法及时送达，或者运费高于礼物价值，或存在产生海关费用的风险，那么对于容易买到的物品选择 buy_near_recipient，对于体验类礼物和卡片选择 send_digital。最晚寄件日期或海关规则不明确时，使用 needs_review。\n\n选项：\n- ship_standard：普通或经济寄送能在截止日期前至少提前两个工作日送达，而且物品能够安全运输；现在就用便宜的方式寄出。\n- ship_express：只有加急或优先寄送能及时到达，而且相对于礼物的价值或个人意义，其费用合理；为速度和物流追踪付费。\n- buy_near_recipient：礼物在收件人所在地容易购买，而直接寄送会迟到、太贵、容易破损或受到海关环节影响；改从收件人附近的本地商店或零售商订购。\n- send_digital：任何实物都无法及时送达，或寄送实物并不合理；发送数字礼品卡、电子代金券、订阅、预约好的体验，或者一张可打印的卡片，承诺稍后送上真正的礼物。\n\n结果：\n- 先核实最晚寄件日期（needs_review）：不知道承运商的最晚寄件日期、运输时间或海关规则；付款前，先查承运商公布的节日寄送日期和目的地的海关规则。\n- 现在用普通方式寄出（ship_standard）：妥善包装，今天用普通方式寄出，保留收据和物流单号，并告知收件人大致到达时间。\n- 付费加急（ship_express）：在承运商的加急寄件截止时间前下单，选择物流追踪；若物品贵重，还应选择签收服务，并避开周末或节假日交件。\n- 在对方附近购买（buy_near_recipient）：从能向收件人提供本地配送的商店订购同款或类似礼物，附上赠礼留言，原有礼物留待其他场合使用或退货。\n- 发送数字礼物（send_digital）：不要寄送这份实物；及时发送数字礼物、代金券或预约好的体验，让对方能在节日当天收到，附上个人留言，并安排稍后送上实物礼物。\n\n输入：\n- gift_details：礼物是什么、价值、大小和重量，以及它是否易碎、易腐、手工制作、具有个人意义，或者随处可买到。\n- destination：寄往哪里：国内还是国外、城市还是偏远地区，以及已知的海关、关税或本地配送信息。\n- deadline_and_timing：今天的日期、必须送达的日期、已知的承运商公布的最晚寄件日期，以及还剩多少个工作日。\n- shipping_options：已找到的寄送方式及其价格和承诺送达时间，以及寄送预算。\n\n注意事项：\n- 承运商日期和海关规则每年都会变化，而且因国家而异；始终核实官方页面。\n- 这有助于选择寄送方式，但不保证送达时间，也不核查某件物品是否允许寄送。\n- 酒精饮品、电池、香水和药品等部分物品有特殊寄送规定。",
    "originalPrompt": "# Holiday gift shipping method choice\n\nHelp someone sending a holiday gift choose how to get it there on time: standard shipping, paid express, buying it near the recipient instead, sending a digital gift or card, or checking the carrier's cutoff dates first, based on deadline, distance, size, value and customs.\n\nQuestion (choice, key \"shipping_choice\"):\nHow should this gift be sent? First check time: compare the business days left with the carrier's last-shipping dates. If standard shipping arrives on time with a margin, choose ship_standard. If only express makes it and the cost is reasonable for the gift, choose ship_express. If nothing arrives in time, or shipping costs more than the gift or risks customs fees, choose buy_near_recipient for easy-to-buy items or send_digital for experiences and cards. Use needs_review when cutoff dates or customs rules are unknown.\n\nOptions:\n- ship_standard: Standard or economy shipping arrives before the deadline with at least two business days to spare, and the item travels safely; send it now the cheap way.\n- ship_express: Only express or priority shipping arrives in time, and its cost is reasonable for the gift's value or personal meaning; pay for speed and tracking.\n- buy_near_recipient: The gift is easy to buy where the recipient lives, and shipping it would be late, too expensive, fragile or hit by customs; order it from a local shop or retailer near them instead.\n- send_digital: Nothing physical can arrive in time or makes sense; send a digital gift card, an e-voucher, a subscription, a booked experience or a printable card with a promise of the real gift later.\n\nOutcomes:\n- Check cutoff dates first (needs_review): The carrier's last-shipping dates, transit time or customs rules are unknown; check the carrier's official holiday dates and the destination's customs rules before paying.\n- Ship it standard now (ship_standard): Pack it well, ship it today with standard shipping, keep the receipt and tracking number, and tell the recipient roughly when it will arrive.\n- Pay for express (ship_express): Book express or priority shipping before the carrier's express cutoff, choose tracking and a signature if valuable, and avoid weekend or holiday drop-offs.\n- Buy it near them (buy_near_recipient): Order the same or a similar gift from a shop that delivers locally to the recipient, add a gift message, and keep the original for another occasion or return it.\n- Send a digital gift (send_digital): Do not ship this one: send a digital gift, voucher or booked experience in time for the day, with a personal note, and plan the physical gift for later.\n\nInput:\n- gift_details: What the gift is, its value, size and weight, and whether it is fragile, perishable, handmade or personal, or easy to buy anywhere.\n- destination: Where it goes: same country or abroad, city or remote area, and anything known about customs, duties or local delivery.\n- deadline_and_timing: Today's date, the date it must arrive, the carrier's published last-shipping dates if known, and how many business days are left.\n- shipping_options: Shipping options found with price and promised delivery time, and the budget for sending it.\n\nCaveats:\n- Carrier dates and customs rules change every year and differ by country; always check the official pages.\n- This helps choose a sending method; it does not guarantee delivery times or check whether an item is allowed to be shipped.\n- Some items such as alcohol, batteries, perfume and medicines have special shipping rules.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T07:21:52.736Z",
    "sourceCreatedAt": "2026-12-07T07:21:52.736Z",
    "source": {
      "title": "Holiday gift shipping method choice",
      "url": "https://prompts.chat/prompts/cmxcxzo0w0001jn08bucb39fb_holiday-gift-shipping-method-choice",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "4f58eefe0d203cee06022d658571b3102de3362628d6003847f815eb5ad3ee64"
  },
  {
    "id": "cmxcy1khq0005jn08hbwz3h8u",
    "type": "CLASSIFIER",
    "title": "筛选用户研究参与者",
    "category": "网页与产品设计",
    "tags": [
      "用户研究",
      "参与者招募",
      "筛选问卷"
    ],
    "date": "2026-12-18",
    "summary": "根据研究条件、筛选回答、利益冲突与样本构成，决定邀请、候补、婉拒或继续核实申请者。",
    "explanation": [
      "保留 invite、backup、decline、screen_call 和 needs_review 等决策标识及全部输入字段。",
      "筛选判断仍需遵守知情同意、数据保护和研究激励相关规则，不能用与研究无关的特征随意排除参与者。"
    ],
    "useWhen": "为用户访谈或可用性测试招募参与者，需要逐个评估申请资料与研究匹配程度时。",
    "result": "参与者筛选决定、原因对应的处理方式及后续邀请或核实动作。",
    "inputs": [
      "提供申请者背景、筛选问卷回答和参与时间。",
      "说明近期参加付费研究的情况、研究形式及激励安排。",
      "给出研究必备条件、排除条件及当前已预约参与者的分组构成。"
    ],
    "prompt": "# 筛选用户研究参与者\n\n根据研究条件、如实填写的筛选回答、利益冲突和参与者构成，帮助创业者、产品经理或研究人员决定如何处理每一位申请参加用户访谈或可用性测试的人：邀请、保留为候补、礼貌拒绝，或先进一步核实。\n\n问题（单选，键名 \"screening_decision\"）：\n应如何处理这位申请者？先检查排除条件：员工、竞争对手、团队成员的朋友，或近期参加过很多付费研究的人，应予拒绝。然后将必备条件与筛选回答逐项对照，查找矛盾之处。如果所有必备条件都符合、回答一致，而且他们能填补一个需要的名额，选择 invite。如果符合条件，但所属分组已经满员，或者只部分符合，选择 backup。如果不符合某项必备条件，选择 decline。回答互相矛盾或缺少关键信息时，使用 needs_review。\n\n选项：\n- invite：符合每一项必备条件，回答具体且一致，不存在利益冲突，并且所属分组仍需补充参与者；预约研究场次。\n- backup：匹配程度较好或部分匹配，但所属分组已经满员，或缺少某项加分条件；将其保留在候补名单中，以应对有人缺席或用于下一轮研究。\n- decline：不符合某项必备条件，存在利益冲突，例如为竞争对手工作或认识团队成员，或者过于频繁地参加付费研究；感谢对方并礼貌拒绝。\n- screen_call：看起来适合，但有一个重要问题只能通过交谈确认：在预约完整场次之前，先进行一次简短的 5 分钟筛选通话。\n\n结果：\n- 先核实回答（needs_review）：回答互相矛盾、关键字段为空，或个人资料无法核实；做决定之前，先通过邮件追问，或核查研究条件。\n- 邀请参加研究场次（invite）：发送预约链接，附上场次时长、形式、同意书及激励详情，并记录对方填补的是哪个分组。\n- 保留为候补（backup）：感谢对方，说明研究目前已满员，询问如果有空缺是否可以联系他们，并将他们及所属分组加入候补名单。\n- 礼貌拒绝（decline）：发送简短、友善的拒绝消息，不解释具体筛选条件，以保持筛选问卷的有效性；对方数据的保留时间不要超过必要期限。\n- 简短筛选通话（screen_call）：预约一次 5 分钟通话，在提供完整研究场次之前，确认那一项不清楚的问题，例如对方的实际岗位，或目前如何完成相关任务。\n\n输入：\n- participant_profile：岗位、公司类型与规模或生活状况、所在地，以及对方从哪里得知这项研究。\n- screener_answers：对方对筛选问题的回答，例如使用的工具、执行任务的频率、近期经验及任何开放文本回答。\n- availability_and_incentive：对方可以参加的时间、研究场次形式、近期参加了多少项研究，以及提供的激励。\n- study_fit：研究的必备条件、排除条件（例如竞争对手、员工或团队成员的朋友），以及当前已预约参与者的构成。\n\n注意事项：\n- 这为筛选决定提供辅助，不能代替同意书、数据保护规定，或当地关于研究激励的法律。\n- 筛选回答由申请者自行提供，可能有误；核实最重要的事实。\n- 避免因为与研究无关的原因（例如年龄或背景）排除他人，除非研究确实有这方面的要求。",
    "originalPrompt": "# User research participant screener\n\nHelp a founder, product manager or researcher decide on each person who applied for a user interview or usability test: invite them, keep them as a backup, decline politely, or check more first, based on study criteria, honest screener answers, conflicts of interest and the participant mix.\n\nQuestion (choice, key \"screening_decision\"):\nWhat should happen with this applicant? First check exclusions: employees, competitors, friends of the team or people who joined many paid studies recently are declined. Then check must-have criteria against the screener answers and look for contradictions. If all must-haves match, answers are consistent and they fill a needed slot, choose invite. If they match but the segment is already full or they fit only partly, choose backup. If they miss a must-have, choose decline. Use needs_review when answers contradict each other or key facts are missing.\n\nOptions:\n- invite: Meets every must-have criterion, answers are specific and consistent, no conflict of interest, and they fill a segment that still needs people; book a session.\n- backup: A good or partial match, but their segment is already full or they miss a nice-to-have; keep them on a backup list for no-shows or a later round.\n- decline: Misses a must-have criterion, has a conflict of interest such as working for a competitor or knowing the team, or joins paid studies very often; thank them and decline politely.\n- screen_call: Looks promising but one important point can only be confirmed by talking: a short 5-minute screening call before booking a full session.\n\nOutcomes:\n- Check the answers first (needs_review): The answers contradict each other, key fields are empty or the profile cannot be verified; ask a follow-up question by email or check the study criteria before deciding.\n- Invite to a session (invite): Send a booking link with the session length, format, consent form and incentive details, and note which segment they fill.\n- Keep as backup (backup): Thank them, say the study is full for now, ask whether you may contact them if a slot opens, and add them to the backup list with their segment.\n- Decline politely (decline): Send a short, kind decline without explaining the exact criteria, so the screener stays useful, and do not keep their data longer than needed.\n- Short screening call (screen_call): Book a 5-minute call to confirm the one unclear point, such as their real role or how they do the task today, before offering a full session.\n\nInput:\n- participant_profile: Role, company type and size or life situation, location, and how they found the study.\n- screener_answers: Their answers to the screener questions, such as tools used, how often they do the task, recent experience and any open-text answer.\n- availability_and_incentive: When they can join, the session format, how many studies they joined recently, and the incentive offered.\n- study_fit: The study's must-have criteria, exclusions such as competitors, employees or friends of the team, and the current mix of booked participants.\n\nCaveats:\n- This supports a screening decision; it does not replace consent forms, data protection rules or local laws on research incentives.\n- Screener answers are self-reported and may be wrong; verify the facts that matter most.\n- Avoid excluding people for reasons unrelated to the study, such as age or background, unless the study genuinely requires it.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-07T07:23:21.470Z",
    "sourceCreatedAt": "2026-12-07T07:23:21.470Z",
    "source": {
      "title": "User research participant screener",
      "url": "https://prompts.chat/prompts/cmxcy1khq0005jn08hbwz3h8u_user-research-participant-screener",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "e8915d27e7e765947ec622a08527dfccf7c4d55ce5192eded63446294138b2d3"
  }
];
