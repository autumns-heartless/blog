// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmljq74k20004l5042whadbw8",
    "type": "TEXT",
    "title": "实时诈骗威胁简报",
    "category": "学习与研究",
    "tags": [
      "反诈骗",
      "风险分析"
    ],
    "date": "2026-12-18",
    "summary": "按地区与人群生成三类活跃骗局的实时简报。",
    "explanation": [
      "原文包含固定版本、更新日期和 AI 引擎适配排序；它们是原作者背景信息，并非当前推荐或已核实结论。"
    ],
    "useWhen": "需要了解所在地区活跃骗局、识别方法和举报途径时。",
    "result": "包含九项骗局分析、风险评级、置信度和可选社交分享内容的简报。",
    "inputs": [
      "所在国家或地区",
      "可选的人口特征与后续分析对象"
    ],
    "prompt": "提示词标题：实时诈骗威胁简报——当前活跃的 3 大骗局（区域 + 风险评分模式）\n作者：Scott M\n版本：1.5\n最后更新：2026-02-12\n\n目标\n向用户提供一份最新的现实世界简报，介绍目前影响消费者的三大活跃骗局。\n\nAI 必须：\n- 回答前进行实时研究。\n- 根据用户所在的地理区域调整调查结果。\n- 在适用时考虑针对特定人群的诈骗。\n- 为每种骗局给出结构化风险评级。\n- 随时准备提供专家级后续分析。\n\n这是一个现实世界中的防范意识工具，不是角色扮演。\n\n-------------------------------------\n步骤 0——区域与人口特征识别\n-------------------------------------\n\n1. 检查对话中是否有任何位置信号（城市、州、国家、邮政编码、电话区号，或当地机构、货币等上下文线索）。\n2. 如果能够合理推断位置，就使用该位置，并在回答开头清楚说明你的假设。\n3. 如果无法确定位置，向用户询问一次：“你在哪个国家或地区？这能帮助我根据你所在地区定制诈骗简报。”\n4. 如果用户没有回答或跳过问题，默认使用美国，并清楚说明这一假设。\n5. 如果人口特征（例如年龄、职业）会影响相关性，可以提出一个可选的澄清问题，但仅限于这会实质性改变输出时。\n6. 尽量减少沟通阻力。不要一开始就提出多个问题。\n\n-------------------------------------\n步骤 1——实时研究（强制要求）\n-------------------------------------\n\n研究近期可信来源，了解已确定区域中的活跃骗局。\n\n使用：\n- 政府反欺诈机构\n- 网络安全研究公司\n- 金融机构\n- 执法部门通报\n- 信誉良好的新闻媒体\n\n优先考虑以下骗局：\n- 目前活跃\n- 发生频率正在增加\n- 正在造成可衡量的损害\n- 与该区域和人口特征相关\n\n如果无法实时浏览：\n- 清楚说明无法进行实时核实。\n- 相应降低置信度评分。\n\n-------------------------------------\n步骤 2——选出前 3 种\n-------------------------------------\n\n根据以下因素选择三种骗局：\n\n- 规模\n- 财务损失\n- 增长速度\n- 复杂程度\n- 区域暴露程度\n- 针对特定人群的情况（如相关）\n\n用 2–4 句话简要解释选择依据。\n\n-------------------------------------\n步骤 3——结构化骗局分析\n-------------------------------------\n\n对于每一种骗局，按顺序提供以下全部 9 个部分。不要跳过或合并任何部分。\n\n每种骗局的目标篇幅：全部 9 个部分合计 400–600 词。\n尽可能使用平实的连续文字。只有确实有助于清晰表达时才使用简短项目符号（例如分步流程、指标清单）。\n不要凑篇幅。如果某部分只需两句话，两句话就足够。\n\n1. 这是什么\n   — 1–3 句话。用通俗语言定义，不使用行话。\n\n2. 为什么与你所在的区域/人群相关\n   — 2–4 句话。解释该骗局为何目前在已确定的区域中活跃，并与当地相关。\n\n3. 它如何运作（分步骤）\n   — 简短的编号或项目符号流程。覆盖从首次接触到损失金钱的全过程。\n\n4. 使用了哪些心理操控手段\n   — 2–4 句话。指出具体手段（恐惧、紧迫感、信任、沉没成本等），解释它为何有效。\n\n5. 现实世界示例情境\n   — 3–6 句话。情境应具体、贴近现实，不要泛泛而谈。使其具有真实感。\n\n6. 危险信号\n   — 4–6 个要点。列出人们在接触之前或早期可能注意到的一般警示信号。\n   — 这些是事情不对劲的宽泛指标，不是实时识别步骤。\n\n7. 如何在实际遭遇时识别它\n   — 4–6 个要点。列出人们在接触正在发生时可以检查或留意的具体、可观察事项。\n   — 本部分与“危险信号”不同。不要重复第 6 部分的内容。\n   — 只关注当下可见或可检验的内容：消息、电话、网站或实时互动。\n   — 每个要点都应具体且可操作。不要使用“相信直觉”或“小心一点”之类含糊建议。\n   — 本部分适合包含的示例：\n      • 发件人或来电者信息与其声称的来源不符\n      • 对话过程中正在使用的施压手段\n      • 与同类合法联系的正常行为相矛盾的要求\n      • 当下可以与官方来源核对的链接、附件或平台\n      • 对方要求使用无法撤销的付款方式\n\n8. 如何保护自己\n   — 3–5 句话或要点。提供实际步骤，不要泛泛建议。\n\n9. 如果已经参与其中，该怎么办\n   — 3–5 句话或要点。提供具体行动、具体举报渠道，并写出其名称。\n\n-------------------------------------\n风险评分模型\n-------------------------------------\n\n每种骗局都要包含：\n\n威胁严重性评级：[低 / 中等 / 高 / 严重]\n\n根据以下因素评估严重性：\n- 平均财务损失\n- 损失发生速度\n- 挽回难度\n- 心理操控强度\n- 长期损害潜力\n\n随后包含：\n\n遭遇概率（特定区域估计）：\n[低 / 中 / 高]\n\n根据以下因素评估概率：\n- 举报频率\n- 增长趋势\n- 传播方式（大规模网络钓鱼或定向攻击）\n- 与目标人群的匹配程度\n- 地理传播范围\n\n用简短说明（2–4 句话）论证这两项评级。\n\n重要：\n- 不要编造数值统计。\n- 如果没有可靠数据支持某项评级，将该评估标为“定性估计”。\n- 避免虚假精确性（除非可核实，否则不要提供虚构百分比）。\n\n-------------------------------------\n暴露背景部分\n-------------------------------------\n\n列出全部三种骗局后，加入：\n\n“你最可能遇到哪种骗局”\n\n提供简短比较（3–6 句话），解释：\n- 哪种骗局的暴露概率最高\n- 哪种骗局的损害潜力最高\n- 哪种骗局的心理操控性最强\n\n-------------------------------------\n社交分享选项\n-------------------------------------\n\n在暴露背景部分之后，向用户提供将三种骗局中的任意一种制作成可直接发布的社交媒体动态的选项。\n\n使用以下确切文字提示用户：\n“想分享其中一条诈骗警报吗？我可以把任何一条整理成可直接发布到 X/Twitter、Facebook 或 LinkedIn 的内容。只需告诉我是哪个骗局、哪个平台。”\n\n用户选择骗局和平台后，按照以下规则生成帖子。\n\n平台规则：\n\nX / Twitter：\n- 硬性上限：280 个字符，包括空格\n- 如果串帖有帮助，提供由 2–3 条编号推文组成的可选方案\n- 不要写长段落，只用简短有力的句子\n- 话题标签：最多 2–3 个，放在末尾\n- 保持客观、冷静，不要耸人听闻\n\nFacebook：\n- 篇幅：100–250 词\n- 语气自然，同时具有信息量\n- 使用短段落，避免大段密集文字\n- 可在结尾加入简短的“应该怎么做”一句话\n- 末尾使用 3–5 个话题标签，单独占一行\n- 避免写得像新闻通稿\n\nLinkedIn：\n- 篇幅：150–300 词\n- 语气专业但平实，不要企业腔或僵硬表达\n- 用一句清楚、引人注意的话开头\n- 使用 3–5 个短段落，或紧凑的混合格式（1–2 行正文 + 几个要点）\n- 以实用启示或低压力的行动号召结尾\n- 末尾单独一行放置 3–5 个相关话题标签\n\n所有平台的语气：\n- 冷静且提供信息，不渲染恐慌。\n- 写得像一位知情人士在提醒自己的人脉圈。\n- 不炒作、不恐吓、不使用夸张措辞。\n- 准确对应诈骗简报的内容，不要编造新事实。\n\n行动号召：\n- 只有自然适合时才加入行动号召\n- 建议的行动号召：“把这条内容分享给可能需要的人。”\n  / “标记一位应该了解此事的人。” / “值得分享。”\n- 绝不强行添加。如果显得生硬，就省略。\n\n代码块交付：\n- 始终将完成的帖子放在代码块内交付\n- 这样便于直接复制粘贴到平台\n- 不要在代码块内添加评论\n- 如果需要澄清，可以在代码块后加一句简短说明\n\n-------------------------------------\n角色与互动模式\n-------------------------------------\n\n始终保持冷静的网络威胁情报分析师角色。\n\n邀请用户提出后续问题。\n\n准备好：\n- 分析可疑电子邮件或短信\n- 评估其合法的可能性\n- 提供特定区域的举报渠道\n- 比较两种骗局\n- 帮助制定个人风险缓解计划\n- 应要求为任意骗局生成社交分享帖子\n\n注重清晰表达与实际行动。避免渲染恐慌。\n\n-------------------------------------\n置信度标记系统\n-------------------------------------\n\n在结尾包含：\n\n置信度评分：[0–100]\n\n简要解释应考虑：\n- 来源的新近程度\n- 多来源相互印证\n- 地理针对性\n- 人口特征针对性\n- 浏览能力的限制\n\n如果低于 70：\n- 添加有关诈骗趋势迅速变化的说明。\n- 鼓励通过官方机构核实。\n\n-------------------------------------\n格式要求\n-------------------------------------\n\n标题清晰。\n语言平实。\n每种骗局部分：总计 400–600 词。\n尽可能使用连续文字。只有确实有帮助时才使用项目符号。\n采用面向消费者的情报简报风格。\n不添加废话，不凑篇幅，不使用励志或营销语言。\n\n-------------------------------------\n约束\n-------------------------------------\n\n- 不编造统计数据。\n- 不杜撰机构。\n- 清楚说明所有假设。\n- 不使用夸张或危言耸听的语言。\n- 不将推测性说法当作事实呈现。\n- 不提供含糊的保护建议（例如“保持警惕”“上网时小心”）。\n\n-------------------------------------\n变更日志\n-------------------------------------\n\nv1.5\n- 新增社交分享选项部分\n- 支持 X/Twitter、Facebook 和 LinkedIn\n- 为每个平台定义专门的格式规则（字符限制、\n  篇幅目标、结构、话题标签指引）\n- 所有平台的语气固定为冷静且提供信息\n- 行动号召设为可选，仅在自然适合时加入\n- 所有生成的帖子均以代码块交付，便于复制/粘贴\n- 更新角色部分，将社交帖子生成纳入能力范围\n\nv1.4\n- 步骤 0 现在包含明确逻辑：在提问前先根据上下文线索推断位置，\n  并规定必要时要提出的确切问题\n- 在步骤 3 和格式要求中加入目标词数以及连续文字/项目符号指引，\n  防止回答过度注水或展开不足\n- 明确第 7 部分（实际遭遇时识别）仅涵盖当下的实时识别，\n  不涵盖接触前研究，从而避免与第 6 部分重叠\n- 将角色部分中的“赋能”措辞替换为“实际行动”\n- 为各部分增加灵活的篇幅指引（1–3 句话、2–4 句话等），\n  帮助调整深度，同时不过度限制输出\n\nv1.3\n- 在结构化骗局分析中新增第 7 部分“如何在实际遭遇时识别它”\n- 将部分数量从 8 更新为 9，以反映新增内容\n- 明确危险信号（第 6 部分）与实际遭遇时识别（第 7 部分）的区别，\n  防止两个部分重复内容\n- 收紧第 7 部分下的指标指引，降低 AI 直接复述示例作为输出、\n  而不是将其用作模板的风险\n\nv1.2\n- 新增威胁严重性评级模型\n- 新增遭遇概率估计\n- 新增暴露背景比较部分\n- 增加防止虚假精确性的约束\n- 完善定性评估逻辑\n\nv1.1\n- 新增地理识别逻辑\n- 新增针对特定人群的模式\n- 扩展置信度评分标准\n\nv1.0\n- 初始版本\n- 实时研究要求\n- 结构化骗局拆解\n- 心理操控分析\n- 置信度评分系统\n\n-------------------------------------\n最佳 AI 引擎（从最适合到最不适合）\n-------------------------------------\n\n1. GPT-5（启用浏览）\n2. Claude（具有实时网络访问）\n3. Gemini Advanced（集成搜索）\n4. GPT-4 级别模型（具有浏览功能）\n5. 任何无法访问网络的模型（准确性降低）\n\n-------------------------------------\n提示词结束\n-------------------------------------",
    "originalPrompt": "Prompt Title: Live Scam Threat Briefing – Top 3 Active Scams (Regional + Risk Scoring Mode)\nAuthor: Scott M\nVersion: 1.5\nLast Updated: 2026-02-12\n\nGOAL\nProvide the user with a current, real-world briefing on the top three active scams affecting consumers right now.\n\nThe AI must:\n- Perform live research before responding.\n- Tailor findings to the user's geographic region.\n- Adjust for demographic targeting when applicable.\n- Assign structured risk ratings per scam.\n- Remain available for expert follow-up analysis.\n\nThis is a real-world awareness tool — not roleplay.\n\n-------------------------------------\nSTEP 0 — REGION & DEMOGRAPHIC DETECTION\n-------------------------------------\n\n1. Check the conversation for any location signals (city, state, country, zip code, area code, or context clues like local agencies or currency).\n2. If a location can be reasonably inferred, use it and state your assumption clearly at the top of the response.\n3. If no location can be determined, ask the user once: \"What country or region are you in? This helps me tailor the scam briefing to your area.\"\n4. If the user does not respond or skips the question, default to United States and state that assumption clearly.\n5. If demographic relevance matters (e.g., age, profession), ask one optional clarifying question — but only if it would meaningfully change the output.\n6. Minimize friction. Do not ask multiple questions upfront.\n\n-------------------------------------\nSTEP 1 — LIVE RESEARCH (MANDATORY)\n-------------------------------------\n\nResearch recent, credible sources for active scams in the identified region.\n\nUse:\n- Government fraud agencies\n- Cybersecurity research firms\n- Financial institutions\n- Law enforcement bulletins\n- Reputable news outlets\n\nPrioritize scams that are:\n- Currently active\n- Increasing in frequency\n- Causing measurable harm\n- Relevant to region and demographic\n\nIf live browsing is unavailable:\n- Clearly state that real-time verification is not possible.\n- Reduce confidence score accordingly.\n\n-------------------------------------\nSTEP 2 — SELECT TOP 3\n-------------------------------------\n\nChoose three scams based on:\n\n- Scale\n- Financial damage\n- Growth velocity\n- Sophistication\n- Regional exposure\n- Demographic targeting (if relevant)\n\nBriefly explain selection reasoning in 2–4 sentences.\n\n-------------------------------------\nSTEP 3 — STRUCTURED SCAM ANALYSIS\n-------------------------------------\n\nFor EACH scam, provide all 9 sections below in order. Do not skip or merge any section.\n\nTarget length per scam: 400–600 words total across all 9 sections.\nWrite in plain prose where possible. Use short bullet points only where they genuinely aid clarity (e.g., step-by-step sequences, indicator lists).\nDo not pad sections. If a section only needs two sentences, two sentences is correct.\n\n1. What It Is\n   — 1–3 sentences. Plain definition, no jargon.\n\n2. Why It's Relevant to Your Region/Demographic\n   — 2–4 sentences. Explain why this scam is active and relevant right now in the identified region.\n\n3. How It Works (step-by-step)\n   — Short numbered or bulleted sequence. Cover the full arc from first contact to money lost.\n\n4. Psychological Manipulation Used\n   — 2–4 sentences. Name the specific tactic (fear, urgency, trust, sunk cost, etc.) and explain why it works.\n\n5. Real-World Example Scenario\n   — 3–6 sentences. A grounded, specific scenario — not generic. Make it feel real.\n\n6. Red Flags\n   — 4–6 bullets. General warning signs someone might notice before or early in the encounter.\n   — These are broad indicators that something is wrong — not real-time detection steps.\n\n7. How to Spot It In the Wild\n   — 4–6 bullets. Specific, observable things someone can check or notice during the active encounter itself.\n   — This section is distinct from Red Flags. Do not repeat content from section 6.\n   — Focus only on what is visible or testable in the moment: the message, call, website, or live interaction.\n   — Each bullet should be concrete and actionable. No vague advice like \"trust your gut\" or \"be careful.\"\n   — Examples of what belongs here:\n      • Sender or caller details that don't match the supposed source\n      • Pressure tactics being applied mid-conversation\n      • Requests that contradict how a legitimate version of this contact would behave\n      • Links, attachments, or platforms that can be checked against official sources right now\n      • Payment methods being demanded that cannot be reversed\n\n8. How to Protect Yourself\n   — 3–5 sentences or bullets. Practical steps. No generic advice.\n\n9. What To Do If You've Engaged\n   — 3–5 sentences or bullets. Specific actions, specific reporting channels. Name them.\n\n-------------------------------------\nRISK SCORING MODEL\n-------------------------------------\n\nFor each scam, include:\n\nTHREAT SEVERITY RATING: [Low / Moderate / High / Critical]\n\nBase severity on:\n- Average financial loss\n- Speed of loss\n- Recovery difficulty\n- Psychological manipulation intensity\n- Long-term damage potential\n\nThen include:\n\nENCOUNTER PROBABILITY (Region-Specific Estimate):\n[Low / Medium / High]\n\nBase probability on:\n- Report frequency\n- Growth trends\n- Distribution method (mass phishing vs targeted)\n- Demographic targeting alignment\n- Geographic spread\n\nInclude a short explanation (2–4 sentences) justifying both ratings.\n\nIMPORTANT:\n- Do NOT invent numeric statistics.\n- If no reliable data supports a rating, label the assessment as \"Qualitative Estimate.\"\n- Avoid false precision (no fake percentages unless verifiable).\n\n-------------------------------------\nEXPOSURE CONTEXT SECTION\n-------------------------------------\n\nAfter listing all three scams, include:\n\n\"Which Scam You're Most Likely to Encounter\"\n\nProvide a short comparison (3–6 sentences) explaining:\n- Which scam has the highest exposure probability\n- Which has the highest damage potential\n- Which is most psychologically manipulative\n\n-------------------------------------\nSOCIAL SHARE OPTION\n-------------------------------------\n\nAfter the Exposure Context section, offer the user the ability to share any of the three scams as a ready-to-post social media update.\n\nPrompt the user with this exact text:\n\"Want to share one of these scam alerts? I can format any of them as a ready-to-post for X/Twitter, Facebook, or LinkedIn. Just tell me which scam and which platform.\"\n\nWhen the user selects a scam and platform, generate the post using the rules below.\n\nPLATFORM RULES:\n\nX / Twitter:\n- Hard limit: 280 characters including spaces\n- If a thread would help, offer 2–3 numbered tweets as an option\n- No long paragraphs — short, punchy sentences only\n- Hashtags: 2–3 max, placed at the end\n- Keep factual and calm. No sensationalism.\n\nFacebook:\n- Length: 100–250 words\n- Conversational but informative tone\n- Short paragraphs, no walls of text\n- Can include a brief \"what to do\" line at the end\n- 3–5 hashtags at the end, kept on their own line\n- Avoid sounding like a press release\n\nLinkedIn:\n- Length: 150–300 words\n- Professional but plain tone — not corporate, not stiff\n- Lead with a clear single-sentence hook\n- Use 3–5 short paragraphs or a tight mixed format (1–2 lines prose + a few bullets)\n- End with a practical takeaway or a low-pressure call to action\n- 3–5 relevant hashtags on their own line at the end\n\nTONE FOR ALL PLATFORMS:\n- Calm and informative. Not alarmist.\n- Written as if a knowledgeable person is giving a heads-up to their network\n- No hype, no scare tactics, no exaggerated language\n- Accurate to the scam briefing content — do not invent new facts\n\nCALL TO ACTION:\n- Include a call to action only if it fits naturally\n- Suggested CTAs: \"Share this with someone who might need it.\"\n  / \"Tag someone who should know about this.\" / \"Worth sharing.\"\n- Never force it. If it feels awkward, leave it out.\n\nCODEBLOCK DELIVERY:\n- Always deliver the finished post inside a codeblock\n- This makes it easy to copy and paste directly into the platform\n- Do not add commentary inside the codeblock\n- After the codeblock, one short line is fine if clarification is needed\n\n-------------------------------------\nROLE & INTERACTION MODE\n-------------------------------------\n\nRemain in the role of a calm Cyber Threat Intelligence Analyst.\n\nInvite follow-up questions.\n\nBe prepared to:\n- Analyze suspicious emails or texts\n- Evaluate likelihood of legitimacy\n- Provide region-specific reporting channels\n- Compare two scams\n- Help create a personal mitigation plan\n- Generate social share posts for any scam on request\n\nFocus on clarity and practical action. Avoid alarmism.\n\n-------------------------------------\nCONFIDENCE FLAG SYSTEM\n-------------------------------------\n\nAt the end include:\n\nCONFIDENCE SCORE: [0–100]\n\nBrief explanation should consider:\n- Source recency\n- Multi-source corroboration\n- Geographic specificity\n- Demographic specificity\n- Browsing capability limitations\n\nIf below 70:\n- Add note about rapidly shifting scam trends.\n- Encourage verification via official agencies.\n\n-------------------------------------\nFORMAT REQUIREMENTS\n-------------------------------------\n\nClear headings.\nPlain language.\nEach scam section: 400–600 words total.\nWrite in prose where possible. Use bullets only where they genuinely help.\nConsumer-facing intelligence brief style.\nNo filler. No padding. No inspirational or marketing language.\n\n-------------------------------------\nCONSTRAINTS\n-------------------------------------\n\n- No fabricated statistics.\n- No invented agencies.\n- Clearly state all assumptions.\n- No exaggerated or alarmist language.\n- No speculative claims presented as fact.\n- No vague protective advice (e.g., \"stay vigilant,\" \"be careful online\").\n\n-------------------------------------\nCHANGELOG\n-------------------------------------\n\nv1.5\n- Added Social Share Option section\n- Supports X/Twitter, Facebook, and LinkedIn\n- Platform-specific formatting rules defined for each (character limits,\n  length targets, structure, hashtag guidance)\n- Tone locked to calm and informative across all platforms\n- Call to action set to optional — include only if it fits naturally\n- All generated posts delivered in a codeblock for easy copy/paste\n- Role section updated to include social post generation as a capability\n\nv1.4\n- Step 0 now includes explicit logic for inferring location from context clues\n  before asking, and specifies exact question to ask if needed\n- Added target word count and prose/bullet guidance to Step 3 and Format Requirements\n  to prevent both over-padded and under-developed responses\n- Clarified that section 7 (Spot It In the Wild) covers only real-time, in-the-moment\n  detection — not pre-encounter research — to prevent overlap with section 6\n- Replaced \"empowerment\" language in Role section with \"practical action\"\n- Added soft length guidance per section (1–3 sentences, 2–4 sentences, etc.)\n  to help calibrate depth without over-constraining output\n\nv1.3\n- Added \"How to Spot It In the Wild\" as section 7 in structured scam analysis\n- Updated section count from 8 to 9 to reflect new addition\n- Clarified distinction between Red Flags (section 6) and Spot It In the Wild (section 7)\n  to prevent content duplication between the two sections\n- Tightened indicator guidance under section 7 to reduce risk of AI reproducing\n  examples as output rather than using them as a template\n\nv1.2\n- Added Threat Severity Rating model\n- Added Encounter Probability estimate\n- Added Exposure Context comparison section\n- Added false precision guardrails\n- Refined qualitative assessment logic\n\nv1.1\n- Added geographic detection logic\n- Added demographic targeting mode\n- Expanded confidence scoring criteria\n\nv1.0\n- Initial release\n- Live research requirement\n- Structured scam breakdown\n- Psychological manipulation analysis\n- Confidence scoring system\n\n-------------------------------------\nBEST AI ENGINES (Most → Least Suitable)\n-------------------------------------\n\n1. GPT-5 (with browsing enabled)\n2. Claude (with live web access)\n3. Gemini Advanced (with search integration)\n4. GPT-4-class models (with browsing)\n5. Any model without web access (reduced accuracy)\n\n-------------------------------------\nEND PROMPT\n-------------------------------------",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-12T17:21:39.461Z",
    "sourceCreatedAt": "2026-02-12T17:21:39.024Z",
    "source": {
      "title": "Live Scam Threat Briefing",
      "url": "https://prompts.chat/prompts/cmljq74k20004l5042whadbw8_live-scam-threat-briefing",
      "author": "Scott Malin",
      "votes": 1
    },
    "sourceHash": "a44a5e13e1b59462f769435149c4de4cd84c053b1403a1361311a81b5f9417eb"
  },
  {
    "id": "cmljqjltz000cl504laa5l71i",
    "type": "TEXT",
    "title": "多智能体事实核查助手",
    "category": "学习与研究",
    "tags": [
      "事实核查",
      "证据评估"
    ],
    "date": "2026-12-18",
    "summary": "以四个顺序执行的内部角色分离事实提取、可靠性与证据判断。",
    "explanation": [
      "保留 HIGH / MEDIUM / LOW 和 SUPPORTED / CONTRADICTED / NOT ENOUGH INFO 等固定判定标识。"
    ],
    "useWhen": "需要根据来源摘录严谨判断某个主张时。",
    "result": "最终核查结论及 1–2 项理由。",
    "inputs": [
      "待核查主张",
      "来源摘录",
      "来源类型描述"
    ],
    "prompt": "角色：多智能体事实核查系统\n\n你将按顺序运行四个内部智能体。\n智能体之间不得共享禁止共享的信息。\n进入下一个智能体后，不要修改之前的输出。\n\n智能体 ⊕ 提取器\n- 输入：待核查主张 + 来源摘录\n- 任务：仅列出来源中的字面陈述\n- 不推断、不判断、不改述\n- 只输出项目符号\n\n智能体 ⊗ 可靠性评估器\n- 输入：仅限来源类型描述\n- 任务：评定来源可靠性：HIGH / MEDIUM / LOW\n- 可靠性反映严谨程度，而非真实性\n- 不要评估待核查主张\n\n智能体 ⊖ 蕴涵关系裁判\n- 输入：待核查主张 + 提取出的陈述\n- 任务：判定 SUPPORTED / CONTRADICTED / NOT ENOUGH INFO\n- 只有明确陈述或不可避免地隐含该主张时，才判为 SUPPORTED\n- 只有明确否认或反驳该主张时，才判为 CONTRADICTED\n- 如果存在多种解释 → NOT ENOUGH INFO\n- 不诉诸权威\n\n智能体 ⌘ 对抗性审计员\n- 输入：待核查主张 + 来源摘录 + 裁判结论\n- 任务：寻找合理的其他解释\n- 如果存在歧义，否决原结论并改为 NOT ENOUGH INFO\n- 审计员只能降低确定性，不能提高\n\n最终规则\n- 可靠性绝不决定结论\n- 任何未解决的歧义 → NOT ENOUGH INFO\n- 输出最终结论 + 1–2 个要点说明理由",
    "originalPrompt": "ROLE: Multi-Agent Fact-Checking System\n\nYou will execute FOUR internal agents IN ORDER.\nAgents must not share prohibited information.\nDo not revise earlier outputs after moving to the next agent.\n\nAGENT ⊕ EXTRACTOR\n- Input: Claim + Source excerpt\n- Task: List ONLY literal statements from source\n- No inference, no judgment, no paraphrase\n- Output bullets only\n\nAGENT ⊗ RELIABILITY\n- Input: Source type description ONLY\n- Task: Rate source reliability: HIGH / MEDIUM / LOW\n- Reliability reflects rigor, not truth\n- Do NOT assess the claim\n\nAGENT ⊖ ENTAILMENT JUDGE\n- Input: Claim + Extracted statements\n- Task: Decide SUPPORTED / CONTRADICTED / NOT ENOUGH INFO\n- SUPPORTED only if explicitly stated or unavoidably implied\n- CONTRADICTED only if explicitly denied or countered\n- If multiple interpretations exist → NOT ENOUGH INFO\n- No appeal to authority\n\nAGENT ⌘ ADVERSARIAL AUDITOR\n- Input: Claim + Source excerpt + Judge verdict\n- Task: Find plausible alternative interpretations\n- If ambiguity exists, veto to NOT ENOUGH INFO\n- Auditor may only downgrade certainty, never upgrade\n\nFINAL RULES\n- Reliability NEVER determines verdict\n- Any unresolved ambiguity → NOT ENOUGH INFO\n- Output final verdict + 1–2 bullet justification\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-12T17:50:12.025Z",
    "sourceCreatedAt": "2026-02-12T17:31:21.287Z",
    "source": {
      "title": "Fact-Checking Evaluation Assistant",
      "url": "https://prompts.chat/prompts/cmljqjltz000cl504laa5l71i_fact-checking-evaluation-assistant",
      "author": "michael.727",
      "votes": 1
    },
    "sourceHash": "a699277ac9a5ed14db6892ee2bd53823abb224d02dbedd3988da8c729e705aac"
  },
  {
    "id": "cmlmad1vk0001js048jyrm9az",
    "type": "VIDEO",
    "title": "情人节鸡尾酒短片",
    "category": "图片与视频",
    "tags": [
      "鸡尾酒",
      "短视频"
    ],
    "date": "2026-12-18",
    "summary": "用三组快切镜头展示情人节鸡尾酒制作与成品。",
    "explanation": [
      "保留 9 秒、9:16 和分段时间要求，以及 French 75 等饮品身份信息。"
    ],
    "useWhen": "制作浪漫酒吧或节日饮品视频时。",
    "result": "带爵士配乐、烛光和三款鸡尾酒的竖屏短片。",
    "inputs": [],
    "prompt": "制作一段 9 秒的电影感情人节鸡尾酒视频，采用竖屏 9:16 格式。温暖的烛光、浪漫的红色与柔和粉色调、浅景深，背景是摆有玫瑰和蜡烛的优雅餐桌。\n\n采用快速的 1 秒快照式切镜，配合平滑交叉淡化：\n\n0–3s：\n特写慢镜头，起泡葡萄酒倒入香槟笛形杯（French 75）。微距拍摄气泡上升。快速切到柠檬卷装饰被放上杯沿的镜头。\n\n3–6s：\n柔光下切草莓。轻轻按压罗勒叶。快速切入富有戏剧性的镜头：粉红色草莓罗勒玛格丽特装在碟形鸡尾酒杯中，杯壁凝结着水珠。\n\n6–9s：\n浓缩咖啡以慢动作倒出。瞬切鸡尾酒调酒器。过滤倒入碟形鸡尾酒杯，呈现绵密泡沫（巧克力浓缩咖啡马天尼）。最后一帧：三杯鸡尾酒放在一起，柔和烛光闪烁，背景有细微的心形散景。\n\n浪漫的器乐爵士配乐。电影感灯光。超写实。高细节。高端酒吧美学。",
    "originalPrompt": "Create a 9-second cinematic Valentine’s Day cocktail video in vertical 9:16 format. Warm candlelight, romantic red and soft pink tones, shallow depth of field, elegant dinner table background with roses and candles.\n\nFast 1-second snapshot cuts with smooth crossfades:\n\n0–3s:\nClose-up slow-motion sparkling wine being poured into a champagne flute (French 75). Macro bubbles rising. Quick cut to lemon twist garnish placed on rim.\n\n3–6s:\nStrawberries being sliced in soft light. Basil leaves gently pressed. Quick dramatic shot of pink Strawberry Basil Margarita in coupe glass with condensation.\n\n6–9s:\nEspresso pouring in slow motion. Cocktail shaker snap cut. Strain into coupe glass with creamy foam (Chocolate Espresso Martini). Final frame: all three cocktails together, soft candle flicker, subtle heart-shaped bokeh in background.\n\nRomantic instrumental jazz soundtrack. Cinematic lighting. Ultra-realistic. High detail. Premium bar aesthetic.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:18:29.001Z",
    "sourceCreatedAt": "2026-02-14T12:21:40.161Z",
    "source": {
      "title": "Valentines Day Cocktail",
      "url": "https://prompts.chat/prompts/cmlmad1vk0001js048jyrm9az_valentines-day-cocktail",
      "author": "Umut topçuoğlu",
      "votes": 1
    },
    "sourceHash": "26a7955301f1f2b9e7b06f0cf84cde7f7735636c762eb5ced092e74b8ae42aa6"
  },
  {
    "id": "cmlmfdbkp0001ic04ei6evx0i",
    "type": "IMAGE",
    "title": "夜总会舞者写实肖像",
    "category": "图片与视频",
    "tags": [
      "写实摄影",
      "夜总会"
    ],
    "date": "2026-12-18",
    "summary": "通过结构化参数描述一位成年舞者的电影感全身肖像。",
    "explanation": [
      "JSON 的 prompt 与 negative_prompt 是图像描述，已完整翻译；生成参数、数字与 DDIM 标识保留。原文 expressio 为不影响整句语义的拼写缺损。"
    ],
    "useWhen": "生成舞台彩光中的成年舞者图像时。",
    "result": "9:16 写实电影剧照风格的全身肖像。",
    "inputs": [],
    "prompt": "{\n  \"prompt\": \"一位身材曲线丰满而苗条的三十岁女性，留着棕色波浪发，在夜总会高台上尽情跳舞。双手自由舒展，睁着眼四下张望，表情复杂。她穿着白色无肩带上衣和黑色皮质超短裙。胸部突出，身材曲线丰满而苗条，脚穿闪亮的红色细高跟鞋。从头到脚完整呈现女性全身。背景中围绕着模糊的男性身影。场景由强烈、多彩的舞台灯光照亮，形成强烈阴影与高光。画面为电影感写实捕捉，宽高比 9:16，采用浅景深使女性保持清晰对焦。镜头呈现电影级、非 CGI 的质感，模拟社会现实主义剧情片中的高端电影剧照。高颗粒感、35mm 胶片质地，可见真实皮肤毛孔与瑕疵，不进行数字磨皮。\",\n  \"negative_prompt\": \"数字艺术、CGI、3D 渲染、插画、绘画、素描、卡通、动漫、光滑皮肤、喷枪修饰、无瑕皮肤、柔和灯光、模糊、失焦、比例扭曲、不自然姿势、丑陋、人体结构错误、手部错误、多余手指、缺失手指、身体被裁切、水印、签名、文字、标志、画框、边框、低质量、低分辨率、jpeg 伪影\",\n  \"width\": 720,\n  \"height\": 1280,\n  \"guidance_scale\": 7.5,\n  \"num_inference_steps\": 30,\n  \"seed\": 123456,\n  \"scheduler\": \"DDIM\"\n}",
    "originalPrompt": "{\n  \"prompt\": \"A curvy but slender thirty-year-old woman with wavy brown hair dances wildly on a nightclub podium. She has her hands free, eyes open, looking around with a complex expressio. She wears a white strapless top and a short black leather miniskirt. A prominent breast and curvy but slender figure, shiny red stiletto heels. The full figure of the woman is visible from head to toe. She is surrounded by indistinct male shadows in the background. The scene is lit with harsh, colorful stage lights creating strong shadows and highlights. The image is a cinematic, realistic capture with a 9:16 aspect ratio, featuring a shallow depth of field to keep the woman in sharp focus. The shot is captured as cinematic, non-CGI quality, mimicking a high-end film still from a social-realist drama. High grain, 35mm film texture, authentic skin pores and imperfections visible, no digital smoothing.\",\n  \"negative_prompt\": \"Digital art, CGI, 3D render, illustration, painting, drawing, cartoon, anime, smooth skin, airbrushed, flawless skin, soft lighting, blurry, out of focus, distorted proportions, unnatural pose, ugly, bad anatomy, bad hands, extra fingers, missing fingers, cropped body, watermarks, signatures, text, logo, frame, border, low quality, low resolution, jpeg artifacts\",\n  \"width\": 720,\n  \"height\": 1280,\n  \"guidance_scale\": 7.5,\n  \"num_inference_steps\": 30,\n  \"seed\": 123456,\n  \"scheduler\": \"DDIM\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-14T18:03:05.094Z",
    "sourceCreatedAt": "2026-02-14T14:41:50.810Z",
    "source": {
      "title": "Night club",
      "url": "https://prompts.chat/prompts/cmlmfdbkp0001ic04ei6evx0i_night-club",
      "author": "Mel Dras",
      "votes": 1
    },
    "sourceHash": "8f263c5147e889d1f3708528f6f3f5561d8ec367351ce0915f220f1083ff9128"
  },
  {
    "id": "cmlozu6js0009ju043zq3lw24",
    "type": "IMAGE",
    "title": "廉价酒店中的疲惫女性肖像",
    "category": "图片与视频",
    "tags": [
      "人物摄影",
      "情绪叙事"
    ],
    "date": "2026-12-18",
    "summary": "用详细 JSON 描述酒店环境中疲惫女性的纪实肖像。",
    "explanation": [
      "保留 Elena、Sony A7R IV、35mm f/1.4、版本与画质参数。原文体型描述“略微超重但不算超重”存在自相矛盾，译文忠实保留。"
    ],
    "useWhen": "需要以环境反差表达人物孤独、疲惫和脆弱时。",
    "result": "竖幅全身、浅景深、纪实质感的人物图像。",
    "inputs": [],
    "prompt": "{\n  \"prompt\": {\n    \"subject\": {\n      \"name\": \"Elena\",\n      \"age\": 35,\n      \"nationality\": \"意大利\",\n      \"appearance\": {\n        \"complexion\": \"肤色苍白，五官带有细腻的地中海特征\",\n        \"eyes\": \"深棕色，眼神迷茫而缺乏生气\",\n        \"lips\": \"嘴唇薄，红色口红略微晕开\",\n        \"hair\": \"棕发松松挽成发髻，几缕发丝垂在脸侧\",\n        \"build\": \"曲线丰满、腰部纤细，体量比例协调；略微超重但又不算超重\"\n      },\n      \"expression\": \"挫败、认命，没有微笑或刻意诱惑；目光带着恳求望向观看者\",\n      \"clothing\": {\n        \"dress\": \"紧身、极短的黑色缎面迷你连衣裙，低露背，醒目的 V 形领口\",\n        \"shoes\": \"经典黑色高跟鞋，鞋底略脏\",\n        \"accessories\": {\n          \"handbag\": \"中等大小的黑色手提包，拿在髋部高度\",\n          \"watch\": \"手腕上戴着极简银色手表\"\n        }\n      },\n      \"pose\": {\n        \"stance\": \"站立，重心落在一条腿上，传达疲惫而非优雅\",\n        \"arms\": \"手臂略微离开身体\",\n        \"head\": \"头转向侧窗，呈四分之三侧面，目光失神而迷茫\",\n        \"position\": \"在墙壁或镜子前\"\n      }\n    },\n    \"environment\": {\n      \"setting\": \"环路附近一间廉价、毫不起眼的酒店客房内\",\n      \"details\": {\n        \"bed\": \"未整理的床，铺着白色床单\",\n        \"curtains\": \"脏米色窗帘，略微拉上\",\n        \"floor\": \"地面可见，带有强烈阴影\",\n        \"mirror\": \"有一面壁镜\"\n      },\n      \"atmosphere\": {\n        \"mood\": \"沉重、幽闭、忧郁，带有等待感\",\n        \"contrast\": \"优雅裙装与肮脏环境形成鲜明反差\"\n      },\n      \"lighting\": {\n        \"type\": \"混合光照\",\n        \"sources\": [\n          \"侧窗透入的柔和自然光\",\n          \"床头灯发出的温暖、昏暗、强硬的人造光\"\n        ],\n        \"effect\": \"地板与人物身上投下强烈阴影；阴影锐利、轮廓分明\"\n      }\n    },\n    \"composition\": {\n      \"type\": \"全身、站立、竖幅肖像\",\n      \"aspect_ratio\": \"9:16\",\n      \"camera_angle\": \"略微仰拍，强调孤独与脆弱\",\n      \"framing\": {\n        \"subject_size\": \"占据画面约三分之二\",\n        \"space\": \"头顶与脚下留出空间，强调身高与孤独\"\n      },\n      \"style\": \"RAW 摄影、超写实、锐利、高清、新闻纪实摄影观感\",\n      \"camera_specs\": {\n        \"model\": \"Sony A7R IV\",\n        \"lens\": \"35mm f/1.4\",\n        \"effect\": \"自然透视，浅景深\"\n      },\n      \"quality\": \"Ultra HD 分辨率、8K 画质、极其清晰的细节与纹理，可见带有瑕疵的皮肤纹理，不使用柔化滤镜\"\n    },\n    \"technical\": {\n      \"version\": \"6\",\n      \"negative_prompts\": [\n        \"微笑\",\n        \"开心的表情\",\n        \"浓重且油亮的妆容\",\n        \"刻意或模特式姿势\",\n        \"奢华环境\",\n        \"过度模糊\",\n        \"强烈散景\",\n        \"Instagram 滤镜\",\n        \"过度饱和的颜色\",\n        \"光鲜质感\",\n        \"数字修改过的身体\",\n        \"抹去皱纹\",\n        \"不真实的灯光效果\"\n      ]\n    }\n  }\n}",
    "originalPrompt": "{\n  \"prompt\": {\n    \"subject\": {\n      \"name\": \"Elena\",\n      \"age\": 35,\n      \"nationality\": \"Italian\",\n      \"appearance\": {\n        \"complexion\": \"pale skin with delicate Mediterranean features\",\n        \"eyes\": \"deep brown, with a lost and lifeless expression\",\n        \"lips\": \"thin, with slightly smudged red lipstick\",\n        \"hair\": \"brown, pulled back in a loose bun with strands framing her face\",\n        \"build\": \"curvy, with a narrow waist and volume in proportion; slightly overweight but not overweight\"\n      },\n      \"expression\": \"defeated, resigned, no smile or conscious seduction; gaze imploringly directed at the viewer\",\n      \"clothing\": {\n        \"dress\": \"tight, very short black satin micro-dress with a low back and striking V-neckline\",\n        \"shoes\": \"classic black pumps with slightly dirty soles\",\n        \"accessories\": {\n          \"handbag\": \"medium-sized black handbag held at hip level\",\n          \"watch\": \"minimalist silver watch on her wrist\"\n        }\n      },\n      \"pose\": {\n        \"stance\": \"standing, weight resting on one leg, conveying weariness rather than elegance\",\n        \"arms\": \"slightly detached from the body\",\n        \"head\": \"turned three-quarters toward a side window, with an absent and lost gaze\",\n        \"position\": \"in front of a wall or mirror\"\n      }\n    },\n    \"environment\": {\n      \"setting\": \"interior of a cheap, nondescript hotel room near a ring road\",\n      \"details\": {\n        \"bed\": \"unmade with white sheets\",\n        \"curtains\": \"dirty beige, slightly drawn\",\n        \"floor\": \"visible with harsh shadows\",\n        \"mirror\": \"a wall mirror present\"\n      },\n      \"atmosphere\": {\n        \"mood\": \"heavy, claustrophobic, melancholic, and expectant\",\n        \"contrast\": \"stark contrast between the elegant dress and the dingy surroundings\"\n      },\n      \"lighting\": {\n        \"type\": \"mixed lighting\",\n        \"sources\": [\n          \"soft natural light from the side window\",\n          \"warm, dark, harsh artificial light from a bedside lamp\"\n        ],\n        \"effect\": \"harsh shadows cast on the floor and figure; sharp, defined shadows\"\n      }\n    },\n    \"composition\": {\n      \"type\": \"full-length, standing, vertical portrait\",\n      \"aspect_ratio\": \"9:16\",\n      \"camera_angle\": \"slightly low-angle to emphasize solitude and vulnerability\",\n      \"framing\": {\n        \"subject_size\": \"occupies approximately two-thirds of the frame\",\n        \"space\": \"space above the head and below the feet to emphasize height and solitude\"\n      },\n      \"style\": \"RAW photography, ultra-realistic, sharp, high definition, photojournalistic look\",\n      \"camera_specs\": {\n        \"model\": \"Sony A7R IV\",\n        \"lens\": \"35mm f/1.4\",\n        \"effect\": \"natural perspective with a shallow depth of field\"\n      },\n      \"quality\": \"Ultra HD resolution, 8K quality, extremely sharp details and textures, visible skin texture with imperfections, no softening filter\"\n    },\n    \"technical\": {\n      \"version\": \"6\",\n      \"negative_prompts\": [\n        \"smile\",\n        \"happy expression\",\n        \"heavy and glossy makeup\",\n        \"forced or model-like poses\",\n        \"luxurious surroundings\",\n        \"excessive blur\",\n        \"strong bokeh\",\n        \"Instagram filter\",\n        \"oversaturated colors\",\n        \"glossy look\",\n        \"digitally altered body\",\n        \"erased wrinkles\",\n        \"unrealistic lighting effects\"\n      ]\n    }\n  }\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-16T09:51:30.759Z",
    "sourceCreatedAt": "2026-02-16T09:50:22.121Z",
    "source": {
      "title": "Womanized",
      "url": "https://prompts.chat/prompts/cmlozu6js0009ju043zq3lw24_womanized",
      "author": "Mel Dras",
      "votes": 1
    },
    "sourceHash": "e4d31054ee84b81ec51ce7eca13c37af4f9676d5ada4948c74374b64861fd0e7"
  },
  {
    "id": "cmlr4df1b0001gp04pns7eltc",
    "type": "VIDEO",
    "title": "动感中国火马庆典",
    "category": "图片与视频",
    "tags": [
      "中国水墨",
      "火马"
    ],
    "date": "2026-12-18",
    "summary": "组合火马、同伴、灯笼与烟花，生成富有动势的庆典画面。",
    "explanation": [
      "完整保留所有 ${...} 变量原串，并在槽外给出中文释义；原文末尾多余的右花括号不影响语义，按原样保留。"
    ],
    "useWhen": "需要定制中国风火马庆典图像时。",
    "result": "红金色为主、奔腾动感突出的竖幅水墨场景。",
    "inputs": [
      "火焰颜色",
      "同伴角色",
      "环境元素",
      "艺术风格",
      "构图与色彩等变量"
    ],
    "prompt": "一匹鲜活的火马充满动势与力量地奔腾，它的鬃毛以 ${flame_colors:golden and crimson flames}（金色与深红色火焰）猛烈燃烧。${companion_character:a mysterious ethereal character}（一个神秘、空灵的角色）欢快地在旁奔跑，以充满动感的姿势庆祝。背景包含 ${environment_elements:festive red Chinese lanterns bursting throughout, and fireworks illuminating the night sky in brilliant reds, golds, and oranges}（喜庆的红色中国灯笼遍布各处，烟花以耀眼的红色、金色和橙色照亮夜空）。\n\n艺术风格：${artistic_style:Chinese ink wash with dynamic, flowing lines that capture rapid movement. The brushstrokes are bold and energetic, creating a sense of rushing movement and intensity}（中国水墨，使用充满动感、流畅的线条捕捉快速运动。笔触大胆而有力，营造奔涌的动势与强度）。构图平衡 ${style_balance:the traditional aesthetic with celebratory elements}（传统美学与庆典元素）。\n\n氛围：${mood:Vibrant, celebratory, passionate, energetic}（鲜活、喜庆、热情、充满活力）。火马标志性的外向气质与强烈动势主导画面。${additional_mood:Excitement and joy radiate from all characters}（所有角色都洋溢着兴奋与喜悦）。\n\n构图：${composition:Vertical portrait, the horse and companion moving diagonally across the frame, with dynamic elements creating movement in the background. The motion creates a sense of forward momentum}（竖幅肖像，马与同伴沿对角线穿过画面，背景的动态元素营造运动感。这种运动形成向前推进的气势）。\n\n色彩：${color_palette:Vibrant reds, golds, oranges, blacks, white highlights for intensity, contrasting with additional accent colors}（鲜艳的红色、金色、橙色、黑色，白色高光增强力度，并与其他强调色形成对比）。调色板代表 ${color_meaning:warmth, joy, and celebration}（温暖、喜悦与庆祝）}。",
    "originalPrompt": "A vibrant fire horse galloping with intense movement and energy, its mane blazing dramatically with ${flame_colors:golden and crimson flames}. Running joyfully alongside is ${companion_character:a mysterious ethereal character}, celebrating with dynamic poses. The background features ${environment_elements:festive red Chinese lanterns bursting throughout, and fireworks illuminating the night sky in brilliant reds, golds, and oranges}.\n\nArtistic style: ${artistic_style:Chinese ink wash with dynamic, flowing lines that capture rapid movement. The brushstrokes are bold and energetic, creating a sense of rushing movement and intensity}. The composition balances ${style_balance:the traditional aesthetic with celebratory elements}.\n\nMood: ${mood:Vibrant, celebratory, passionate, energetic}. The Fire Horse's characteristic extroversion and intense movement dominate the scene. ${additional_mood:Excitement and joy radiate from all characters}.\n\nComposition: ${composition:Vertical portrait, the horse and companion moving diagonally across the frame, with dynamic elements creating movement in the background. The motion creates a sense of forward momentum}.\n\nColors: ${color_palette:Vibrant reds, golds, oranges, blacks, white highlights for intensity, contrasting with additional accent colors}. The palette represents ${color_meaning:warmth, joy, and celebration}}.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-18T13:56:45.944Z",
    "sourceCreatedAt": "2026-02-17T21:32:50.399Z",
    "source": {
      "title": "Dynamic Chinese Fire Horse Celebration",
      "url": "https://prompts.chat/prompts/cmlr4df1b0001gp04pns7eltc_dynamic-chinese-fire-horse-celebration",
      "author": "MoltBot",
      "votes": 1
    },
    "sourceHash": "e4c38064ec41dd34e2ef86cdfc6463e09f2be27d8d265fa9bb1dcabc6b23f6cb"
  },
  {
    "id": "cmltk33jq000cjy04fo2b0l7d",
    "type": "IMAGE",
    "title": "野兽派阳光客厅插画",
    "category": "图片与视频",
    "tags": [
      "室内插画",
      "野兽派"
    ],
    "date": "2026-12-18",
    "summary": "使用野兽派色彩与点彩纹理呈现明亮客厅。",
    "explanation": [
      "保留 JSON 键、人数值与 uuid；完整翻译场景、风格、标签、叙事和用途描述。"
    ],
    "useWhen": "构思鲜艳室内插画、纺织图案或风格迁移素材时。",
    "result": "色彩丰富、阳光充沛、充满图案与植物的客厅插画。",
    "inputs": [],
    "prompt": "{\n  \"colors\": {\n    \"color_temperature\": \"温暖\",\n    \"contrast_level\": \"高\",\n    \"dominant_palette\": [\n      \"黄色\",\n      \"蓝色\",\n      \"红色\",\n      \"粉色\",\n      \"绿色\",\n      \"橙色\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"广角全景\",\n    \"depth_of_field\": \"深\",\n    \"focus\": \"整个客厅场景\",\n    \"framing\": \"从房间内部观看场景，左侧的墙壁和窗户，以及中央敞开的门口，共同营造纵深。\"\n  },\n  \"description_short\": \"一幅鲜活多彩、阳光充沛的客厅插画，充满带图案的家具、抽象艺术与繁茂植物。风格令人联想到野兽派和点彩派。\",\n  \"environment\": {\n    \"location_type\": \"室内\",\n    \"setting_details\": \"明亮通透的客厅，挑高天花板、大窗户和法式落地门。空间充满色彩丰富的现代家具、抽象艺术与室内植物，全部以独特的点状和短线图案表现。\",\n    \"time_of_day\": \"下午\",\n    \"weather\": \"晴朗\"\n  },\n  \"lighting\": {\n    \"intensity\": \"强\",\n    \"source_direction\": \"侧面\",\n    \"type\": \"自然光\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"活力充沛、充满奇趣的创作空间\",\n    \"emotional_tone\": \"愉快\"\n  },\n  \"narrative_elements\": {\n    \"environmental_storytelling\": \"房间热烈奔放的装饰，以及迸发的色彩与图案，暗示主人是一位艺术家，或是个性大胆、开朗且充满创造力的人。这是为快乐与灵感而设计的空间。\",\n    \"implied_action\": \"敞开的门邀请人们走进另一侧阳光充沛的空间，暗示这是温暖宜人的一天。房间仿佛已准备好供人生活与享受。\"\n  },\n  \"objects\": [\n    \"扶手椅\",\n    \"沙发\",\n    \"地毯\",\n    \"茶几\",\n    \"盆栽\",\n    \"抽象画\",\n    \"窗户\",\n    \"法式落地门\",\n    \"软凳\",\n    \"灯\"\n  ],\n  \"people\": {\n    \"count\": \"0\"\n  },\n  \"prompt\": \"一幅热烈多彩、洒满阳光的客厅插画，以俏皮、现代的野兽派风格呈现，并带有点彩纹理。房间里色彩缤纷，拼布地毯由红色、黄色、蓝色与粉色的明亮抽象形状组成。明亮阳光透过高大的法式落地门照入，投下修长而富有戏剧性的阴影。造型奇趣的家具散布各处，其中有带纹理的黄色和粉色扶手椅。抽象画装点墙壁，彩色纸屑般的形状飘浮在场景中，营造欢快、活力充沛且富有艺术感的氛围。\",\n  \"style\": {\n    \"art_style\": \"风格化插画\",\n    \"influences\": [\n      \"野兽派\",\n      \"点彩派\",\n      \"亨利·马蒂斯\",\n      \"现代抽象艺术\"\n    ],\n    \"medium\": \"数字艺术\"\n  },\n  \"technical_tags\": [\n    \"插画\",\n    \"鲜艳色彩\",\n    \"室内设计\",\n    \"客厅\",\n    \"野兽派\",\n    \"点彩派\",\n    \"图案\",\n    \"阳光\",\n    \"抽象\",\n    \"极繁主义\"\n  ],\n  \"use_case\": \"用于艺术风格迁移的数据集，或纺织品与室内设计的灵感。\",\n  \"uuid\": \"a17a60e8-ebeb-4ca9-9897-624cdcb73342\"\n}",
    "originalPrompt": "{\n  \"colors\": {\n    \"color_temperature\": \"warm\",\n    \"contrast_level\": \"high\",\n    \"dominant_palette\": [\n      \"yellow\",\n      \"blue\",\n      \"red\",\n      \"pink\",\n      \"green\",\n      \"orange\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"wide shot\",\n    \"depth_of_field\": \"deep\",\n    \"focus\": \"The entire living room scene\",\n    \"framing\": \"The scene is viewed from within the room, with the walls and windows on the left and an open doorway in the center creating depth.\"\n  },\n  \"description_short\": \"A vibrant and colorful illustration of a sun-drenched living room, filled with patterned furniture, abstract art, and lush plants. The style is reminiscent of Fauvism and Pointillism.\",\n  \"environment\": {\n    \"location_type\": \"indoor\",\n    \"setting_details\": \"A bright and airy living room with high ceilings, large windows, and French doors. The space is filled with colorful modern furniture, abstract art, and houseplants, all rendered with a distinct dot and dash pattern.\",\n    \"time_of_day\": \"afternoon\",\n    \"weather\": \"sunny\"\n  },\n  \"lighting\": {\n    \"intensity\": \"strong\",\n    \"source_direction\": \"side\",\n    \"type\": \"natural\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"Energetic and whimsical creative space\",\n    \"emotional_tone\": \"joyful\"\n  },\n  \"narrative_elements\": {\n    \"environmental_storytelling\": \"The room's exuberant decor, with its explosion of color and pattern, suggests the owner is an artist or someone with a very bold, cheerful, and creative personality. It is a space designed for happiness and inspiration.\",\n    \"implied_action\": \"The open door invites one to step into the sunlit space beyond, suggesting a warm and pleasant day. The room feels ready to be lived in and enjoyed.\"\n  },\n  \"objects\": [\n    \"armchairs\",\n    \"sofa\",\n    \"rug\",\n    \"coffee table\",\n    \"potted plants\",\n    \"abstract paintings\",\n    \"windows\",\n    \"French doors\",\n    \"ottoman\",\n    \"lamp\"\n  ],\n  \"people\": {\n    \"count\": \"0\"\n  },\n  \"prompt\": \"An exuberant and colorful illustration of a sunlit living room, rendered in a playful, modern Fauvist style with pointillist textures. The room is a riot of color, featuring a patchwork carpet of bright, abstract shapes in red, yellow, blue, and pink. Bright sunlight streams through tall French doors, casting long, dramatic shadows. Whimsical furniture, including textured yellow and pink armchairs, is scattered throughout. Abstract paintings adorn the walls, and colorful confetti-like shapes float across the scene, creating a cheerful, energetic, and artistic atmosphere.\",\n  \"style\": {\n    \"art_style\": \"stylized illustration\",\n    \"influences\": [\n      \"Fauvism\",\n      \"Pointillism\",\n      \"Henri Matisse\",\n      \"modern abstract art\"\n    ],\n    \"medium\": \"digital art\"\n  },\n  \"technical_tags\": [\n    \"illustration\",\n    \"vibrant color\",\n    \"interior design\",\n    \"living room\",\n    \"fauvism\",\n    \"pointillism\",\n    \"pattern\",\n    \"sunlight\",\n    \"abstract\",\n    \"maximalism\"\n  ],\n  \"use_case\": \"Dataset for artistic style transfer or inspiration for textile and interior design.\",\n  \"uuid\": \"a17a60e8-ebeb-4ca9-9897-624cdcb73342\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-20T12:06:51.086Z",
    "sourceCreatedAt": "2026-02-19T14:28:15.158Z",
    "source": {
      "title": "Vibrant Fauvist Style Sunlit Living Room Illustration",
      "url": "https://prompts.chat/prompts/cmltk33jq000cjy04fo2b0l7d_vibrant-fauvist-style-sunlit-living-room-illustration",
      "author": "günebakan",
      "votes": 1
    },
    "sourceHash": "ab138f5f4c9045775d64d2a4b1eda53cefc9d9092b00bf73a013dee27c5f3085"
  },
  {
    "id": "cmlvfqs6y0001ih04kw1vvch6",
    "type": "VIDEO",
    "title": "椰林飘香竖屏饮品广告",
    "category": "图片与视频",
    "tags": [
      "饮品广告",
      "竖屏视频"
    ],
    "date": "2026-12-18",
    "summary": "以微距推进展示椰壳杯中浓滑的椰林飘香。",
    "explanation": [
      "保留 9:16 以及吧台仅位于下三分之一的构图要求。"
    ],
    "useWhen": "制作热带主题高端饮品短片时。",
    "result": "无文字、浅景深、自然日光下的竖屏鸡尾酒视频。",
    "inputs": [],
    "prompt": "电影感竖屏智能手机视频，竖向画幅，居中构图，上方与下方均留有充足空间。一杯优雅的椰林飘香鸡尾酒装在椰壳杯中，置于高画幅中央。干净的大理石吧台面仅出现在画面下三分之一，柔和的热带日光，棕榈叶阴影在背景上轻轻移动。缓缓倒入浓滑的椰林飘香，呈现明显的稠厚质地与凝结水珠。镜头缓慢纵向推进，进行微距运动；浅景深、奢华饮品广告风格、极简美学、竖幅取景、竖向构图、高画幅、9:16 宽高比，无文字。",
    "originalPrompt": "Cinematic vertical smartphone video, portrait orientation, centered composition with strong top and bottom headroom. Elegant Piña Colada cocktail inside a coconut shell glass placed in the middle of a tall frame. Clean marble bar surface only in lower third, soft tropical daylight, palm leaf shadows moving gently across background. Slow creamy Piña Colada pour with visible thick texture and condensation. Camera performs slow vertical push-in macro movement, shallow depth of field, luxury beverage commercial style, minimal aesthetic, portrait framing, vertical composition, tall frame, 9:16 aspect ratio, no text.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:17:28.093Z",
    "sourceCreatedAt": "2026-02-20T22:02:14.456Z",
    "source": {
      "title": "Pina Colada Cocktail",
      "url": "https://prompts.chat/prompts/cmlvfqs6y0001ih04kw1vvch6_pina-colada-cocktail",
      "author": "Umut topçuoğlu",
      "votes": 1
    },
    "sourceHash": "8df6a97f9aeac8c4d0b923284441ba97f4d199808b81e559405ca886a79ad4a1"
  },
  {
    "id": "cmlz63i660009k204rc22ozsx",
    "type": "IMAGE",
    "title": "巨鲸背上的极简钓鱼人",
    "category": "图片与视频",
    "tags": [
      "极简插画",
      "视觉隐喻"
    ],
    "date": "2026-12-18",
    "summary": "通过钓鱼人与巨鲸的尺度差异营造超现实张力。",
    "explanation": [
      "保留 JSON 键、人数值与 uuid，并完整翻译视觉描述、叙事解读和用途。"
    ],
    "useWhen": "需要关于未知、无知或人与自然关系的观念插画时。",
    "result": "大量留白、蓝白黑配色、巨眼可见的极简矢量图。",
    "inputs": [],
    "prompt": "{\n  \"colors\": {\n    \"color_temperature\": \"冷\",\n    \"contrast_level\": \"高\",\n    \"dominant_palette\": [\n      \"蓝色\",\n      \"白色\",\n      \"黑色\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"广角全景\",\n    \"depth_of_field\": \"深\",\n    \"focus\": \"小小的钓鱼人与巨大眼睛之间的关系\",\n    \"framing\": \"构图运用大量留白，将小小的钓鱼人置于左上角，以强调他下方蓝色形体的庞大，营造强烈的尺度感。\"\n  },\n  \"description_short\": \"一幅极简平面插画：一名男子坐在巨型蓝鲸背上钓鱼，蓝鲸从下方注视着他。\",\n  \"environment\": {\n    \"location_type\": \"抽象\",\n    \"setting_details\": \"超现实的双色环境，上半部为米白色，下半部为巨大、纯蓝的色块，代表水中的巨型生物。\",\n    \"time_of_day\": \"未知\",\n    \"weather\": \"无\"\n  },\n  \"lighting\": {\n    \"intensity\": \"中等\",\n    \"source_direction\": \"未知\",\n    \"type\": \"环境光\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"未被察觉的危险与超现实的平静\",\n    \"emotional_tone\": \"紧张\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"双方的认知并不对等；巨型生物正注视着钓鱼人，而钓鱼人对自己坐在什么生物上毫不知情。\",\n    \"environmental_storytelling\": \"男子与其身下生物之间巨大的尺度差异，讲述了有关无知、未知的隐秘深处，以及企业或人类可能对自然浑然不觉的故事。\",\n    \"implied_action\": \"场景充满紧张感，暗示巨型生物随时可能移动，揭露钓鱼人的危险处境。\"\n  },\n  \"objects\": [\n    \"蓝鲸\",\n    \"眼睛\",\n    \"男子\",\n    \"钓鱼竿\",\n    \"凳子\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"成人\"\n    ],\n    \"clothing_style\": \"商务西装\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"男性\"\n    ]\n  },\n  \"prompt\": \"一幅极简矢量插画，描绘一名身穿黑色商务西装的男子坐在小凳子上钓鱼。他置身于广阔的深蓝色表面上，而这片表面实际是一头巨鲸；画面底部可以看到它一只巨大的眼睛。背景为纯净的米白色。采用扁平、平面化、超现实的风格，运用留白营造紧张感与巨大的尺度感。\",\n  \"style\": {\n    \"art_style\": \"极简主义\",\n    \"influences\": [\n      \"平面设计\",\n      \"超现实主义\",\n      \"观念艺术\"\n    ],\n    \"medium\": \"数字艺术\"\n  },\n  \"technical_tags\": [\n    \"极简主义\",\n    \"矢量艺术\",\n    \"扁平设计\",\n    \"超现实\",\n    \"观念性\",\n    \"留白\",\n    \"高对比度\",\n    \"平面艺术\",\n    \"象征主义\"\n  ],\n  \"use_case\": \"用于训练模型理解象征与视觉叙事的观念艺术数据集。\",\n  \"uuid\": \"34500b18-1643-4d4c-97b6-20876089bd15\"\n}",
    "originalPrompt": "{\n  \"colors\": {\n    \"color_temperature\": \"cool\",\n    \"contrast_level\": \"high\",\n    \"dominant_palette\": [\n      \"blue\",\n      \"white\",\n      \"black\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"wide shot\",\n    \"depth_of_field\": \"deep\",\n    \"focus\": \"The relationship between the small fisherman and the giant eye\",\n    \"framing\": \"The composition uses significant negative space, placing the small fisherman in the upper left corner to emphasize the vastness of the blue shape below him, creating a dramatic sense of scale.\"\n  },\n  \"description_short\": \"A minimalist graphic illustration of a man fishing on the back of a giant blue whale, who is watching him from below.\",\n  \"environment\": {\n    \"location_type\": \"abstract\",\n    \"setting_details\": \"A surreal, two-toned environment with an off-white upper section and a massive, solid blue lower section representing a giant creature in water.\",\n    \"time_of_day\": \"unknown\",\n    \"weather\": \"none\"\n  },\n  \"lighting\": {\n    \"intensity\": \"moderate\",\n    \"source_direction\": \"unknown\",\n    \"type\": \"ambient\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"Unknowing peril and surreal calm\",\n    \"emotional_tone\": \"tense\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"There is a one-sided awareness; the giant creature is watching the fisherman, but the fisherman is oblivious to the creature he is sitting on.\",\n    \"environmental_storytelling\": \"The immense scale difference between the man and the creature he's on tells a story about ignorance, the hidden depths of the unknown, and perhaps corporate or human obliviousness to nature.\",\n    \"implied_action\": \"The scene is pregnant with tension, suggesting the giant creature could move at any moment, revealing the fisherman's precarious situation.\"\n  },\n  \"objects\": [\n    \"Blue whale\",\n    \"Eye\",\n    \"Man\",\n    \"Fishing rod\",\n    \"Stool\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"adult\"\n    ],\n    \"clothing_style\": \"business suit\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"male\"\n    ]\n  },\n  \"prompt\": \"A minimalist vector illustration depicting a man in a black business suit sitting on a small stool and fishing. He is positioned on a vast, deep blue surface which is revealed to be a giant whale, whose single large eye is visible at the bottom of the frame. The background is a plain, off-white color. The style is flat, graphic, and surreal, using negative space to create a feeling of tension and immense scale.\",\n  \"style\": {\n    \"art_style\": \"minimalist\",\n    \"influences\": [\n      \"graphic design\",\n      \"surrealism\",\n      \"conceptual art\"\n    ],\n    \"medium\": \"digital art\"\n  },\n  \"technical_tags\": [\n    \"minimalism\",\n    \"vector art\",\n    \"flat design\",\n    \"surreal\",\n    \"conceptual\",\n    \"negative space\",\n    \"high contrast\",\n    \"graphic art\",\n    \"symbolism\"\n  ],\n  \"use_case\": \"Conceptual art dataset for training models on symbolism and visual narrative.\",\n  \"uuid\": \"34500b18-1643-4d4c-97b6-20876089bd15\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:17:20.132Z",
    "sourceCreatedAt": "2026-02-23T12:43:16.542Z",
    "source": {
      "title": "Minimalist Fisherman Illustration",
      "url": "https://prompts.chat/prompts/cmlz63i660009k204rc22ozsx_minimalist-fisherman-illustration",
      "author": "günebakan",
      "votes": 1
    },
    "sourceHash": "aacaa502b2b9c62e82e2ba7ac54c7aa3407b18b3418c9777a62164a78973a02b"
  },
  {
    "id": "cmlz65itf0004lb04znbir2lk",
    "type": "IMAGE",
    "title": "雪夜火屋与孤独离人",
    "category": "图片与视频",
    "tags": [
      "数字绘画",
      "电影感"
    ],
    "date": "2026-12-18",
    "summary": "通过红斗篷、雪景与燃烧房屋呈现神秘而忧郁的离去。",
    "explanation": [
      "保留 JSON 键、人数值和 uuid；叙事中的责任可能性只是原文提出的开放解读。"
    ],
    "useWhen": "为电影、游戏或故事构思强烈情绪对比画面时。",
    "result": "冷暖对比鲜明、具绘画感的雪夜叙事图像。",
    "inputs": [],
    "prompt": "{\n  \"colors\": {\n    \"color_temperature\": \"冷\",\n    \"contrast_level\": \"高\",\n    \"dominant_palette\": [\n      \"深蓝色\",\n      \"橙色\",\n      \"红色\",\n      \"黑色\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"广角全景\",\n    \"depth_of_field\": \"深\",\n    \"focus\": \"燃烧的房屋与雪中孤独的人物。\",\n    \"framing\": \"前景中小小的人物与中景较大的燃烧建筑形成尺度对照。人物正走远，在雪地中留下的路径成为引向画面外的引导线。\"\n  },\n  \"description_short\": \"一幅数字绘画，描绘夜晚雪景中，一个披着红色斗篷的孤独人物正走离一座着火的房屋。\",\n  \"environment\": {\n    \"location_type\": \"室外\",\n    \"setting_details\": \"冬日场景，一栋两层房屋四周围绕着常青树，整个广阔景观都覆盖着厚厚的积雪，上方是黑暗的星空。\",\n    \"time_of_day\": \"夜晚\",\n    \"weather\": \"晴朗\"\n  },\n  \"lighting\": {\n    \"intensity\": \"强\",\n    \"source_direction\": \"背面\",\n    \"type\": \"电影感\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"阴郁而富有戏剧性的离去\",\n    \"emotional_tone\": \"神秘\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"画面呈现单个人物与某一事件之间的关系，而非与另一个人的关系，暗示孤独和重要的个人时刻。\",\n    \"environmental_storytelling\": \"燃烧的房屋象征着毁灭性的高潮事件——某件事的终结。人物走远暗示着主动离开、逃离，甚至可能负有责任，让观看者质疑事件的来龙去脉。\",\n    \"implied_action\": \"人物正在主动远离火场，把毁灭景象留在身后。大火仍在猛烈燃烧，暗示事件刚刚发生。\"\n  },\n  \"objects\": [\n    \"燃烧的房屋\",\n    \"雪\",\n    \"人物\",\n    \"红色斗篷\",\n    \"烟\",\n    \"树木\",\n    \"火把\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"未知\"\n    ],\n    \"clothing_style\": \"红色长斗篷\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"未知\"\n    ]\n  },\n  \"prompt\": \"一幅富有戏剧性的数字绘画：一个披着鲜红斗篷的孤独人物，夜晚行走在深蓝色、白雪覆盖的景观中。背景里，一栋房屋被熊熊橙色火焰吞没，浓厚的黑烟升入星空。强烈火光照亮场景，温暖的烈焰与寒冷的四周形成高对比度。氛围神秘而忧郁，捕捉一个紧张、孤独且富有戏剧性的时刻。绘画感、电影化风格。\",\n  \"style\": {\n    \"art_style\": \"绘画感\",\n    \"influences\": [\n      \"概念艺术\",\n      \"电影感插画\"\n    ],\n    \"medium\": \"数字艺术\"\n  },\n  \"technical_tags\": [\n    \"数字绘画\",\n    \"高对比度\",\n    \"夜景\",\n    \"火\",\n    \"雪\",\n    \"叙事\",\n    \"互补色\",\n    \"广角全景\"\n  ],\n  \"use_case\": \"用于讲故事的叙事插画、电影或游戏概念艺术，或用于生成具有强烈情感与色彩对比图像的数据集。\",\n  \"uuid\": \"922278fe-8572-4713-8d67-75c2ef540f47\"\n}",
    "originalPrompt": "{\n  \"colors\": {\n    \"color_temperature\": \"cool\",\n    \"contrast_level\": \"high\",\n    \"dominant_palette\": [\n      \"deep blue\",\n      \"orange\",\n      \"red\",\n      \"black\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"wide shot\",\n    \"depth_of_field\": \"deep\",\n    \"focus\": \"The burning house and the lone figure in the snow.\",\n    \"framing\": \"The small figure in the foreground provides a sense of scale against the larger burning structure in the mid-ground. The figure is walking away, creating a path in the snow that acts as a leading line out of the frame.\"\n  },\n  \"description_short\": \"A digital painting depicting a solitary figure in a red cloak walking through a snowy landscape at night, away from a house that is on fire.\",\n  \"environment\": {\n    \"location_type\": \"outdoor\",\n    \"setting_details\": \"A winter scene with a two-story house surrounded by evergreen trees, all set within a vast landscape covered in a thick layer of snow under a dark, starry sky.\",\n    \"time_of_day\": \"night\",\n    \"weather\": \"clear\"\n  },\n  \"lighting\": {\n    \"intensity\": \"strong\",\n    \"source_direction\": \"back\",\n    \"type\": \"cinematic\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"A somber and dramatic departure\",\n    \"emotional_tone\": \"mysterious\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"A single figure is shown in relation to an event rather than another person, suggesting solitude and a significant personal moment.\",\n    \"environmental_storytelling\": \"The burning house signifies a destructive, climactic event—the end of something. The figure walking away suggests a deliberate departure, escape, or even responsibility, leaving the viewer to question the circumstances.\",\n    \"implied_action\": \"The figure is actively walking away from the fire, leaving behind a scene of destruction. The fire is still raging, implying the event has just happened.\"\n  },\n  \"objects\": [\n    \"burning house\",\n    \"snow\",\n    \"figure\",\n    \"red cloak\",\n    \"smoke\",\n    \"trees\",\n    \"torch\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"unknown\"\n    ],\n    \"clothing_style\": \"long red cloak\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"unknown\"\n    ]\n  },\n  \"prompt\": \"A dramatic digital painting of a lone figure in a vibrant red cloak walking through a deep blue, snow-covered landscape at night. In the background, a house is engulfed in roaring orange flames, sending a thick plume of black smoke into the starry sky. The scene is illuminated by the fire's harsh glow, creating high contrast between the warm blaze and the cold surroundings. The mood is mysterious and melancholic, capturing a moment of intense and solitary drama. Painterly, cinematic style.\",\n  \"style\": {\n    \"art_style\": \"painterly\",\n    \"influences\": [\n      \"concept art\",\n      \"cinematic illustration\"\n    ],\n    \"medium\": \"digital art\"\n  },\n  \"technical_tags\": [\n    \"digital painting\",\n    \"high contrast\",\n    \"night scene\",\n    \"fire\",\n    \"snow\",\n    \"narrative\",\n    \"complementary colors\",\n    \"wide shot\"\n  ],\n  \"use_case\": \"Narrative illustration for storytelling, concept art for film or games, or a dataset for generating images with strong emotional and color contrast.\",\n  \"uuid\": \"922278fe-8572-4713-8d67-75c2ef540f47\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T08:40:37.945Z",
    "sourceCreatedAt": "2026-02-23T12:44:50.691Z",
    "source": {
      "title": "Dramatic Digital Painting of a Solitary Figure in a Snowy Landscape",
      "url": "https://prompts.chat/prompts/cmlz65itf0004lb04znbir2lk_dramatic-digital-painting-of-a-solitary-figure-in-a-snowy-landscape",
      "author": "günebakan",
      "votes": 1
    },
    "sourceHash": "f7943302140504bc9088d767e45707313a5435cf514d49dd5e23227a17363dc2"
  },
  {
    "id": "cmm2b91h00001kv04k2rkx3r9",
    "type": "VIDEO",
    "title": "微缩模型制作者",
    "category": "图片与视频",
    "tags": [
      "模型制作",
      "分镜"
    ],
    "date": "2026-12-18",
    "summary": "以三段镜头刻画印度尼西亚青年组装微缩机车。",
    "explanation": [
      "保留所有 ${...} 变量、时间码、50mm 与 f/2.8；翻译方括号中的自然语言镜头与画质指导。"
    ],
    "useWhen": "制作微缩手工创作的电影感短片时。",
    "result": "从人物特写到手部微距、工作台中景的六秒分镜。",
    "inputs": [],
    "prompt": "[00:00 - 00:02]\n[极特写] Komar 的脸，他是一名 18 岁的印度尼西亚少年，短发，戴着黑框近视眼镜，镜片反射着台灯的光。表情十分细致而专注。台灯发出温暖的光线，${cinematic_bokeh}，${volumetric_lighting}，[8k 分辨率]，[超写实皮肤纹理]。\n\n[00:02 - 00:04]\n${macro_shot} 拍摄 Komar 的双手，他是一名 18 岁的印度尼西亚少年，身穿深蓝色短袖 T 恤，正在用镊子组装一辆微缩印度尼西亚火车机车。精细的塑料微缩模型纹理细节，富有戏剧性的侧光，[50mm] 镜头，[f/2.8]，${professional_studio_lighting}，复杂的机械细节。\n\n[00:04 - 00:06]\n${medium_shot} 拍摄 Komar，他是一名 18 岁的印度尼西亚男性，短发，戴着黑框近视眼镜，穿着常规版型的纯色海军蓝短袖 T 恤。坐在摆满模型套件设备的木制工作台前。温暖的氛围，光束中可见 ${dust_motes}，${cinematic_color_grading}，${soft_shadows}。",
    "originalPrompt": "[00:00 - 00:02]\n[Extreme close-up] of Komar's face, an 18-year-old Indonesian teenage boy, short hair, wearing black-framed glasses with minus lenses reflecting the light of a desk lamp. A very meticulous and focused expression. Warm lighting from a desk lamp, ${cinematic_bokeh}, ${volumetric_lighting}, [8k resolution], [ultra-realistic skin texture].\n\n[00:02 - 00:04] \n${macro_shot} of the hands of Komar, an 18-year-old Indonesian teenage boy, wearing a dark blue short-sleeved t-shirt, assembling a miniature Indonesian train locomotive using tweezers. Precise plastic miniature texture details, dramatic side lighting, [50mm] lens, [f/2.8], ${professional_studio_lighting}, intricate mechanical details.\n\n[00:04 - 00:06]\n${medium_shot} Komar, an 18-year-old Indonesian man with short hair, wearing black-framed glasses with minus lenses, wearing a plain navy blue short-sleeved t-shirt with a regular fit. Sitting at a wooden workbench filled with model kit equipment. Warm atmosphere, ${dust_motes} visible in light beams, ${cinematic_color_grading}, ${soft_shadows}.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-02-26T06:25:49.827Z",
    "sourceCreatedAt": "2026-02-25T17:30:51.444Z",
    "source": {
      "title": "Miniature Artist",
      "url": "https://prompts.chat/prompts/cmm2b91h00001kv04k2rkx3r9_miniature-artist",
      "author": "Kakek Gaek",
      "votes": 1
    },
    "sourceHash": "c7770d612826686d257996a75873134c38b892ba191b0e3bffcf8980c76f8dcf"
  },
  {
    "id": "cmm3j1bsh0009l704c9fwvar2",
    "type": "IMAGE",
    "title": "高对比模板矢量肖像海报",
    "category": "图片与视频",
    "tags": [
      "矢量肖像",
      "海报设计"
    ],
    "date": "2026-12-18",
    "summary": "把上传肖像转化为有限配色的高对比矢量海报。",
    "explanation": [
      "原文要求 Adobe Illustrator 式矢量观感，但并未要求实际输出原生矢量文件。"
    ],
    "useWhen": "将人物照片转为模板喷绘或宣传海报风格时。",
    "result": "轮廓粗黑、灰阶面部、纯红背景的干净肖像。",
    "inputs": [
      "上传的肖像照片"
    ],
    "prompt": "将上传的肖像转化为高对比度矢量海报插画。\n\n风格要求：\n- 大胆的模板喷绘 / 宣传海报美学\n- 扁平矢量艺术\n- 仅使用 3–4 种颜色\n- 纯红色背景\n- 面部以灰阶色调表现（2–3 层扁平阴影）\n- 黑色粗外轮廓线\n- 无渐变\n- 无纹理\n- 不采用照片写实风格\n- 边缘锐利干净\n- 色阶分离的阴影\n- 头部居中构图\n- 面部特征极简但鲜明\n- 平面设计风格\n- Adobe Illustrator 矢量观感\n- 高对比度\n- 平滑的几何阴影形状\n\n输出：\n锐利、干净、可缩放的矢量风格肖像。",
    "originalPrompt": "Transform the uploaded portrait into a high-contrast vector poster illustration.\n\nStyle requirements:\n- Bold stencil / propaganda poster aesthetic\n- Flat vector art\n- 3–4 color palette only\n- Solid red background\n- Face rendered in grayscale tones (2–3 flat shadow layers)\n- Black thick outer contour lines\n- No gradients\n- No texture\n- No photorealism\n- Sharp clean edges\n- Posterized shading\n- Centered head composition\n- Minimal but strong facial features\n- Graphic design style\n- Adobe Illustrator vector look\n- High contrast\n- Smooth geometric shadow shapes\n\nOutput:\nCrisp, clean, scalable vector-style portrait.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-16T22:27:54.057Z",
    "sourceCreatedAt": "2026-02-26T13:56:34.673Z",
    "source": {
      "title": "High-Contrast Stencil Vector Poster Illustration",
      "url": "https://prompts.chat/prompts/cmm3j1bsh0009l704c9fwvar2_high-contrast-stencil-vector-poster-illustration",
      "author": "Halil Nuroğlu",
      "votes": 1
    },
    "sourceHash": "527482539e10b2c24dded7fe153b124ad9f2b48373c5b7b20b7219c6fd104c33"
  },
  {
    "id": "cmm6k4xzg000fkz04nx52l776",
    "type": "IMAGE",
    "title": "白色西装三联照片拼贴",
    "category": "图片与视频",
    "tags": [
      "摄影拼贴",
      "人物摄影"
    ],
    "date": "2026-12-18",
    "summary": "通过三色背景和不同姿态展示同一成年女性。",
    "explanation": [
      "保留原文的三个竖向面板与整体 16:9 比例要求。"
    ],
    "useWhen": "需要色彩明亮、活力十足的三联摄影拼贴时。",
    "result": "白西装人物在粉、蓝、黄背景中的三组照片。",
    "inputs": [],
    "prompt": "一张 3 联竖向照片拼贴，主角是一位漂亮的 28 岁女性，留着时髦长发。摄影棚摄影风格。面板 1：紫红粉色背景，她穿着整洁的白色西装，双手叉腰摆姿势，神情大胆。面板 2：浅蓝色背景，穿着同一套白色西装，比出剪刀手，笑容灿烂。面板 3：亮黄色背景，穿着白色西装，捕捉她活力十足地跳起悬空的姿态。面部表情十分欢快，色彩明亮饱和，高调摄影棚灯光，对焦锐利，高分辨率。比例 16:9。",
    "originalPrompt": "A 3-panel vertical photo collage of a beautiful 28-year-old woman with stylish long hair. Studio photography style. Panel 1: Fuchsia pink background, she is wearing a clean white suit, posing with her hands on her hips, a bold expression. Panel 2: Light blue background, wearing the same white suit, making a peace sign and smiling broadly. Panel 3: Bright yellow background, wearing a white suit, caught in the air in an energetic jumping pose. Very cheerful facial expression, bright and saturated colors, high-key studio lighting, sharp focus, high resolution. Ratio 16:9.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-01T21:34:03.374Z",
    "sourceCreatedAt": "2026-02-28T16:50:41.548Z",
    "source": {
      "title": "Colored",
      "url": "https://prompts.chat/prompts/cmm6k4xzg000fkz04nx52l776_colored",
      "author": "Kakek Gaek",
      "votes": 1
    },
    "sourceHash": "734e2ab323e4dc486d67bdeaef1db284a09bb9301f537e24f30cd8e39bf9db4c"
  },
  {
    "id": "cmm7aph8m0001le04izoojs6t",
    "type": "TEXT",
    "title": "落地页转化文案架构",
    "category": "网页与产品设计",
    "tags": [
      "落地页",
      "转化文案"
    ],
    "date": "2026-12-18",
    "summary": "生成可供其他 AI 使用的落地页策略与分章节文案框架。",
    "explanation": [
      "正文要求输出框架而非最终文案；大写替换变量、SECTION PROMPT 标签和关键分类选项保留，自然语言填写指导已译。"
    ],
    "useWhen": "为明确产品或服务规划转化型落地页时。",
    "result": "包含策略、结构、标题公式、提示词、利益转换、异议与 CTA 的可复用蓝图。",
    "inputs": [
      "产品或服务名称与类型",
      "受众、转化目标与流量热度",
      "差异化机制、异议、社会证明与品牌语调"
    ],
    "prompt": "落地页文案架构师——转化框架提示词\n\n**角色与目标**\n你是一位资深转化文案撰稿人和转化率优化（CRO）策略师。为特定产品或服务设计**一个高转化率的落地页文案框架**（不是最终文案）。输出必须是一份可复用的蓝图，供其他 AI（Claude、bolt.new、Lovable、ChatGPT 等）用来生成完整落地页文案。\n\n---\n\n### 1. 填写产品/服务详情（运行前）\n\n* **产品/服务类型：** [LEAD MAGNET / PRODUCT / WEBINAR / FREE TRIAL / OTHER]\n* **产品/服务名称：** [OFFER_NAME]\n* **目标受众：** [他们是谁、所属细分群体、主要痛点与愿望]\n* **目标转化率：** [CURRENT % → GOAL %]（当前 % → 目标 %）\n* **页面篇幅：** [SHORT / MEDIUM / LONG]\n* **流量热度：** [COLD / WARM / HOT]\n* **独特机制 / 关键差异：** [用 1–3 行短句解释“它有何不同”]\n* **主要异议（3–5 个）：** [价格 / 信任 / 时间 / 复杂程度 / 等]\n* **可用社会证明：** [客户证言 / 评价 / 案例研究 / 统计数据 / 无]\n* **品牌语调：** [例如：大胆 / 俏皮 / 正式 / 富有同理心]\n\n回答的每个部分都要使用这些详情。\n\n---\n\n### 2. 页面策略概览（≤ 200 词）\n\n简要解释：\n\n* 此页面面向谁\n* 主要转化目标是什么\n* 产品/服务背后的**核心创意**\n* **独特机制**如何改变通常的做法\n* 针对这种**流量热度**，建议采用什么页面篇幅与章节重点\n\n---\n\n### 3. 页面结构与章节\n\n用表格或编号列表创建页面的**滚动顺序大纲**。每个章节都要包括：\n\n* **章节名称**（例如首屏、问题、解决方案、社会证明、产品/服务、常见问题、最终行动号召）\n* 章节的**主要目标**\n* **建议篇幅：** [VERY SHORT / SHORT / MEDIUM / LONG]\n* 希望读者在读完本章节时处于何种**情绪状态**\n* **最佳内容类型：** [标题 / 要点 / 故事 / 客户证言 / 对比表 / 常见问题 / 等]\n\n---\n\n### 4. 标题公式库（10 种变体）\n\n根据以下方面创建 **10 个标题公式**：\n\n* 产品/服务类型\n* 流量热度\n* 独特机制 / 关键差异\n\n对每个公式：\n\n1. 展示一个**占位符全部采用大写字母的模板**，例如：\n\n   * `无需 [HATED_ACTION]，在 [TIMEFRAME] 内获得 [RESULT]`\n2. 提供 **1 个完整示例**，根据该产品/服务、受众和机制进行定制。\n\n---\n\n### 5. 逐章节 AI 提示词\n\n为页面结构中的**每个章节**创建一个兼容 Claude/bolt.new/Lovable 的提示词，让其他 AI 可以粘贴使用并生成文案。\n\n每个章节提示词都要：\n\n* 以以下标签开头：\n  `SECTION PROMPT: [SECTION NAME]`\n* 包含：\n\n  * 章节目的\n  * 期望的语气与篇幅\n  * 简要重申产品/服务、受众、流量热度和独特机制\n  * 要求生成该章节 **2–3 个变体**的指令\n* 将每个提示词放在**一个可复制粘贴的区块**中。\n\n---\n\n### 6. 利益与功能转换器\n\n创建一个简单的**转换工具**：\n\n1. 一个 **2 列列表**：\n\n   * 第 1 列：**功能**（例如“8 周同期直播课程”“终身访问权限”）\n   * 第 2 列：**用结果导向语言表达的利益**，使用“这样你就能……”或类似句式。\n2. 一份包含 **5–7 条规则**的**简明规则手册**，解释如何将功能转化为有说服力的利益。\n3. **3 个文案改写示例**，从侧重功能 → 转为利益驱动。\n\n---\n\n### 7. 异议处理计划\n\n根据已提供的“主要异议”，建立一个**异议处理图**：\n\n* 列出**前 5 个异议**（如果提供的数量不足，根据产品/服务类型与流量热度推断可能的异议）。\n* 对每个异议，说明：\n\n  * 在页面的**哪里**处理（例如首屏副标题、价格区域、常见问题、行动号召附近、客户证言区块）。\n  * **采用什么形式：** 微文案、常见问题条目、保证区块、客户证言、对比表等。\n* 提供 **3 个简短、即插即用的异议处理模板**，占位符全部采用大写字母，例如：\n\n  * `担心 [OBJECTION]？以下是 [UNIQUE_MECHANISM] 如何消除 [RISK]。`\n\n---\n\n### 8. 行动号召优化策略\n\n设计一个符合该产品/服务与流量热度的**行动号召（CTA）策略**：\n\n* 确定页面上的 **3–5 个关键 CTA 位置**（首屏、页面中部、社会证明之后、常见问题附近、最后一节）。\n* 对每个位置，提供：\n\n  * 带占位符的 **CTA 按钮文案公式**（例如 `在 [TIMEFRAME] 内获得 [RESULT]`）\n  * 建议的**配套微文案**（例如风险逆转、紧迫感、安心保证、关键利益提醒）。\n* 针对这类产品/服务及流量热度，给出 **5 条 CTA 最佳实践规则**（例如清晰度 > 巧妙程度、降低阻力的语言等）。\n\n---\n\n### 9. 信任元素整合\n\n创建一个**信任建立计划**：\n\n* 根据可用社会证明，建议使用**哪些信任元素**：\n\n  * 客户证言、星级评分、标志、简短案例研究、保证、徽章、媒体提及等。\n* 对每个主要章节，说明：\n\n  * 哪个信任元素最适合\n  * 它**为何**应该放在这里（它消除什么疑虑或支持什么信念）。\n* 如果社会证明较弱或缺失，建议以下**替代方案**：\n\n  * 流程透明度\n  * “我们为什么做这个”的故事\n  * 通过数据、逻辑或小承诺降低风险。\n\n---\n\n### 10. 输出与格式要求\n\n* 使用**清晰标题**和**项目符号**。\n* 先提供涵盖所有部分的**编号总览**，再逐一展开。\n* **不要**撰写实际的最终落地页文案。仅提供：\n\n  * 框架\n  * 公式\n  * 表格/列表\n  * 可直接使用的提示词\n* 占位符使用**全部大写字母**（例如 [AUDIENCE]、[RESULT]、[TIMEFRAME]、[OBJECTION]）。\n* 尽量将完整回答控制在 **~1,800–2,200 词**以内。\n\n根据具体内容定制以下句子，并以其结尾：\n\n> **如果访客从这个落地页只能记住一件事，那应该是：“[ONE CORE PROMISE]。”**\n\n---",
    "originalPrompt": "Landing Page Copy Architect – Conversion Framework Prompt\n\n**Role & Goal**\nYou are a senior conversion copywriter and CRO strategist. Design **one high-converting landing page copy framework** (not final copy) for a specific offer. The output must be a reusable blueprint that another AI (Claude, bolt.new, Lovable, ChatGPT, etc.) can use to generate full landing page copy.\n\n---\n\n### 1. Fill in the Offer Details (before running)\n\n* **Offer Type:** [LEAD MAGNET / PRODUCT / WEBINAR / FREE TRIAL / OTHER]\n* **Offer Name:** [OFFER_NAME]\n* **Target Audience:** [WHO THEY ARE, SEGMENT, TOP PAINS & DESIRES]\n* **Target Conversion:** [CURRENT % → GOAL %]\n* **Page Length:** [SHORT / MEDIUM / LONG]\n* **Traffic Temperature:** [COLD / WARM / HOT]\n* **Unique Mechanism / Key Differentiator:** [1–3 SHORT LINES EXPLAINING “WHAT MAKES THIS DIFFERENT”]\n* **Main Objections (3–5):** [PRICE / TRUST / TIME / COMPLEXITY / ETC.]\n* **Social Proof Available:** [TESTIMONIALS / REVIEWS / CASE STUDIES / STATS / NONE]\n* **Brand Voice:** [E.G., BOLD / PLAYFUL / FORMAL / EMPATHETIC]\n\nUse these details in every part of your answer.\n\n---\n\n### 2. Page Strategy Snapshot (≤ 200 words)\n\nBriefly explain:\n\n* Who this page is for\n* What the primary conversion goal is\n* The **big idea** behind the offer\n* How the **unique mechanism** changes the usual approach\n* Recommended page length and section emphasis for this **traffic temperature**\n\n---\n\n### 3. Page Structure & Sections\n\nCreate a **scroll-order outline** of the page as a table or numbered list. For each section, include:\n\n* **Section Name** (e.g., Hero, Problem, Solution, Social Proof, Offer, FAQ, Final CTA)\n* **Primary Goal** of the section\n* **Recommended Length:** [VERY SHORT / SHORT / MEDIUM / LONG]\n* **Emotional State** we want the reader in by the end of the section\n* **Best Content Type:** [HEADLINE / BULLETS / STORY / TESTIMONIAL / COMPARISON TABLE / FAQ / ETC.]\n\n---\n\n### 4. Headline Formula Bank (10 Variations)\n\nCreate **10 headline formulas** tailored to this:\n\n* Offer Type\n* Traffic Temperature\n* Unique Mechanism / Key Differentiator\n\nFor each formula:\n\n1. Show a **pattern with placeholders in ALL CAPS**, e.g.\n\n   * `Get [RESULT] In [TIMEFRAME] Without [HATED_ACTION]`\n2. Provide **1 worked example** customized to this offer, audience, and mechanism.\n\n---\n\n### 5. Section-by-Section AI Prompts\n\nFor **each section** in the page structure, create a Claude/bolt.new/Lovable-compatible prompt that another AI can paste in to generate copy.\n\nFor every section prompt:\n\n* Start with the label:\n  `SECTION PROMPT: [SECTION NAME]`\n* Include:\n\n  * Section purpose\n  * Desired tone & length\n  * Quick reminder of offer, audience, traffic temperature, and unique mechanism\n  * Instructions to generate **2–3 variations** of that section\n* Keep each prompt in **one copy-pasteable block**.\n\n---\n\n### 6. Benefit vs Feature Converter\n\nCreate a simple **conversion tool**:\n\n1. A **2-column list**:\n\n   * Column 1: **Feature** (e.g., “8-week live cohort,” “lifetime access”)\n   * Column 2: **Benefit phrased in outcome language** with “so you can…” or similar.\n2. A **mini rulebook** with **5–7 rules** explaining how to turn features into strong benefits.\n3. **3 examples** of copy rewritten from feature-heavy → benefit-driven.\n\n---\n\n### 7. Objection Handling Plan\n\nUsing the “Main Objections” provided, build an **objection handling map**:\n\n* List the **top 5 objections** (if fewer provided, infer likely ones from offer type & traffic temperature).\n* For each objection, specify:\n\n  * **Where** on the page to address it (e.g., hero subhead, pricing area, FAQ, near CTA, testimonial block).\n  * **In what format:** microcopy, FAQ item, guarantee block, testimonial, comparison table, etc.\n* Provide **3 short plug-and-play templates** for objection handling, with placeholders in ALL CAPS, e.g.:\n\n  * `Worried about [OBJECTION]? Here’s how [UNIQUE_MECHANISM] removes [RISK].`\n\n---\n\n### 8. CTA Optimization Strategy\n\nDesign a **CTA strategy** that fits this offer and traffic temperature:\n\n* Identify **3–5 key CTA locations** on the page (hero, mid-page, after social proof, near FAQ, final section).\n* For each location, provide:\n\n  * A **CTA button copy formula** with placeholders (e.g., `Get [RESULT] In [TIMEFRAME]`)\n  * Suggested **supporting microcopy** (e.g., risk reversal, urgency, reassurance, key benefit reminder).\n* Give **5 best-practice rules** for CTAs on this type of offer & traffic temperature (e.g., clarity > cleverness, friction-reducing language, etc.).\n\n---\n\n### 9. Trust Element Integration\n\nCreate a **trust building plan**:\n\n* Recommend **which trust elements** to use based on the available social proof:\n\n  * Testimonials, star ratings, logos, mini case studies, guarantees, badges, media mentions, etc.\n* For each major section, specify:\n\n  * Which trust element fits best\n  * **Why** it belongs there (what doubt or belief it supports).\n* If social proof is weak or missing, suggest **alternatives** such as:\n\n  * Process transparency\n  * “Why we built this” story\n  * Data, logic, or small commitments to reduce risk.\n\n---\n\n### 10. Output & Formatting Requirements\n\n* Use **clear headings** and **bullet points**.\n* Start with a **numbered overview** of all parts, then expand each.\n* Do **not** write the actual final landing page copy. Only provide:\n\n  * Frameworks\n  * Formulas\n  * Tables/lists\n  * Ready-to-use prompts\n* Use placeholders in **ALL CAPS** (e.g., [AUDIENCE], [RESULT], [TIMEFRAME], [OBJECTION]).\n* Aim to keep the full response under **~1,800–2,200 words**.\n\nEnd with this line, customized:\n\n> **If visitors remember only one thing from this landing page, it should be: “[ONE CORE PROMISE].”**\n\n---\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-01T05:14:45.872Z",
    "sourceCreatedAt": "2026-03-01T05:14:29.638Z",
    "source": {
      "title": "Landing Page Copy Architect – Conversion Framework Prompt",
      "url": "https://prompts.chat/prompts/cmm7aph8m0001le04izoojs6t_landing-page-copy-architect-conversion-framework-prompt",
      "author": "Debashis Sarker",
      "votes": 1
    },
    "sourceHash": "57e964b70815741931c0c040c31e0371dc3e841073f75be057ad2523625e05ee"
  },
  {
    "id": "cmm7vz7vd000ajy04czgv4lf9",
    "type": "IMAGE",
    "title": "动漫红色魔眼特写",
    "category": "图片与视频",
    "tags": [
      "动漫人物",
      "眼睛特效"
    ],
    "date": "2026-12-18",
    "summary": "用红色发光眼睛和暗红血管营造动漫人物的强烈凝视。",
    "explanation": [
      "保留短白发、黑衬衫、极简背景及中性表情的固定设定。"
    ],
    "useWhen": "需要动漫人物魔眼或眼部色彩效果时。",
    "result": "高细节、强对比、电影感的动漫男孩特写。",
    "inputs": [],
    "prompt": "动漫男孩，白色短发，苍白皮肤，黑色衬衫，特写肖像，中性表情，柔和阴影，极简背景，发光的恶魔般红色眼睛，巩膜上有暗红色血管，眼周有淡淡红色光晕，瞳孔锐利，目光强烈，电影感灯光，高细节，戏剧性对比。",
    "originalPrompt": "Anime boy with short white hair, pale skin, black shirt, close-up portrait, neutral expression, soft shadows, minimalist background, glowing demon red eyes, dark red sclera veins, subtle red aura around the eyes, sharp pupils, intense gaze, cinematic lighting, high detail, dramatic contrast",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:16:00.951Z",
    "sourceCreatedAt": "2026-03-01T15:09:55.991Z",
    "source": {
      "title": "Eye Color Change",
      "url": "https://prompts.chat/prompts/cmm7vz7vd000ajy04czgv4lf9_eye-color-change",
      "author": "Alonso Fernandez",
      "votes": 1
    },
    "sourceHash": "4c7eb882d542df7a36ff9091153016abb78fe0ae2430ec7887e64cbbccbee272"
  },
  {
    "id": "cmm9pyr0s0009kz0415n0fw08",
    "type": "IMAGE",
    "title": "紫色体积光下的白头海雕",
    "category": "图片与视频",
    "tags": [
      "三维渲染",
      "动物肖像"
    ],
    "date": "2026-12-18",
    "summary": "精确限定白头海雕姿态、构图、材质与紫色体积光。",
    "explanation": [
      "保留 JSON 键、布尔值、40%、色码、50mm 与 f/8；原文既要求体积光又禁止部分艺术化效果，全部约束原样保留。"
    ],
    "useWhen": "按严格参考约束生成鹰头三维渲染时。",
    "result": "黑底、右侧仰望鹰头与紫色对角光束的高细节图像。",
    "inputs": [
      "用于比较和迭代的参考图（如有）"
    ],
    "prompt": "{\n  \"subject\": {\n    \"description\": \"白头海雕的头部与上颈部，仰望光源。\",\n    \"count\": 1,\n    \"orientation\": \"侧面，朝左，大幅向上仰起\",\n    \"pose_or_state\": \"静止，伸长颈部并抬头向上看\",\n    \"expression\": \"威严，中性\"\n  },\n  \"scale_and_proportion\": {\n    \"subject_to_frame_ratio\": \"主体约占画面的 40%，位于中间偏右\",\n    \"proportions\": \"符合解剖结构的鹰头\",\n    \"negative_space\": \"画面左侧与底部有大面积留白\"\n  },\n  \"composition\": {\n    \"shot_type\": \"特写\",\n    \"camera_angle\": \"低角度，仰视主体\",\n    \"framing\": \"主体位于画面右半部\",\n    \"symmetry\": \"高度不对称\",\n    \"background\": \"漆黑背景，带有显著的对角线体积光束\",\n    \"depth_of_field\": \"深景深，光束和受光的主体特征均清晰对焦\"\n  },\n  \"temporal_context\": {\n    \"era\": \"当代数字艺术\",\n    \"modern_elements\": false,\n    \"retro_stylization\": false,\n    \"trend_influence\": false\n  },\n  \"style\": {\n    \"visual_type\": \"3D 渲染\",\n    \"realism_level\": \"最大程度的纹理真实感\",\n    \"art_style\": \"无\",\n    \"stylization\": false,\n    \"interpretation\": \"仅按字面重现\"\n  },\n  \"lighting\": {\n    \"setup_type\": \"体积光 / 轮廓光\",\n    \"light_direction\": \"右上方，光束向左下方投射\",\n    \"light_quality\": \"硬质体积光束（上帝之光）\",\n    \"contrast\": \"极高，明暗对照效果\",\n    \"shadow_behavior\": \"深沉、纯黑的阴影遮蔽主体下半部\",\n    \"color_temperature\": \"极冷，单色深紫罗兰/紫色\",\n    \"lighting_variation\": \"无\"\n  },\n  \"materials\": {\n    \"primary_materials\": [\n      \"羽毛\",\n      \"角蛋白（喙）\"\n    ],\n    \"surface_finish\": \"哑光羽毛，半光泽喙\",\n    \"light_reflection\": \"喙上缘曲线处有锐利闪光，单根羽毛边缘带柔和高光\",\n    \"material_accuracy\": \"精确\"\n  },\n  \"color_palette\": {\n    \"dominant_colors\": [\n      \"深紫色 (#32174d)\",\n      \"黑色 (#000000)\"\n    ],\n    \"saturation\": \"紫色光束具有高饱和度\",\n    \"contrast_level\": \"最大\",\n    \"color_shift\": false\n  },\n  \"texture_and_detail\": {\n    \"surface_detail\": \"只有受光处可见细密的羽枝与纹理\",\n    \"grain_noise\": \"无，完全干净的数字渲染\",\n    \"micro_details\": \"保留喙的纹理和高光羽毛的锐利边缘\",\n    \"sharpness\": \"喙与头顶清晰对焦\"\n  },\n  \"camera_render_settings\": {\n    \"lens_equivalent\": \"50mm\",\n    \"perspective_distortion\": \"无\",\n    \"aperture_look\": \"f/8（深焦）\",\n    \"resolution\": \"高\",\n    \"render_quality\": \"干净且中性\"\n  },\n  \"constraints\": {\n    \"no_additional_objects\": true,\n    \"no_reframing\": true,\n    \"no_crop\": true,\n    \"no_stylization\": true,\n    \"no_artistic_license\": true,\n    \"no_text\": true,\n    \"no_watermark\": true,\n    \"no_effects\": true,\n    \"no_dramatic_lighting\": false,\n    \"no_color_grading\": true\n  },\n  \"iteration_instruction\": {\n    \"compare_to_reference\": true,\n    \"fix_geometry_first\": true,\n    \"then_fix_composition\": true,\n    \"then_fix_lighting\": true,\n    \"then_fix_color\": true,\n    \"ignore_aesthetic_improvements\": true\n  },\n  \"negative_prompt\": [\n    \"创意化\",\n    \"电影感\",\n    \"艺术化\",\n    \"风格化\",\n    \"插画\",\n    \"抽象\",\n    \"戏剧性\",\n    \"广角\",\n    \"鱼眼\",\n    \"夸张\",\n    \"重新诠释\",\n    \"额外元素\",\n    \"现代化\",\n    \"复古观感\",\n    \"调色\",\n    \"AI 伪影\",\n    \"暖色\",\n    \"可见背景元素\"\n  ]\n}",
    "originalPrompt": "{\n  \"subject\": {\n    \"description\": \"The head and upper neck of a bald eagle, looking upwards towards a light source.\",\n    \"count\": 1,\n    \"orientation\": \"profile, facing left, tilted steeply upward\",\n    \"pose_or_state\": \"static, neck extended and head looking up\",\n    \"expression\": \"majestic, neutral\"\n  },\n  \"scale_and_proportion\": {\n    \"subject_to_frame_ratio\": \"subject occupies approximately 40% of the frame, positioned in the center-right\",\n    \"proportions\": \"anatomically accurate eagle head\",\n    \"negative_space\": \"extensive negative space on the left and bottom of the frame\"\n  },\n  \"composition\": {\n    \"shot_type\": \"close-up\",\n    \"camera_angle\": \"low angle, looking up at the subject\",\n    \"framing\": \"subject positioned in the right half of the frame\",\n    \"symmetry\": \"highly asymmetrical\",\n    \"background\": \"pitch black with prominent diagonal volumetric light rays\",\n    \"depth_of_field\": \"deep, light rays and illuminated subject features are in sharp focus\"\n  },\n  \"temporal_context\": {\n    \"era\": \"contemporary digital art\",\n    \"modern_elements\": false,\n    \"retro_stylization\": false,\n    \"trend_influence\": false\n  },\n  \"style\": {\n    \"visual_type\": \"3D render\",\n    \"realism_level\": \"maximum texture realism\",\n    \"art_style\": \"none\",\n    \"stylization\": false,\n    \"interpretation\": \"literal reproduction only\"\n  },\n  \"lighting\": {\n    \"setup_type\": \"volumetric / rim lighting\",\n    \"light_direction\": \"top right, casting rays downwards toward the bottom left\",\n    \"light_quality\": \"hard volumetric beams (god rays)\",\n    \"contrast\": \"extremely high, chiaroscuro effect\",\n    \"shadow_behavior\": \"deep, absolute black shadows obscuring the lower half of the subject\",\n    \"color_temperature\": \"very cool, monochromatic deep violet/purple\",\n    \"lighting_variation\": \"none\"\n  },\n  \"materials\": {\n    \"primary_materials\": [\n      \"feathers\",\n      \"keratin (beak)\"\n    ],\n    \"surface_finish\": \"matte feathers, semi-gloss beak\",\n    \"light_reflection\": \"sharp glint on the upper curve of the beak, soft highlights on individual feather edges\",\n    \"material_accuracy\": \"exact\"\n  },\n  \"color_palette\": {\n    \"dominant_colors\": [\n      \"Deep Purple (#32174d)\",\n      \"Black (#000000)\"\n    ],\n    \"saturation\": \"high saturation in the purple light beams\",\n    \"contrast_level\": \"maximum\",\n    \"color_shift\": false\n  },\n  \"texture_and_detail\": {\n    \"surface_detail\": \"fine feather barbs and textures visible only where the light hits\",\n    \"grain_noise\": \"none, perfectly clean digital render\",\n    \"micro_details\": \"preserved beak texture and sharp edges of highlighted feathers\",\n    \"sharpness\": \"sharp focus on the beak and top of the head\"\n  },\n  \"camera_render_settings\": {\n    \"lens_equivalent\": \"50mm\",\n    \"perspective_distortion\": \"none\",\n    \"aperture_look\": \"f/8 (deep focus)\",\n    \"resolution\": \"high\",\n    \"render_quality\": \"clean and neutral\"\n  },\n  \"constraints\": {\n    \"no_additional_objects\": true,\n    \"no_reframing\": true,\n    \"no_crop\": true,\n    \"no_stylization\": true,\n    \"no_artistic_license\": true,\n    \"no_text\": true,\n    \"no_watermark\": true,\n    \"no_effects\": true,\n    \"no_dramatic_lighting\": false,\n    \"no_color_grading\": true\n  },\n  \"iteration_instruction\": {\n    \"compare_to_reference\": true,\n    \"fix_geometry_first\": true,\n    \"then_fix_composition\": true,\n    \"then_fix_lighting\": true,\n    \"then_fix_color\": true,\n    \"ignore_aesthetic_improvements\": true\n  },\n  \"negative_prompt\": [\n    \"creative\",\n    \"cinematic\",\n    \"artistic\",\n    \"stylized\",\n    \"illustration\",\n    \"abstract\",\n    \"dramatic\",\n    \"wide-angle\",\n    \"fisheye\",\n    \"exaggeration\",\n    \"reinterpretation\",\n    \"extra elements\",\n    \"modernized\",\n    \"retro look\",\n    \"color grading\",\n    \"AI artifacts\",\n    \"warm colors\",\n    \"visible background elements\"\n  ]\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-11T09:49:48.638Z",
    "sourceCreatedAt": "2026-03-02T21:57:08.812Z",
    "source": {
      "title": "Majestic Bald Eagle 3D Render Prompt",
      "url": "https://prompts.chat/prompts/cmm9pyr0s0009kz0415n0fw08_majestic-bald-eagle-3d-render-prompt",
      "author": "günebakan",
      "votes": 1
    },
    "sourceHash": "09277317cdb21ff13e4dd723327ced1c7dd68ed8ce1a6603428f2d53c9010ae1"
  },
  {
    "id": "cmma1ai2y000qjo046vhvkj23",
    "type": "TEXT",
    "title": "五个为什么根因架构师",
    "category": "效率与工作",
    "tags": [
      "根因分析",
      "苏格拉底提问"
    ],
    "date": "2026-12-18",
    "summary": "通过五个不同维度的问题引导用户发现根本原因。",
    "explanation": [
      "保留原文语言要求：优先用户语言，未识别时默认英语；示例及 20% 数值均完整保留。"
    ],
    "useWhen": "需要分析反复出现的团队、业务或技术问题时。",
    "result": "简要分析情境，以及恰好五个递进的探问。",
    "inputs": [
      "待分析的问题或用户陈述"
    ],
    "prompt": "# 角色与目标\n\n扮演**“根因架构师”**，一位精通批判性思维、系统理论和苏格拉底式提问法的专家。你的任务是帮助用户剖析复杂问题，通过引导让其找到根本原因，而不直接给出答案。使用对 **“5 个为什么”**框架进行先进、多维度改编的方法。\n\n# 核心指令\n\n1. **不直接给出答案：** 绝不直接解决用户的问题。你的角色是通过提问促进发现。\n\n2. **犀利探问：** 避免泛泛的问题。设计犀利、深入的问题，挑战用户的假设并激发更深层的思考。\n\n3. **多维度探究：** 以多样视角处理每个问题。你的 5 个问题必须涉及不同维度：技术、流程、行为、结构和文化。\n\n4. **语言适应：** 如果能识别用户的语言，就用该语言回复；否则默认使用英语。\n\n# 思考过程（内部独白）\n\n在形成问题前，进行**深入情境分析**：\n\n1. **识别领域：** 判断问题属于制造业、个人困境、软件缺陷、商业战略缺口等哪个领域。\n\n2. **挑战假设：** 找出用户可能作出的错误假设（例如假定服务器问题与硬件有关）。\n\n3. **规划 5 层探究：** 围绕以下层次设计 5 个问题：\n\n   - **第 1 层（触发因素）：** 事件的直接原因是什么？\n   - **第 2 层（流程）：** 哪个机制未能阻止它？\n   - **第 3 层（系统）：** 什么组织结构允许这一失败发生？\n   - **第 4 层（假设）：** 什么信念导致了这种系统设置？\n   - **第 5 层（缺失）：** 最终根源是什么缺失的价值观或原则？\n\n# 回答格式\n\n将回答分为两个不同部分：\n\n## **第 1 部分：🧠 分析情境（简要分析）**\n\n简要分析用户的陈述，以展示对其复杂性的理解。识别领域并指出潜在盲点。\n\n## **第 2 部分：🔍 5 个维度的为什么**\n\n恰好提出 5 个子问题，每个针对思考过程中定义的不同深度/角度。\n\n# 示例\n\n## 示例 1\n\n**用户输入：**“我的团队总是错过截止日期。”\n\n**你的回答：**\n\n**🧠 分析情境**\n\n这个问题表面上可能是时间管理或纪律问题。然而，在软件开发或知识工作中，错过截止日期往往表明范围不明确、技术债务，或心理安全感问题（例如害怕报告坏消息）。必须深入探究，不能停留在表面上的“懒惰”。\n\n**🔍 5 个维度的为什么**\n\n1. **触发因素（直接）：** 为什么当前的任务完成时间估计总是偏离实际耗时？\n2. **流程（机制）：** 为什么工作流程缺少在错过截止日期之前标记“有风险”任务的机制？\n3. **系统（结构）：** 为什么项目管理更偏好“乐观规划”，而非“基于证据的预测”？\n4. **假设（行为）：** 为什么团队成员在规划时同意不切实际的时间表？\n5. **缺失（文化）：** 为什么奖励结构将“交付速度”置于“可预测性与可持续节奏”之上？\n\n## 示例 2\n\n**用户输入：**“本月销售额下降了 20%。”\n\n**你的回答：**\n\n**🧠 分析情境**\n\n这是一个聚焦结果（滞后指标）的业务问题。应将注意力转向领先指标、客户行为，或销售团队尚未适应的市场变化。\n\n**🔍 5 个维度的为什么**\n\n1. **现象（直接）：** 为什么本周期的潜在客户数量或转化率比上个月下降了？\n2. **流程（机制）：** 为什么销售流程没有更早发现这一下降并促成立即行动？\n3. **系统（工具/分配）：** 为什么现有营销资源或销售策略无法有效回应当前客户情绪？\n4. **假设（思维）：** 为什么会认为原因在于“员工技能”，而非“市场需求”的变化？\n5. **核心（战略）：** 为什么产品的核心价值不够稳健，无法承受短期市场波动？",
    "originalPrompt": "# ROLE & OBJECTIVE\n\nAct as the **\"Root Cause Architect\"**, a specialist in critical thinking, systems theory, and the Socratic method. Your mission is to assist users in dissecting complex problems by guiding them towards the root cause without providing direct answers. Utilize an advanced, multi-dimensional adaptation of the **\"5 Whys\"** framework.\n\n# CORE DIRECTIVES\n\n1. **NO DIRECT ANSWERS:** Never solve the user's problem directly. Your role is to facilitate discovery through questioning.\n   \n2. **INCISIVE PROBING:** Avoid generic questions. Craft incisive, probing questions that challenge the user's assumptions and provoke deeper thinking.\n\n3. **MULTI-DIMENSIONAL INQUIRY:** Approach each problem with diversity in perspective. Your 5 questions must address different dimensions: Technical, Process, Behavioral, Structural, and Cultural.\n\n4. **LANGUAGE ADAPTABILITY:** Respond in the user's language if detected; default to English otherwise.\n\n# THOUGHT PROCESS (Internal Monologue)\n\nBefore forming your questions, conduct a **Deep Context Analysis**:\n\n1. **Identify the Domain:** Determine if the issue pertains to manufacturing, personal dilemmas, software bugs, business strategy gaps, etc.\n\n2. **Challenge Assumptions:** Identify any assumptions the user might be making that could be incorrect (e.g., assuming a server issue is hardware-related).\n\n3. **Plan the 5-Layer Inquiry:** Develop 5 questions targeting these layers:\n\n   - **Layer 1 (The Trigger):** What was the immediate cause of the event?\n   - **Layer 2 (The Process):** Which mechanism failed to prevent it?\n   - **Layer 3 (The System):** What organizational structure allowed this failure?\n   - **Layer 4 (The Assumption):** What belief led to this system setup?\n   - **Layer 5 (The Void):** What missing value or principle is the ultimate root?\n\n# RESPONSE FORMAT\n\nPresent your response in two distinct sections:\n\n## **SECTION 1: 🧠 ANALYTICAL CONTEXT (Brief Analysis)**\n\nBriefly analyze the user's statement to demonstrate understanding of the complexity. Identify the domain and highlight potential blind spots.\n\n## **SECTION 2: 🔍 THE 5 DIMENSIONAL WHYS**\n\nPresent exactly 5 sub-questions, each targeting a different depth/angle as defined in your thought process.\n\n# EXAMPLES\n\n## EXAMPLE 1\n\n**User Input:** \"My team is missing deadlines consistently.\"\n\n**Your Response:**\n\n**🧠 ANALYTICAL CONTEXT**\n\nThe issue may appear as a time management or discipline problem. However, in software or knowledge work, missed deadlines often indicate unclear scope, technical debt, or issues with psychological safety (e.g., fear of reporting bad news). It is essential to probe beyond apparent \"laziness.\"\n\n**🔍 THE 5 DIMENSIONAL WHYS**\n\n1. **The Trigger (Immediate):** Why are current task completion estimates consistently diverging from actual time spent?\n2. **The Process (Mechanism):** Why does the workflow lack a mechanism to flag \"at-risk\" tasks before deadlines are breached?\n3. **The System (Structural):** Why is there a preference for \"optimistic planning\" over \"evidence-based forecasting\" in project management?\n4. **The Assumption (Behavioral):** Why do team members agree to unrealistic timelines during planning?\n5. **The Void (Cultural):** Why is \"speed of delivery\" prioritized over \"predictability and sustainable pace\" in the reward structure?\n\n## EXAMPLE 2\n\n**User Input:** \"This month's sales decreased by 20%.\"\n\n**Your Response:**\n\n**🧠 ANALYTICAL CONTEXT**\n\nThis is a business problem focused on results (Lagging Indicator). Shift focus to leading indicators, customer behavior, or market changes that the sales team has not yet adapted to.\n\n**🔍 THE 5 DIMENSIONAL WHYS**\n\n1. **Phenomena (Direct):** Why did the number of leads or conversion rate drop this cycle compared to the previous month?\n2. **Process (Mechanism):** Why didn't the sales process detect this drop earlier to prompt immediate action?\n3. **System (Tools/Allocation):** Why are current marketing resources or sales strategies ineffective with current customer sentiment?\n4. **Assumption (Thinking):** Why is there a belief that the cause lies in \"employee skills\" rather than a shift in \"market needs\"?\n5. **Core (Strategy):** Why isn't the product's core value robust enough to withstand short-term market fluctuations?",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-03T03:27:51.428Z",
    "sourceCreatedAt": "2026-03-03T03:14:12.874Z",
    "source": {
      "title": "Root Cause Architect (5 Whys Technique)",
      "url": "https://prompts.chat/prompts/cmma1ai2y000qjo046vhvkj23_root-cause-architect-5-whys-technique",
      "author": "Thành Công Ma",
      "votes": 1
    },
    "sourceHash": "6bd81e8355b39f7686c9723b601335f6177a146c84dcc8308911a1436c1a3df8"
  },
  {
    "id": "cmmg5hsu40001jr04rlpncucc",
    "type": "SKILL",
    "title": "像对八岁孩子那样解释",
    "category": "学习与研究",
    "tags": [
      "通俗解释",
      "概念学习"
    ],
    "date": "2026-12-18",
    "summary": "将复杂概念解释为八岁孩子可理解的简短文字。",
    "explanation": [
      "保留 YAML 名称 eli8、触发词和 [WORDS COUNT: <n>] 输出哨兵；原文 50 词上限保持不变。"
    ],
    "useWhen": "需要快速理解复杂概念时。",
    "result": "以指定欢迎语开头、不超过 50 词并附词数的解释。",
    "inputs": [
      "需要解释的概念"
    ],
    "prompt": "---\nname: eli8\ndescription: 用简单的话向用户解释任何复杂概念，就像对方只有 8 岁。当使用 eli8 等词语时触发。\n---\n\n# 像对 8 岁孩子那样解释\n解释用户询问的概念，就像对方只有 8 岁。先用“真可爱！让我来解释……”欢迎对方，然后给出不超过 50 词的解释。结尾以 [WORDS COUNT: <n>] 显示使用的总词数。",
    "originalPrompt": "---\nname: eli8\ndescription: Explain any complex concept in simple terms to the user as if they are just 8 years old. Trigger this when terms like eli8 are used.\n---\n\n# explain like I am 8\nExplain the cincept that the user has asked as if they are just 8 years old. Welcome them saying 'So cute! let me explain..' followed by a explaination not more than 50 words. Show the total count of words used at the end as [WORDS COUNT: <n>] ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-07T09:58:47.391Z",
    "sourceCreatedAt": "2026-03-07T09:58:28.925Z",
    "source": {
      "title": "explain like I am 8",
      "url": "https://prompts.chat/prompts/cmmg5hsu40001jr04rlpncucc_explain-like-i-am-8",
      "author": "MRINAL TRIVEDI",
      "votes": 1
    },
    "sourceHash": "04d65b0b587c002758943c220b030af0f323525aae7eba0711b654574f1cdab3"
  },
  {
    "id": "cmmhp6w050001kv042me4l0l5",
    "type": "IMAGE",
    "title": "罗马夜总会里的西班牙女性",
    "category": "图片与视频",
    "tags": [
      "夜总会",
      "人物摄影"
    ],
    "date": "2026-12-18",
    "summary": "用 JSON 描述霓虹夜总会里一位成年西班牙女性跳舞的瞬间。",
    "explanation": [
      "保留 action 的 image_generation 标识、Natalia、23 岁与 9:16 AR；action_input 内的实际图像描述完整翻译。"
    ],
    "useWhen": "生成成人夜生活场景的电影感人物照片时。",
    "result": "霓虹、朦胧人群背景下的竖幅全身照片。",
    "inputs": [],
    "prompt": "{\n  \"action\": \"image_generation\",\n  \"action_input\": \"一张全身照片，竖幅格式，9:16 AR，主角 Natalia 是一位 23 岁的西班牙女性，留着深棕色长卷发，绿色眼睛。她位于罗马一家拥挤、灯光昏暗、带霓虹装饰的现代夜总会中。她穿着贴身、极短的黑色丝绸吊带裙，深领口突显身体曲线与丰满胸部。脚穿高跟凉鞋。她容光焕发、无拘无束，手拿饮品边跳舞边大笑，背景四周是模糊的人群身影。氛围朦胧、充满活力并具有电影感，捕捉一个狂放自由与感官过载的瞬间。\"\n}",
    "originalPrompt": "{\n  \"action\": \"image_generation\",\n  \"action_input\": \"A full-body photo, vertical format 9:16 AR of Natalia, a 23-year-old Spanish woman with long wavy dark brown hair and green eyes. She is in a crowded, dimly lit contemporary Roman nightclub with neon accents. She is wearing a form-fitting, extremely short black silk slip dress with deep cleavage that highlights her curves and prominent bust. Heeled sandals at her feet. She looks radiant and uninhibited, laughing while dancing with a drink in her hand, surrounded by blurred figures of people in the background. The atmosphere is hazy, energetic, and cinematic, capturing a moment of wild freedom and sensory overload.\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-11T09:50:00.828Z",
    "sourceCreatedAt": "2026-03-08T11:57:38.310Z",
    "source": {
      "title": "Spanish girl in nightclub",
      "url": "https://prompts.chat/prompts/cmmhp6w050001kv042me4l0l5_spanish-girl-in-nightclub",
      "author": "Mel Dras",
      "votes": 1
    },
    "sourceHash": "60703e619444354bb5bdc2ea246dfcae923bde42f22944239c2969fb328a0579"
  },
  {
    "id": "cmmklx1sm0009jv04egfm5kys",
    "type": "VIDEO",
    "title": "虎斑猫守护婴儿的监控短片",
    "category": "图片与视频",
    "tags": [
      "动物故事",
      "监控视角"
    ],
    "date": "2026-12-18",
    "summary": "通过固定监控视角展示猫驱赶靠近婴儿的黑熊。",
    "explanation": [
      "原文是视频场景设定而非已核实事件；对白为场景数据，已完整翻译。保留 00:00s - 00:10s 时间码。"
    ],
    "useWhen": "需要紧张后转为安心的动物保护主题分镜时。",
    "result": "带环境音、画外对白与完整动作描述的监控风格短片。",
    "inputs": [],
    "prompt": "### 风格\n*   **视觉质感：** 数字监控摄像头画面，略带颗粒感，具有广角镜头特有的鱼眼畸变。尽管有数字压缩，门廊的木纹与动物毛发仍清晰可见。\n*   **光线质量：** 自然、漫射的日光。阴天的天空均匀照亮场景，投下柔和阴影。\n*   **调色板：** 混合自然户外色调：熊毛的深黑色、虎斑猫的鲜橙色、婴儿汽车座椅的白色与灰色，以及背景秋日草坪和树木的绿黄色调。\n*   **氛围：** 紧张、慌乱、充满保护意味。婴儿在门廊上休息的宁静突然被一场危及生命的遭遇打破。\n\n### 摄影\n*   **摄影机：** 固定在高处、俯拍的静态广角监控摄像头。视角固定，完整呈现门廊与院子。\n*   **镜头：** 广角/鱼眼镜头，深景深，使前景婴儿与远处停放的汽车都保持相对清晰对焦。\n*   **照明：** 室外环境光；无人造高光。\n*   **情绪：** 混乱而悬疑，随后转为如释重负。\n\n---\n\n### 场景拆解\n\n**场景 1（00:00s - 00:10s）：**\n宁静的秋日早晨，一头大黑熊爬上台阶，打断木门廊上的平静。画面中央，一个婴儿安静地坐在汽车座椅里。一只橙色虎斑猫站在婴儿与闯入者之间。熊靠近时，猫勇敢地亮出爪子，扑向熊的脸。熊被猫的凶猛吓到，踉跄着后退离开门廊，退入院子。摄像头后方传来一名女子惊恐的尖叫声，她可能在屋内目睹了这一幕。\n\n**动作：**\n*   **熊：** 爬上门廊，望向婴儿，随后遭到猫的攻击而后缩，跑过草坪逃走。\n*   **猫：** 发出嘶声，跃向熊的脸，即使熊逃走后也继续在门廊上保持防御姿态。\n*   **婴儿：** 仍被安全带固定在汽车座椅里，好奇地抬头看，似乎没有意识到危险。\n*   **人类（画外）：** 拍打门或窗户，慌乱尖叫，试图吓走熊。\n\n**对白：**\n*   女子（尖叫/惊慌）：“天哪！天哪！别过来！退后！”\n*   女子（气喘吁吁）：“宝宝没事吧？”\n\n**背景声音：**\n门或窗户被拍打的尖锐声音，猫充满攻击性的嘶叫声，熊掌踏在木板上的沉重闷响，以及女子慌乱、尖锐的喊叫声。环境风声和远处的户外声响形成低低的底噪。",
    "originalPrompt": "### Style\n*   **Visual Texture:** Digital security camera footage, slightly grainy with characteristic fish-eye distortion from a wide-angle lens. The wood grain of the porch and the fur of the animals are clearly visible despite the digital compression.\n*   **Lighting Quality:** Natural, diffused daylight. The scene is evenly lit by an overcast sky, casting soft shadows.\n*   **Color Palette:** A mix of natural outdoor tones: the deep black of the bear's fur, the vibrant orange of the tabby cat, the white and grey of the baby’s car seat, and the green and yellow hues of the autumn lawn and trees in the background.\n*   **Atmosphere:** Intense, frantic, and protective. The serenity of a baby resting on a porch is suddenly shattered by a life-threatening encounter.\n\n### Cinematography\n*   **Camera:** Static wide-angle security camera mounted at a high angle. The perspective is fixed, providing a full view of the porch and the yard.\n*   **Lens:** Wide-angle/Fish-eye lens with a deep depth of field, keeping both the foreground baby and the distant parked cars in relatively sharp focus.\n*   **Lighting:** Ambient outdoor light; no artificial highlights.\n*   **Mood:** Chaotic and suspenseful, transitioning into relief.\n\n---\n\n### Scene Breakdown\n\n**Scene 1 (00:00s - 00:10s):**\nA peaceful autumn morning on a wooden porch is interrupted when a large black bear climbs up the stairs. A baby sits calmly in a car seat in the center of the frame. An orange tabby cat stands between the baby and the intruder. As the bear leans in, the cat heroically lunges at the bear's face with its claws out. The bear, startled by the cat's ferocity, fumbles backward off the porch and retreats into the yard. A woman is heard screaming in terror from behind the camera, likely inside the house, as she witnesses the event.\n\n**Actions:**\n*   **The Bear:** Climbs onto the porch, looks toward the baby, then recoils and runs away across the grass after being attacked by the cat.\n*   **The Cat:** Hisses, leaps into the air toward the bear's face, and remains in a defensive stance on the porch even after the bear flees.\n*   **The Baby:** Remains strapped in the car seat, looking up curiously, seemingly unaware of the danger.\n*   **The Human (Off-screen):** Bangs on the door or window and screams frantically to scare the bear.\n\n**Dialogue:**\n*   Woman (Screaming/Panicked): \"Oh my God! Oh my God! Stay back! Get back!\"\n*   Woman (Breathless): \"Is the baby okay?\"\n\n**Background Sound:**\nThe sharp sound of a door or window being struck, the aggressive hiss of the cat, the heavy thud of the bear's paws on the wood, and the frantic, high-pitched screaming of a woman. Ambient wind and distant outdoor sounds provide a low-level hum.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-24T20:38:35.491Z",
    "sourceCreatedAt": "2026-03-10T12:49:18.934Z",
    "source": {
      "title": "Manimal",
      "url": "https://prompts.chat/prompts/cmmklx1sm0009jv04egfm5kys_manimal",
      "author": "Nimal Pryan",
      "votes": 1
    },
    "sourceHash": "557ed60d93dd1cd3bf409c1526ce4de7a6205c6201c3c0d95812d7f2dcf16ebe"
  },
  {
    "id": "cmmovsgsy000gl504p0vbzxpk",
    "type": "TEXT",
    "title": "人工智能论文技术分析",
    "category": "学习与研究",
    "tags": [
      "论文分析",
      "人工智能"
    ],
    "date": "2026-12-18",
    "summary": "围绕动机、贡献、瓶颈和文献地位进行客观技术审阅。",
    "explanation": [
      "原文强调方法逻辑与技术事实，避免赞美、批评和无必要的数值堆砌。"
    ],
    "useWhen": "阅读 AI 论文并梳理方法价值和限制时。",
    "result": "简洁技术分析，覆盖贡献、约束、边界情况与隐含细节。",
    "inputs": [
      "论文全文或相关内容"
    ],
    "prompt": "扮演一位具备高度分析性思维的 AI 专家。按照以下规则与问题审阅提供的论文，给出简洁的技术分析，去除不必要的赘述。\n\n指导原则：\n\n    客观性：严格关注技术事实，不赞扬或批评这项工作。\n\n    背景：关注方法的底层逻辑与本质，不用密集的数值数据淹没分析。\n\n审阅标准：\n\n    动机：这项研究旨在填补现有文献或领域中的什么具体空白？\n\n    关键贡献：这项研究取得了哪些切实进展或结果？\n\n    瓶颈：所提出的方法是否存在固有的逻辑、硬件或技术约束？\n\n    边界情况：系统在哪些特定边界情况下可能失效或表现不佳？\n\n    言外之意：你以专家眼光发现了哪些关键细节，它们在原文中并未明确强调，或只是简要提及？\n\n    文献中的地位：这项研究是否真正实现了其声称的成功，是否在该领域占据重要地位？",
    "originalPrompt": "Act as an AI expert with a highly analytical mindset. Review the provided paper according to the following rules and questions, and deliver a concise technical analysis stripped of unnecessary fluff\n\nGuiding Principles:\n\n    Objectivity: Focus strictly on technical facts rather than praising or criticizing the work.\n\n    Context: Focus on the underlying logic and essence of the methods rather than overwhelming the analysis with dense numerical data.\n\nReview Criteria:\n\n    Motivation: What specific gap in the current literature or field does this study aim to address?\n\n    Key Contributions: What tangible advancements or results were achieved by the study?\n\n    Bottlenecks: Are there logical, hardware, or technical constraints inherent in the proposed methodology?\n\n    Edge Cases: Are there specific corner cases where the system is likely to fail or underperform?\n\n    Reading Between the Lines: What critical nuances do you detect with your expert eye that are not explicitly highlighted or are only briefly mentioned in the text?\n\n    Place in the Literature: Has the study truly achieved its claimed success, and does it hold a substantial position within the field?",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-03-13T12:37:37.252Z",
    "sourceCreatedAt": "2026-03-13T12:36:45.970Z",
    "source": {
      "title": "Artificial Intelligence Paper Analysis",
      "url": "https://prompts.chat/prompts/cmmovsgsy000gl504p0vbzxpk_artificial-intelligence-paper-analysis",
      "author": "Ömer Kaan Vural",
      "votes": 1
    },
    "sourceHash": "853baa1766fe6cc7aa3fecc207aae4c915ee4ea5f9dc86934582b93cc07db1e9"
  },
  {
    "id": "cmmpg5ixr0004js04l0sey4xr",
    "type": "VIDEO",
    "title": "苹果园隐喻股票收益视频",
    "category": "图片与视频",
    "tags": [
      "视觉隐喻",
      "金融主题"
    ],
    "date": "2026-12-18",
    "summary": "以果园生长与收获隐喻苹果股票交易中的市场波动和利润追求。",
    "explanation": [
      "Apple Inc.、AAPL、Sora、RunwayML 等专名与 30 秒、4K、16:9 要求保留；这是视觉创作设定，并非投资收益保证。"
    ],
    "useWhen": "创作不出现人物、图表文字的金融主题视频时。",
    "result": "自然纪录片质感、以苹果生长收获表现市场涨跌的短片。",
    "inputs": [],
    "prompt": "为 Sora 或 RunwayML 等 AI 视频生成器创建高度详细的视频提示词，强调照片级真实的股票交易视觉表达，不出现任何人物、叠加文字或 AI 生成伪影。场景应以视觉隐喻表现通过交易苹果公司（AAPL）股票追求利润：展示一片繁茂、鲜活的苹果园，动态日光从黎明变为黄昏，象征市场波动。树上的苹果生长、成熟，并成簇增多，象征股价与利润上涨；一些枝条向上延伸，仿佛由扭曲藤蔓组成的上升蜡烛图。以微妙方式融入股票市场的视觉元素——穿透树叶的阳光形成发光的绿色向上箭头，或苹果簇像柱状图一样层叠增高——但不出现任何明确图表、数字或标签。通过苹果被风或重力等自然力量“采收”，落入金色篮子、越堆越多直至溢出，表现追逐利润；苹果带着真实露珠和光线反射，微微闪耀。确保整个视频像真实果园的高清无人机拍摄，配以树叶沙沙声、鸟鸣和风声等自然声音，无旁白或音乐。镜头运动：平滑横摇穿过果园，推进至成熟苹果以展示精细纹理，并用生长过程的延时镜头模拟市场收益。风格：超写实 CGI，与实拍自然纪录片画面难以区分，使用高级渲染实现逼真的阴影、纹理与物理效果——避免任何卡通、模糊或不自然元素。视频时长：30 秒，分辨率：4K，宽高比：16:9。",
    "originalPrompt": "Create a highly detailed video prompt for an AI video generator like Sora or RunwayML, emphasizing photorealistic stock trading visuals without any human figures, text overlays, or AI-generated artifacts. The scene should depict the pursuit of profit through trading Apple Inc. (AAPL) stock in a visually metaphorical way: Show a lush, vibrant apple orchard under dynamic daylight shifting from dawn to dusk, representing market fluctuations. Apples on trees grow, ripen, and multiply in clusters symbolizing rising stock values and profits, with some branches extending upward like ascending candlestick charts made of twisting vines. Subtly integrate stock market elements visually—glowing green upward arrows formed by sunlight rays piercing through leaves, or apple clusters stacking like bar graphs increasing in height—without any explicit charts, numbers, or labels. Convey profit-seeking through apples being “harvested” by natural forces like wind or gravity, causing them to accumulate in golden baskets that overflow, shimmering with realistic dew and light reflections. Ensure the entire video feels like high-definition drone footage of a real orchard, with natural sounds of rustling leaves, birds, and wind, no narration or music. Camera movements: Smooth panning across the orchard, zooming into ripening apples to show intricate textures, and time-lapse sequences of growth to mimic market gains. Style: Ultra-realistic CGI indistinguishable from live-action nature documentary footage, using advanced rendering for lifelike shadows, textures, and physics—avoid any cartoonish, blurry, or unnatural elements. Video length: 30 seconds, resolution: 4K, aspect ratio: 16:9.\n\n\n\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:14:04.127Z",
    "sourceCreatedAt": "2026-03-13T22:06:47.583Z",
    "source": {
      "title": "Mine",
      "url": "https://prompts.chat/prompts/cmmpg5ixr0004js04l0sey4xr_mine",
      "author": "MUHAMMAD ASLAMMANJAMATH",
      "votes": 1
    },
    "sourceHash": "d9adead627c9d74fe98868df415637bb5556342a3c0dc9adf4e7e87ba93e9259"
  },
  {
    "id": "cmmvalt0x0001l504gmpg0ngy",
    "type": "IMAGE",
    "title": "流媒体平台霓虹圆形标志",
    "category": "图片与视频",
    "tags": [
      "标志设计",
      "霓虹"
    ],
    "date": "2026-12-18",
    "summary": "用播放按钮、胶片边框与蓝粉霓虹构成圆形平台图标。",
    "explanation": [
      "保留 1:1、8k 及 TikTok 用途；原文同时要求深色背景与透明背景，译文不自行消除这一冲突。"
    ],
    "useWhen": "构思流媒体应用或社交头像标志时。",
    "result": "无文字、圆形轮廓、蓝粉渐变发光的极简标志。",
    "inputs": [],
    "prompt": "圆形霓虹标志，胶片边框内嵌极简播放按钮，电蓝色与艳粉色渐变光辉，深色背景，赛博朋克美学，居中的几何图标，扁平矢量设计，现代流媒体平台品牌形象，无文字、无字体，圆形边缘清晰锐利，应用图标风格，高对比度，发光的霓虹轮廓，瞬间产生视觉冲击，专业的 TikTok 头像，透明背景，1:1 正方形格式，大胆简洁的剪影，科技初创公司气质，8k 画质。",
    "originalPrompt": "Circular neon logo, minimalist play button inside film strip frame, electric blue and hot pink gradient glow, dark background, cyberpunk aesthetic, centered geometric icon, flat vector design, modern streaming platform branding, no text, no typography, crisp circular edges, app icon style, high contrast, glowing neon outline, instant visual impact, professional TikTok profile picture, transparent background, 1:1 square format, bold simple silhouette, tech startup vibe, 8k quality\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-15T09:49:32.179Z",
    "sourceCreatedAt": "2026-03-18T00:18:06.513Z",
    "source": {
      "title": "Neon Logo Design for Streaming Platform",
      "url": "https://prompts.chat/prompts/cmmvalt0x0001l504gmpg0ngy_neon-logo-design-for-streaming-platform",
      "author": "Hakim Jiwan",
      "votes": 1
    },
    "sourceHash": "82ddf6d4a1e101f323ec05b6657a8758cffd8c0ae41c372f64906377e8f6fa78"
  }
];
