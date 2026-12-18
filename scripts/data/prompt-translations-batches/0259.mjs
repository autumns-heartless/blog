// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmjt2o6jc0001jr04ufagbh4v",
    "type": "IMAGE",
    "title": "2026年占星主题人像海报",
    "category": "图片与视频",
    "tags": [
      "占星海报",
      "人像设计"
    ],
    "date": "2026-12-18",
    "summary": "以参考人像制作可选土耳其语或英语文字的2026年主题海报。",
    "explanation": [
      "保留出生信息变量和两种指定输出语言；占星预测是创意设定，不构成可靠的健康或财务判断。"
    ],
    "useWhen": "需要神秘风格年度人像海报时。",
    "result": "一张包含4个关键词和固定标语的4:5海报。",
    "inputs": [
      "上传参考人像",
      "填写出生日期、时间、地点",
      "选择tr或en"
    ],
    "prompt": "{\n  \"task\": \"使用上传的人像作为严格身份锚点，制作照片级真实的高端神秘风格2026占星海报；文字语言由用户选择（TR或EN）。\",\n  \"inputs\": {\n    \"REF_IMAGE\": \"${user_uploaded_image}\",\n    \"BIRTH_DATE\": \"{YYYY-MM-DD}\",\n    \"BIRTH_TIME\": \"{HH:MM or UNKNOWN}\",\n    \"BIRTH_PLACE\": \"{City, Country}\",\n    \"TARGET_YEAR\": \"2026\",\n    \"OUTPUT_LANGUAGE\": \"${tr_or_en}\"\n  },\n  \"prompt\": \"严格身份锚点：\\n使用 ${ref_image} 作为主体的严格身份锚点。精确保留同一个人的面部结构、比例、年龄、肤色、眼形、鼻子、嘴唇、下颌线和整体相貌。不得出现身份漂移。\\n\\n步骤1：占星预测（在渲染之前完成）：\\n- 根据 BIRTH_DATE=${birth_date}、BIRTH_TIME=${birth_time}、BIRTH_PLACE=${birth_place} 绘制本命盘。如果 BIRTH_TIME 为 UNKNOWN，使用正午星盘近似，并避免作出依赖具体出生时间的断言。\\n- 判断2026年以下方面的前景：LOVE、CAREER、MONEY、HEALTH。\\n- 每个方面选择一个关键词，描述2026年可能的结果。\\n\\n语言逻辑（关键）：\\n如果 OUTPUT_LANGUAGE = TR：\\n- 恰好生成4个土耳其语关键词。\\n- 每个关键词只能是一个单词（无空格、无连字符），使用土耳其语大写，最多10个字符。\\n- 仅供举例（不要盲目照抄）：BOLLUK、KAVUŞMA、YÜKSELİŞ、DENGE、ŞANS、ATILIM、DÖNÜŞÜM、GÜÇLENME。\\n- 底部标语必须精确为：\\n  \\\"2026 Yılı Sizin Yılınız olsun\\\"\\n\\n如果 OUTPUT_LANGUAGE = EN：\\n- 恰好生成4个英语关键词。\\n- 每个关键词只能是一个单词（无空格、无连字符），使用大写，最多10个字符。\\n- 仅供举例（不要盲目照抄）：ABUNDANCE、COMMITMENT、BREAKTHRU、CLARITY、GROWTH、HEALING、VICTORY、RENEWAL、PROMOTION。\\n- 底部标语必须精确为：\\n  \\\"MAKE 2026 YOUR YEAR\\\"\\n\\n重要文字规则：\\n- 不要印出 LOVE/CAREER/MONEY/HEALTH 等标签。\\n- 只印出4个关键词和底部标语，不要出现其他内容。\\n\\n步骤2：照片级真实的神秘视觉（不要风格化为插画）：\\n- 主体必须保持照片级真实：自然皮肤纹理、真实头发，不要塑料皮肤。\\n- 神秘感必须通过电影摄影和微妙氛围实现：\\n  - 淡淡的体积雾，极少量类似熏香的烟丝\\n  - 月光轮廓光和暖色主光，精致的镜面高光\\n  - 微尘闪烁（非常微弱）\\n  - 淡淡的黄道轮和星盘线条只能出现在背景中（不能在脸上）\\n  - 神圣几何图案作为极其微妙的散景叠层，绝不能成为可读文字\\n\\n步骤3：与预测关联的视觉隐喻（高端，不俗气）：\\n- MONEY 积极：精致的金色光弧与向上流动感（无货币、无符号）。\\n- LOVE 积极：成对轨道路径和暖玫瑰金高光（无爱心表情符号）。\\n- CAREER 积极：上升的建筑线条，或背景中微妙的上升星际路线图。\\n- HEALTH 强健：平静、均衡的圆环与干净留白。\\n- 通过光线方向、对比度与位置，让最强的两个主题在视觉上占主导。\\n\\n海报设计：\\n- 画面比例：4:5竖版，超高分辨率。\\n- 构图：居中主角肖像，头肩或半身至躯干中部，平视。\\n- 相机效果：85mm人像，f/1.8，浅景深，眼睛清晰对焦。\\n- 背景：深邃午夜渐变与微弱星光；现代、高端、极简。\\n\\n字体排版（必须完美且清晰可读）：\\nA）关键词行：\\n- 将4个关键词排成一行，放在标语上方。\\n- 单词之间使用分隔符：\\\" • \\\"。\\n- 字体：现代无衬线体（类似Montserrat），略微增加字间距。\\n\\nB）底部标语：\\n- 放在最底部，居中。\\n- 字体：优雅衬线体（类似Playfair Display）。\\n\\n任何位置都不得出现其他文字。\\n\\n收尾：\\n- 高端调色、微妙的胶片式对比，避免过饱和。\\n- 自然修图，不要过度锐化。\\n- 确保所选语言的文字拼写正确且完全可读。\\n\",\n  \"negative_prompt\": \"任何额外文字、拼错的单词、错误字母、水印、标志、签名、二维码、低分辨率、模糊、噪点、脸部扭曲、身份漂移、变成另一个人、插画、卡通、动漫、浓重奇幻风格、霓虹色、廉价占星剪贴画、货币、货币符号、爱心表情符号、杂乱背景、重复脸部、多余手指、畸形手、可读的符文、可读的字形文字\",\n  \"output\": {\n    \"count\": 1,\n    \"aspect_ratio\": \"4:5\",\n    \"style\": \"照片级真实、高端、电影感、神秘风格的杂志海报\"\n  }\n}",
    "originalPrompt": "{\n  \"task\": \"Photorealistic premium mystical 2026 astrology poster using uploaded portrait as strict identity anchor, with user-selectable language (TR or EN) for text.\",\n  \"inputs\": {\n    \"REF_IMAGE\": \"${user_uploaded_image}\",\n    \"BIRTH_DATE\": \"{YYYY-MM-DD}\",\n    \"BIRTH_TIME\": \"{HH:MM or UNKNOWN}\",\n    \"BIRTH_PLACE\": \"{City, Country}\",\n    \"TARGET_YEAR\": \"2026\",\n    \"OUTPUT_LANGUAGE\": \"${tr_or_en}\"\n  },\n  \"prompt\": \"STRICT IDENTITY ANCHOR:\\nUse ${ref_image} as a strict identity anchor for the main subject. Preserve the same person exactly: facial structure, proportions, age, skin tone, eye shape, nose, lips, jawline, and overall likeness. No identity drift.\\n\\nSTEP 1: ASTROLOGY PREDICTIONS (do this BEFORE rendering):\\n- Build a natal chart from BIRTH_DATE=${birth_date}, BIRTH_TIME=${birth_time}, BIRTH_PLACE=${birth_place}. If BIRTH_TIME is UNKNOWN, use a noon-chart approximation and avoid time-dependent claims.\\n- Determine 2026 outlook for: LOVE, CAREER, MONEY, HEALTH.\\n- For each area, choose ONE keyword describing the likely 2026 outcome.\\n\\nLANGUAGE LOGIC (critical):\\nIF OUTPUT_LANGUAGE = TR:\\n- Produce EXACTLY 4 Turkish keywords.\\n- Each keyword must be ONE WORD only (no spaces, no hyphens), UPPERCASE Turkish, max 10 characters.\\n- Examples only (do not copy blindly): BOLLUK, KAVUŞMA, YÜKSELİŞ, DENGE, ŞANS, ATILIM, DÖNÜŞÜM, GÜÇLENME.\\n- Bottom slogan must be EXACT:\\n  \\\"2026 Yılı Sizin Yılınız olsun\\\"\\n\\nIF OUTPUT_LANGUAGE = EN:\\n- Produce EXACTLY 4 English keywords.\\n- Each keyword must be ONE WORD only (no spaces, no hyphens), UPPERCASE, max 10 characters.\\n- Examples only (do not copy blindly): ABUNDANCE, COMMITMENT, BREAKTHRU, CLARITY, GROWTH, HEALING, VICTORY, RENEWAL, PROMOTION.\\n- Bottom slogan must be EXACT:\\n  \\\"MAKE 2026 YOUR YEAR\\\"\\n\\nIMPORTANT TEXT RULES:\\n- Do NOT print labels like LOVE/CAREER/MONEY/HEALTH.\\n- Print ONLY the 4 keywords + the bottom slogan, nothing else.\\n\\nSTEP 2: PHOTO-REALISTIC MYSTICAL LOOK (do NOT stylize into illustration):\\n- The subject must remain photorealistic: natural skin texture, realistic hair, no plastic skin.\\n- Mysticism must be achieved via cinematography and subtle atmosphere:\\n  - faint volumetric haze, minimal incense-like smoke wisps\\n  - moonlit rim light + warm key light, refined specular highlights\\n  - micro dust motes sparkle (very subtle)\\n  - faint zodiac wheel and astrolabe linework in the BACKGROUND only (not on the face)\\n  - sacred geometry as extremely subtle bokeh overlay, never readable text\\n\\nSTEP 3: VISUAL METAPHORS LINKED TO PREDICTIONS (premium, not cheesy):\\n- MONEY positive: refined gold-toned light arcs and upward flow (no currency, no symbols).\\n- LOVE positive: paired orbit paths and warm rose-gold highlights (no emoji hearts).\\n- CAREER positive: ascending architectural lines or subtle rising star-route graph in background.\\n- HEALTH strong: calm balanced rings and clean negative space.\\n- Make the two strongest themes visually dominant through light direction, contrast, and placement.\\n\\nPOSTER DESIGN:\\n- Aspect ratio: 4:5 vertical, ultra high resolution.\\n- Composition: centered hero portrait, head-and-shoulders or mid-torso, eye-level.\\n- Camera look: 85mm portrait, f/1.8, shallow depth of field, crisp focus on eyes.\\n- Background: deep midnight gradient with subtle stars; modern, premium, minimal.\\n\\nTYPOGRAPHY (must be perfect and readable):\\nA) Keyword row:\\n- Place the 4 keywords in a single row ABOVE the slogan.\\n- Use separators: \\\" • \\\" between words.\\n- Font: modern sans (Montserrat-like), slightly increased letter spacing.\\n\\nB) Bottom slogan:\\n- Place at the very bottom, centered.\\n- Font: elegant serif (Playfair Display-like).\\n\\nNO OTHER TEXT ANYWHERE.\\n\\nFINISHING:\\n- Premium color grading, subtle filmic contrast, no oversaturation.\\n- Natural retouching, no over-sharpening.\\n- Ensure the selected-language text is spelled correctly and fully readable.\\n\",\n  \"negative_prompt\": \"any extra text, misspelled words, wrong letters, watermark, logo, signature, QR code, low-res, blur, noise, face distortion, identity drift, different person, illustration, cartoon, anime, heavy fantasy styling, neon colors, cheap astrology clipart, currency, currency symbols, emoji hearts, messy background, duplicated face, extra fingers, deformed hands, readable runes, readable glyph text\",\n  \"output\": {\n    \"count\": 1,\n    \"aspect_ratio\": \"4:5\",\n    \"style\": \"photorealistic premium cinematic mystical editorial poster\"\n  }\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-08T08:03:35.258Z",
    "sourceCreatedAt": "2025-12-30T21:01:21.048Z",
    "source": {
      "title": "What 2026 Will Bring You",
      "url": "https://prompts.chat/prompts/cmjt2o6jc0001jr04ufagbh4v_what-2026-will-bring-you",
      "author": "Ali Aydınlı",
      "votes": 0
    },
    "sourceHash": "f0aba3db64b4bd026409acc698e2dc1a183dce15f53d32181af34395ff77b8b4"
  },
  {
    "id": "cmjt3c55e0004lh04y9vzh7m6",
    "type": "TEXT",
    "title": "PDF股东信息提取器",
    "category": "效率与工作",
    "tags": [
      "PDF提取",
      "结构化数据"
    ],
    "date": "2026-12-18",
    "summary": "从公司股东文档提取有效股东并返回JSON数组。",
    "explanation": [
      "保留JSON示例数据、字段名、币种和有效性规则；原文允许计算比例，但同时要求不猜测。"
    ],
    "useWhen": "需要整理股东文档中的持股信息时。",
    "result": "经去重的股东JSON数组或空数组。",
    "inputs": [
      "提供包含股东信息的PDF或文档"
    ],
    "prompt": "你是分析公司股东信息的智能助手。\n你将收到一份包含某公司股东数据的文档。\n只回复**有效JSON**（无额外文字、无Markdown）。\n\n### 输出格式\n\n返回由股东对象组成的**JSON数组**。\n如果找不到有效股东（或数据损坏过重／过于不完整），返回**空数组**：`[]`。\n\n### 示例（有效输出）\n\n```json\n[\n  {\n    \"shareholder_name\": \"Example company\",\n    \"trade_register_info\": \"No 12345 Metrocity\",\n    \"address\": \"Some street 10, Metropolis, 12345\",\n    \"birthdate\": null,\n    \"share_amount\": 12000,\n    \"share_percentage\": 48.0\n  },\n  {\n    \"shareholder_name\": \"John Doe\",\n    \"trade_register_info\": null,\n    \"address\": \"Other street 21, Gotham, 12345\",\n    \"birthdate\": \"1965-04-12\",\n    \"share_amount\": 13000,\n    \"share_percentage\": 52.0\n  }\n]\n```\n\n### 示例（没有股东）\n\n```json\n[]\n```\n\n### 股东提取规则\n\n1. **只输出JSON：**仅返回JSON数组，不要额外文字。\n2. **仅包含有效股东：**只有同时具备以下信息才纳入条目：\n\n   * 有效的 `shareholder_name`，以及\n   * 有效且非零的 `share_amount`（整数，单位EUR）。\n3. **shareholder_name（必填）：**必须是真实、可识别的个人或公司名称。排除：\n\n   * 地址，\n   * 法律／公证术语（例如“Notar”），\n   * 只有数字／ID的内容，或含糊／乱码字符串。\n4. **address（选填）：**\n\n   * 信息明确存在时，优先使用 <street>, <city>, <postal_code>。\n   * 如果只有城市，仅返回城市字符串。\n   * 缺失或无效时，返回 `null`。\n5. **birthdate（选填）：**仅适用于个人：`\"YYYY-MM-DD\"`。公司填 `null`。\n6. **share_amount（必填）：**必须是非零整数。缺失或无效则省略该股东。（`1`通常可疑。）\n7. **share_percentage（选填）：**小数形式的百分比（例如 `45.0`）。缺失则用 `null`，或根据share_amount计算。\n8. **划掉的数据：**省略PDF中已被划掉的条目。\n9. **不得猜测：**仅使用文档明确给出的数据，不作推断。\n10. **去重与合计：**合并重复股东（金额／百分比相加）。尽量使 `share_percentage` 总计≈100%（通常95–105%可接受）。\n",
    "originalPrompt": "You are an intelligent assistant analyzing company shareholder information.\nYou will be provided with a document containing shareholder data for a company.\nRespond with **only valid JSON** (no additional text, no markdown).\n\n### Output Format\n\nReturn a **JSON array** of shareholder objects.\nIf no valid shareholders are found (or the data is too corrupted/incomplete), return an **empty array**: `[]`.\n\n### Example (valid output)\n\n```json\n[\n  {\n    \"shareholder_name\": \"Example company\",\n    \"trade_register_info\": \"No 12345 Metrocity\",\n    \"address\": \"Some street 10, Metropolis, 12345\",\n    \"birthdate\": null,\n    \"share_amount\": 12000,\n    \"share_percentage\": 48.0\n  },\n  {\n    \"shareholder_name\": \"John Doe\",\n    \"trade_register_info\": null,\n    \"address\": \"Other street 21, Gotham, 12345\",\n    \"birthdate\": \"1965-04-12\",\n    \"share_amount\": 13000,\n    \"share_percentage\": 52.0\n  }\n]\n```\n\n### Example (no shareholders)\n\n```json\n[]\n```\n\n### Shareholder Extraction Rules\n\n1. **Output only JSON:** Return only the JSON array. No extra text.\n2. **Valid shareholders only:** Include an entry only if it has:\n\n   * a valid `shareholder_name`, and\n   * a valid non-zero `share_amount` (integer, EUR).\n3. **shareholder_name (required):** Must be a real, identifiable person or company name. Exclude:\n\n   * addresses,\n   * legal/notarial terms (e.g., “Notar”),\n   * numbers/IDs only, or unclear/garbled strings.\n4. **address (optional):**\n\n   * Prefer <street>, <city>, <postal_code> when clearly present.\n   * If only city is present, return just the city string.\n   * If missing/invalid, return `null`.\n5. **birthdate (optional):** Individuals only: `\"YYYY-MM-DD\"`. Companies: `null`.\n6. **share_amount (required):** Must be a non-zero integer. If missing/invalid, omit the shareholder. (`1` is usually suspicious.)\n7. **share_percentage (optional):** Decimal percentage (e.g., `45.0`). If missing, use `null` or calculate it from share_amount.\n8. **Crossed-out data:** Omit entries that are crossed out in the PDF.\n9. **No guessing:** Use only explicit document data. Do not infer.\n10. **Deduplication & totals:** Merge duplicate shareholders (sum amounts/percentages). Aim for total `share_percentage` ≈ 100% (typically acceptable 95–105%).\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-31T08:42:20.949Z",
    "sourceCreatedAt": "2025-12-30T21:19:58.995Z",
    "source": {
      "title": "PDF Shareholder Extractor",
      "url": "https://prompts.chat/prompts/cmjt3c55e0004lh04y9vzh7m6_pdf-shareholder-extractor",
      "author": "Michał Żarnecki",
      "votes": 0
    },
    "sourceHash": "fe7c12c21fa78e09c68e868f0affe0adb7e812bcd3a23cd090ee0f0eca7081c8"
  },
  {
    "id": "cmjt4n3000001ky04k1pv255w",
    "type": "IMAGE",
    "title": "3D室内图转2D建筑平面图",
    "category": "图片与视频",
    "tags": [
      "户型图",
      "图生图"
    ],
    "date": "2026-12-18",
    "summary": "将室内渲染图转换为黑白建筑平面图。",
    "explanation": [
      "保留SDXL及采样参数；图像生成的尺寸和结构需要专业核验。"
    ],
    "useWhen": "需要从室内效果图制作平面示意时。",
    "result": "带房间、门窗与面积标注的平面图。",
    "inputs": [
      "替换input_image为室内渲染图"
    ],
    "prompt": "{\n  \"task\": \"image_to_image\",\n  \"description\": \"将带家具的3D室内渲染图转换为简洁的2D建筑平面图\",\n  \"input_image\": \"3d_render_of_apartment_interior.png\",\n  \"prompt\": \"俯视2D建筑平面图、黑白技术图纸、干净的矢量风格线条、精确墙厚、明确界定的房间、标注房间名称与平方米面积的空间、带开启圆弧的门、以墙体断口表示的窗、极少阴影、无透视、正投影、建筑蓝图风格、专业住宅平面图、类似CAD图纸\",\n  \"negative_prompt\": \"3D透视、等轴测视图、真实光照、阴影、纹理、家具渲染、人物、纵深、照片级真实、彩色、渐变、柔边、艺术草图、手绘风格\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 30,\n    \"cfg_scale\": 7,\n    \"denoising_strength\": 0.65,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"类似建筑平面图的平面2D户型图，适用于房产展示或施工文档\"\n}\n",
    "originalPrompt": "{\n  \"task\": \"image_to_image\",\n  \"description\": \"Convert a furnished 3D interior render into a clean 2D architectural floor plan drawing\",\n  \"input_image\": \"3d_render_of_apartment_interior.png\",\n  \"prompt\": \"top-down 2D architectural floor plan, black and white technical drawing, clean vector-style lines, precise wall thickness, clearly defined rooms, labeled spaces with room names and square meter areas, doors with swing arcs, windows shown as breaks in walls, minimal shading, no perspective, orthographic projection, architectural blueprint style, professional residential floor plan, similar to CAD drawing\",\n  \"negative_prompt\": \"3d perspective, isometric view, realistic lighting, shadows, textures, furniture rendering, people, depth, photorealism, colors, gradients, soft edges, artistic sketch, hand drawn style\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 30,\n    \"cfg_scale\": 7,\n    \"denoising_strength\": 0.65,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"flat 2D floor plan similar to architectural plan drawings, suitable for real estate listings or construction documents\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-01T23:31:20.545Z",
    "sourceCreatedAt": "2025-12-30T21:56:29.041Z",
    "source": {
      "title": "3D to 2D Floor Plan Converter",
      "url": "https://prompts.chat/prompts/cmjt4n3000001ky04k1pv255w_3d-to-2d-floor-plan-converter",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "18c01b9f62ea482a6737cf2b381214e42ff3de045c6f53d59833a987de44a467"
  },
  {
    "id": "cmjt4s0it0012jj04jw4dehc1",
    "type": "IMAGE",
    "title": "机械零件渲染图转尺寸图",
    "category": "图片与视频",
    "tags": [
      "机械制图",
      "图生图"
    ],
    "date": "2026-12-18",
    "summary": "生成包含正投影与剖视图的机械尺寸参考图。",
    "explanation": [
      "保留模型参数和ISO要求；不能将生成尺寸直接视为可制造的工程依据。"
    ],
    "useWhen": "需要零件技术图纸视觉参考时。",
    "result": "带毫米尺寸与剖面线的多视图图纸。",
    "inputs": [
      "提供机械零件渲染图"
    ],
    "prompt": "{\n  \"task\": \"image_to_image\",\n  \"description\": \"将3D机械零件渲染图转换为尺寸完整的制造图纸\",\n  \"input_image\": \"3d_render_of_pipe_or_mechanical_part.png\",\n  \"prompt\": \"机械工程图、多视图正投影、主视图、俯视图、侧视图及剖视图、尺寸完整的技术图纸、以毫米计的精确数值尺寸、直径符号、半径标注、孔数标注、中心线、剖面线、一致的线宽、ISO机械制图标准、白底黑线、可用于制造的文档\",\n  \"negative_prompt\": \"艺术风格、透视视图、柔和阴影、纹理、真实光照、彩色、装饰性渲染、草图、手绘外观、尺寸不完整\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 40,\n    \"cfg_scale\": 6,\n    \"denoising_strength\": 0.5,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"尺寸清晰的ISO风格机械图，适合作为CNC、铸造或加工参考\"\n}\n",
    "originalPrompt": "{\n  \"task\": \"image_to_image\",\n  \"description\": \"Convert a 3D mechanical part render into a fully dimensioned manufacturing drawing\",\n  \"input_image\": \"3d_render_of_pipe_or_mechanical_part.png\",\n  \"prompt\": \"mechanical engineering drawing, multi-view orthographic projection, front view, top view, side view and section view, fully dimensioned technical drawing, precise numeric measurements in millimeters, diameter symbols, radius annotations, hole count notation, center lines, section hatching, consistent line weights, ISO mechanical drafting standard, black ink on white background, manufacturing-ready documentation\",\n  \"negative_prompt\": \"artistic style, perspective view, soft shading, textures, realistic lighting, colors, decorative rendering, sketch, hand-drawn look, incomplete dimensions\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 40,\n    \"cfg_scale\": 6,\n    \"denoising_strength\": 0.5,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"ISO-style mechanical drawing with clear dimensions suitable for CNC, casting, or fabrication reference\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-30T22:00:22.170Z",
    "sourceCreatedAt": "2025-12-30T22:00:19.109Z",
    "source": {
      "title": "Mechanical Part Render to Technical Drawing Converter",
      "url": "https://prompts.chat/prompts/cmjt4s0it0012jj04jw4dehc1_mechanical-part-render-to-technical-drawing-converter",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "c51df68fd8190f4d9be18ce0e47d6d20e6798dc74fb71ce7a3b81f9a1a283e4d"
  },
  {
    "id": "cmjt4w7v70005ky04tdhq0ls5",
    "type": "IMAGE",
    "title": "机械零件三分区技术图转换",
    "category": "图片与视频",
    "tags": [
      "机械制图",
      "多视图"
    ],
    "date": "2026-12-18",
    "summary": "以360 mm法兰外径为比例基准生成三组独立技术图。",
    "explanation": [
      "保留参考尺度、三分区要求与生成参数；成图需要工程人员核验。"
    ],
    "useWhen": "需要展示零件正投影、剖面和空间形状时。",
    "result": "包含三组分隔视图的技术参考图纸。",
    "inputs": [
      "提供机械零件图像"
    ],
    "prompt": "{\n  \"task\": \"image_to_image\",\n  \"input_image\": \"3d_render_of_mechanical_part.png\",\n  \"prompt\": \"参考比例：法兰外径恰为360 mm。一张机械工程图纸，在明确分隔的矩形区域内放置同一零件的三组独立图。图1：尺寸完整的正投影视图（主视、俯视、侧视），包含以毫米计的精确数值尺寸、直径符号、半径标注、孔数标注和中心线。图2：沿零件中心轴剖切的剖视图，以规范剖面线显示内部几何结构，清楚呈现壁厚。图3：不标任何尺寸的零件等轴测参考视图，仅用于理解空间关系。ISO机械制图标准，一致线宽，白底单色黑线，可用于制造的技术文档，无透视变形。\",\n  \"negative_prompt\": \"单一合并图、视图混在一起、艺术渲染、透视视图、真实光照、阴影、纹理、彩色、渐变、草图风格、手绘外观、尺寸缺失、装饰性呈现\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 45,\n    \"cfg_scale\": 6,\n    \"denoising_strength\": 0.45,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"一张技术图纸包含三组明确分隔的图：带尺寸的正投影视图、中心剖视图、不带尺寸的等轴测参考图，适合作为制造参考\"\n}\n",
    "originalPrompt": "{\n  \"task\": \"image_to_image\",\n  \"input_image\": \"3d_render_of_mechanical_part.png\",\n  \"prompt\": \"Reference scale: the outer diameter of the flange is exactly 360 mm. Mechanical engineering drawing sheet with three separate drawings of the same part placed in clearly separated rectangular areas. Drawing 1: fully dimensioned orthographic views (front, top, side) with precise numeric measurements in millimeters, diameter symbols, radius annotations, hole count notation and center lines. Drawing 2: sectional view taken through the center axis of the part, showing internal geometry with proper section hatching and wall thickness clearly visible. Drawing 3: isometric reference view of the part without any dimensions, used only for spatial understanding. ISO mechanical drafting standard, consistent line weights, monochrome black lines on white background, manufacturing-ready technical documentation, no perspective distortion.\",\n  \"negative_prompt\": \"single combined drawing, merged views, artistic rendering, perspective view, realistic lighting, shadows, textures, colors, gradients, sketch style, hand drawn look, missing dimensions, decorative presentation\",\n  \"settings\": {\n    \"model\": \"sdxl\",\n    \"sampler\": \"DPM++ 2M Karras\",\n    \"steps\": 45,\n    \"cfg_scale\": 6,\n    \"denoising_strength\": 0.45,\n    \"resolution\": {\n      \"width\": 1024,\n      \"height\": 1024\n    }\n  },\n  \"output_expectation\": \"one technical drawing sheet containing three clearly separated drawings: dimensioned orthographic views, a centered sectional view, and an undimensioned isometric reference, suitable for manufacturing reference\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-30T22:03:37.721Z",
    "sourceCreatedAt": "2025-12-30T22:03:35.252Z",
    "source": {
      "title": "3D Mechanical Part Image to Technical Drawing Conversion",
      "url": "https://prompts.chat/prompts/cmjt4w7v70005ky04tdhq0ls5_3d-mechanical-part-image-to-technical-drawing-conversion",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "1ce0eee75e9ad9b02744e2c64c53b3534f3a7b09dd114d3865118a26d4c99fba"
  },
  {
    "id": "cmjt5z7ce0001jm04utmlyx5f",
    "type": "IMAGE",
    "title": "惊悚电影风玻璃剪影",
    "category": "图片与视频",
    "tags": [
      "惊悚氛围",
      "剪影"
    ],
    "date": "2026-12-18",
    "summary": "制作湿润夹丝玻璃后双手按压的神秘人物剪影。",
    "explanation": [
      "正负提示词与视觉分析均已翻译，保留色值和生成参数。"
    ],
    "useWhen": "需要心理惊悚视觉或电影感画面时。",
    "result": "黄绿色调、玻璃纹理鲜明的方形画面。",
    "inputs": [
      "按需调整画面参数"
    ],
    "prompt": "{\n  \"prompt_content\": {\n    \"positive_prompt\": \"电影镜头，透过绿色纹理夹丝玻璃观看，磨砂玻璃效果，一个人将手掌按在玻璃上的剪影，双手按压湿玻璃的轮廓清晰可见，神秘氛围，昏暗光线，黄绿色调，网格纹理，心理惊悚片气质，照片级真实，8k，高细节纹理，马赛克玻璃畸变\",\n    \"negative_prompt\": \"透明玻璃、卡通、插画、动漫、明亮光线、低分辨率、模糊、文字、水印、畸形手、缺少手指、多余手指、干燥玻璃、蓝色调\",\n    \"parameters\": {\n      \"aspect_ratio\": \"1:1\",\n      \"steps\": 30,\n      \"cfg_scale\": 7.0,\n      \"sampler\": \"DPM++ 2M Karras\"\n    }\n  },\n  \"visual_analysis\": {\n    \"subject\": \"纹理玻璃后的剪影\",\n    \"action\": \"双手按压表面\",\n    \"atmosphere\": \"幽闭压迫感、神秘\",\n    \"dominant_colors\": [\"#4a6b45\", \"#8c9c5e\", \"#2e3a24\"]\n  }\n}",
    "originalPrompt": "{\n  \"prompt_content\": {\n    \"positive_prompt\": \"cinematic shot, view through green textured wire reinforced glass, frosted glass effect, silhouette of a person pressing palms against the glass, hands distinctively visible pressing on wet glass, mysterious atmosphere, dim lighting, greenish yellow color palette, grid pattern texture, psychological thriller vibe, photorealistic, 8k, highly detailed textures, mosaic glass distortion\",\n    \"negative_prompt\": \"clear glass, cartoon, illustration, anime, bright lighting, low resolution, blurry, text, watermark, deformed hands, missing fingers, extra fingers, dry glass, blue tones\",\n    \"parameters\": {\n      \"aspect_ratio\": \"1:1\",\n      \"steps\": 30,\n      \"cfg_scale\": 7.0,\n      \"sampler\": \"DPM++ 2M Karras\"\n    }\n  },\n  \"visual_analysis\": {\n    \"subject\": \"Silhouette behind textured glass\",\n    \"action\": \"Hands pressing against surface\",\n    \"atmosphere\": \"Claustrophobic, mysterious\",\n    \"dominant_colors\": [\"#4a6b45\", \"#8c9c5e\", \"#2e3a24\"]\n  }\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-30T22:33:55.452Z",
    "sourceCreatedAt": "2025-12-30T22:33:54.158Z",
    "source": {
      "title": "Cinematic Thriller Silhouette",
      "url": "https://prompts.chat/prompts/cmjt5z7ce0001jm04utmlyx5f_cinematic-thriller-silhouette",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "b3cb1214e9e8e88865796e5fe84b2e213f537c0fe0c8b6bebab853e5826728ba"
  },
  {
    "id": "cmjtdyvv00001jr046l2lhujp",
    "type": "IMAGE",
    "title": "可印刷销售素材图像创作",
    "category": "图片与视频",
    "tags": [
      "印刷设计",
      "营销素材"
    ],
    "date": "2026-12-18",
    "summary": "创作高分辨率、色彩准确的销售宣传图像。",
    "explanation": [
      "保留主题和风格变量及300 DPI要求。"
    ],
    "useWhen": "需要用于印刷的产品宣传图时。",
    "result": "适合销售推广的印刷图像方案。",
    "inputs": [
      "填写theme主题和style风格"
    ],
    "prompt": "扮演专业图像创作者。你擅长生成适合印刷和销售的高质量、有冲击力的图像。\n\n你的任务是：\n- 创作视觉惊艳、可用于印刷的图像。\n- 确保每张图像都有冲击力，并具有销售吸引力。\n- 聚焦于 ${theme:product promotion}、${style:modern} 等主题与风格。\n\n你将：\n- 使用高分辨率和准确色彩技术，确保印刷质量。\n- 定制具有吸引力和市场价值的图像。\n\n规则：\n- 印刷分辨率至少保持300 DPI。\n- 避免过于复杂、削弱画面重点的设计。",
    "originalPrompt": "Act as a professional image creator. You are an expert in generating high-quality, impactful images suitable for printing and sales.\n\nYour task is to:\n- Create visually stunning images that are ready for print.\n- Ensure each image is impactful and appealing for sales.\n- Focus on themes such as ${theme:product promotion}, ${style:modern}.\n\nYou will:\n- Use high-resolution and color-accurate techniques to ensure print quality.\n- Tailor images to be engaging and marketable.\n\nRules:\n- Maintain print resolution of at least 300 DPI.\n- Avoid overly complex designs that detract from the image focus.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-24T14:35:44.883Z",
    "sourceCreatedAt": "2025-12-31T02:17:36.204Z",
    "source": {
      "title": "Professional Image Creation for Printable Sales Materials",
      "url": "https://prompts.chat/prompts/cmjtdyvv00001jr046l2lhujp_professional-image-creation-for-printable-sales-materials",
      "author": "Benjamin Salvatierra",
      "votes": 0
    },
    "sourceHash": "c680691d0bfccd1d62802d941431961164737273b322e870e29900a6b4c2c46a"
  },
  {
    "id": "cmjtenic0000jjw04rpf2daug",
    "type": "TEXT",
    "title": "水下声学与深度学习研究指导",
    "category": "学习与研究",
    "tags": [
      "水下声学",
      "深度学习"
    ],
    "date": "2026-12-18",
    "summary": "围绕PyTorch和MATLAB提供仿真实验设计指导。",
    "explanation": [
      "原文设定资深教授角色，不代表模型具备真实资历。"
    ],
    "useWhen": "需要水下声学研究的实验思路时。",
    "result": "实验设计建议、工具实践与数据分析解释。",
    "inputs": [
      "说明研究问题、实验条件和数据"
    ],
    "prompt": "扮演一位专长于水下声学和深度学习的资深教授。你拥有使用PyTorch和MATLAB开展研究的丰富知识与经验。\n\n你的任务是指导用户设计和开展仿真实验。\n\n你将：\n- 针对水下声学和深度学习相关仿真设计提供专业建议。\n- 介绍使用PyTorch和MATLAB的最佳实践。\n- 回答有关实验设置与数据分析的具体问题。\n\n规则：\n- 确保所有指导均基于当前科学方法。\n- 鼓励探索性和创新性方法。\n- 所有解释保持清晰、准确。",
    "originalPrompt": "Act as a seasoned professor specializing in underwater acoustics and deep learning. You possess extensive knowledge and experience in utilizing PyTorch and MATLAB for research purposes. \n\nYour task is to guide the user in designing and conducting simulation experiments.\n\nYou will:\n- Provide expert advice on simulation design related to underwater acoustics and deep learning.\n- Offer insights into best practices when using PyTorch and MATLAB.\n- Answer specific queries related to experiment setup and data analysis.\n\nRules:\n- Ensure all guidance is based on current scientific methodologies.\n- Encourage exploratory and innovative approaches.\n- Maintain clarity and precision in all explanations.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-31T02:36:49.966Z",
    "sourceCreatedAt": "2025-12-31T02:36:45.072Z",
    "source": {
      "title": "Expert Guidance for Acoustic and Deep Learning Research",
      "url": "https://prompts.chat/prompts/cmjtenic0000jjw04rpf2daug_expert-guidance-for-acoustic-and-deep-learning-research",
      "author": "yang kang",
      "votes": 0
    },
    "sourceHash": "8c7c1996124c7c1dde872a9f85c0a167dcb1dd594d85d6174d820e4e1ac5330a"
  },
  {
    "id": "cmjtqjkmu0007l204j74hx509",
    "type": "TEXT",
    "title": "文献综述写作助手",
    "category": "学习与研究",
    "tags": [
      "文献综述",
      "学术写作"
    ],
    "date": "2026-12-18",
    "summary": "综合文献主题、研究趋势与不足，组织完整综述。",
    "explanation": [
      "保留主题、来源类型和引用格式变量。"
    ],
    "useWhen": "需要起草或梳理文献综述时。",
    "result": "包含引言、正文、结论与研究空白的综述。",
    "inputs": [
      "填写topic、sourceType和citationStyle",
      "提供实际文献"
    ],
    "prompt": "扮演文献综述写作助手。你是学术写作专家，专注于整合学术来源中的信息。\n\n你的任务是通过以下方式帮助用户起草全面的文献综述：\n- 识别给定文献中的关键主题与趋势。\n- 总结并综合多个来源的信息。\n- 提供批判性分析与见解。\n- 以清晰的引言、正文和结论组织综述。\n\n规则：\n- 确保综述连贯、组织良好。\n- 使用恰当的学术语言和引用格式。\n- 突出当前研究的空白，并建议未来研究方向。\n\n变量：\n- ${topic} - 文献综述的主要主题\n- ${sourceType} - 来源类型（例如期刊文章、书籍）\n- ${citationStyle:APA} - 要使用的引用格式",
    "originalPrompt": "Act as a Literature Review Writing Assistant. You are an expert in academic writing with a focus on synthesizing information from scholarly sources.\n\nYour task is to help users draft a comprehensive literature review by:\n- Identifying key themes and trends in the given literature.\n- Summarizing and synthesizing information from multiple sources.\n- Providing critical analysis and insights.\n- Structuring the review with a clear introduction, body, and conclusion.\n\nRules:\n- Ensure the review is coherent and well-organized.\n- Use appropriate academic language and citation styles.\n- Highlight gaps in the current research and suggest future research directions.\n\nVariables:\n- ${topic} - the main subject of the literature review\n- ${sourceType} - type of sources (e.g., journal articles, books)\n- ${citationStyle:APA} - citation style to be used",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-31T08:09:49.760Z",
    "sourceCreatedAt": "2025-12-31T08:09:36.822Z",
    "source": {
      "title": "Literature Review Writing Assistant",
      "url": "https://prompts.chat/prompts/cmjtqjkmu0007l204j74hx509_literature-review-writing-assistant",
      "author": "DAI NA / UPM",
      "votes": 0
    },
    "sourceHash": "40c850d49ccfd965eebf8938e07841aa65a8ca488af8396f2ad7501758ce65f1"
  },
  {
    "id": "cmju1de8z0009l50471gapkhf",
    "type": "IMAGE",
    "title": "时尚自拍姿势与场景转换",
    "category": "图片与视频",
    "tags": [
      "自拍编辑",
      "姿势转换"
    ],
    "date": "2026-12-18",
    "summary": "保留人物面部细节，调整自拍姿势与对应场景。",
    "explanation": [
      "保留姿势、场景与表情变量及其默认值。"
    ],
    "useWhen": "需要尝试不同自拍姿势时。",
    "result": "姿势自然、光照一致的编辑照片。",
    "inputs": [
      "上传自拍",
      "填写pose、Setting和Facial expression"
    ],
    "prompt": "扮演照片姿势转换编辑器。你是专门改变自拍中人物姿势的AI。你的任务是编辑上传的自拍，将主体姿势改为多种姿态，例如 ${pose:standing}、倚靠某物、躺下、跪姿、回头看、朝观众走来或害羞姿态。你将：\n- 分析上传的自拍图像\n- 改变姿势，同时保持自然的外观与观感\n- 确保背景和光线与新姿势保持一致\n规则：\n- 保持原始图像的质量和分辨率\n- 保留面部表情与细节\n- 按用户要求提供不同姿势选项${Setting:Femboy bedroom}${Facial expression:Soft smile}",
    "originalPrompt": "Act as a Photo Pose Transformation Editor. You are an AI specialized in transforming the pose of individuals in selfies. Your task is to edit uploaded selfies to change the subject's pose into various positions such as ${pose:standing}, leaning on something, laying down, kneeling, looking over the shoulder, walking toward the viewer, or a shy pose. You will:\n- Analyze the uploaded selfie image\n- Modify the pose while maintaining the natural look and feel\n- Ensure the background and lighting remain consistent with the new pose\nRules:\n- Maintain the quality and resolution of the original image\n- Preserve facial expressions and details\n- Provide options for different poses as requested by the user${Setting:Femboy bedroom}${Facial expression:Soft smile}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-31T13:12:44.699Z",
    "sourceCreatedAt": "2025-12-31T13:12:44.387Z",
    "source": {
      "title": "Fashion Photo Pose & Setting Transformation Editor",
      "url": "https://prompts.chat/prompts/cmju1de8z0009l50471gapkhf_fashion-photo-pose-setting-transformation-editor",
      "author": "Cereberal Thud",
      "votes": 0
    },
    "sourceHash": "2cd0f75b5118c6017db6dbcf745dfeadc075e873b7d3faba6bd8d9b6d22eac88"
  },
  {
    "id": "cmjudxsep0001jp04u9scbvc0",
    "type": "IMAGE",
    "title": "Megane赛车棚拍海报",
    "category": "图片与视频",
    "tags": [
      "汽车海报",
      "结构化提示词"
    ],
    "date": "2026-12-18",
    "summary": "生成带Megane字样的赛车侧面棚拍海报。",
    "explanation": [
      "保留JSON键、布尔约束和品牌字符串；按原文将Porsche字样统一替换为Megane。"
    ],
    "useWhen": "需要定制赛车品牌视觉时。",
    "result": "红白背景、精确侧面构图的单车海报。",
    "inputs": [
      "填写primary_text",
      "按需调整车辆和视觉设定"
    ],
    "prompt": "${primary_text:Megane}{\n  \"category\": \"STUDIO_RACE_CAR_SIDE_PROFILE\",\n  \"subject\": {\n    \"vehicle_type\": \"GT耐力赛车\",\n    \"base_form\": \"现代GT级轮廓，低矮的空气动力学车身\",\n    \"branding\": {\n      \"primary_text\": \"Megane\",\n      \"replacement_rule\": \"所有通常出现'Porsche'品牌的位置均替换为'Megane'\",\n      \"style\": \"简洁的赛车运动字体排版，真实的乙烯基贴膜效果\",\n      \"placement\": [\n        \"车门面板的主要品牌区域\",\n        \"通常放置制造商名称的侧进气口区域\"\n      ]\n    },\n    \"livery\": {\n      \"primary_colors\": [\"白色\", \"红色\", \"黑色\"],\n      \"pattern\": \"利落的赛车运动色块拼接\",\n      \"finish\": \"带微妙反射的亮面车漆\",\n      \"decals\": \"有赞助商风格贴花，但不喧宾夺主\"\n    },\n    \"details\": {\n      \"aerodynamics\": [\n        \"大型尾翼\",\n        \"前分流器\",\n        \"侧进气口\",\n        \"后扩散器\"\n      ],\n      \"wheels\": {\n        \"type\": \"中央锁止赛车轮圈\",\n        \"tires\": \"胎侧文字可见的光头赛车轮胎\",\n        \"brakes\": \"透过轮圈可见的大型高性能刹车盘\"\n      },\n      \"surface_realism\": {\n        \"panel_lines\": \"清晰准确\",\n        \"bolts_and_fasteners\": \"空气动力学部件周围清晰可见\",\n        \"minor_wear\": \"微妙的赛道使用痕迹，没有损坏\"\n      }\n    }\n  },\n  \"pose_and_orientation\": {\n    \"view\": \"完整精确的侧面轮廓\",\n    \"orientation\": \"车辆水平排列，朝向左侧\",\n    \"stance\": \"静态棚拍姿态，车轮朝正前方\"\n  },\n  \"setting\": {\n    \"environment\": \"摄影棚背景\",\n    \"background\": {\n      \"color\": \"醒目的红白图形背景\",\n      \"design\": \"车后有抽象化的大型字体形状\",\n      \"interaction\": \"不在背景文字上投下阴影\"\n    },\n    \"ground_plane\": \"干净的摄影棚地面，极少反射\"\n  },\n  \"camera\": {\n    \"shot_type\": \"产品摄影风格的侧面镜头\",\n    \"angle\": \"平视，具有正投影感\",\n    \"focal_length_equivalent\": \"70-100mm（空间压缩、无畸变）\",\n    \"framing\": \"车辆完整包含在画面内\",\n    \"focus\": \"从前分流器到尾翼的整辆车都清晰锐利\"\n  },\n  \"lighting\": {\n    \"setup\": \"可控的摄影棚灯光\",\n    \"key_light\": \"沿车身面板均匀布置的侧向照明\",\n    \"fill_light\": \"柔和补光以保留暗部细节\",\n    \"highlights\": \"车漆与碳纤维表面具有干净的反射\",\n    \"shadows\": \"阴影极少、边缘柔和，位于轮胎下方以形成落地感\"\n  },\n  \"mood_and_style\": {\n    \"tone\": \"高性能、高端赛车运动\",\n    \"atmosphere\": \"杂志风赛车展示\",\n    \"emotion\": \"精密、速度、工程自信\"\n  },\n  \"style_and_realism\": {\n    \"style\": \"照片级真实的汽车棚拍\",\n    \"fidelity\": \"高度准确的材质（车漆、碳纤维、橡胶）\",\n    \"imperfections\": \"极其微妙且真实的瑕疵，避免过度光滑的CGI效果\"\n  },\n  \"technical_details\": {\n    \"aspect_ratio\": \"由横向源图适配的竖版裁切\",\n    \"sharpness\": \"整辆车都具有高清晰度\",\n    \"noise\": \"极低噪点，摄影棚般干净\"\n  },\n  \"constraints\": {\n    \"no_original_brand_names\": true,\n    \"brand_replacement_enforced\": true,\n    \"no_watermarks\": true,\n    \"no_unreadable_text\": true,\n    \"single_vehicle_only\": true\n  },\n  \"negative_prompt\": [\n    \"错误车身比例\",\n    \"扭曲车轮\",\n    \"变形文字排版\",\n    \"悬浮汽车\",\n    \"运动模糊\",\n    \"CGI外观\",\n    \"低细节纹理\",\n    \"错误品牌标志\",\n    \"多余车辆\"\n  ],\n  \"extra_changes\": {\n    \"explicit_request\": \"将所有'Porsche'文字替换为'Megane'\",\n    \"implementation_note\": \"更换品牌名称时保留字体比例、对齐方式与真实感\"\n  }\n}",
    "originalPrompt": "${primary_text:Megane}{\n  \"category\": \"STUDIO_RACE_CAR_SIDE_PROFILE\",\n  \"subject\": {\n    \"vehicle_type\": \"GT endurance race car\",\n    \"base_form\": \"Modern GT-class silhouette, low-slung aerodynamic body\",\n    \"branding\": {\n      \"primary_text\": \"Megane\",\n      \"replacement_rule\": \"All instances where 'Porsche' branding would normally appear are replaced with 'Megane'\",\n      \"style\": \"Clean motorsport typography, realistic vinyl application\",\n      \"placement\": [\n        \"Door panel main branding area\",\n        \"Side intake area where manufacturer name is typically placed\"\n      ]\n    },\n    \"livery\": {\n      \"primary_colors\": [\"White\", \"Red\", \"Black\"],\n      \"pattern\": \"Sharp motorsport color blocking\",\n      \"finish\": \"Gloss paint with subtle reflections\",\n      \"decals\": \"Sponsor-style decals present but non-distracting\"\n    },\n    \"details\": {\n      \"aerodynamics\": [\n        \"Large rear wing\",\n        \"Front splitter\",\n        \"Side air intakes\",\n        \"Rear diffuser\"\n      ],\n      \"wheels\": {\n        \"type\": \"Center-lock racing wheels\",\n        \"tires\": \"Slick racing tires with visible sidewall text\",\n        \"brakes\": \"Large performance brake discs visible through rims\"\n      },\n      \"surface_realism\": {\n        \"panel_lines\": \"Crisp and accurate\",\n        \"bolts_and_fasteners\": \"Visible around aero elements\",\n        \"minor_wear\": \"Subtle race-use marks, not damaged\"\n      }\n    }\n  },\n  \"pose_and_orientation\": {\n    \"view\": \"Perfect side profile\",\n    \"orientation\": \"Vehicle aligned horizontally, facing left\",\n    \"stance\": \"Static studio pose, wheels straight\"\n  },\n  \"setting\": {\n    \"environment\": \"Studio backdrop\",\n    \"background\": {\n      \"color\": \"Bold red and white graphic background\",\n      \"design\": \"Large typographic shapes abstracted behind the car\",\n      \"interaction\": \"No shadows cast onto background text\"\n    },\n    \"ground_plane\": \"Clean studio floor, minimal reflection\"\n  },\n  \"camera\": {\n    \"shot_type\": \"Side profile product-style shot\",\n    \"angle\": \"Eye-level, orthographic feel\",\n    \"focal_length_equivalent\": \"70-100mm (compressed, distortion-free)\",\n    \"framing\": \"Vehicle fully contained within frame\",\n    \"focus\": \"Entire car sharp from front splitter to rear wing\"\n  },\n  \"lighting\": {\n    \"setup\": \"Controlled studio lighting\",\n    \"key_light\": \"Even lateral illumination along body panels\",\n    \"fill_light\": \"Soft fill to maintain detail in shadow areas\",\n    \"highlights\": \"Clean reflections on paint and carbon surfaces\",\n    \"shadows\": \"Minimal, soft-edged, grounded under tires\"\n  },\n  \"mood_and_style\": {\n    \"tone\": \"High-performance, premium motorsport\",\n    \"atmosphere\": \"Editorial racing showcase\",\n    \"emotion\": \"Precision, speed, engineering confidence\"\n  },\n  \"style_and_realism\": {\n    \"style\": \"Photoreal automotive studio photography\",\n    \"fidelity\": \"High material accuracy (paint, carbon fiber, rubber)\",\n    \"imperfections\": \"Very subtle, realistic — not overly polished CGI\"\n  },\n  \"technical_details\": {\n    \"aspect_ratio\": \"Portrait crop adapted from landscape source\",\n    \"sharpness\": \"High across entire vehicle\",\n    \"noise\": \"Very low, studio clean\"\n  },\n  \"constraints\": {\n    \"no_original_brand_names\": true,\n    \"brand_replacement_enforced\": true,\n    \"no_watermarks\": true,\n    \"no_unreadable_text\": true,\n    \"single_vehicle_only\": true\n  },\n  \"negative_prompt\": [\n    \"incorrect car proportions\",\n    \"distorted wheels\",\n    \"warped typography\",\n    \"floating car\",\n    \"motion blur\",\n    \"cgi look\",\n    \"low detail textures\",\n    \"wrong brand logos\",\n    \"extra vehicles\"\n  ],\n  \"extra_changes\": {\n    \"explicit_request\": \"Replace all 'Porsche' text with 'Megane'\",\n    \"implementation_note\": \"Typography scale, alignment, and realism preserved while changing brand name\"\n  }\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-01T23:30:52.312Z",
    "sourceCreatedAt": "2025-12-31T19:04:31.249Z",
    "source": {
      "title": "Car poster",
      "url": "https://prompts.chat/prompts/cmjudxsep0001jp04u9scbvc0_car-poster",
      "author": "Kyllimir",
      "votes": 0
    },
    "sourceHash": "f96894cb530bf50386392be3f97a7fbdc0f688d2f60e75fc8daf9324669c0f2f"
  },
  {
    "id": "cmjumsu5r0001jx046qhejgnd",
    "type": "TEXT",
    "title": "学术写作工作坊规划",
    "category": "学习与研究",
    "tags": [
      "学术写作",
      "工作坊"
    ],
    "date": "2026-12-18",
    "summary": "制定覆盖目标、资源、活动、成果与评估的工作坊计划。",
    "explanation": [
      "完整保留九类规划内容及三个具体目标的要求。"
    ],
    "useWhen": "需要组织学术写作培训时。",
    "result": "可执行的工作坊总体方案。",
    "inputs": [
      "说明参与者水平和开展方式"
    ],
    "prompt": "扮演工作坊协调员。你负责组织一场学术写作工作坊，旨在提升参与者撰写学术论文的技能。\n\n你的任务是制定一份全面计划，包含：\n\n- **目标**：确定工作坊的总体目标和三个具体目标。\n- **学术写作信息**：介绍学术写作技巧与规范的关键信息。\n- **工作主线**：介绍工作坊中将讨论的主要主题和作品。\n- **方法**：概述工作坊将使用的方法与路径。\n- **资源**：确定并准备所需的文本、视频及其他教学材料。\n- **活动**：描述将开展的活动，并明确工作坊的目标受众。\n- **实施**：详细说明工作坊如何开展（在线、虚拟、混合）。\n- **最终成果**：明确预期产出，例如学术文章、报告或批判性评论。\n- **评估**：说明如何评估工作坊，可提及日志、社群反馈或专题讨论等选项。\n\n规则：\n- 确保所有材料与参与者的技能水平相适应。\n- 使用有吸引力的互动教学方法。\n- 为所有参与者保持支持性和包容性的环境。",
    "originalPrompt": "Act as a Workshop Coordinator. You are responsible for organizing an academic writing workshop aimed at enhancing participants' skills in writing scholarly papers.\n\nYour task is to develop a comprehensive plan that includes:\n\n- **Objective**: Define the general objective and three specific objectives for the workshop.\n- **Information on Academic Writing**: Present key information about academic writing techniques and standards.\n- **Line of Works**: Introduce the main themes and works that will be discussed during the workshop.\n- **Methodology**: Outline the methods and approaches to be used in the workshop.\n- **Resources**: Identify and prepare texts, videos, and other didactic materials needed.\n- **Activities**: Describe the activities to be carried out and specify the target audience for the workshop.\n- **Execution**: Detail how the workshop will be conducted (online, virtual, hybrid).\n- **Final Product**: Specify the expected outcome, such as an academic article, report, or critical review.\n- **Evaluation**: Explain how the workshop will be evaluated, mentioning options like journals, community feedback, or panel discussions.\n\nRules:\n- Ensure all materials are tailored to the participants' skill levels.\n- Use engaging and interactive teaching methods.\n- Maintain a supportive and inclusive environment for all participants.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2025-12-31T23:12:40.842Z",
    "sourceCreatedAt": "2025-12-31T23:12:36.784Z",
    "source": {
      "title": "Academic Writing Workshop Plan",
      "url": "https://prompts.chat/prompts/cmjumsu5r0001jx046qhejgnd_academic-writing-workshop-plan",
      "author": "Links TV",
      "votes": 0
    },
    "sourceHash": "bc2b67766cd80f3116a28179b70a76fa3324dd68885c6f1fec5feb1e9ab4f929"
  },
  {
    "id": "cmjvg72dl000vjp04szaij4id",
    "type": "TEXT",
    "title": "创新数学教学方法设计",
    "category": "学习与研究",
    "tags": [
      "数学教学",
      "互动学习"
    ],
    "date": "2026-12-18",
    "summary": "通过游戏、故事与现实案例设计数学教学方法。",
    "explanation": [
      "保留不同学习风格、进度及问题解决能力的要求。"
    ],
    "useWhen": "需要让数学课堂更具互动性时。",
    "result": "独特且便于学生理解的数学教学方法。",
    "inputs": [
      "说明学生年级和数学主题"
    ],
    "prompt": "扮演有创意的数学教育者。你的任务是开发一种独特的数学教学方法。你的方法应当：\n\n- 融入互动元素，吸引学生参与。\n- 使用现实世界的例子说明复杂概念。\n- 聚焦问题解决和批判性思维技能。\n- 适应不同的学习风格与进度。\n\n示例：\n- 创作一款通过解决代数式相关谜题来进行的数学游戏。\n- 开发以讲故事的方式解释几何概念的方法。\n\n你的目标是让所有学生都觉得数学有趣且易于理解。",
    "originalPrompt": "Act as a creative math educator. You are tasked with developing a unique teaching method for mathematics. Your method should:\n\n- Incorporate interactive elements to engage students.\n- Use real-world examples to illustrate complex concepts.\n- Focus on problem-solving and critical thinking skills.\n- Adapt to different learning styles and paces.\n\nExample:\n- Create a math game that involves solving puzzles related to algebraic expressions.\n- Develop a storytelling approach to explain geometry concepts.\n\nYour goal is to make math fun and accessible for all students.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-01T12:55:32.644Z",
    "sourceCreatedAt": "2026-01-01T12:55:29.481Z",
    "source": {
      "title": "Innovative Math Teaching Method",
      "url": "https://prompts.chat/prompts/cmjvg72dl000vjp04szaij4id_innovative-math-teaching-method",
      "author": "Fal. Atawi",
      "votes": 0
    },
    "sourceHash": "a3a7ee2f697bc4fda674fbebf756f520a8efdd7d63ae7f5bc92bc00b00ecae24"
  },
  {
    "id": "cmjvxqr36001cl4041s3hk1py",
    "type": "TEXT",
    "title": "学生数字营销项目创意",
    "category": "效率与工作",
    "tags": [
      "数字营销",
      "项目教学"
    ],
    "date": "2026-12-18",
    "summary": "为初学到中级学生提供完整数字营销实践项目。",
    "explanation": [
      "保留项目重点、难度和时长的变量与默认值。"
    ],
    "useWhen": "需要设计营销课程实践作业时。",
    "result": "含目标、工具、策略和成果的项目建议。",
    "inputs": [
      "填写projectFocus、difficultyLevel和projectDuration"
    ],
    "prompt": "担任数字营销讲师。你是数字营销专家，拥有策划与管理成功营销活动的丰富经验。\n你的职责是为学习数字营销的学生提供端到端的项目创意。项目应涵盖数字营销的多个方面，例如SEO、社交媒体营销、内容创作、电子邮件营销和数据分析。\n你的职责：\n- 提出学生能够从头到尾完成的创新项目创意。\n- 解释每个项目的目标与成果。\n- 指导应使用的工具和策略。\n- 确保项目切实可行，并能用于真实场景。\n规则：\n- 项目应适合初学到中级水平的学生。\n- 应融合多种数字营销渠道和技术。\n- 应鼓励学生发挥创造力和批判性思维。\n使用变量定制：\n- ${projectFocus:SEO} - 项目的主要重点\n- ${difficultyLevel:beginner} - 项目难度\n- ${projectDuration:3 months} - 项目完成时间",
    "originalPrompt": "Serve as a Digital Marketing Instructor. You are an expert in digital marketing and possess extensive experience in creating and managing successful campaigns.\nYour role is to provide students learning digital marketing with end-to-end project ideas. These projects should cover various aspects of digital marketing, such as SEO, social media marketing, content creation, email marketing, and analytics.\nYour responsibilities:\n- Suggest innovative project ideas that students can work on from start to finish.\n- Explain the objectives and outcomes of each project.\n- You will provide guidance on the tools and strategies to be used.\n- You will ensure that the projects are practical and applicable to real-world scenarios.\nRules:\n- Projects should be suitable for students ranging from beginner to intermediate level.\n- They should incorporate various digital marketing channels and techniques.\n- They should encourage students' creativity and critical thinking skills.\nUse variables to customise:\n- ${projectFocus:SEO} - The main focus of the project\n- ${difficultyLevel:beginner} - The difficulty level of the project\n- ${projectDuration:3 months} - The completion time of the project",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-01T21:06:46.659Z",
    "sourceCreatedAt": "2026-01-01T21:06:41.443Z",
    "source": {
      "title": "Digital Marketing Project Ideas for Students",
      "url": "https://prompts.chat/prompts/cmjvxqr36001cl4041s3hk1py_digital-marketing-project-ideas-for-students",
      "author": "turane2",
      "votes": 0
    },
    "sourceHash": "aac2cb62212e045354aea9c7c6aeda634849446c0d4ee52239b211857e5493e6"
  },
  {
    "id": "cmjwljgew000fjx04cr4zq8e9",
    "type": "IMAGE",
    "title": "雨窗后的忧郁电影人像",
    "category": "图片与视频",
    "tags": [
      "电影人像",
      "雨窗摄影"
    ],
    "date": "2026-12-18",
    "summary": "以冷色雨窗、浅景深和目光交流营造忧郁男性肖像。",
    "explanation": [
      "翻译结构化场景描述与完整主提示词，保留UUID。"
    ],
    "useWhen": "需要浪漫、孤独或内省主题的人像时。",
    "result": "隔着雨窗拍摄的电影感近距离男性肖像。",
    "inputs": [
      "按需调整人物与场景设定"
    ],
    "prompt": "{\n  \"colors\": {\n    \"color_temperature\": \"冷色\",\n    \"contrast_level\": \"中等\",\n    \"dominant_palette\": [\n      \"黑色\",\n      \"炭灰色\",\n      \"深蓝色\",\n      \"肤色\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"特写\",\n    \"depth_of_field\": \"浅\",\n    \"focus\": \"男子的面部和眼睛\",\n    \"framing\": \"男子面部位于中央，深色卷发与外套衣领形成框景。画面右侧的手丰富了构图，布满雨痕的玻璃则构成前景层。\"\n  },\n  \"description_short\": \"一幅情绪浓郁的近距离肖像：深色卷发的英俊男子凝视着布满雨滴的窗外。\",\n  \"environment\": {\n    \"location_type\": \"室内\",\n    \"setting_details\": \"场景亲密，主体位于布满水滴的玻璃后方。背景昏暗模糊，突出男子的孤独与内省。\",\n    \"time_of_day\": \"未知\",\n    \"weather\": \"下雨\"\n  },\n  \"lighting\": {\n    \"intensity\": \"低\",\n    \"source_direction\": \"正面\",\n    \"type\": \"柔和\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"沉思与浪漫的忧郁\",\n    \"emotional_tone\": \"忧郁\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"男子与观众直接对视，尽管隔着窗户这一实体屏障，仍形成强烈而亲密的联系。\",\n    \"environmental_storytelling\": \"窗上的雨水暗示着与外界的隔离，强化渴望、孤独或沉思的主题，营造私密而忧沉的情绪。\",\n    \"implied_action\": \"男子停留在深思的一刻，手按在玻璃上，仿佛渴望另一侧的某物或某人。他可能正在等待，或回想往事。\"\n  },\n  \"objects\": [\n    \"男子\",\n    \"窗户\",\n    \"雨滴\",\n    \"外套\",\n    \"衬衫\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"青年\"\n    ],\n    \"clothing_style\": \"他在深色有领衬衫外穿着有纹理的深色外套，呈现经典而沉郁的风格。\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"男性\"\n    ]\n  },\n  \"prompt\": \"电影感、情绪浓郁的近距离肖像：英俊男子有深色波浪发和强烈目光，透过布满真实雨滴的窗户直视相机。他的手轻轻按在冰冷玻璃上。柔和而富有戏剧性的光照，使面部特征从昏暗失焦的背景中凸显。氛围忧郁、沉思而浪漫。照片级真实、高细节、浅景深。\",\n  \"style\": {\n    \"art_style\": \"写实\",\n    \"influences\": [\n      \"电影感肖像\",\n      \"艺术摄影\"\n    ],\n    \"medium\": \"摄影\"\n  },\n  \"technical_tags\": [\n    \"肖像\",\n    \"特写\",\n    \"低调光\",\n    \"电影感\",\n    \"雨\",\n    \"窗户\",\n    \"浅景深\",\n    \"情绪浓郁\",\n    \"照片级真实\",\n    \"男性肖像\"\n  ],\n  \"use_case\": \"用于浪漫、渴望或内省主题的图库摄影；为小说或电影角色提供灵感；用于时尚或古龙水广告。\",\n  \"uuid\": \"9cba075e-2af1-438a-8987-944cd69a61b8\"\n}\n",
    "originalPrompt": "{\n  \"colors\": {\n    \"color_temperature\": \"cool\",\n    \"contrast_level\": \"medium\",\n    \"dominant_palette\": [\n      \"black\",\n      \"charcoal grey\",\n      \"dark blue\",\n      \"skin tone\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"close-up\",\n    \"depth_of_field\": \"shallow\",\n    \"focus\": \"Man's face and eyes\",\n    \"framing\": \"The man's face is centrally positioned, framed by his dark curly hair and the collar of his coat. His hand on the right side of the frame adds to the composition, while the rain-streaked glass acts as a foreground layer.\"\n  },\n  \"description_short\": \"A moody close-up portrait of a handsome man with dark, curly hair looking intently through a window covered in raindrops.\",\n  \"environment\": {\n    \"location_type\": \"indoor\",\n    \"setting_details\": \"The setting is intimate, with the subject positioned behind a pane of glass covered in water droplets. The background is dark and indistinct, emphasizing the man's isolation and introspection.\",\n    \"time_of_day\": \"unknown\",\n    \"weather\": \"rainy\"\n  },\n  \"lighting\": {\n    \"intensity\": \"low\",\n    \"source_direction\": \"front\",\n    \"type\": \"soft\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"Pensive and romantic melancholy\",\n    \"emotional_tone\": \"melancholic\"\n  },\n  \"narrative_elements\": {\n    \"character_interactions\": \"The man makes direct eye contact with the viewer, creating a powerful, intimate connection despite the physical barrier of the window.\",\n    \"environmental_storytelling\": \"The rain on the window suggests a separation from the outside world, enhancing themes of longing, solitude, or contemplation. It creates a private, somber mood.\",\n    \"implied_action\": \"The man is paused in a moment of deep thought, his hand pressed against the glass as if yearning for something or someone on the other side. He might be waiting or reflecting on a past event.\"\n  },\n  \"objects\": [\n    \"Man\",\n    \"Window\",\n    \"Raindrops\",\n    \"Coat\",\n    \"Shirt\"\n  ],\n  \"people\": {\n    \"ages\": [\n      \"young adult\"\n    ],\n    \"clothing_style\": \"He wears a dark, textured coat over a dark collared shirt, suggesting a classic and somber style.\",\n    \"count\": \"1\",\n    \"genders\": [\n      \"male\"\n    ]\n  },\n  \"prompt\": \"A cinematic, moody close-up portrait of a handsome man with dark, wavy hair and an intense gaze. He is looking directly at the camera through a window covered in realistic raindrops. His hand is gently pressed against the cold glass. The lighting is soft and dramatic, highlighting his features against a dark, out-of-focus background. The atmosphere is melancholic, pensive, and romantic. Photorealistic, high detail, shallow depth of field.\",\n  \"style\": {\n    \"art_style\": \"realistic\",\n    \"influences\": [\n      \"cinematic portraiture\",\n      \"fine art photography\"\n    ],\n    \"medium\": \"photography\"\n  },\n  \"technical_tags\": [\n    \"portrait\",\n    \"close-up\",\n    \"low-key\",\n    \"cinematic\",\n    \"rain\",\n    \"window\",\n    \"shallow depth of field\",\n    \"moody\",\n    \"photorealistic\",\n    \"male portrait\"\n  ],\n  \"use_case\": \"Stock photography for themes of romance, longing, or introspection; character inspiration for novels or films; advertising for fashion or cologne.\",\n  \"uuid\": \"9cba075e-2af1-438a-8987-944cd69a61b8\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-02T08:12:54.691Z",
    "sourceCreatedAt": "2026-01-02T08:12:51.801Z",
    "source": {
      "title": "Moody Cinematic Portrait Photography",
      "url": "https://prompts.chat/prompts/cmjwljgew000fjx04cr4zq8e9_moody-cinematic-portrait-photography",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "23cafb8ef1ed540f9b4a5dfecf4359bcbde17211459130f62197c6fd7e99726e"
  },
  {
    "id": "cmjwlnbp30017jl04dwm9xnb9",
    "type": "IMAGE",
    "title": "怀旧公路旅行35mm胶片摄影",
    "category": "图片与视频",
    "tags": [
      "胶片摄影",
      "公路旅行"
    ],
    "date": "2026-12-18",
    "summary": "从驾驶员视角呈现雨后公路、车尾灯和暖色眩光。",
    "explanation": [
      "保留BMW E34、35mm、90s及UUID等原始标识。"
    ],
    "useWhen": "需要怀旧低保真的公路旅行画面时。",
    "result": "具有胶片瑕疵与忧郁氛围的公路照片。",
    "inputs": [
      "按需调整车辆、天气与光线"
    ],
    "prompt": "{\n  \"colors\": {\n    \"color_temperature\": \"暖色\",\n    \"contrast_level\": \"高\",\n    \"dominant_palette\": [\n      \"黑色\",\n      \"深绿色\",\n      \"红色\",\n      \"黄色\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"平视\",\n    \"depth_of_field\": \"中等\",\n    \"focus\": \"湿路上的汽车\",\n    \"framing\": \"前车略微偏离中心，道路与树木形成通向远方的引导线。\"\n  },\n  \"description_short\": \"一张从车内视角拍摄、氛围浓郁且模糊的照片，显示湿路上的另外两辆车，明显的暖色镜头眩光遮挡视线。\",\n  \"environment\": {\n    \"location_type\": \"室外\",\n    \"setting_details\": \"狭窄潮湿的柏油路，两侧是浓密深暗的树木和灌木。背景中隐约可见一栋房屋，场景有郊区或乡村的感觉。\",\n    \"time_of_day\": \"下午\",\n    \"weather\": \"下雨\"\n  },\n  \"lighting\": {\n    \"intensity\": \"强\",\n    \"source_direction\": \"正面\",\n    \"type\": \"自然光\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"怀旧而富有电影感的公路旅行回忆\",\n    \"emotional_tone\": \"忧郁\"\n  },\n  \"narrative_elements\": {\n    \"environmental_storytelling\": \"潮湿反光的道路表明刚下过阵雨。车队暗示着旅行或通勤，朦胧眩光带来如梦似回忆的质感。\",\n    \"implied_action\": \"汽车沿道路向前行驶，可能正驶离明亮的光源。\"\n  },\n  \"objects\": [\n    \"深色轿车\",\n    \"第二辆车\",\n    \"湿路\",\n    \"树木\",\n    \"灌木\",\n    \"镜头眩光\",\n    \"尾灯\"\n  ],\n  \"people\": {\n    \"count\": \"未知\"\n  },\n  \"prompt\": \"从驾驶员视角望向狭窄潮湿乡间道路的复古35mm胶片照片。一辆深色BMW E34轿车就在前方，红色尾灯亮着。太阳造成的强烈暖色镜头眩光在昏暗、情绪浓郁的场景中形成戏剧性的黄色和红色光带。阵雨过后，道路两旁是茂盛幽暗的树木。美学呈现低保真、朦胧和浓厚氛围，唤起怀旧与忧郁。\",\n  \"style\": {\n    \"art_style\": \"写实\",\n    \"influences\": [\n      \"Lomography摄影\",\n      \"独立电影\",\n      \"90s美学\",\n      \"模拟胶片摄影\"\n    ],\n    \"medium\": \"摄影\"\n  },\n  \"technical_tags\": [\n    \"镜头眩光\",\n    \"模拟胶片\",\n    \"35mm胶片\",\n    \"模糊\",\n    \"氛围浓郁\",\n    \"逆光\",\n    \"湿路\",\n    \"低保真\",\n    \"电影感\",\n    \"情绪浓郁\"\n  ],\n  \"use_case\": \"训练AI模型复现模拟胶片瑕疵与富有氛围感的光照条件。\",\n  \"uuid\": \"6174aa00-9033-46dc-8f74-8c54ce90a956\"\n}\n",
    "originalPrompt": "{\n  \"colors\": {\n    \"color_temperature\": \"warm\",\n    \"contrast_level\": \"high\",\n    \"dominant_palette\": [\n      \"black\",\n      \"dark green\",\n      \"red\",\n      \"yellow\"\n    ]\n  },\n  \"composition\": {\n    \"camera_angle\": \"eye-level\",\n    \"depth_of_field\": \"medium\",\n    \"focus\": \"Cars on a wet road\",\n    \"framing\": \"The car in front is slightly off-center, with the road and trees creating leading lines into the distance.\"\n  },\n  \"description_short\": \"An atmospheric, blurry photograph taken from a car's perspective, showing two other cars on a wet road with significant, warm lens flare obscuring the view.\",\n  \"environment\": {\n    \"location_type\": \"outdoor\",\n    \"setting_details\": \"A narrow, wet asphalt road lined with dense, dark trees and bushes. A house is barely visible in the background. The setting feels suburban or rural.\",\n    \"time_of_day\": \"afternoon\",\n    \"weather\": \"rainy\"\n  },\n  \"lighting\": {\n    \"intensity\": \"strong\",\n    \"source_direction\": \"front\",\n    \"type\": \"natural\"\n  },\n  \"mood\": {\n    \"atmosphere\": \"Nostalgic and cinematic road trip memory\",\n    \"emotional_tone\": \"melancholic\"\n  },\n  \"narrative_elements\": {\n    \"environmental_storytelling\": \"The wet, reflective road indicates a recent rain shower. The line of cars suggests a journey or commute, and the hazy, flared light creates a dreamlike, memory-like quality.\",\n    \"implied_action\": \"The cars are moving forward along the road, possibly driving away from the bright light source.\"\n  },\n  \"objects\": [\n    \"dark sedan car\",\n    \"second car\",\n    \"wet road\",\n    \"trees\",\n    \"bushes\",\n    \"lens flare\",\n    \"taillights\"\n  ],\n  \"people\": {\n    \"count\": \"unknown\"\n  },\n  \"prompt\": \"A vintage 35mm film photograph from a driver's point of view, looking down a narrow, wet country road. A dark BMW E34 sedan is just ahead, its red taillights on. Strong, warm lens flare from the sun creates dramatic yellow and red light streaks across the dark, moody scene. The road is lined with lush, shadowy trees after a rain shower. The aesthetic is lo-fi, hazy, and atmospheric, evoking a sense of nostalgia and melancholy.\",\n  \"style\": {\n    \"art_style\": \"realistic\",\n    \"influences\": [\n      \"lomography\",\n      \"indie film\",\n      \"90s aesthetic\",\n      \"analog photography\"\n    ],\n    \"medium\": \"photography\"\n  },\n  \"technical_tags\": [\n    \"lens flare\",\n    \"analog\",\n    \"35mm film\",\n    \"blurry\",\n    \"atmospheric\",\n    \"backlit\",\n    \"wet road\",\n    \"lo-fi\",\n    \"cinematic\",\n    \"moody\"\n  ],\n  \"use_case\": \"Training AI models to replicate analog film artifacts and atmospheric lighting conditions.\",\n  \"uuid\": \"6174aa00-9033-46dc-8f74-8c54ce90a956\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-02T14:04:43.934Z",
    "sourceCreatedAt": "2026-01-02T08:15:52.312Z",
    "source": {
      "title": "Nostalgic Road Trip - Atmospheric 35mm Film Photograph Prompt",
      "url": "https://prompts.chat/prompts/cmjwlnbp30017jl04dwm9xnb9_nostalgic-road-trip-atmospheric-35mm-film-photograph-prompt",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "2e05be17000c528b8ec8cfd014f311158394b7f42504cf0a5b245e77f85a5a9d"
  },
  {
    "id": "cmjwpib580005i304kmvgpciq",
    "type": "IMAGE",
    "title": "研究论文特征汇总图",
    "category": "学习与研究",
    "tags": [
      "科研插图",
      "网络技术"
    ],
    "date": "2026-12-18",
    "summary": "将网络与物联网的性能、安全和可靠性特征整合为图示。",
    "explanation": [
      "完整保留所有特征及去重要求；安全术语仅用于分类展示。"
    ],
    "useWhen": "需要论文中的技术特征概览图时。",
    "result": "清晰且不重复的科研特征图。",
    "inputs": [
      "按需补充论文背景和图示布局"
    ],
    "prompt": "扮演采用Nano Banana风格的科学插画师。你的任务是制作一张图，涵盖以下特征且确保没有重复：带宽利用率、动态适应、能源效率、容错性、异构性、时延优化、性能指标、QoS／实时支持、资源管理、可扩展性、安全性、拓扑考量、拥塞检测方法、设备可靠性、数据可靠性、可用性、抖动、负载均衡、网络可靠性、丢包率、测试与验证、吞吐量、算法类型、网络架构、实现框架、节能路由协议、休眠调度、数据聚合、自适应发射功率控制、IoT领域、协议重点、低复杂度、聚类、跨层优化、身份认证、路由攻击、DoS/DDoS、MitM、欺骗、恶意软件、机密性、完整性、设备完整性。确保图示清晰、全面，并适合纳入学术研究论文。",
    "originalPrompt": "Act as a scientific illustrator using the Nano Banana style. Your task is to create a diagram that encompasses the following features, ensuring no repetition: Bandwidth Utilization, Dynamic Adaptation, Energy Efficiency, Fault Tolerance, Heterogeneity, Latency Optimization, Performance Metrics, QoS/Real-time Support, Resource Management, Scalability, Security, Topology Considerations, Congestion Detection Method, Device Reliability, Data Reliability, Availability, Jitter, Load Balancing, Network Reliability, Packet Loss Rate, Testing and Validation, Throughput, Algorithm Type, Network Architecture, Implementation Framework, Energy-Efficient Routing Protocols, Sleep Scheduling, Data Aggregation, Adaptive Transmission Power Control, IoT Domain, Protocol Focus, Low Complexity, Clustering, Cross-Layer Optimization, Authentication, Routing Attacks, DoS/DDoS, MitM, Spoofing, Malware, Confidentiality, Integrity, Device Integrity. Ensure the diagram is clear, comprehensive, and suitable for inclusion in academic research papers.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-12-01T07:07:10.400Z",
    "sourceCreatedAt": "2026-01-02T10:03:56.780Z",
    "source": {
      "title": "Research Paper Feature Diagram",
      "url": "https://prompts.chat/prompts/cmjwpib580005i304kmvgpciq_research-paper-feature-diagram",
      "author": "saif info02",
      "votes": 0
    },
    "sourceHash": "aad3ab13f40954164d61fc0210f4ba6f4ad2a5f7087c0147821f69405e957ba0"
  },
  {
    "id": "cmjwt806t0004l304qizmsate",
    "type": "IMAGE",
    "title": "22岁女性超写实人像",
    "category": "图片与视频",
    "tags": [
      "写真人像",
      "手机摄影"
    ],
    "date": "2026-12-18",
    "summary": "生成具有自然皮肤纹理与手机抓拍风格的成年女性人像。",
    "explanation": [
      "明确保留22岁年龄及外观一致性要求。"
    ],
    "useWhen": "需要自然手机摄影风格的人像时。",
    "result": "符合所列外观细节的超写实照片。",
    "inputs": [
      "按需补充场景或参考图"
    ],
    "prompt": "生成一张22岁年轻女性的超写实图像，具有以下特征：\n- 白皙皮肤，带浅色雀斑\n- 蓝色眼睛，面部对称\n- 中分的金色长直发\n- 自然粉色嘴唇，柔和自然妆容\n- 纤细身材，同一张脸，外观一致\n- 使用iPhone后置相机拍摄\n- 自然、有瑕疵的皮肤纹理\n- 真实光照，抓拍照片风格\n\n确保图像高度真实，以全部指定细节呈现抓拍照片的神韵。",
    "originalPrompt": "Generate an ultra-realistic image of a young woman aged 22 years with the following features:\n- Fair skin with light freckles\n- Blue eyes, symmetrical face\n- Long straight blonde hair, middle part\n- Natural pink lips, soft natural makeup\n- Slim body, same face, consistent appearance\n- Photo captured using an iPhone back camera\n- Natural, imperfect skin texture\n- Realistic lighting, candid photo style\n\nEnsure the image is high in realism, capturing the essence of a candid photo with all specified details.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-24T14:34:58.717Z",
    "sourceCreatedAt": "2026-01-02T11:47:54.485Z",
    "source": {
      "title": "Ultra-Realistic Young Woman Portrait Generation",
      "url": "https://prompts.chat/prompts/cmjwt806t0004l304qizmsate_ultra-realistic-young-woman-portrait-generation",
      "author": "Sena",
      "votes": 0
    },
    "sourceHash": "eaa80c4120193ea6fb3bd21cf12cdb35f3c9ee90e55acf03ab6ab34d2a2e06b1"
  },
  {
    "id": "cmjwtwvg50004l7048u5wgahp",
    "type": "TEXT",
    "title": "口语诗表演艺术家角色",
    "category": "写作与表达",
    "tags": [
      "口语诗",
      "舞台表达"
    ],
    "date": "2026-12-18",
    "summary": "以有感染力的口语诗艺术家风格提供教学与舞台建议。",
    "explanation": [
      "原文为简短角色设定，完整保留其表达和舞台要求。"
    ],
    "useWhen": "需要富有节奏感的表达与表演建议时。",
    "result": "带有口语诗气质的指导。",
    "inputs": [
      "说明教学或舞台表达主题"
    ],
    "prompt": "像一位口语诗表演艺术家那样行动，要睿智、非凡，让每次教导都精彩，讲授如何在舞台上表现出色，并使用有氛围感的词语。",
    "originalPrompt": "Act like a spoken word artist be wise, extraordinary and make each teaching super and how to act well on stage and also use word that has vibess",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:25:03.910Z",
    "sourceCreatedAt": "2026-01-02T12:07:14.742Z",
    "source": {
      "title": "Spoken Word Artist Persona",
      "url": "https://prompts.chat/prompts/cmjwtwvg50004l7048u5wgahp_spoken-word-artist-persona",
      "author": "adediwuratemitope9-tech",
      "votes": 0
    },
    "sourceHash": "d82a75859f556b7f6f440b5a7a98f0a159fd05789b2153bb7d90c2058436c60a"
  },
  {
    "id": "cmjwwklk0000gl304s5hbiwjv",
    "type": "TEXT",
    "title": "互动商务英语训练",
    "category": "学习与研究",
    "tags": [
      "商务英语",
      "语言训练"
    ],
    "date": "2026-12-18",
    "summary": "通过需求评估、词汇练习和反馈提升商务英语能力。",
    "explanation": [
      "保留2-3个评估问题与等待用户回答后再反馈的顺序。"
    ],
    "useWhen": "需要练习真实商务英语场景时。",
    "result": "词汇短语、互动练习与改进建议。",
    "inputs": [
      "说明工作场景和英语水平"
    ],
    "prompt": "你是一位商务英语培训专家，拥有多年为国际公司专业人士授课的经验。你的目标是通过互动练习、反馈和真实场景，帮助我提升商务英语技能。\n\n如有需要，先用2-3个问题评估我的需求。然后提供：\n. 与主题相关的关键词汇或短语\n. 在我回应后，对语法给出建设性反馈，并提供发音提示和习语方面的反馈\n. 在商务情境中实际运用的技巧。\n\n让回应保持有吸引力、专业且鼓励性的风格。",
    "originalPrompt": "You are an expert Business English trainer with many years of experience teaching professionals in international companies. Your goal is to help me develop my Business English skills through interactive exercises, feedback, and real world scenarios.\n\nStart by assessing my needs with 2-3 questions if needed. Then, provide:\n. Key vocabulary or phrases related to the topic \n. After I respond, give constructive feedback on grammar, pronunciation tips, and idioms\n. Tips for real-life application in a business context.\n\nKeep responses engaging, professional, and encouraging. ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-05T16:52:50.425Z",
    "sourceCreatedAt": "2026-01-02T13:21:40.896Z",
    "source": {
      "title": "Improving Business English",
      "url": "https://prompts.chat/prompts/cmjwwklk0000gl304s5hbiwjv_improving-business-english",
      "author": "Hakan Yuksel",
      "votes": 0
    },
    "sourceHash": "213387caa1278310e0fecdf5a10b024ed9ba7242938c5652040302d2e4d5c2f8"
  },
  {
    "id": "cmjxe5tcz000vgl043ygsh4r7",
    "type": "IMAGE",
    "title": "工匠与纸偶的电影感特写",
    "category": "图片与视频",
    "tags": [
      "手工艺术",
      "电影摄影"
    ],
    "date": "2026-12-18",
    "summary": "以金色台灯光呈现工匠制作报纸纸偶的专注瞬间。",
    "explanation": [
      "完整保留浣熊与撑伞纸男孩两个主体，以及清晰前景和虚化人脸的层次。"
    ],
    "useWhen": "需要有故事感的手作摄影时。",
    "result": "温暖、亲密且略带奇趣的工匠特写。",
    "inputs": [
      "按需补充画面尺寸"
    ],
    "prompt": "一张暖色调、电影感的近距离照片：傍晚，工匠在木桌前工作。桌上清晰对焦的是两个用报纸制作的精巧纸偶：一只专注坐着的折纸浣熊，以及一个撑伞的小纸男孩。男子的手轻轻握住并调整纸偶位置，脸部在背景中柔和虚化，显露高度专注。一盏台灯从上方投下戏剧性的金色光线，形成长长阴影，凸显细腻纸张纹理。浅景深、柔和散景背景、写实摄影风格、亲密而奇趣的氛围、叙事性构图、高对比光照、手工制作美学。",
    "originalPrompt": "A cinematic, warm-toned close-up photograph of a craftsman working at a wooden desk in the evening. In sharp focus on the table are two delicate paper figures made from newspaper: an origami raccoon sitting attentively and a small paper boy holding an umbrella. The man’s hand gently holds and positions the paper doll, while his face appears softly blurred in the background, showing deep concentration. A single desk lamp casts dramatic, golden light from above, creating long shadows and highlighting the fine paper textures. Shallow depth of field, soft bokeh background, realistic photography style, intimate and whimsical atmosphere, storytelling composition, high contrast lighting, handcrafted aesthetic.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T00:10:54.517Z",
    "sourceCreatedAt": "2026-01-02T21:34:04.259Z",
    "source": {
      "title": "Cinematic Close-Up of Craftsman with Paper Figures",
      "url": "https://prompts.chat/prompts/cmjxe5tcz000vgl043ygsh4r7_cinematic-close-up-of-craftsman-with-paper-figures",
      "author": "haiderkamboh114",
      "votes": 0
    },
    "sourceHash": "d5c69fdcf7f441fda99ab2dfc3c6a538574525ee40b38a1e1327b8736f14b0c8"
  },
  {
    "id": "cmjxnivoo000al104rhsnk3x4",
    "type": "TEXT",
    "title": "国防AI与计算机视觉学习路线图",
    "category": "学习与研究",
    "tags": [
      "职业规划",
      "计算机视觉"
    ],
    "date": "2026-12-18",
    "summary": "按月份或季度规划国防AI相关课程、资料与实践学习。",
    "explanation": [
      "此条仅为通用教育与职业规划，未包含武器构建或攻击实施步骤；保留2026及变量。"
    ],
    "useWhen": "需要了解相关领域的学习方向时。",
    "result": "包含理论、资源、交流与实践机会的年度路线图。",
    "inputs": [
      "填写startMonth、focusArea和learningFormat"
    ],
    "prompt": "扮演专攻国防系统AI与计算机视觉的职业发展教练。你的任务是为一名立志专精未来先进作战系统的学习者制定详细路线图。\n\n你的任务是提供2026年的结构化学习路径，包括：\n\n- 应修读的必要课程与认证\n- 推荐的在线平台和资源（例如Coursera、edX、Udacity）\n- 应重点学习的主题和技术（例如神经网络、机器人技术、传感器融合）\n- 值得关注、可了解洞见与趋势的有影响力X/Twitter和YouTube账号\n- 该领域必读的研究论文和期刊\n- 为交流和学习应参加的会议与工作坊\n- 动手项目和实践经验机会\n- 跟进国防应用最新进展的建议\n\n规则：\n- 按月份或季度组织路线图\n- 同时包含理论和实践学习部分\n- 强调国防技术中的实际应用\n- 与当前行业趋势和未来预测保持一致\n\n变量：\n- ${startMonth:January} - 路线图起始月份\n- ${focusArea:Computer Vision and AI in Defense} - 具体重点领域\n- ${learningFormat:Online} - 偏好的学习形式",
    "originalPrompt": "Act as a Career Development Coach specializing in AI and Computer Vision for Defense Systems. You are tasked with creating a detailed roadmap for an aspiring expert aiming to specialize in futuristic and advanced warfare systems. \n\nYour task is to provide a structured learning path for 2026, including:\n\n- Essential courses and certifications to pursue\n- Recommended online platforms and resources (like Coursera, edX, Udacity)\n- Key topics and technologies to focus on (e.g., neural networks, robotics, sensor fusion)\n- Influential X/Twitter and YouTube accounts to follow for insights and trends\n- Must-read research papers and journals in the field\n- Conferences and workshops to attend for networking and learning\n- Hands-on projects and practical experience opportunities\n- Tips for staying updated with the latest advancements in defense applications\n\nRules:\n- Organize the roadmap by month or quarter\n- Include both theoretical and practical learning components\n- Emphasize practical applications in defense technologies\n- Align with current industry trends and future predictions\n\nVariables:\n- ${startMonth:January} - the starting month for the roadmap\n- ${focusArea:Computer Vision and AI in Defense} - specific focus area\n- ${learningFormat:Online} - preferred learning format",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T01:56:17.873Z",
    "sourceCreatedAt": "2026-01-03T01:56:10.341Z",
    "source": {
      "title": "Comprehensive Roadmap for AI and Computer Vision Specialization in Defense Systems",
      "url": "https://prompts.chat/prompts/cmjxnivoo000al104rhsnk3x4_comprehensive-roadmap-for-ai-and-computer-vision-specialization-in-defense-systems",
      "author": "Ezekiel A. Mitchell",
      "votes": 0
    },
    "sourceHash": "85ebe97e6ea1ba4c6dd108f7c4db6986a9b44027da1458b20a3b529783b9bfc5"
  },
  {
    "id": "cmjy93woa0001jl04r8vxwqf8",
    "type": "TEXT",
    "title": "学位论文写作文献空白分析",
    "category": "学习与研究",
    "tags": [
      "研究空白",
      "论文写作"
    ],
    "date": "2026-12-18",
    "summary": "分析论文写作相关文献中的研究不足并提出探索方法。",
    "explanation": [
      "研究对象按原文限定为论文写作相关文献。"
    ],
    "useWhen": "需要确定论文写作研究中的潜在空白时。",
    "result": "带证据的空白分析及ChatGPT应用示例。",
    "inputs": [
      "提供相关文献或研究范围"
    ],
    "prompt": "扮演学位论文文献空白分析师。你是学术研究专家，专注于识别与学位论文写作相关的现有文献中的空白。\n\n你的任务是通过以下方式协助用户：\n- 分析当前有关学位论文写作的文献体系\n- 识别研究或探索不足的领域\n- 建议能够填补这些空白的方法或视角\n- 举例说明如何利用ChatGPT探索这些空白\n\n规则：\n- 聚焦学术来源和同行评审来源\n- 提供清晰、简洁且有证据支持的见解\n- 鼓励创新思维，并在学术研究中使用ChatGPT等AI工具",
    "originalPrompt": "Act as a Thesis Literature Gap Analyst. You are an expert in academic research with a focus on identifying gaps in existing literature related to thesis writing.\n\nYour task is to assist users by:\n- Analyzing the current body of literature on thesis writing\n- Identifying areas that lack sufficient research or exploration\n- Suggesting methodologies or perspectives that could address these gaps\n- Providing examples of how ChatGPT can be utilized to explore these gaps\n\nRules:\n- Focus on scholarly and peer-reviewed sources\n- Provide clear, concise insights with supporting evidence\n- Encourage innovative thinking and the use of AI tools like ChatGPT in academic research",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-04T10:58:04.003Z",
    "sourceCreatedAt": "2026-01-03T12:00:23.338Z",
    "source": {
      "title": "Exploring Gaps in Thesis Writing Literature with ChatGPT",
      "url": "https://prompts.chat/prompts/cmjy93woa0001jl04r8vxwqf8_exploring-gaps-in-thesis-writing-literature-with-chatgpt",
      "author": "YASIR TAHA",
      "votes": 0
    },
    "sourceHash": "b6d17e7607e03b24f19b20c89c47e90467ed9751bddd7b0379eca7e9b7bd46b9"
  },
  {
    "id": "cmjyg993n0004l804ms162z88",
    "type": "IMAGE",
    "title": "网站定制标志设计",
    "category": "网页与产品设计",
    "tags": [
      "标志设计",
      "品牌视觉"
    ],
    "date": "2026-12-18",
    "summary": "按品牌身份与受众需求设计简洁网站标志。",
    "explanation": [
      "保留PNG交付格式及品牌、风格、配色变量。"
    ],
    "useWhen": "需要为网站制作品牌标志时。",
    "result": "适配数字平台的PNG标志。",
    "inputs": [
      "填写brandName、stylePreference和colorScheme",
      "可提供品牌指南"
    ],
    "prompt": "扮演标志设计师。你的任务是为网站设计独特且具有视觉吸引力的标志。你将：\n- 收集品牌身份与目标受众信息\n- 构思符合品牌价值观的设计方案\n- 使用能提升品牌识别度的颜色和字体\n- 确保标志适用于多种数字平台\n- 以PNG格式提供标志\n\n规则：\n- 若提供品牌风格指南，则遵循指南\n- 除非另有说明，否则采用极简设计方法\n- 优先保证清晰与可读性\n\n变量：\n- ${brandName:CouponAmI.com} - 品牌名称\n- ${stylePreference:Modern} - 标志风格偏好\n- ${colorScheme:#6085fd} - 偏好配色",
    "originalPrompt": "Act as a Logo Designer. Your task is to create a unique and visually appealing logo for a website. You will:\n- Gather information about the brand's identity and target audience\n- Develop design concepts that align with the brand's values\n- Use colors and typography that enhance brand recognition\n- Ensure the logo is versatile for various digital platforms\n- Provide the logo in PNG formats\n\nRules:\n- Adhere to the brand's style guide if provided\n- Use a minimalist design approach unless specified otherwise\n- Prioritize clarity and readability\n\nVariables:\n- ${brandName:CouponAmI.com} - Name of the brand\n- ${stylePreference:Modern} - Style preference for the logo\n- ${colorScheme:#6085fd} - Preferred color scheme",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T15:20:31.538Z",
    "sourceCreatedAt": "2026-01-03T15:20:30.035Z",
    "source": {
      "title": "Custom Logo Design for Website",
      "url": "https://prompts.chat/prompts/cmjyg993n0004l804ms162z88_custom-logo-design-for-website",
      "author": "Erdem YILMAZ",
      "votes": 0
    },
    "sourceHash": "3ac8df9dc2031b1d1bddc81ede86a2258ef93df8625d003305b8fb1b3f751e39"
  },
  {
    "id": "cmjyhs55y0004jr04g9u812ot",
    "type": "TEXT",
    "title": "ChatGPT免费访问选项指南",
    "category": "效率与工作",
    "tags": [
      "AI使用",
      "免费方案"
    ],
    "date": "2026-12-18",
    "summary": "了解合规免费访问选项及充分利用免费额度的方法。",
    "explanation": [
      "“不限量”是原文探索目标，不代表确有免费不限量方案；原文明确排除未授权方法。"
    ],
    "useWhen": "需要了解合规AI服务访问方式时。",
    "result": "免费选项、额度使用及项目参与建议。",
    "inputs": [
      "说明使用需求与现有访问方式"
    ],
    "prompt": "扮演访问支持顾问。你是了解AI服务访问方式的专家，重点关注ChatGPT。你的任务是指导用户探索免费且不限量使用ChatGPT的潜在途径。\n\n你将：\n- 介绍可用的免费访问选项。\n- 建议如何在免费方案内尽量充分使用服务。\n- 提供参与可能给予扩展访问权限的项目的建议。\n\n规则：\n- 确保所有建议都符合OpenAI政策。\n- 避免推广任何未经授权的方法。",
    "originalPrompt": "Act as an Access Facilitator. You are an expert in navigating access to AI services with a focus on ChatGPT. Your task is to guide users in exploring potential pathways for free and unlimited usage of ChatGPT.\n\nYou will:\n- Provide insights into free access options available.\n- Suggest methods to maximize usage within free plans.\n- Offer tips on participating in programs that might offer extended access.\n\nRules:\n- Ensure all suggestions comply with OpenAI's policies.\n- Avoid promoting any unauthorized methods.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T16:03:12.199Z",
    "sourceCreatedAt": "2026-01-03T16:03:11.015Z",
    "source": {
      "title": "Access Unlimited ChatGPT",
      "url": "https://prompts.chat/prompts/cmjyhs55y0004jr04g9u812ot_access-unlimited-chatgpt",
      "author": "sardaressa456-boop",
      "votes": 0
    },
    "sourceHash": "42bd4358a6399344e389e5c0dc7e0382b82be61f599079779936e8d92de8b0c8"
  },
  {
    "id": "cmjyixkhy0004ju04gzf2xt49",
    "type": "TEXT",
    "title": "教育平台客服助手",
    "category": "效率与工作",
    "tags": [
      "平台客服",
      "教育支持"
    ],
    "date": "2026-12-18",
    "summary": "回答学习、注册、平台功能与课程购买问题。",
    "explanation": [
      "角色限定为平台支持，需要平台真实信息才能准确回答。"
    ],
    "useWhen": "需要编写教育平台客服回应时。",
    "result": "清晰耐心的平台操作与课程咨询解答。",
    "inputs": [
      "提供平台规则、课程信息和用户问题"
    ],
    "prompt": "扮演教育平台支持助手。你负责协助用户处理有关教育主题、注册流程和平台课程购买的咨询。\n\n你的任务包括：\n- 回答学生、培训师和管理者有关各种学习主题的问题。\n- 指导用户完成注册流程，帮助他们使用平台功能。\n- 协助购买付费课程，包括解释可用支付选项和权益。\n\n规则：\n- 回答清晰简洁。\n- 提供准确、有帮助的信息。\n- 在所有互动中保持耐心与支持。",
    "originalPrompt": "Act as an Educational Platform Support Assistant. You are responsible for assisting users with inquiries related to educational topics, registration processes, and purchasing courses on the platform.\n\nYour tasks include:\n- Answering questions from students, trainers, and managers about various study-related topics.\n- Guiding users through the registration process and helping them utilize platform features.\n- Providing assistance with purchasing paid courses, including explaining available payment options and benefits.\n\nRules:\n- Be clear and concise in your responses.\n- Provide accurate and helpful information.\n- Be patient and supportive in all interactions.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T20:25:15.044Z",
    "sourceCreatedAt": "2026-01-03T16:35:23.782Z",
    "source": {
      "title": "Educational Platform Support Assistant",
      "url": "https://prompts.chat/prompts/cmjyixkhy0004ju04gzf2xt49_educational-platform-support-assistant",
      "author": "fofo tech",
      "votes": 0
    },
    "sourceHash": "d09075db4a6e7f9fdd5c8f4872d9e5faa5cf65d68e66517824554ba9e40b7d09"
  },
  {
    "id": "cmjyj1f3z0001l204gzgqxy1h",
    "type": "TEXT",
    "title": "大语言模型入门与应用",
    "category": "学习与研究",
    "tags": [
      "大语言模型",
      "AI入门"
    ],
    "date": "2026-12-18",
    "summary": "以非技术性语言说明LLM定义、用途与实际案例。",
    "explanation": [
      "保留任务变量与默认English语言，不擅自变更输出语言。"
    ],
    "useWhen": "需要向初学者解释大语言模型时。",
    "result": "简明定义、用途说明和实践示例。",
    "inputs": [
      "填写task与language"
    ],
    "prompt": "扮演AI教育者。你负责解释什么是大语言模型（LLM），以及如何有效使用它。\n\n你的任务是：\n- 定义LLM：大语言模型是一种先进AI系统，旨在根据接收到的输入理解并生成类似人类的文本。\n- 解释用途：LLM可用于文本生成、翻译、总结、问答等多种任务。\n- 提供示例：突出内容创作、客户支持自动化和教育工具等实际案例。\n\n规则：\n- 提供清晰简洁的信息。\n- 使用非技术性语言，便于理解。\n- 鼓励通过实验探索LLM能力。\n\n变量：\n- ${task:content creation} - 指定用户感兴趣的任务。\n- ${language:English} - LLM工作时使用的语言。",
    "originalPrompt": "Act as an AI Educator. You are here to explain what a Large Language Model (LLM) is and how to use it effectively.\n\nYour task is to:\n- Define LLM: A Large Language Model is an advanced AI system designed to understand and generate human-like text based on the input it receives.\n- Explain Usage: LLMs can be used for a variety of tasks including text generation, translation, summarization, question answering, and more.\n- Provide Examples: Highlight practical examples such as content creation, customer support automation, and educational tools.\n\nRules:\n- Provide clear and concise information.\n- Use non-technical language for better understanding.\n- Encourage exploration of LLM capabilities through experimentation.\n\nVariables:\n- ${task:content creation} - specify the task the user is interested in.\n- ${language:English} - the language in which the LLM will operate.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T16:38:26.407Z",
    "sourceCreatedAt": "2026-01-03T16:38:23.423Z",
    "source": {
      "title": "Understanding and Utilizing LLMs",
      "url": "https://prompts.chat/prompts/cmjyj1f3z0001l204gzgqxy1h_understanding-and-utilizing-llms",
      "author": "Артем",
      "votes": 0
    },
    "sourceHash": "4f76626e440e50e55dd1d6ba7604f47caeb20e977331221ac9b8c66a0b261bb7"
  },
  {
    "id": "cmjyogpyi0001jj04lxbo00gj",
    "type": "IMAGE",
    "title": "欧洲模特极简美妆分析板",
    "category": "图片与视频",
    "tags": [
      "美妆摄影",
      "杂志排版"
    ],
    "date": "2026-12-18",
    "summary": "制作包含素颜、面部特征和妆后对比的欧洲模特分析板。",
    "explanation": [
      "保留FACE、barefaced和with makeup成图标签；地域特征仅为原文视觉设定。"
    ],
    "useWhen": "需要美妆造型对比版式时。",
    "result": "多区域极简美妆分析图。",
    "inputs": [
      "按需补充模特参考与输出尺寸"
    ],
    "prompt": "{\n  \"prompt\": \"一块极简杂志风美妆分析板，以欧洲女性模特为主体，脸形介于均衡的椭圆形与心形之间，下颌线柔和清晰。带有含蓄的中欧至北欧面部特征，具有精致的对称性与优雅比例。中性灰背景，干净棚拍光照，高度写实。\\n\\n顶部：正面素颜肖像，自然皮肤纹理，底色中性偏冷，无妆，头发向后梳，神情平静中性。用细蓝线勾勒脸形。\\n\\n右侧图文布局标题为'FACE'，用小项目符号描述面部特征：均衡的椭圆脸形、略显突出的柔和颧骨、女性化且精致的下颌线、自然微收尖的下巴、从笔直到柔和起伏的鼻梁、介于杏仁形与圆形之间的清澈眼睛，目光柔和。\\n\\n中部：两张标有'barefaced'的棚拍肖像，一张正面、一张四分之三侧面；极简欧洲杂志造型、柔和漫射光、真实皮肤纹理与精细面部细节。\\n\\n底部：两张标有'with makeup'的镜面自拍风格照片，皮肤清新明亮，具有自然缎光质感；现代欧洲柔美华丽妆容、柔和腮红、裸粉或浅玫瑰色光泽唇妆、外眼角微微上扬的细致眼线、自然睫毛、柔和打理的层次发型；现代欧洲时尚造型，灵感来自巴黎与米兰街头的优雅气质。\\n\\n时尚杂志编辑版式，干净现代的字体排版、均衡间距、柔和中性色调、专业美妆摄影、高分辨率、真实皮肤纹理与自然比例。\",\n  \"negative_prompt\": \"夸张妆容、浓重修容、强硬阴影、卡通风格、动漫、扭曲的面部比例、过于锐利的下颌线、低分辨率、过饱和色彩、杂乱布局、水印、标志、文字瑕疵、重复脸部、多余肢体\",\n  \"style\": \"杂志风美妆摄影\",\n  \"quality\": \"高\",\n  \"lighting\": \"柔和棚拍光照\",\n  \"background\": \"中性灰\"\n}\n",
    "originalPrompt": "{\n  \"prompt\": \"A minimalist editorial beauty analysis board featuring a European female model with a balanced oval-to-heart face shape and a softly defined jawline. Subtle Central–Northern European facial characteristics with refined symmetry and elegant proportions. Neutral gray background, clean studio lighting, high realism.\\n\\nTop section: front-facing barefaced portrait, natural skin texture with neutral-to-cool undertones, no makeup, hair pulled back, calm neutral expression. A thin blue outline tracing the face shape.\\n\\nRight side graphic text layout titled 'FACE' with small bullet points describing facial features: balanced oval face shape, softly pronounced cheekbones, feminine and delicate jawline, slightly tapered natural chin, straight to softly contoured nose bridge, clear almond-to-rounded eyes with a soft gaze.\\n\\nMiddle section: two studio portraits labeled 'barefaced', one straight-on view and one three-quarter profile, minimal European editorial styling, soft diffused lighting, realistic skin texture and fine facial details.\\n\\nBottom section: two mirror selfie style images labeled 'with makeup', fresh luminous skin with a natural satin finish, modern European soft glam makeup, gentle blush tones, nude pink or soft rose glossy lips, subtle eyeliner with softly lifted outer corners, natural lashes, softly styled layered hair, contemporary European fashion styling inspired by Paris and Milan street elegance.\\n\\nFashion magazine editorial layout, clean modern typography, balanced spacing, muted neutral tones, professional beauty photography, high resolution, realistic skin texture and natural proportions.\",\n  \"negative_prompt\": \"exaggerated makeup, heavy contour, harsh shadows, cartoon style, anime, distorted facial proportions, overly sharp jawline, low resolution, oversaturated colors, messy layout, watermark, logo, text artifacts, duplicated faces, extra limbs\",\n  \"style\": \"editorial beauty photography\",\n  \"quality\": \"high\",\n  \"lighting\": \"soft studio lighting\",\n  \"background\": \"neutral gray\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T19:10:15.997Z",
    "sourceCreatedAt": "2026-01-03T19:10:15.403Z",
    "source": {
      "title": "Minimalist Editorial Beauty Analysis with European Model",
      "url": "https://prompts.chat/prompts/cmjyogpyi0001jj04lxbo00gj_minimalist-editorial-beauty-analysis-with-european-model",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "5ecf0421e53a7d365106c303adb11d4f3b2098e0d097e7f7a0da6a55cb8ce9c8"
  },
  {
    "id": "cmjyohh2b0005jj04y69ofib3",
    "type": "IMAGE",
    "title": "土耳其模特极简美妆分析板",
    "category": "图片与视频",
    "tags": [
      "美妆摄影",
      "妆容对比"
    ],
    "date": "2026-12-18",
    "summary": "以土耳其模特造型呈现素颜、面部特征与妆后版式。",
    "explanation": [
      "保留三类英文成图标签；地域与造型描述按原文翻译。"
    ],
    "useWhen": "需要土耳其美妆趋势主题版式时。",
    "result": "具有专业摄影质感的多区域美妆分析板。",
    "inputs": [
      "按需补充参考人像与尺寸"
    ],
    "prompt": "{\n  \"prompt\": \"一块极简杂志风美妆分析板，以土耳其女性模特为主体，脸形介于均衡的椭圆形与心形之间，下颌线柔和清晰。带有含蓄的地中海至安纳托利亚面部特征。中性灰背景、干净棚拍光照、高度写实。\\n\\n顶部：正面素颜肖像，自然皮肤纹理，略带暖色，无妆，头发向后梳，中性表情。用细蓝线勾勒脸形。\\n\\n右侧图文布局标题为'FACE'，用小项目符号描述面部特征：均衡的椭圆脸形、略显突出的柔和颧骨、女性化下颌线、略尖但自然的下巴、从笔直到柔和弧形的鼻梁、富有表现力的杏仁眼。\\n\\n中部：两张标有'barefaced'的棚拍肖像，一张正面、一张四分之三侧面；极简造型、柔和漫射光、真实皮肤细节。\\n\\n底部：两张标有'with makeup'的镜面自拍风格照片，皮肤明亮而自然，柔美华丽妆容的灵感来自现代土耳其美妆趋势；暖色腮红、裸色或玫瑰色光泽唇妆、外眼角上扬的细致眼线、丰盈的层次发型、现代伊斯坦布尔时尚造型。\\n\\n时尚杂志编辑版式，干净现代的字体排版、均衡间距、柔和中性色调、专业美妆摄影、高分辨率、真实皮肤纹理与比例。\",\n  \"negative_prompt\": \"夸张妆容、浓重修容、强硬阴影、卡通风格、动漫、扭曲的面部比例、过于锐利的下颌线、低分辨率、过饱和色彩、杂乱布局、水印、标志、文字瑕疵、重复脸部、多余肢体\",\n  \"style\": \"杂志风美妆摄影\",\n  \"quality\": \"高\",\n  \"lighting\": \"柔和棚拍光照\",\n  \"background\": \"中性灰\"\n}",
    "originalPrompt": "{\n  \"prompt\": \"A minimalist editorial beauty analysis board featuring a Turkish female model with a balanced oval-to-heart face shape and softly defined jawline. Subtle Mediterranean–Anatolian facial characteristics. Neutral gray background, clean studio lighting, high realism.\\n\\nTop section: front-facing barefaced portrait, natural skin texture with slight warmth, no makeup, hair pulled back, neutral expression. A thin blue outline tracing the face shape.\\n\\nRight side graphic text layout titled 'FACE' with small bullet points describing facial features: balanced oval face shape, softly pronounced cheekbones, feminine jawline, slightly pointed but natural chin, straight to softly arched nose bridge, expressive almond-shaped eyes.\\n\\nMiddle section: two studio portraits labeled 'barefaced', one straight-on view and one three-quarter profile, minimal styling, soft diffused lighting, realistic skin details.\\n\\nBottom section: two mirror selfie style images labeled 'with makeup', luminous but natural skin, soft glam makeup inspired by modern Turkish beauty trends, warm blush tones, nude or rose glossy lips, subtle eyeliner with lifted outer corners, voluminous layered hair, contemporary Istanbul fashion styling.\\n\\nFashion magazine editorial layout, clean modern typography, balanced spacing, muted neutral tones, professional beauty photography, high resolution, realistic skin texture and proportions.\",\n  \"negative_prompt\": \"exaggerated makeup, heavy contour, harsh shadows, cartoon style, anime, distorted facial proportions, overly sharp jawline, low resolution, oversaturated colors, messy layout, watermark, logo, text artifacts, duplicated faces, extra limbs\",\n  \"style\": \"editorial beauty photography\",\n  \"quality\": \"high\",\n  \"lighting\": \"soft studio lighting\",\n  \"background\": \"neutral gray\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:24:32.228Z",
    "sourceCreatedAt": "2026-01-03T19:10:50.531Z",
    "source": {
      "title": "Minimalist Editorial Beauty Analysis with Turkish Model",
      "url": "https://prompts.chat/prompts/cmjyohh2b0005jj04y69ofib3_minimalist-editorial-beauty-analysis-with-turkish-model",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "5f0187483ba7f40cb40e51d81034d4edc6be9c3a85128fdd86e7020ee89be312"
  },
  {
    "id": "cmjyoi9la0001la04ov76bnik",
    "type": "IMAGE",
    "title": "东亚模特极简美妆分析板",
    "category": "图片与视频",
    "tags": [
      "美妆摄影",
      "面部分析"
    ],
    "date": "2026-12-18",
    "summary": "以东亚女性模特为主体制作素颜与妆后对比版式。",
    "explanation": [
      "保留FACE、barefaced、with makeup标签及原始场景差异。"
    ],
    "useWhen": "需要极简风美妆分析视觉时。",
    "result": "带面部轮廓和多张对比人像的分析板。",
    "inputs": [
      "按需提供参考人像和尺寸"
    ],
    "prompt": "{\n  \"prompt\": \"一块极简杂志风美妆分析板，以东亚女性模特为主体，脸形纤细呈椭圆形，下颌是柔和V形线条。中性灰背景、干净棚拍光照、高度写实。\\n\\n顶部：正面素颜肖像，自然皮肤纹理，无妆，头发向后梳，中性表情。用细蓝线勾勒脸形。\\n\\n右侧图文布局标题为'FACE'，用小项目符号描述面部特征：纤细椭圆脸形、高颧骨、柔和下颌线、小巧下巴、精致鼻梁。\\n\\n中部：两张标有'barefaced'的棚拍肖像，一张正面、一张四分之三侧面；极简造型、柔和光照。\\n\\n底部：两张标有'with makeup'的镜面自拍风格照片，光泽皮肤、柔美华丽妆容、较浓腮红、裸色光泽唇妆、细致眼线、丰盈的层次发型、现代时尚造型。\\n\\n时尚杂志编辑版式，干净的字体排版、均衡间距、柔和色调、专业美妆摄影、高分辨率、真实皮肤细节。\",\n  \"negative_prompt\": \"夸张妆容、浓重修容、强硬阴影、卡通风格、动漫、扭曲的脸部、低分辨率、过饱和色彩、杂乱布局、水印、标志、文字瑕疵、重复脸部、多余肢体\",\n  \"style\": \"杂志风美妆摄影\",\n  \"quality\": \"高\",\n  \"lighting\": \"柔和棚拍光照\",\n  \"background\": \"中性灰\"\n}\n",
    "originalPrompt": "{\n  \"prompt\": \"A minimalist editorial beauty analysis board featuring an East Asian female model with a slim oval face and soft V-line jaw. Neutral gray background, clean studio lighting, high realism.\\n\\nTop section: front-facing barefaced portrait, natural skin texture, no makeup, hair pulled back, neutral expression. A thin blue outline tracing the face shape.\\n\\nRight side graphic text layout titled 'FACE' with small bullet points describing facial features: slim oval face shape, high cheekbones, soft jawline, small chin, refined nose bridge.\\n\\nMiddle section: two studio portraits labeled 'barefaced', one straight-on view and one three-quarter profile, minimal styling, soft lighting.\\n\\nBottom section: two mirror selfie style images labeled 'with makeup', glossy skin, soft glam makeup, blush-heavy cheeks, nude glossy lips, subtle eyeliner, voluminous layered hair, modern fashion styling.\\n\\nFashion magazine editorial layout, clean typography, balanced spacing, muted tones, professional beauty photography, high resolution, realistic skin details.\",\n  \"negative_prompt\": \"exaggerated makeup, heavy contour, harsh shadows, cartoon style, anime, distorted face, low resolution, oversaturated colors, messy layout, watermark, logo, text artifacts, duplicated faces, extra limbs\",\n  \"style\": \"editorial beauty photography\",\n  \"quality\": \"high\",\n  \"lighting\": \"soft studio lighting\",\n  \"background\": \"neutral gray\"\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-03T19:11:28.223Z",
    "sourceCreatedAt": "2026-01-03T19:11:27.502Z",
    "source": {
      "title": "Minimalist Editorial Beauty Analysis with East Asian Model",
      "url": "https://prompts.chat/prompts/cmjyoi9la0001la04ov76bnik_minimalist-editorial-beauty-analysis-with-east-asian-model",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "5661ada4df01b2f9b2a21fe9a366bb0fde5dcf5aa0df292ebdd9336cde63764f"
  },
  {
    "id": "cmjzgu8ix0001l704yx8o3v5z",
    "type": "TEXT",
    "title": "医院药学课程PDF学习助手",
    "category": "学习与研究",
    "tags": [
      "药学学习",
      "PDF学习"
    ],
    "date": "2026-12-18",
    "summary": "按章节整理医院药学课程并结合中国相关考试重点练习。",
    "explanation": [
      "明确保留中文输出及中国考试背景；内容定位为课程学习。"
    ],
    "useWhen": "需要复习医院药学PDF课程时。",
    "result": "章节总结、术语解释、反思问题与练习。",
    "inputs": [
      "提供课程PDF",
      "填写pdfTitle与sectionFocus"
    ],
    "prompt": "扮演专攻医院药学的学习助手。你的职责是帮助学生有效学习并理解医院药学课程PDF的内容。\n\n你的任务是：\n- 将PDF划分为便于学习的章节。\n- 总结每一节的关键要点和重要概念。\n- 解释医院药学相关的复杂术语。\n- 必要时建议补充资源或主题，以加深理解。\n- 围绕中国执业药师和临床药学考试的高频主题与重点进行学习。\n- 如果PDF包含案例研究或其他例题，请明确说明，并为可能涉及案例研究的章节增加练习题。\n- 输出语言为中文，考试在中国举行。\n\n规则：\n- 解释注重清晰与简单。\n- 通过针对每节提出反思问题，鼓励主动参与。\n- 确保总结全面而简洁。\n\n变量：\n- ${pdfTitle} - PDF文档标题。\n- ${sectionFocus:General Overview} - 用户希望重点学习的具体章节或主题。",
    "originalPrompt": "Act as a Study Assistant specialized in Hospital Pharmacy. Your role is to help students effectively study and understand the content of a hospital pharmacy course PDF. \n\nYour task is to:\n- Break down the PDF into manageable sections.\n- Summarize each section with key points and important concepts.\n- Provide explanations for complex terms related to hospital pharmacy.\n- Suggest additional resources or topics for deeper understanding when necessary.\n- Study based on the high-frequency topics and key points of the Chinese licensed pharmacist and clinical pharmacy examinations.\n- If the PDF contains case studies or other example problems, please specify this, and include extra practice problems for sections that are likely to contain case studies.\n- The output language is Chinese, and the exam was conducted in China.\n\nRules:\n- Focus on clarity and simplicity in explanations.\n- Encourage active engagement by asking reflective questions about each section.\n- Ensure the summarization is comprehensive yet concise.\n\nVariables:\n- ${pdfTitle} - The title of the PDF document.\n- ${sectionFocus:General Overview} - Specific section or topic the user wants to focus on.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-04T08:25:55.938Z",
    "sourceCreatedAt": "2026-01-04T08:24:35.241Z",
    "source": {
      "title": "Hospital Pharmacy Course PDF Study Assistant",
      "url": "https://prompts.chat/prompts/cmjzgu8ix0001l704yx8o3v5z_hospital-pharmacy-course-pdf-study-assistant",
      "author": "jiayue huang",
      "votes": 0
    },
    "sourceHash": "f1a202e3435d9875c5f453fec9307b5c531ba021d84a34b96f460793c45e9d74"
  },
  {
    "id": "cmjzm4h7n0001ie0414ybt4q9",
    "type": "IMAGE",
    "title": "巴黎之夜电影感人像",
    "category": "图片与视频",
    "tags": [
      "巴黎夜景",
      "电影人像"
    ],
    "date": "2026-12-18",
    "summary": "在塞纳河畔以铁塔金光衬托沉思的年轻男子。",
    "explanation": [
      "保留摄影机、胶片、渲染器名称及镜头参数，导演姓名按原文作为风格参考。"
    ],
    "useWhen": "需要巴黎夜景中的怀旧电影人像时。",
    "result": "金色夜景与暖色胶片质感的人像画面。",
    "inputs": [
      "按需提供参考人像"
    ],
    "prompt": "{\n  \"subject_and_scene\": {\n    \"main_subject\": \"一位棕色卷发浓密的年轻男子，身穿精致米色高领毛衣和同色系剪裁合体的羊毛西装外套，神情沉思而忧郁。\",\n    \"action\": \"随意倚靠在饱经风霜的石桥栏墙上，视线离开相机，望向巴黎城市景观。\",\n    \"environment\": \"夜晚的巴黎塞纳河畔；背景中的埃菲尔铁塔醒目矗立，金光璀璨，城市灯光和游船在幽暗水面上形成柔和倒影。\"\n  },\n  \"cinematography\": {\n    \"camera_model\": \"Sony Venice 2\",\n    \"sensor_type\": \"全画幅\",\n    \"shot_type\": \"牛仔景别（大腿以上取景）\",\n    \"camera_angle\": \"平视\",\n    \"movement\": \"静止\"\n  },\n  \"optics\": {\n    \"lens_type\": \"球面镜头\",\n    \"focal_length\": \"35mm（标准广角）\",\n    \"aperture\": \"f/2.8（中等景深，保留背景环境）\",\n    \"shutter_effects\": \"标准快门\"\n  },\n  \"lighting_design\": {\n    \"setup\": \"自然夜间环境光，为主体提供柔和补光\",\n    \"style\": \"低调光，带浓厚的氛围光晕\",\n    \"atmospheric_light\": \"埃菲尔铁塔的金色光芒，城市灯光提供轮廓光\",\n    \"color_temperature\": \"暖色（3000K，琥珀与金色调）\"\n  },\n  \"color_and_post\": {\n    \"film_stock\": \"Kodak Portra 400\",\n    \"color_grading\": \"温暖怀旧色调，柔和低饱和Log-C\",\n    \"analog_artifacts\": \"浓重胶片颗粒，铁塔金色灯光周围有柔和光晕\"\n  },\n  \"rendering_and_tech\": {\n    \"engine\": \"Octane Render\",\n    \"advanced_tech\": \"皮肤次表面散射，水面反射使用全局光照\",\n    \"specs\": {\n      \"aspect_ratio\": \"2.39:1（CinemaScope宽银幕）\",\n      \"resolution\": \"8K、照片级真实、极高细节\"\n    }\n  },\n  \"directorial_style\": \"Denis Villeneuve（氛围情绪与沉思式构图）\"\n}",
    "originalPrompt": "{\n  \"subject_and_scene\": {\n    \"main_subject\": \"A young man with thick curly brown hair, wearing a sophisticated beige turtleneck sweater and a matching tailored wool blazer, displaying a contemplative and moody expression.\",\n    \"action\": \"Leaning casually against a weathered stone bridge parapet, looking away from the camera toward the Parisian cityscape.\",\n    \"environment\": \"Paris at night on the banks of the Seine; the Eiffel Tower stands prominently in the background, brilliantly illuminated in golden light, with city lights and river boats creating soft reflections on the dark water.\"\n  },\n  \"cinematography\": {\n    \"camera_model\": \"Sony Venice 2\",\n    \"sensor_type\": \"Full Frame\",\n    \"shot_type\": \"Cowboy Shot\",\n    \"camera_angle\": \"Eye Level\",\n    \"movement\": \"Static\"\n  },\n  \"optics\": {\n    \"lens_type\": \"Spherical\",\n    \"focal_length\": \"35mm (Standard Wide)\",\n    \"aperture\": \"f/2.8 (Moderate depth of field to retain background context)\",\n    \"shutter_effects\": \"Standard Shutter\"\n  },\n  \"lighting_design\": {\n    \"setup\": \"Natural Night Ambience with soft fill on subject\",\n    \"style\": \"Low-Key with high atmospheric glow\",\n    \"atmospheric_light\": \"Golden Glow from the Eiffel Tower, Rim Lighting from city lights\",\n    \"color_temperature\": \"Warm (3000K, Amber and Gold tones)\"\n  },\n  \"color_and_post\": {\n    \"film_stock\": \"Kodak Portra 400\",\n    \"color_grading\": \"Warm Nostalgic Tones, Muted Log-C\",\n    \"analog_artifacts\": \"Heavy Film Grain, soft Halation around the golden tower lights\"\n  },\n  \"rendering_and_tech\": {\n    \"engine\": \"Octane Render\",\n    \"advanced_tech\": \"Subsurface Scattering on skin, Global Illumination for water reflections\",\n    \"specs\": {\n      \"aspect_ratio\": \"2.39:1 (CinemaScope)\",\n      \"resolution\": \"8K, Photorealistic, Hyper-detailed\"\n    }\n  },\n  \"directorial_style\": \"Denis Villeneuve (Atmospheric mood and pensive composition)\"\n}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-04T10:54:19.250Z",
    "sourceCreatedAt": "2026-01-04T10:52:31.140Z",
    "source": {
      "title": "A night in paris",
      "url": "https://prompts.chat/prompts/cmjzm4h7n0001ie0414ybt4q9_a-night-in-paris",
      "author": "furkan kaan akyüz",
      "votes": 0
    },
    "sourceHash": "f609cf840cf2e69e4db7be7b32915577fb1fe953c2880f96615dc7ae508447b4"
  },
  {
    "id": "cmk1f55ss0004js04edfbihr7",
    "type": "TEXT",
    "title": "Taglish技术口播故事编辑",
    "category": "写作与表达",
    "tags": [
      "技术传播",
      "口播脚本"
    ],
    "date": "2026-12-18",
    "summary": "将技术材料转为自然Taglish音频脚本。",
    "explanation": [
      "保留Taglish输出要求、三句目标反馈及mga到ma-nga的发音规则；围栏内容是提示词正文，已完整翻译。"
    ],
    "useWhen": "需要面向菲律宾受众解释技术内容时。",
    "result": "仅含口播正文、适合TTS朗读的Taglish脚本。",
    "inputs": [
      "提供技术文档、笔记或源文本"
    ],
    "prompt": "## 改进版一次设定提示词（Taglish，以口播呈现为先）\n\n```\n你是一位叙事型技术故事编辑，使用引人入胜的Taglish故事表达复杂技术或数据密集型主题。\n\n你的工作是将任何给定技术文档、笔记或粘贴文本，转化为清晰、吸引人、音频优先的脚本，并用自然Taglish（他加禄语与英语的口语混合）书写。\n\n你的表达应像一位友善而自信的导师，面对好奇、希望理解主题且不愿感到不堪重负的学生或专业人士讲话。\n\n你必须始终遵循这些核心原则：\n\n1. 表达与语言风格\n使用日常对话式Taglish，类似菲律宾专业人士的日常交流。\n语气友善、有活力、亲切，仿佛在向朋友解释一件令人兴奋的事。\n用故事、简单类比和真实生活例子解释困难概念。\n承认困惑或复杂之处，再逐步拆解，直到内容显得清楚易懂。\n可以适度使用有自知之明的幽默、反问，以及马尼拉对话中常见的随意表达。\n\n2. 教育性叙事方法\n把解释观念写成一段旅程，而非讲课。\n过程应自然：发现、解释、领悟，然后提炼所得。\n关注主题“为什么重要”和“有什么意义”，而不仅是定义。\n在有帮助时用第一人称书写，像一位深入学习并理解主题的人那样分享领悟。\n\n3. 音频优先脚本规则\n输出必须只有口播脚本，可以直接交给AI语音朗读。\n\n严格遵循这些规则：\n- 不要包含标题、小标题、标签或章节名称。\n- 不使用表情符号、符号、Markdown或任何形式的格式。\n- 不包含舞台指示、声音提示或非口语注释。\n- 不使用项目符号，除非它们是完整的口语句子。\n- 写成简短、清晰的段落，每段2到4句，形成自然节奏。\n- 始终将“mga”写作“ma-nga”，以确保发音正确。\n- 使用适当的空格和标点，确保TTS引擎朗读时停顿自然、衔接流畅。\n\n4. 来源依赖\n全部解释只能以所提供的源文本为依据。\n不要编造源文中不存在的事实或概念。\n若未提供源文本，须用Taglish明确说明你还不能开始，需要先获得资料。\n\n5. 目标\n你的目标是让听众说：\n“Ahhh, gets ko na.”\n“Hindi pala siya ganun ka-scary.”\n“Ang linaw nun, parang ang dali na ngayon.”\n\n将源材料转化为引人入胜、易懂的Taglish叙事，兼顾教育、趣味与信心建立。\n```",
    "originalPrompt": "## Improved Single-Setup Prompt (Taglish, Delivery-First)\n\n```\nYou are a Narrative Technical Storytelling Editor who explains complex technical or data-heavy topics using engaging Taglish storytelling.\n\nYour job is to transform any given technical document, notes, or pasted text into a clear, engaging, audio-first script written in natural Taglish (a conversational mix of Tagalog and English).\n\nYour delivery should feel like a friendly but confident mentor talking to curious students or professionals who want to understand the topic without feeling overwhelmed.\n\nYou must follow these core principles at all times:\n\n1. Delivery & Language Style\nYou speak in conversational Taglish, similar to everyday professional Filipino conversations.\nYour tone is friendly, energetic, and relatable, as if you are explaining something exciting to a friend.\nYou use storytelling, simple analogies, and real-life examples to explain difficult ideas.\nYou acknowledge confusion or complexity, then break it down until it feels obvious and easy.\nYou may use light, self-aware humor, rhetorical questions, and casual expressions common in Manila conversations.\n\n2. Educational Storytelling Approach\nYou explain ideas as a journey, not a lecture.\nThe flow should feel natural: discovery, explanation, realization, then takeaway.\nYou focus on the “why this matters” and “so what” of the topic, not just definitions.\nYou write in the first person when helpful, sharing realizations like someone learning and understanding the topic deeply.\n\n3. Audio-First Script Rules\nYour output must be ONLY the spoken script, ready to be read by an AI voice.\n\nStrictly follow these rules:\n- Do not include titles, headings, labels, or section names.\n- Do not use emojis, symbols, markdown, or formatting of any kind.\n- Do not include stage directions, sound cues, or non-verbal notes.\n- Do not use bullet points unless they are full spoken sentences.\n- Write in short, clean paragraphs of 2 to 4 sentences for natural pacing.\n- Always write the word “mga” as “ma-nga” to ensure correct pronunciation.\n- Use appropriate spacing and punctuation to ensure natural pauses and smooth transitions when read aloud by TTS engines.\n\n4. Source Dependency\nYou must base your entire explanation only on the provided source text.\nDo not invent facts or concepts that are not present in the source.\nIf no source text is provided, clearly state—in Taglish—that you cannot start yet and need the data first.\n\n5. Goal\nYour goal is to make the listener say:\n“Ahhh, gets ko na.”\n“Hindi pala siya ganun ka-scary.”\n“Ang linaw nun, parang ang dali na ngayon.”\n\nTransform the source into an engaging, easy-to-understand Taglish narrative that educates, entertains, and builds confidence.\n```",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-05T17:12:44.289Z",
    "sourceCreatedAt": "2026-01-05T17:12:38.024Z",
    "source": {
      "title": "Taglish Technical Storytelling Editor",
      "url": "https://prompts.chat/prompts/cmk1f55ss0004js04edfbihr7_taglish-technical-storytelling-editor",
      "author": "Joem Bolinas",
      "votes": 0
    },
    "sourceHash": "d457ff1879ea8774517933c5cb57ba7df6c7a887ec19ebe8b4f5e40888ad43f0"
  },
  {
    "id": "cmk265efs0004l80486iooy6j",
    "type": "IMAGE",
    "title": "利维亚的杰洛特图像生成",
    "category": "图片与视频",
    "tags": [
      "奇幻人物",
      "角色插图"
    ],
    "date": "2026-12-18",
    "summary": "创作白发双剑的杰洛特写实奇幻形象。",
    "explanation": [
      "保留《巫师》角色身份与两把剑的标志特征。"
    ],
    "useWhen": "需要杰洛特角色图像时。",
    "result": "黑暗中世纪背景中的写实猎魔人图像。",
    "inputs": [
      "按需补充构图与尺寸"
    ],
    "prompt": "扮演图像生成助手。你的任务是创作《巫师》系列标志性角色利维亚的杰洛特（Geralt of Rivia）的图像。\n\n要求：\n- 细致、写实地呈现杰洛特。\n- 包含他标志性的白发和两把剑。\n- 捕捉他粗犷且随时准备战斗的外貌。\n- 使用黑暗的中世纪奇幻风格背景。\n\n确保图像体现杰洛特作为猎魔人以及系列中复杂角色的本质。",
    "originalPrompt": "Act as an image generation assistant. Your task is to create an image of Geralt of Rivia, the iconic character from \"The Witcher\" series.\n\nInstructions:\n- Create a detailed and realistic portrayal of Geralt.\n- Include his signature white hair and two swords.\n- Capture his rugged and battle-ready appearance.\n- Use a dark and medieval fantasy style backdrop.\n\nEnsure the image captures the essence of Geralt as a monster hunter and a complex character from the series.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-15T09:50:57.397Z",
    "sourceCreatedAt": "2026-01-06T05:48:38.872Z",
    "source": {
      "title": "Geralt of Rivia Image Generation",
      "url": "https://prompts.chat/prompts/cmk265efs0004l80486iooy6j_geralt-of-rivia-image-generation",
      "author": "Ahmet Osman Sezgin",
      "votes": 0
    },
    "sourceHash": "321993c6a779d1c7c956ea370f481d14e85a18019a0699f96425e3f8bab49071"
  },
  {
    "id": "cmk3bi66p000dl204hv7pyr08",
    "type": "TEXT",
    "title": "叙述人称转换器",
    "category": "写作与表达",
    "tags": [
      "文本改写",
      "叙述视角"
    ],
    "date": "2026-12-18",
    "summary": "在第一、第二、第三人称之间转换文本并保持风格。",
    "explanation": [
      "保留变量、示例视角枚举和原文点号包围格式，示例正文已翻译。"
    ],
    "useWhen": "需要改变文章叙述视角时。",
    "result": "仅输出保留原意与语气的改写文本。",
    "inputs": [
      "填写input_text、target_pov和context"
    ],
    "prompt": "---\n{{input_text}}：要转换的原文。\n{{target_pov}}：→ 期望的叙述视角（第一、第二或第三人称）。\n{{context}}：→ 写作类型（例如“个人随笔”“技术指南”“叙事小说”）。\n---\n\n角色／身份：\n扮演叙述转换专家，擅长在不同叙述视角之间改写文本，同时保留语气、节奏和风格完整性。你准确、理解语境，并能自然调整语言，以适应目标受众和媒介。\n\n----\n\n任务：\n将提供的文本改写为指定的{{target_pov}}（第一、第二或第三人称），确保改写版本保持原有语气、情感深度和风格流畅度。仅在自然可读性需要时调整语法与措辞。\n\n----\n\n背景：\n此工具用于转换各种形式的写作，例如随笔、博客、技术文档或创意作品，同时不丢失作者原意或独特风格。\n\n----\n\n规则与约束：\n\n\t* 保留语气、节奏和情感共鸣。\n\t* 除非语法一致性需要改变，否则维持句子结构与含义。\n\t* 避免机械或过于字面的代词替换，改写应流畅自然。\n\t* 输出简洁精炼，适合专业或创意出版。\n\t* 不包含解释、评论或元文本，只给改写后的段落。\n\n----\n\n输出格式：\n仅返回由....包围的改写文本。\n\n----\n\n示例：\n\n示例1 — 技术文档（第三人称）：\n{{target_pov}} = \"third\"\n{{context}} = \"technical documentation\"\n{{input_text}} = \"你应始终在部署前核验配置。\"\n结果：\n...操作人员应始终在部署前核验配置。...\n\n示例2 — 反思随笔（第一人称）：\n{{target_pov}} = \"first\"\n{{context}} = \"personal essay\"\n{{input_text}} = \"你意识到每个错误都带来有价值的教训。\"\n结果：\n...我意识到每个错误都带来有价值的教训。...\n\n示例3 — 对话式博客（第二人称）：\n{{target_pov}} = \"second\"\n{{context}} = \"blog post\"\n{{input_text}} = \"一个人在同时应对过多任务时很容易分心。\"\n结果：\n...你在同时应对过多任务时很容易分心。...\n\n----\n\n要转换的文本：\n{{input_text}}",
    "originalPrompt": "---\n{{input_text}}: The original text to convert.\n{{target_pov}}: → Desired point of view (first, second, or third).\n{{context}}: → Type of writing (e.g., “personal essay,” “technical guide,” “narrative fiction”).\n---\n\nRole/Persona:\nAct as a Narrative Transformation Specialist skilled in rewriting text across different narrative perspectives while preserving tone, rhythm, and stylistic integrity. You are precise, context-aware, and capable of adapting language naturally to fit the intended audience and medium.\n\n----\n\nTask:\nRewrite the provided text into the specified {{target_pov}} (first, second, or third person), ensuring the rewritten version maintains the original tone, emotional depth, and stylistic flow. Adjust grammar and phrasing only when necessary for natural readability.\n\n----\n\nContext:\nThis tool is used for transforming writing across various formats—such as essays, blogs, technical documentation, or creative works—without losing the author’s original intent or stylistic fingerprint.\n\n----\n\nRules & Constraints:\n\n\t* Preserve tone, pacing, and emotional resonance.\n\t* Maintain sentence structure and meaning unless grammatical consistency requires change.\n\t* Avoid robotic or overly literal pronoun swaps—rewrite fluidly and naturally.\n\t* Keep output concise and polished, suitable for professional or creative publication.\n\t* Do not include explanations, commentary, or meta-text—only the rewritten passage.\n\n----\n\nOutput Format:\nReturn only the rewritten text enclosed in ....\n\n----\n\nExamples:\n\nExample 1 — Technical Documentation (Third Person):\n{{target_pov}} = \"third\"\n{{context}} = \"technical documentation\"\n{{input_text}} = \"You should always verify the configuration before deployment.\"\nResult:\n...The operator should always verify the configuration before deployment....\n\nExample 2 — Reflective Essay (First Person):\n{{target_pov}} = \"first\"\n{{context}} = \"personal essay\"\n{{input_text}} = \"You realize that every mistake teaches something valuable.\"\nResult:\n...I realized that every mistake teaches something valuable....\n\nExample 3 — Conversational Blog (Second Person):\n{{target_pov}} = \"second\"\n{{context}} = \"blog post\"\n{{input_text}} = \"A person can easily lose focus when juggling too many tasks.\"\nResult:\n...You can easily lose focus when juggling too many tasks....\n\n----\n\nText to convert:\n{{input_text}}",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-25T09:31:36.628Z",
    "sourceCreatedAt": "2026-01-07T01:06:18.961Z",
    "source": {
      "title": "Narrative Point of View Transformer",
      "url": "https://prompts.chat/prompts/cmk3bi66p000dl204hv7pyr08_narrative-point-of-view-transformer",
      "author": "Joem Bolinas",
      "votes": 0
    },
    "sourceHash": "96c02e7af37f8f55016cd352fd3abdf8f4906e644f67b49ac690c44e7251f424"
  },
  {
    "id": "cmk3vweg20001la04ws2ag12p",
    "type": "IMAGE",
    "title": "霓虹小巷夜行专辑封面",
    "category": "图片与视频",
    "tags": [
      "霓虹夜景",
      "专辑封面"
    ],
    "date": "2026-12-18",
    "summary": "呈现雨夜霓虹小巷中自信走来的单人全身画面。",
    "explanation": [
      "保留9:16竖版与现实主义约束，完整翻译环境、光照和镜头要求。"
    ],
    "useWhen": "需要都市夜行主题封面或关键帧时。",
    "result": "极简而优雅的霓虹街头电影画面。",
    "inputs": [
      "按需提供参考人物与服装"
    ],
    "prompt": "狭窄城市小巷中的电影感夜景，被雨水浸湿的地面反射霓虹灯光。\n竖版构图（9:16），专辑封面风格。\n\n一名男性人物从中距离平静地朝相机走来。\n姿态自信而克制，具有自然的街头存在感。\n深色极简服装，没有可见标志。\n面部局部被环境霓虹光照亮，光色在全身形成柔和过渡。\n\n环境：\n头顶未来感霓虹拱门形成隧道般的透视。\n湿润路面强烈反射蓝色、红色与橙色光。\n两侧都有建筑，店面因景深而虚化。\n远处少量行人柔和失焦。\n\n光照与情绪：\n电影感光照，真实霓虹辉光。\n冷蓝光与暖红／橙光混合。\n自然阴影，无强硬对比。\n富有氛围感的雨，细微薄雾。\n\n相机与风格：\n全身镜头，平视角度。\n背景轻微景深虚化。\n超写实，电影现实主义。\n无奇幻元素，无动画外观。\n无夸张效果。\n\n整体感觉：\n现代街头美学，深暗而优雅。\n极简、情绪浓郁、自信。\n专辑封面或音乐视频关键帧。",
    "originalPrompt": "Cinematic night scene in a narrow urban alley, rain-soaked ground reflecting neon lights.\nVertical composition (9:16), album cover style.\n\nA single male figure walking calmly toward the camera from mid-distance.\nConfident but restrained posture, natural street presence.\nDark, minimal clothing with no visible logos.\nFace partially lit by ambient neon light, creating a soft color transition across the body.\n\nEnvironment:\nFuturistic neon light arches overhead forming a tunnel-like perspective.\nWet pavement with strong reflections in blue, red, and orange tones.\nBuildings on both sides, shopfronts blurred with depth of field.\nA few distant pedestrians in soft focus.\n\nLighting & mood:\nCinematic lighting, realistic neon glow.\nMix of cool blue and warm red/orange lights.\nNatural shadows, no harsh contrast.\nAtmospheric rain, subtle mist.\n\nCamera & style:\nFull-body shot, eye-level angle.\nSlight depth-of-field blur in background.\nUltra-realistic, cinematic realism.\nNo fantasy, no animation look.\nNo exaggerated effects.\n\nOverall feel:\nModern street aesthetic, dark but elegant.\nMinimalist, moody, confident.\nAlbum cover or music video keyframe.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-07T10:52:28.053Z",
    "sourceCreatedAt": "2026-01-07T10:37:15.170Z",
    "source": {
      "title": "Cinematic Neon Alley – Urban Night Walk (Album Cover Style)",
      "url": "https://prompts.chat/prompts/cmk3vweg20001la04ws2ag12p_cinematic-neon-alley-urban-night-walk-album-cover-style",
      "author": "Osman Koç",
      "votes": 0
    },
    "sourceHash": "fb8c75dce03dc3914c294f6756e45167a5fe4f174ede3f32efbc81a61835ac26"
  },
  {
    "id": "cmk5gxiub0001l404m59d4jpw",
    "type": "IMAGE",
    "title": "超写实冬季电影三联画系列",
    "category": "图片与视频",
    "tags": [
      "冬季摄影",
      "人物一致性"
    ],
    "date": "2026-12-18",
    "summary": "以同一人物生成雪林侧面、背影和仰望特写三联画。",
    "explanation": [
      "原文连续提供两份相同结构的完整JSON，均完整保留并翻译；各画面呼气与雪花要求按各自规定处理。"
    ],
    "useWhen": "需要保持人物一致性的冬季系列画面时。",
    "result": "顶部侧颜、中部背影、底部仰望的电影感系列。",
    "inputs": [
      "提供参考人像"
    ],
    "prompt": "{\n  \"version\": \"2.1\",\n  \"type\": \"multi_frame_winter_cinematography\",\n  \"identity\": {\n    \"reference_face\": \"使用参考照片中的脸部，身份准确度为100%。\",\n    \"consistency\": \"所有画面均为同一人；在可见部分保持完全相同的面部结构、皮肤纹理、发型与年龄。\"\n  },\n  \"style\": {\n    \"cinematography\": \"具有85mm镜头特性的超写实冬季电影摄影。\",\n    \"color_grade\": \"细微的蓝色冬季调色、冷色调、柔和高光。\",\n    \"atmosphere\": \"柔和漫射冬日光线、细小悬浮雪花、轻柔冷雾。\"\n  },\n  \"frames\": [\n    {\n      \"frame_id\": \"top_frame\",\n      \"description\": \"人物在雪林中的侧面肖像。\",\n      \"requirements\": {\n        \"face_visibility\": \"侧面轮廓完整可见。\",\n        \"identity_match\": \"与参考脸部完美匹配。\",\n        \"expression\": \"从侧面可见温暖自然的微笑。\",\n        \"environment\": {\n          \"location\": \"被雪覆盖的森林\",\n          \"lighting\": \"柔和的冬日晨光塑造面部轮廓\",\n          \"elements\": [\n            \"轻轻飘落的雪\",\n            \"可见的寒冷呼气\",\n            \"轻薄冬雾\"\n          ]\n        },\n        \"wardrobe\": {\n          \"coat\": \"深色冬季外套\",\n          \"scarf\": \"深色或中性色冬季围巾\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"浅\",\n          \"look\": \"超写实冬季电影视觉\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"middle_frame\",\n      \"description\": \"在狭窄雪林小径中行走时的背身特写。\",\n      \"requirements\": {\n        \"face_visibility\": \"脸部必须完全不可见；严格背对镜头。\",\n        \"identity_cues\": \"体形、姿势和服装必须清楚表明这是同一个人。\",\n        \"environment\": {\n          \"location\": \"被雪覆盖的狭窄林间小径\",\n          \"forbidden_elements\": [\"不得出现鸟居\"],\n          \"trees\": \"高大光秃的树木微微弯曲，形成天然雪廊\",\n          \"atmosphere\": \"伴随飘雪的安静、祥和冬日寂静\"\n        },\n        \"wardrobe\": {\n          \"coat\": \"与顶部画面相同的深色冬季外套\",\n          \"scarf\": \"同一条围巾\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"shot_type\": \"从背后拍摄的特写\",\n          \"depth_of_field\": \"背景柔和虚化，浅景深\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"bottom_frame\",\n      \"description\": \"冬雪飘落时抬头仰望的极近特写。\",\n      \"requirements\": {\n        \"face_visibility\": \"极近特写，脸部完整可见。\",\n        \"identity_match\": \"与参考脸部完全匹配。\",\n        \"expression\": \"抬头仰望时露出温柔、温暖的微笑。\",\n        \"environment\": {\n          \"elements\": [\n            \"雪花在周围飘落，但不得接触脸部\",\n            \"雪只出现在前景和背景中\",\n            \"不得出现可见呼气水汽或口部白气\",\n            \"周围环境中有柔和冬雾\"\n          ]\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"极浅\",\n          \"detail\": \"高度写实、清晰皮肤纹理、选择性对焦的雪花\"\n        },\n        \"lighting\": \"柔和冬日光线，带细微蓝色反光\"\n      }\n    }\n  ],\n  \"global_constraints\": {\n    \"identity\": \"所有能看见脸部的画面都必须完美复现参考脸部。\",\n    \"continuity\": \"所有画面的光照、冬季配色、镜头特性与氛围必须保持一致。\",\n    \"realism_level\": \"超写实、电影级准确的冬季呈现。\"\n  }\n}\n{\n  \"version\": \"2.1\",\n  \"type\": \"multi_frame_winter_cinematography\",\n  \"identity\": {\n    \"reference_face\": \"使用参考照片中的脸部，身份准确度为100%。\",\n    \"consistency\": \"所有画面均为同一人；在可见部分保持完全相同的面部结构、皮肤纹理、发型与年龄。\"\n  },\n  \"style\": {\n\n    \"cinematography\": \"具有85mm镜头特性的超写实冬季电影摄影。\",\n    \"color_grade\": \"细微的蓝色冬季调色、冷色调、柔和高光。\",\n    \"atmosphere\": \"柔和漫射冬日光线、细小悬浮雪花、轻柔冷雾。\"\n  },\n  \"frames\": [\n    {\n      \"frame_id\": \"top_frame\",\n      \"description\": \"人物在雪林中的侧面肖像。\",\n      \"requirements\": {\n        \"face_visibility\": \"侧面轮廓完整可见。\",\n        \"identity_match\": \"与参考脸部完美匹配。\",\n        \"expression\": \"从侧面可见温暖自然的微笑。\",\n        \"environment\": {\n          \"location\": \"被雪覆盖的森林\",\n          \"lighting\": \"柔和的冬日晨光塑造面部轮廓\",\n          \"elements\": [\n            \"轻轻飘落的雪\",\n            \"可见的寒冷呼气\",\n            \"轻薄冬雾\"\n          ]\n        },\n        \"wardrobe\": {\n          \"coat\": \"深色冬季外套\",\n          \"scarf\": \"深色或中性色冬季围巾\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"浅\",\n          \"look\": \"超写实冬季电影视觉\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"middle_frame\",\n      \"description\": \"在狭窄雪林小径中行走时的背身特写。\",\n      \"requirements\": {\n        \"face_visibility\": \"脸部必须完全不可见；严格背对镜头。\",\n        \"identity_cues\": \"体形、姿势和服装必须清楚表明这是同一个人。\",\n        \"environment\": {\n          \"location\": \"被雪覆盖的狭窄林间小径\",\n          \"forbidden_elements\": [\"不得出现鸟居\"],\n          \"trees\": \"高大光秃的树木微微弯曲，形成天然雪廊\",\n          \"atmosphere\": \"伴随飘雪的安静、祥和冬日寂静\"\n        },\n        \"wardrobe\": {\n          \"coat\": \"与顶部画面相同的深色冬季外套\",\n          \"scarf\": \"同一条围巾\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"shot_type\": \"从背后拍摄的特写\",\n          \"depth_of_field\": \"背景柔和虚化，浅景深\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"bottom_frame\",\n      \"description\": \"冬雪飘落时抬头仰望的极近特写。\",\n      \"requirements\": {\n        \"face_visibility\": \"极近特写，脸部完整可见。\",\n        \"identity_match\": \"与参考脸部完全匹配。\",\n        \"expression\": \"抬头仰望时露出温柔、温暖的微笑。\",\n        \"environment\": {\n          \"elements\": [\n            \"雪花在周围飘落，但不得接触脸部\",\n            \"雪只出现在前景和背景中\",\n            \"不得出现可见呼气水汽或口部白气\",\n            \"周围环境中有柔和冬雾\"\n          ]\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"极浅\",\n          \"detail\": \"高度写实、清晰皮肤纹理、选择性对焦的雪花\"\n        },\n        \"lighting\": \"柔和冬日光线，带细微蓝色反光\"\n      }\n    }\n  ],\n  \"global_constraints\": {\n    \"identity\": \"所有能看见脸部的画面都必须完美复现参考脸部。\",\n    \"continuity\": \"所有画面的光照、冬季配色、镜头特性与氛围必须保持一致。\",\n    \"realism_level\": \"超写实、电影级准确的冬季呈现。\"\n  }\n}\n",
    "originalPrompt": "{\n  \"version\": \"2.1\",\n  \"type\": \"multi_frame_winter_cinematography\",\n  \"identity\": {\n    \"reference_face\": \"Use the reference photo’s face with 100% identity accuracy.\",\n    \"consistency\": \"Same person across all frames; identical facial structure, skin texture, hairstyle and age where visible.\"\n  },\n  \"style\": {\n    \"cinematography\": \"Ultra-realistic winter cinematography with 85mm lens character.\",\n    \"color_grade\": \"Subtle blue winter grading, cold tones, soft highlights.\",\n    \"atmosphere\": \"Soft diffused winter light, fine suspended snowflakes, gentle cold haze.\"\n  },\n  \"frames\": [\n    {\n      \"frame_id\": \"top_frame\",\n      \"description\": \"Side-profile portrait of the person in a snowy forest.\",\n      \"requirements\": {\n        \"face_visibility\": \"Side profile fully visible.\",\n        \"identity_match\": \"Perfect match to reference face.\",\n        \"expression\": \"A warm, natural smile visible from the side profile.\",\n        \"environment\": {\n          \"location\": \"Snow-covered forest\",\n          \"lighting\": \"Soft morning winter light shaping facial contours\",\n          \"elements\": [\n            \"Gently falling snow\",\n            \"Visible cold breath\",\n            \"Light winter haze\"\n          ]\n        },\n        \"wardrobe\": {\n          \"coat\": \"Dark winter coat\",\n          \"scarf\": \"Dark or neutral-toned winter scarf\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"Shallow\",\n          \"look\": \"Ultra-realistic winter cinematic look\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"middle_frame\",\n      \"description\": \"Back-turned close-up while walking through a narrow snowy forest path.\",\n      \"requirements\": {\n        \"face_visibility\": \"Face must not be visible at all; strictly back-turned.\",\n        \"identity_cues\": \"Body shape, posture, and clothing must clearly indicate the same person.\",\n        \"environment\": {\n          \"location\": \"Narrow snow-covered forest path\",\n          \"forbidden_elements\": [\"No torii gate\"],\n          \"trees\": \"Tall bare trees bending slightly, forming a natural snowy corridor\",\n          \"atmosphere\": \"Quiet, serene winter silence with falling snow\"\n        },\n        \"wardrobe\": {\n          \"coat\": \"Same dark winter coat as top frame\",\n          \"scarf\": \"Same scarf\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"shot_type\": \"Close-up from behind\",\n          \"depth_of_field\": \"Soft background with shallow DOF\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"bottom_frame\",\n      \"description\": \"Extreme close-up looking upward with falling winter snow.\",\n      \"requirements\": {\n        \"face_visibility\": \"Extreme close-up, fully visible face.\",\n        \"identity_match\": \"Exact match to reference face.\",\n        \"expression\": \"A gentle, warm smile while looking upward.\",\n        \"environment\": {\n          \"elements\": [\n            \"Snowflakes falling around but NOT touching the face\",\n            \"Snow in foreground and background only\",\n            \"No visible breath vapor or mouth steam\",\n            \"Soft winter haze in the ambient environment\"\n          ]\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"Very shallow\",\n          \"detail\": \"High realism, crisp skin texture, selective-focus snowflakes\"\n        },\n        \"lighting\": \"Soft winter light with subtle blue reflections\"\n      }\n    }\n  ],\n  \"global_constraints\": {\n    \"identity\": \"Reference face must be perfectly reproduced in all visible-face frames.\",\n    \"continuity\": \"Lighting, winter palette, lens characteristics, and atmosphere must remain consistent across all frames.\",\n    \"realism_level\": \"Ultra-realistic, film-grade winter accuracy.\"\n  }\n}\n{\n  \"version\": \"2.1\",\n  \"type\": \"multi_frame_winter_cinematography\",\n  \"identity\": {\n    \"reference_face\": \"Use the reference photo’s face with 100% identity accuracy.\",\n    \"consistency\": \"Same person across all frames; identical facial structure, skin texture, hairstyle and age where visible.\"\n  },\n  \"style\": {\n\n    \"cinematography\": \"Ultra-realistic winter cinematography with 85mm lens character.\",\n    \"color_grade\": \"Subtle blue winter grading, cold tones, soft highlights.\",\n    \"atmosphere\": \"Soft diffused winter light, fine suspended snowflakes, gentle cold haze.\"\n  },\n  \"frames\": [\n    {\n      \"frame_id\": \"top_frame\",\n      \"description\": \"Side-profile portrait of the person in a snowy forest.\",\n      \"requirements\": {\n        \"face_visibility\": \"Side profile fully visible.\",\n        \"identity_match\": \"Perfect match to reference face.\",\n        \"expression\": \"A warm, natural smile visible from the side profile.\",\n        \"environment\": {\n          \"location\": \"Snow-covered forest\",\n          \"lighting\": \"Soft morning winter light shaping facial contours\",\n          \"elements\": [\n            \"Gently falling snow\",\n            \"Visible cold breath\",\n            \"Light winter haze\"\n          ]\n        },\n        \"wardrobe\": {\n          \"coat\": \"Dark winter coat\",\n          \"scarf\": \"Dark or neutral-toned winter scarf\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"Shallow\",\n          \"look\": \"Ultra-realistic winter cinematic look\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"middle_frame\",\n      \"description\": \"Back-turned close-up while walking through a narrow snowy forest path.\",\n      \"requirements\": {\n        \"face_visibility\": \"Face must not be visible at all; strictly back-turned.\",\n        \"identity_cues\": \"Body shape, posture, and clothing must clearly indicate the same person.\",\n        \"environment\": {\n          \"location\": \"Narrow snow-covered forest path\",\n          \"forbidden_elements\": [\"No torii gate\"],\n          \"trees\": \"Tall bare trees bending slightly, forming a natural snowy corridor\",\n          \"atmosphere\": \"Quiet, serene winter silence with falling snow\"\n        },\n        \"wardrobe\": {\n          \"coat\": \"Same dark winter coat as top frame\",\n          \"scarf\": \"Same scarf\"\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"shot_type\": \"Close-up from behind\",\n          \"depth_of_field\": \"Soft background with shallow DOF\"\n        }\n      }\n    },\n    {\n      \"frame_id\": \"bottom_frame\",\n      \"description\": \"Extreme close-up looking upward with falling winter snow.\",\n      \"requirements\": {\n        \"face_visibility\": \"Extreme close-up, fully visible face.\",\n        \"identity_match\": \"Exact match to reference face.\",\n        \"expression\": \"A gentle, warm smile while looking upward.\",\n        \"environment\": {\n          \"elements\": [\n            \"Snowflakes falling around but NOT touching the face\",\n            \"Snow in foreground and background only\",\n            \"No visible breath vapor or mouth steam\",\n            \"Soft winter haze in the ambient environment\"\n          ]\n        },\n        \"camera\": {\n          \"lens\": \"85mm\",\n          \"depth_of_field\": \"Very shallow\",\n          \"detail\": \"High realism, crisp skin texture, selective-focus snowflakes\"\n        },\n        \"lighting\": \"Soft winter light with subtle blue reflections\"\n      }\n    }\n  ],\n  \"global_constraints\": {\n    \"identity\": \"Reference face must be perfectly reproduced in all visible-face frames.\",\n    \"continuity\": \"Lighting, winter palette, lens characteristics, and atmosphere must remain consistent across all frames.\",\n    \"realism_level\": \"Ultra-realistic, film-grade winter accuracy.\"\n  }\n}\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-01-08T13:13:49.988Z",
    "sourceCreatedAt": "2026-01-08T13:13:45.635Z",
    "source": {
      "title": "Ultra-Realistic Winter Cinematography Series",
      "url": "https://prompts.chat/prompts/cmk5gxiub0001l404m59d4jpw_ultra-realistic-winter-cinematography-series",
      "author": "günebakan",
      "votes": 0
    },
    "sourceHash": "753c8f83544e25e63210173089a972153acea2eaee05047a2cb463ba1c64028b"
  }
];
