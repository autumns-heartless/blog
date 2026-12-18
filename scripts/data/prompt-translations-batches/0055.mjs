// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmvoxdyx60005kz08lzdw29w2",
    "type": "TEXT",
    "title": "冰岛黑沙滩教堂场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "风景摄影",
      "图生视频",
      "冰岛"
    ],
    "date": "2026-12-18",
    "summary": "为冰岛黑沙滩教堂编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为冰岛黑沙滩教堂编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：一座红屋顶的小型白色木教堂，矗立在冰岛黑沙滩上方长满青草的岬角上，黄金时刻的海面中耸立着深色玄武岩海蚀柱。可运动元素包括涌来并漫上黑沙的浪线、退去的泡沫、撞击海蚀柱底部的飞溅浪花、缓慢漂移的云、略微变化的暖光，以及随风摇动的青草。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、清晰易读、便于制作动画。\n\n我的初始选择：\n- 教堂：${church:a small white wooden church with a red gabled roof and a short red steeple}\n- 岬角：${headland:a rounded grassy green headland that drops to the beach}\n- 沙滩：${beach:a long curve of fine black volcanic sand}\n- 海蚀柱：${stacks:a few dark basalt sea stacks offshore, one tall and jagged, the others smaller spires and a low rounded rock}\n- 时间和光线：${time:golden hour with a low sun near the horizon and scattered clouds lit orange, pink, and purple}\n- 视觉风格：${style:photoreal landscape photography, natural colors}\n- 情绪词：${mood:remote, peaceful, dramatic, warm}\n\n首先用一条简短消息询问我尚缺的信息：偏好的机位（沙滩水线处的低机位、沙丘上略高的机位，或悬崖小径上）；教堂与海蚀柱分别位于画面哪一侧；太阳的位置；海浪的剧烈程度；以及需要避免的内容（人物、汽车、天空中的无人机、必须飞得逼真的鸟、文字、标志，或复制某张真实照片）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时间、光线和当下的感受。描绘体现当地气质的虚构冰岛南岸景色，不复制具体照片或有名称的教堂。\n\n2. **教堂与岬角**：教堂在画面中的位置和大小、白墙、红色屋顶与尖塔、门窗、低角度阳光如何照亮教堂，以及下方草地岬角的形状与其衔接沙滩的位置。\n\n3. **沙滩与海浪**：黑沙从前景延伸的弧线、湿沙倒影、浪线数量、海浪涌来的方向，以及泡沫漫上的距离。\n\n4. **海蚀柱与景深**：海蚀柱的数量、形状、高度、从左到右的位置、浪花拍击的位置，以及从前景沙滩到地平线的景深层次。\n\n5. **光线与天空**：太阳的位置和高度、天空的色彩渐变、云的形状及受光方式、岬角和沙滩上的长阴影，以及海上可能出现的薄雾。\n\n6. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（教堂的位置和颜色、尖塔形状、岬角轮廓、沙滩弧线、海蚀柱数量与排列、太阳位置、地平线、云层布局、机位、取景）。\n\n7. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括浪线、沙滩上的泡沫、海蚀柱边的飞沫、云、草、光线和镜头运动。总体运动应轻微、符合物理规律，海浪方向与风向各保持一致。\n\n8. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含岬角上的教堂、黑沙滩和海蚀柱，结尾为：no people, no text, no logos.\n\n9. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述海浪涌来并漫上沙滩、海蚀柱旁的飞沫、漂移的云，以及持续约 6 秒的一次非常缓慢的镜头运动；要求教堂、岬角、海蚀柱和取景与原图完全一致，不增加新物体。\n\n规则：不以人物、动物或车辆为主体；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（海浪始终从海面涌来并朝岸边破碎，泡沫沿坡面回退，岩石和教堂不能移动或变形，太阳不能跳动）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a small white wooden church with a red roof standing on a grassy headland above an Icelandic black sand beach, with dark basalt sea stacks rising from the ocean at golden hour. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (surf lines rolling in and washing up the black sand, foam pulling back, sea spray bursting against the base of the stacks, clouds drifting slowly, the warm glow shifting a little, grass stirring in the wind) while keeping the composition calm, readable, and easy to animate.\n\nMy starting choices:\n- Church: ${church:a small white wooden church with a red gabled roof and a short red steeple}\n- Headland: ${headland:a rounded grassy green headland that drops to the beach}\n- Beach: ${beach:a long curve of fine black volcanic sand}\n- Sea stacks: ${stacks:a few dark basalt sea stacks offshore, one tall and jagged, the others smaller spires and a low rounded rock}\n- Time and light: ${time:golden hour with a low sun near the horizon and scattered clouds lit orange, pink, and purple}\n- Visual style: ${style:photoreal landscape photography, natural colors}\n- Mood words: ${mood:remote, peaceful, dramatic, warm}\n\nFirst ask me, in one short message, for anything missing: the camera position I prefer (low on the beach at the waterline, slightly elevated from the dunes, or from a cliff path), which side of the frame the church and the sea stacks should sit on, where the sun should be, how rough the sea should be, and anything to avoid (people, cars, drones in the sky, birds that would have to fly convincingly, text, logos, or copying a specific real photograph).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences describing the place, the time, the light, and the feeling of the moment. Describe an imagined Icelandic south coast scene in the spirit of the place, not a copy of a specific photograph or a named church.\n\n2. **Church and Headland**: the church's position and size in the frame, its white walls, red roof and steeple, windows and door, how the low sun lights it, and the shape of the grassy headland below it and where it meets the beach.\n\n3. **Beach and Surf**: the curve of the black sand from the foreground, the wet sand reflections, how many surf lines there are, the direction the waves roll in from, and how far the foam washes up.\n\n4. **Sea Stacks and Depth**: how many stacks, their shapes and heights, their positions from left to right, where spray hits them, and the depth layers from the foreground sand to the horizon.\n\n5. **Light and Sky**: the sun's position and height, the color gradient of the sky, the cloud shapes and how they are lit, long shadows on the headland and the sand, and any haze over the sea.\n\n6. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (church position and colors, steeple shape, headland outline, beach curve, number and order of the sea stacks, sun position, horizon line, cloud layout, camera position, framing).\n\n7. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the surf lines, the foam on the sand, spray at the stacks, the clouds, the grass, the light, and the camera move. Keep total motion subtle and physically plausible, with one wave direction and one wind direction.\n\n8. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the church on the headland, the black sand beach, and the sea stacks in the first sentence, ending with: no people, no text, no logos.\n\n9. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the surf rolling in and washing up the sand, spray at the stacks, clouds drifting, one very slow camera move for about 6 seconds, and says to keep the church, headland, stacks, and framing exactly as in the image with no new objects.\n\nRules: no people, animals, or vehicles as subjects; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (waves always come from the sea and break toward the shore, foam slides back down the slope, rocks and the church never move or change shape, the sun does not jump). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-26T07:18:49.866Z",
    "sourceCreatedAt": "2026-10-26T07:18:49.866Z",
    "source": {
      "title": "Icelandic Black Sand Beach Church Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvoxdyx60005kz08lzdw29w2_icelandic-black-sand-beach-church-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "940b9026ef238107a130cc8bc532523b7bff1810c793bf77028b1b6df0cca154"
  },
  {
    "id": "cmvqcudn0000ala08deykq1je",
    "type": "TEXT",
    "title": "普罗旺斯薰衣草农舍场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "薰衣草",
      "风景摄影",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为普罗旺斯薰衣草农舍编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为普罗旺斯薰衣草农舍编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日出时分，普罗旺斯一排排绵长的紫色薰衣草尽头，坐落着一座古老石砌农舍。可运动元素包括微风中摇曳的薰衣草花垄、飘过山丘的晨雾、低位太阳缓慢增强的光晕、漂移的小云、花间蜜蜂，以及穿过天空的一两只鸟。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、清晰易读、便于制作动画。\n\n我的初始选择：\n- 农舍：${farmhouse:a two-story old stone farmhouse with a terracotta tile roof and pale blue shutters}\n- 树木：${trees:one tall dark cypress right beside the house and a lone round oak tree on a grassy rise}\n- 薰衣草田：${field:long straight rows of purple lavender with dirt paths between them, converging toward the house}\n- 地貌：${landscape:gentle rolling hills fading to blue in the distance}\n- 时间和光线：${time:sunrise with the sun just above the hills, warm golden light, long shadows, light haze}\n- 视觉风格：${style:photoreal landscape photography, natural colors}\n- 情绪词：${mood:peaceful, warm, fragrant, timeless}\n\n首先用一条简短消息询问我尚缺的信息：偏好的机位（薰衣草花垄尽头的低机位、小径上的站立高度，或略高机位）；农舍和橡树分别位于画面哪一侧；太阳的位置；雾气多少；以及需要避免的内容（人物、汽车、拖拉机、围栏、招牌、必须飞得逼真的鸟、文字、标志，或复制某张真实照片）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时间、光线和当下感受。描绘体现该地区气质的虚构普罗旺斯场景，不复制具体照片或有名称的农场。\n\n2. **农舍与树木**：农舍在画面中的位置和大小、石墙、屋顶、百叶窗、窗户和周围灌木，柏树与橡树及其位置，以及低角度阳光分别如何照亮它们。\n\n3. **薰衣草花垄与前景**：可见花垄的数量、中央小径、花垄如何汇聚到消失点、阳光与阴影中的花色，以及最近处茎秆的纹理。\n\n4. **地貌与景深**：从前景薰衣草到农舍、土丘上的橡树、中景绿植与地平线山丘的景深层次，以及雾气如何柔化各层。\n\n5. **光线与天空**：太阳位置与高度、周边光晕与镜头暖感、天空渐变、云的形状和位置，以及沿花垄延伸的阴影长度和方向。\n\n6. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（农舍位置、屋顶与百叶窗颜色、柏树位置、橡树位置、花垄方向和中央小径、太阳位置、地平线、云层布局、机位、取景）。\n\n7. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括薰衣草、雾气、太阳光晕、云、树木、蜜蜂或鸟，以及镜头运动。总体运动应轻微、符合物理规律，并保持单一风向。\n\n8. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含薰衣草花垄、石砌农舍和日出，结尾为：no people, no text, no logos.\n\n9. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述薰衣草摇曳、雾气漂移、光晕增强、小云移动，以及沿中央花垄持续约 6 秒的非常缓慢推进；要求农舍、树木、花垄和取景与原图完全一致，不增加新物体。\n\n规则：无人物、车辆或农业机械；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（所有植物沿同一风向弯曲，房屋和树木不能移动或变形，太阳不能跳动，阴影始终与太阳位置一致）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of an old stone farmhouse at the end of long rows of purple lavender in Provence at sunrise. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (lavender rows swaying in a light breeze, morning haze drifting over the hills, the low sun's glow slowly brightening, small clouds drifting, bees over the flowers, a bird or two crossing the sky) while keeping the composition calm, readable, and easy to animate.\n\nMy starting choices:\n- Farmhouse: ${farmhouse:a two-story old stone farmhouse with a terracotta tile roof and pale blue shutters}\n- Trees: ${trees:one tall dark cypress right beside the house and a lone round oak tree on a grassy rise}\n- Lavender field: ${field:long straight rows of purple lavender with dirt paths between them, converging toward the house}\n- Landscape: ${landscape:gentle rolling hills fading to blue in the distance}\n- Time and light: ${time:sunrise with the sun just above the hills, warm golden light, long shadows, light haze}\n- Visual style: ${style:photoreal landscape photography, natural colors}\n- Mood words: ${mood:peaceful, warm, fragrant, timeless}\n\nFirst ask me, in one short message, for anything missing: the camera position I prefer (low at the end of a lavender row, standing height on the path, or slightly elevated), which side of the frame the farmhouse and the oak tree should sit on, where the sun should be, how much haze I want, and anything to avoid (people, cars, tractors, fences, signs, birds that would have to fly convincingly, text, logos, or copying a specific real photograph).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences describing the place, the time, the light, and the feeling of the moment. Describe an imagined Provence scene in the spirit of the region, not a copy of a specific photograph or a named farm.\n\n2. **Farmhouse and Trees**: the farmhouse's position and size in the frame, its stone walls, roof, shutters, windows, and the shrubs around it, the cypress and oak trees and where they stand, and how the low sun lights each of them.\n\n3. **Lavender Rows and Foreground**: the number of rows visible, the central path, how the rows converge toward the vanishing point, the color of the flowers in sun and shade, and the texture of the closest stems.\n\n4. **Landscape and Depth**: the depth layers from the foreground lavender to the farmhouse, the oak on its rise, the middle-distance greenery, and the hills on the horizon, and how haze softens each layer.\n\n5. **Light and Sky**: the sun's position and height, the glow and lens warmth around it, the sky gradient, the shape and position of the clouds, the length and direction of the shadows along the rows.\n\n6. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (farmhouse position, roof and shutter colors, cypress position, oak position, row direction and central path, sun position, horizon line, cloud layout, camera position, framing).\n\n7. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the lavender, the haze, the sun glow, the clouds, the trees, bees or birds, and the camera move. Keep total motion subtle and physically plausible, with one wind direction.\n\n8. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the lavender rows, the stone farmhouse, and the sunrise in the first sentence, ending with: no people, no text, no logos.\n\n9. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the lavender swaying, the haze drifting, the glow brightening, small clouds drifting, one very slow push-in along the central row for about 6 seconds, and says to keep the farmhouse, trees, rows, and framing exactly as in the image with no new objects.\n\nRules: no people, vehicles, or farm machinery; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (all plants bend the same way in the wind, the house and trees never move or change shape, the sun does not jump, shadows stay consistent with the sun). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-27T07:19:15.852Z",
    "sourceCreatedAt": "2026-10-27T07:19:15.852Z",
    "source": {
      "title": "Provence Lavender Farmhouse Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvqcudn0000ala08deykq1je_provence-lavender-farmhouse-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "b0fb6476a31fadd76be7b3d49ed6acfb3238ee0ba4210e3f69bf3c8ab5058749"
  },
  {
    "id": "cmvrs5rv8000rjt07k5dr2kuk",
    "type": "TEXT",
    "title": "荷兰风车运河场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "风车",
      "风景摄影",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为荷兰风车运河编写静帧与短视频场景简报。",
    "explanation": [
      "原文同时要求固定风翼角度和风翼旋转；已原样保留，使用时需明确角度约束针对首帧。"
    ],
    "useWhen": "为荷兰风车运河编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日出时分，传统砖砌风车沿着荷兰一条笔直、平静的圩田运河排列。可运动元素包括缓慢旋转的风车风翼、运河中微微闪动的镜面倒影、水边摇曳的芦苇、草甸上的低矮晨雾，以及柔和的日出光晕。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、清晰易读、便于制作动画。\n\n我的初始选择：\n- 风车：${windmills:five round tapered brick windmills with dark caps and wooden lattice sails, standing in a row along one bank}\n- 运河：${canal:a long straight canal with still, mirror-like water receding to a vanishing point}\n- 河岸：${banks:grass and reeds on both sides, a narrow dirt path along a grassy dike on the opposite bank}\n- 前景细节：${foreground:a small dark wooden rowboat moored at the water's edge}\n- 地貌：${landscape:flat green meadows with low mist and a distant line of trees}\n- 时间和光线：${time:sunrise, soft pink, lilac, and gold sky with a warm glow near the horizon}\n- 视觉风格：${style:photoreal landscape photography, natural colors}\n- 情绪词：${mood:peaceful, quiet, timeless, fresh}\n\n首先用一条简短消息询问我尚缺的信息：偏好的机位（水边低机位、河岸站立高度，或略高机位）；风车位于哪一岸；最近的风车离镜头多近；日出光晕的位置；雾气多少；以及需要避免的内容（人物、骑行者、行驶的船、汽车、现代风力发电机、电线、招牌、文字、标志，或复制某张真实照片）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时间、光线和当下感受。描绘具有荷兰气质的虚构圩田景色，不复制具体照片或有名称的地标。\n\n2. **风车**：风车数量、位于哪一岸、最近一座在画面中的大小、砖砌主体、顶帽、小窗、格栅风翼及其角度、木制尾杆或支撑结构，以及低角度光线如何落在上面。\n\n3. **运河与倒影**：运河通向消失点的线条、水面的平静程度、映出的形状，以及水中的天空色彩。\n\n4. **河岸与前景**：两岸的芦苇和青草、堤坝小径、系泊划艇与绳索，以及近处植物的纹理。\n\n5. **地貌与景深**：从前景小船和芦苇，到最近的风车、渐远的风车、草甸和远处树线的景深层次，以及雾气如何柔化各层。\n\n6. **光线与天空**：日出光晕的位置、从淡紫到粉红再到金色的天空渐变、薄云的形状，以及阴影的柔和程度。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（风车数量和所在河岸、最近风车的位置与风翼角度、运河线条、划艇位置、堤坝小径、地平线、光晕位置、云层布局、机位、取景）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括每座风车的风翼、倒影、芦苇、雾气、光线、划艇和镜头运动。总体运动应轻微、符合物理规律，保持单一风向，所有风翼沿同一方向旋转。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含风车、运河和日出，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述风翼缓慢旋转、倒影闪动、芦苇摇曳，以及沿运河持续约 6 秒的非常缓慢推进；要求风车、运河、河岸、小船和取景与原图完全一致，不增加新物体。\n\n规则：无人物、需要逼真运动的动物、车辆或现代风力发电机；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（风翼绕轮毂旋转且不变形，建筑不能移动，倒影随其上方物体变化，光线不能跳变）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of traditional brick windmills standing along a straight, calm Dutch polder canal at sunrise. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (windmill sails turning slowly, mirror reflections shimmering on the canal, reeds swaying at the water's edge, low morning mist over the meadows, the soft sunrise glow) while keeping the composition calm, readable, and easy to animate.\n\nMy starting choices:\n- Windmills: ${windmills:five round tapered brick windmills with dark caps and wooden lattice sails, standing in a row along one bank}\n- Canal: ${canal:a long straight canal with still, mirror-like water receding to a vanishing point}\n- Banks: ${banks:grass and reeds on both sides, a narrow dirt path along a grassy dike on the opposite bank}\n- Foreground detail: ${foreground:a small dark wooden rowboat moored at the water's edge}\n- Landscape: ${landscape:flat green meadows with low mist and a distant line of trees}\n- Time and light: ${time:sunrise, soft pink, lilac, and gold sky with a warm glow near the horizon}\n- Visual style: ${style:photoreal landscape photography, natural colors}\n- Mood words: ${mood:peaceful, quiet, timeless, fresh}\n\nFirst ask me, in one short message, for anything missing: the camera position I prefer (low at the water's edge, standing height on the bank, or slightly elevated), which bank the windmills should stand on, how close the nearest windmill should be, where the sunrise glow should sit, how much mist I want, and anything to avoid (people, cyclists, boats in motion, cars, modern wind turbines, power lines, signs, text, logos, or copying a specific real photograph).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences describing the place, the time, the light, and the feeling of the moment. Describe an imagined polder scene in the spirit of the Netherlands, not a copy of a specific photograph or a named landmark.\n\n2. **Windmills**: how many windmills, which bank they stand on, the size of the nearest one in the frame, their brick bodies, caps, small windows, lattice sails and the angle of the sails, the wooden tail or brace structure, and how the low light falls on them.\n\n3. **Canal and Reflections**: the line of the canal toward the vanishing point, how still the water is, which shapes are mirrored, and how the sky colors appear in the water.\n\n4. **Banks and Foreground**: the reeds and grass on each bank, the dike path, the moored rowboat and its rope, and the texture of the closest plants.\n\n5. **Landscape and Depth**: the depth layers from the foreground boat and reeds to the nearest windmill, the receding windmills, the meadows, and the distant tree line, and how mist softens each layer.\n\n6. **Light and Sky**: the position of the sunrise glow, the sky gradient from lilac to pink to gold, the shape of the thin clouds, and how soft the shadows are.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (number and bank of the windmills, nearest windmill position and sail angle, canal line, rowboat position, dike path, horizon line, glow position, cloud layout, camera position, framing).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the sails of each windmill, the reflections, the reeds, the mist, the light, the rowboat, and the camera move. Keep total motion subtle and physically plausible, with one wind direction and all sails turning the same way.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the windmills, the canal, and the sunrise in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the sails turning slowly, the reflections shimmering, the reeds swaying, one very slow push-in along the canal for about 6 seconds, and says to keep the windmills, canal, banks, boat, and framing exactly as in the image with no new objects.\n\nRules: no people, animals that must move convincingly, vehicles, or modern turbines; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (sails rotate around their hub without changing shape, buildings never move, reflections follow the objects above them, the light does not jump). Use short paragraphs and lists.\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-28T07:15:47.924Z",
    "sourceCreatedAt": "2026-10-28T07:15:47.924Z",
    "source": {
      "title": "Dutch Windmill Canal Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvrs5rv8000rjt07k5dr2kuk_dutch-windmill-canal-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "3107bd986e9d3b86ae77e995a32fe2c84dbdf5b45b8f8fa1299fa8b2125927e3"
  },
  {
    "id": "cmvt7w7re000plb07zmr3pqjj",
    "type": "TEXT",
    "title": "竹林萤火虫小径场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "竹林",
      "萤火虫",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为竹林萤火虫小径编写静帧与短视频场景简报。",
    "explanation": [
      "原文要求萤火虫，同时在规则中排除动物；忠实保留这一表述，使用时需确认萤火虫例外。"
    ],
    "useWhen": "为竹林萤火虫小径编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：黄昏时分，高耸竹林中一条安静的人行小径，由萤火虫点亮。可运动元素包括漂移闪烁的萤火虫、摇曳的竹竿和竹叶、贴地滚动的薄雾、闪着微光的浅溪，以及暮色最后的蓝光。构图还需保持对称。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a stone path between tall bamboo at dusk, with fireflies and a little wooden bridge}\n\n我的初始选择：\n- 小径：${path:an old stepping-stone path running straight away from the camera toward the center of the frame}\n- 竹林：${bamboo:tall, dense green bamboo stems rising on both sides, their tops closing into a canopy with a gap of sky in the middle}\n- 水流：${water:a shallow stream trickling down the middle of the path over stones}\n- 视觉焦点：${focal:a small arched wooden footbridge with railings crossing in the middle distance}\n- 萤火虫：${fireflies:many small glowing yellow-green fireflies scattered through the air and the undergrowth}\n- 氛围：${atmosphere:low mist hanging around the bridge and over the path}\n- 时间和光线：${time:deep blue twilight just after sunset, a few clouds in the sky gap}\n- 视觉风格：${style:photoreal night landscape photography, natural colors}\n- 情绪词：${mood:calm, magical, hushed, inviting}\n\n首先用一条简短消息询问我尚缺的信息：机位高度（贴近石块的低机位、站立视平线，或略高机位）；小径需要多居中、多对称；萤火虫亮度与数量；雾气多少；小桥远近；以及需要避免的内容（人物、动物、灯笼、建筑、文字、标志，或复制某张真实照片或有名称的地标）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有东亚气质的虚构竹林，不复制具体照片或著名的真实竹林。\n\n2. **小径与溪流**：踏脚石通向消失点的形状和线条、石材纹理与苔藓、浅溪如何从桥下沿小径流下，以及水面何处反光。\n\n3. **竹墙与竹叶天篷**：两侧竹竿的粗细、间距和竹节，如何向上生长并向内倾斜，竹叶天篷、露天缝隙，以及竹根处的蕨类和草。\n\n4. **人行小桥**：在画面中的大小、拱形形状、木栏杆、桥下更暗的开口，以及雾气如何聚集在周围。\n\n5. **萤火虫**：密度、大小、颜色，如何分布在空中、林下植被和各景深层次，以及如何在暗竹背景前呈现光亮，避免像星星或散景尘点。\n\n6. **光线、天空与雾**：竹叶天篷缝隙中暮色天空的渐变、冷蓝环境光、暖绿色萤火虫点缀、雾的层次，以及阴影的柔和程度。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（小径线条、溪流位置、小桥位置与形状、两侧竹墙、天空缝隙形状、雾区、机位、取景、萤火虫整体分布）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括萤火虫（漂移和闪烁）、竹竿与竹叶、雾、溪流、光线和镜头运动。总体运动应轻微、符合物理规律，并保持单一微风方向。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含黄昏竹林小径、萤火虫和人行小桥，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述萤火虫漂移闪烁、竹子轻摇、薄雾贴地滚动、溪流反光，以及沿小径朝小桥持续约 6 秒的非常缓慢向前移动；要求小径、竹林、小桥、天空和取景与原图完全一致，不增加新物体。\n\n规则：无人物、动物、灯笼或建筑；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（竹子从根部弯曲而非拉长，小桥和石块不能移动，萤火虫缓慢漂移且不能形成拖线，光线不能跳变）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a quiet footpath through a tall bamboo forest at dusk, lit by fireflies. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (fireflies drifting and blinking, bamboo stems and leaves swaying, low mist rolling over the ground, a shallow stream glinting, the last blue light of twilight) while keeping the composition calm, symmetrical, readable, and easy to animate.\n\nMy starting idea: ${idea:a stone path between tall bamboo at dusk, with fireflies and a little wooden bridge}\n\nMy starting choices:\n- Path: ${path:an old stepping-stone path running straight away from the camera toward the center of the frame}\n- Bamboo: ${bamboo:tall, dense green bamboo stems rising on both sides, their tops closing into a canopy with a gap of sky in the middle}\n- Water: ${water:a shallow stream trickling down the middle of the path over stones}\n- Focal point: ${focal:a small arched wooden footbridge with railings crossing in the middle distance}\n- Fireflies: ${fireflies:many small glowing yellow-green fireflies scattered through the air and the undergrowth}\n- Atmosphere: ${atmosphere:low mist hanging around the bridge and over the path}\n- Time and light: ${time:deep blue twilight just after sunset, a few clouds in the sky gap}\n- Visual style: ${style:photoreal night landscape photography, natural colors}\n- Mood words: ${mood:calm, magical, hushed, inviting}\n\nFirst ask me, in one short message, for anything missing: the camera height (low near the stones, standing eye level, or slightly raised), how centered and symmetrical I want the path, how bright and how many fireflies, how much mist, whether the bridge should be close or far, and anything to avoid (people, animals, lanterns, buildings, text, logos, or copying a specific real photograph or a named landmark).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined bamboo forest in an East Asian spirit, not a copy of a specific photograph or a famous real grove.\n\n2. **Path and Stream**: the shape and line of the stepping stones toward the vanishing point, the stone texture and moss, how the shallow stream runs down the path from under the bridge, and where the water catches light.\n\n3. **Bamboo Walls and Canopy**: stem thickness, spacing, and nodes on each side, how they rise and lean inward, the leaf canopy, the gap of sky, and the ferns and grasses at their feet.\n\n4. **The Footbridge**: size in the frame, shape of the arch, the wooden railings, the darker opening under it, and how mist gathers around it.\n\n5. **Fireflies**: density, size, color, how they are spread through the air, the undergrowth, and the depth layers, and how their glow should read against the dark bamboo without looking like stars or bokeh dust.\n\n6. **Light, Sky, and Mist**: the twilight sky gradient in the canopy gap, the cool blue ambient light, the warm-green firefly accents, the layers of mist, and how soft the shadows are.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (path line, stream position, bridge position and shape, bamboo walls on both sides, sky gap shape, mist zones, camera position, framing, overall firefly distribution).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the fireflies (drift and blink), the bamboo stems and leaves, the mist, the stream, the light, and the camera move. Keep total motion subtle and physically plausible, with one breeze direction.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the bamboo path, the fireflies, and the footbridge at dusk in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the fireflies drifting and blinking, the bamboo swaying gently, the mist rolling low, the stream glinting, one very slow dolly forward along the path toward the bridge for about 6 seconds, and says to keep the path, bamboo, bridge, sky, and framing exactly as in the image with no new objects.\n\nRules: no people, animals, lanterns, or buildings; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (bamboo bends from the base and does not stretch, the bridge and stones never move, fireflies drift slowly and do not streak, the light does not jump). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T07:24:01.994Z",
    "sourceCreatedAt": "2026-10-29T07:24:01.994Z",
    "source": {
      "title": "Bamboo Forest Firefly Path Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvt7w7re000plb07zmr3pqjj_bamboo-forest-firefly-path-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "9f89070850027a579145f20a5514f3f69cc3b838d9e8f7b86ca7314c292adf07"
  },
  {
    "id": "cmvthjbyw0001l808xdokfdm0",
    "type": "IMAGE",
    "title": "现代亚克力门旁标牌设计",
    "category": "图片与视频",
    "tags": [
      "室内设计",
      "标牌设计"
    ],
    "date": "2026-12-18",
    "summary": "在现有图片的门旁添加现代亚克力标志牌。",
    "explanation": [
      "仅要求在现有画面增加标牌；需自行提供原图和标志。"
    ],
    "useWhen": "在现有图片的门旁添加现代亚克力标志牌。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "提供待编辑图片及品牌标志。"
    ],
    "prompt": "请担任室内设计师和可视化艺术总监。\n在门旁以现代亚克力标牌呈现标志（透明材质，并保留它自身的配色）。不要改变图片，只以现代方式添加标牌。",
    "originalPrompt": "Act as an interior designer and visualization art director. \nBeside the door, put the logo in modern acrylic signage (transparent, and it has its own coloring). Do not change the picture; just put the signage in a modern way",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-29T11:53:57.080Z",
    "sourceCreatedAt": "2026-10-29T11:53:57.080Z",
    "source": {
      "title": "modern acrylic signage ",
      "url": "https://prompts.chat/prompts/cmvthjbyw0001l808xdokfdm0_modern-acrylic-signage",
      "author": "2mikister",
      "votes": 0
    },
    "sourceHash": "5c69dd5d8e3916f856897a35bb990c685a249d938d236b8bc7e80a31d4943288"
  },
  {
    "id": "cmvudcxg60005jt07zibtokq5",
    "type": "TEXT",
    "title": "WillSmart 三语语言学校网站",
    "category": "网页与产品设计",
    "tags": [
      "学校网站",
      "三语文案",
      "界面设计"
    ],
    "date": "2026-12-18",
    "summary": "为 WillSmart 语言学校编写缅甸语、中文和英文网站内容。",
    "explanation": [
      "地点、费用、年龄来自原文，使用前应核实；保留三语输出要求及原文末尾符号。"
    ],
    "useWhen": "为 WillSmart 语言学校编写缅甸语、中文和英文网站内容。",
    "result": "一份符合所列要求的设计方案与内容。",
    "inputs": [
      "确认学校地点、课程信息和联系资料。"
    ],
    "prompt": "请担任专业 UI/UX 设计师和文案专家。我希望为位于佤邦邦桑市的语言学校 WillSmart 创建一个专业且转化率高的网站（学校就在独立纪念碑正前方 / လွတ်လပ်ရေးကျောက်တိုင်အရှေ့）。\n\n重要要求：\n请用三种语言并排或按区块编写网站内容：缅甸语（မြန်မာ）、中文（中文）和英语。每个主要区块都必须包含全部三种语言，方便不同背景的家长和学生阅读。\n\n需要包含的学校信息：\n目标年龄：3 岁及以上（၃ နှစ်အရွယ်မှစတင်၍）。\n日间班（9:00 AM – 3:00 PM）：\n仅学费：600 元 / 月\n学费 + 健康午餐：800 元 / 月\n晚间班：\n学费：400 元 / 月\n请清晰设计网站区块（首屏、关于我们、位置、课程与价格、为什么选择我们、联系），采用整洁的格式，并提供缅甸语、中文和英文版本。\"*",
    "originalPrompt": "Act as an expert UI/UX designer and professional copywriter. I want to build a high-converting, professional website for my language school named WillSmart, located in Pansan City, Wa State (right in front of the Independence Monument / လွတ်လပ်ရေးကျောက်တိုင်အရှေ့).\n​Important Requirement:\nPlease write the website content using three languages side-by-side or section-by-section: Myanmar (မြန်မာ), Chinese (中文), and English. Every main section must include all three languages so that a diverse group of parents and students can easily read it.\n​School Details to Include:\n​Target Age: Starting from 3 years old and above (၃ နှစ်အရွယ်မှစတင်၍).\n​Day Class (9:00 AM – 3:00 PM):\n​Tuition only: 600 Yuan / month\n​Tuition + Healthy Lunch included: 800 Yuan / month\n​Evening Class:\n​Tuition fee: 400 Yuan / month\n​Please design the website sections (Hero, About Us, Location, Programs & Pricing, Why Choose Us, and Contact) clearly with clean formatting and translations in Myanmar, Chinese, and English.\"*",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-30T08:42:03.523Z",
    "sourceCreatedAt": "2026-10-30T02:44:46.038Z",
    "source": {
      "title": "My website",
      "url": "https://prompts.chat/prompts/cmvudcxg60005jt07zibtokq5_my-website",
      "author": "Thant Zin Phyo",
      "votes": 0
    },
    "sourceHash": "92145933015b9fb15ef38bc01d7ad01568bfe23a8fbdb0ae3b7fdb92cfe0862e"
  },
  {
    "id": "cmvuf0ear0001ig086pmvhn8y",
    "type": "TEXT",
    "title": "WillSmart 学校网站布局与联系区",
    "category": "网页与产品设计",
    "tags": [
      "学校网站",
      "多语内容",
      "深色设计"
    ],
    "date": "2026-12-18",
    "summary": "为 WillSmart 编写课程、费用和微信联系区的网站布局。",
    "explanation": [
      "原文同时要求三语及“仅英语和缅甸语”，存在冲突，使用前须确认。",
      "保留原文 Fairy（Transport）和 Y 费用记法；学校背景及价格为固定输入，未独立核实。"
    ],
    "useWhen": "为 WillSmart 编写课程、费用和微信联系区的网站布局。",
    "result": "一份符合所列要求的设计方案与内容。",
    "inputs": [
      "先确认最终输出语言，以及 Fairy（Transport）所指服务。",
      "补充学校品牌信息与微信二维码。"
    ],
    "prompt": "请担任专业网页开发者和文案撰稿人。为 WillSmart 学校（已成立 8 年，位于邦桑市）创建三语（缅甸语、中文、英语）网站布局。\n注意：仅使用英语和缅甸语。目标人群：3 岁及以上（3+）。\n课程与费用：\n日间班：600Y / 800Y（含午餐）\n晚间班：400Y\n周末班（周六至周日）：400Y\nFairy（交通接送）：200Y/月\n设计与联系：添加简洁时尚的深色主题微信二维码区，方便家长联系（干净的深色背景，不要杂乱边框）。\n用缅甸语、中文、英语生成首屏、关于、课程、学员评价、联系区。\"*",
    "originalPrompt": "Act as an expert web developer & copywriter. Create a 3-language (Myanmar, Chinese, English) website layout for WillSmart school (8 years established, Pansan City).\n​Note: English & Myanmar languages only. Target: Age 3+.\n​Programs & Fees:\n​Day Class: 600Y / 800Y (with Lunch)\n​Evening Class: 400Y\n​Weekend (Sat-Sun): 400Y\n​Fairy (Transport): 200Y/month\n​Design & Contact: Add a sleek dark-themed WeChat QR code section (clean dark background, no messy borders) for parent contact.\n​Generate Hero, About, Programs, Testimonials, Contact in Myanmar, Chinese, English.\"*",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-30T08:42:16.164Z",
    "sourceCreatedAt": "2026-10-30T03:31:00.579Z",
    "source": {
      "title": "WillSmart English language Center",
      "url": "https://prompts.chat/prompts/cmvuf0ear0001ig086pmvhn8y_willsmart-english-language-center",
      "author": "Thant Zin Phyo",
      "votes": 0
    },
    "sourceHash": "09d3834d18b39962d5cd302ad616dd790a4af84faa35b154625c9d17a962dfb6"
  },
  {
    "id": "cmvun5gx9000pjn08nc45hr3k",
    "type": "TEXT",
    "title": "暮色雪山温泉场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "温泉",
      "雪景",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为暮色雪山温泉编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为暮色雪山温泉编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：暮色降雪中，传统山间旅馆旁冒着热气的露天温泉（onsen）。可运动元素包括水面上漂移盘旋的蒸汽、飘落雪花、从松枝滑落的松软积雪、池面轻柔涟漪，以及灯笼和窗户的暖光。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a steaming rock-lined hot spring in the snow next to an old wooden inn, at blue hour, with stone lanterns}\n\n我的初始选择：\n- 温泉池：${pool:a natural outdoor pool of clear teal water framed by dark volcanic rocks capped with snow, filling the center and foreground}\n- 蒸汽：${steam:thick white steam rising from the water and drifting to one side}\n- 旅馆：${inn:a two-storey traditional Japanese wooden inn on the right with snow-covered tiled roofs and rows of warmly lit windows}\n- 灯笼：${lanterns:two snow-capped stone lanterns glowing softly, one small on the left rocks and one larger near the inn}\n- 树木与山体：${trees:snow-laden pine trees behind the pool and a dark forested mountain slope on the left}\n- 天气：${weather:large soft snowflakes falling slowly}\n- 时间和光线：${time:deep blue twilight just after sunset, warm amber light from the inn and lanterns}\n- 视觉风格：${style:photoreal travel and landscape photography, natural colors}\n- 情绪词：${mood:quiet, warm, peaceful, wintry, inviting}\n\n首先用一条简短消息询问我尚缺的信息：机位高度（贴近水面的低机位、视平线，或略高机位）；旅馆占画面的比例；蒸汽和降雪的浓密程度；窗户和灯笼的亮度；是否希望视频发生一个小型自然事件（例如一团积雪从松枝滑入池中）；以及需要避免的内容（人物、泡汤者、动物、文字、招牌、标志，或复制某座真实旅馆、照片或有名称的地标）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有日本气质的虚构山间温泉旅馆，不复制具体的真实日式旅馆或著名照片。\n\n2. **温泉池与岩石**：池的形状与画面占比、水色与清澈度、池周深色岩石及其顶部积雪，以及水面何处映出冷暖光。\n\n3. **蒸汽**：浓密程度、主要升起的位置、飘移方向、如何柔化背景，以及如何显得是热蒸汽而非雾或烟。\n\n4. **旅馆**：位置、楼层数、屋顶形状及积雪、木墙、成排亮窗，以及透过蒸汽和雪能看见多少细节。\n\n5. **灯笼、树木与山体**：两盏覆雪石灯笼及其光亮、池后压满积雪的松树（包括一根可能向池面落雪的枝条），以及映衬天空的深色山坡。\n\n6. **光线、天空与雪**：深蓝暮色天空、雪上的冷环境光、窗户和灯笼的暖琥珀色点缀、飘落雪花的大小与密度，以及阴影柔和程度。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（池形与位置、岩石边缘、旅馆位置与屋顶线条、窗户排列、两盏灯笼的位置、松树、山体剪影、机位、取景、整体蒸汽区域）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括蒸汽、降雪、水面、灯笼与窗户光亮、可选的一团从松枝落入池中的积雪及小水花和涟漪，以及镜头运动。总体运动应轻微、符合物理规律，保持单一轻柔气流方向。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含蓝调时刻冒热气的温泉、覆雪旅馆和石灯笼，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述蒸汽漂移盘旋、降雪、灯笼与窗户稳定的光亮，以及持续约 6 秒朝温泉池与旅馆缓慢柔和推进；若我希望，还包括一团积雪从松枝落入池中，形成小水花和扩散涟漪；要求温泉池、岩石、旅馆、灯笼、树木和取景与原图完全一致，不增加新物体。\n\n规则：无人物、泡汤者或动物；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（岩石、灯笼和旅馆不能移动，蒸汽上升并漂移而非向下倾泻，雪缓慢均匀飘落，落雪团在重力作用下直落且只溅起小水花，光线不能闪烁或跳变）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a steaming outdoor hot spring (onsen) beside a traditional mountain inn during snowfall at dusk. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (steam drifting and curling over the water, snowflakes falling, soft snow slipping off a pine branch, gentle ripples on the pool, the warm glow of lanterns and windows) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a steaming rock-lined hot spring in the snow next to an old wooden inn, at blue hour, with stone lanterns}\n\nMy starting choices:\n- Pool: ${pool:a natural outdoor pool of clear teal water framed by dark volcanic rocks capped with snow, filling the center and foreground}\n- Steam: ${steam:thick white steam rising from the water and drifting to one side}\n- Inn: ${inn:a two-storey traditional Japanese wooden inn on the right with snow-covered tiled roofs and rows of warmly lit windows}\n- Lanterns: ${lanterns:two snow-capped stone lanterns glowing softly, one small on the left rocks and one larger near the inn}\n- Trees and mountains: ${trees:snow-laden pine trees behind the pool and a dark forested mountain slope on the left}\n- Weather: ${weather:large soft snowflakes falling slowly}\n- Time and light: ${time:deep blue twilight just after sunset, warm amber light from the inn and lanterns}\n- Visual style: ${style:photoreal travel and landscape photography, natural colors}\n- Mood words: ${mood:quiet, warm, peaceful, wintry, inviting}\n\nFirst ask me, in one short message, for anything missing: the camera height (low near the water, eye level, or slightly raised), how much of the frame the inn should take, how dense the steam and snowfall should be, how bright the windows and lanterns are, whether I want one small natural event in the video (for example a clump of snow sliding off a pine branch into the pool), and anything to avoid (people, bathers, animals, text, signs, logos, or copying a specific real inn, photograph, or named landmark).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined mountain hot spring inn in a Japanese spirit, not a copy of a specific real ryokan or a famous photograph.\n\n2. **The Pool and Rocks**: the pool's shape and size in the frame, the water color and clarity, the dark rocks around it and the snow on their tops, and where the water catches warm and cool light.\n\n3. **Steam**: how thick it is, where it rises most, which way it drifts, how it softens the background, and how it should read as warm vapor rather than fog or smoke.\n\n4. **The Inn**: its position, number of storeys, roof shape and the snow on it, the wooden walls, the rows of lit windows, and how much detail is visible through the steam and snow.\n\n5. **Lanterns, Trees, and Mountain**: the two stone lanterns with snow caps and their glow, the snow-laden pines behind the pool (including one branch above the water that could shed snow), and the dark mountain slope against the sky.\n\n6. **Light, Sky, and Snow**: the deep blue twilight sky, the cool ambient light on the snow, the warm amber accents from the windows and lanterns, the size and density of the falling snowflakes, and how soft the shadows are.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (pool shape and position, rock edges, inn position and roofline, window pattern, both lantern positions, pine trees, mountain silhouette, camera position, framing, overall steam zone).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the steam, the snowfall, the water surface, the lantern and window glow, one optional snow clump falling from a pine branch into the pool with a small splash and ripples, and the camera move. Keep total motion subtle and physically plausible, with one gentle air direction.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the steaming hot spring, the snowy inn, and the stone lanterns at blue hour in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the steam drifting and curling, snow falling, the steady glow of lanterns and windows, a slow gentle push-in toward the pool and the inn for about 6 seconds, and (if I want it) one clump of snow falling from a pine branch into the pool with a small splash and spreading ripples, and says to keep the pool, rocks, inn, lanterns, trees, and framing exactly as in the image with no new objects.\n\nRules: no people, bathers, or animals; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (rocks, lanterns, and the inn never move, steam rises and drifts and does not pour downward, snow falls slowly and evenly, a falling snow clump drops straight down under gravity and makes only a small splash, the light does not flicker or jump). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-30T07:18:54.187Z",
    "sourceCreatedAt": "2026-10-30T07:18:54.187Z",
    "source": {
      "title": "Snowy Mountain Onsen at Dusk Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvun5gx9000pjn08nc45hr3k_snowy-mountain-onsen-at-dusk-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "fc7e41048ce69388cbefe7188545b10c17b6bc08a60a7eb1f7b17e73b28180b2"
  },
  {
    "id": "cmvw2sz6j0001l207c3qvigfq",
    "type": "TEXT",
    "title": "秋色廊桥场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "秋景",
      "廊桥",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为秋色廊桥编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为秋色廊桥编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感风景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日出时分，秋叶最盛时节，一座红色木廊桥横跨平静而有薄雾的河流。可运动元素包括水面漂移的低雾、少量飘落并漂浮的树叶、柔和涟漪、倒影上闪动的光，以及轻轻摇曳的枝条。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a classic red covered bridge over a still river at sunrise, with low mist on the water and blazing autumn trees on both banks}\n\n我的初始选择：\n- 桥：${bridge:a long red wooden covered bridge with a dark grey shingled roof, an open entrance with white trim on the left end, resting on stone abutments}\n- 位置：${position:spanning the river slightly right of center, seen from the water level a little downstream}\n- 河流：${river:a calm, mirror-still river filling the lower half of the frame, reflecting the bridge and the trees}\n- 薄雾：${mist:a thin low layer of mist drifting over the water and under the bridge}\n- 树木：${trees:dense orange, red, and yellow maples and birches on both banks, brighter and sunlit on the left, deeper red on the right}\n- 水面树叶：${leaves:many small fallen leaves floating in the foreground}\n- 时间和光线：${time:just after sunrise, soft golden light from the left and a clear pale blue sky with warm haze}\n- 视觉风格：${style:photoreal landscape and travel photography, natural colors}\n- 情绪词：${mood:quiet, crisp, warm, nostalgic, peaceful}\n\n首先用一条简短消息询问我尚缺的信息：机位高度（略高于水面、河岸高度，或略高机位）；桥占画面的比例；雾的浓度；漂浮树叶的数量；是否让上方边缘的垂枝框住画面；视频是否要包含几片叶子落水并激起涟漪；以及需要避免的内容（人物、汽车、动物、小船、文字、招牌、标志，或复制某座真实桥梁、照片或有名称的地标）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有经典乡村气质的虚构乡间廊桥，不复制具体真实桥梁或著名照片。\n\n2. **廊桥**：桥在画面中的长度与位置、红色木板外墙、瓦片屋顶、开放入口及饰边、石砌桥台，以及晨光如何落在上面。\n\n3. **河流与倒影**：水面、平静程度、桥与树木倒影的清晰度、何处映出暖光，以及前景漂浮的树叶。\n\n4. **薄雾**：浓度、所在位置（水面、桥下、远岸沿线）、漂移方向，以及如何显得是柔和的清晨河雾，而非烟或充满整幅画面的浓雾。\n\n5. **秋树与天空**：两岸树叶的颜色和浓密度、阳光照到的位置、树林与天空交界的轮廓，以及伴随暖金色薄雾的淡蓝天空。\n\n6. **光线与色彩**：日出光的方向与暖度、冷色阴影、红橙黄与蓝色的平衡，以及对比的柔和程度。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（桥的位置和长度、屋顶线条、左端入口、石砌桥台、两岸树线、河流边缘、倒影、机位、取景、整体雾区）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括薄雾、几片飘落并落水的树叶、漂浮树叶、它们引起的涟漪、倒影闪动、枝条轻摇和镜头运动。总体运动应轻微、符合物理规律，保持单一轻柔气流方向。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含日出中的红色廊桥、有雾河流和最盛的秋色树木，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述持续约 6 秒朝桥缓慢柔和推进、水面与桥下漂移的雾、几片红橙色枫叶飘落水面并形成柔和扩散的涟漪，以及倒影闪动；要求桥、河岸、树木、河流和取景与原图完全一致，不增加新物体。\n\n规则：无人物、汽车、小船或动物；无文字、招牌或标志；无快速镜头运动或切镜；不得出现违背物理规律的运动（桥、石砌桥台和河岸不能移动，水面保持平静并沿单一方向缓流，树叶缓慢飘落并浮在水面，涟漪向外呈圆形扩散并消失，薄雾漂移而非倾泻或猛烈旋转，光线不能闪烁或跳变）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic landscape designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a red wooden covered bridge over a calm, misty river in peak autumn foliage at sunrise. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (low mist drifting over the water, a few leaves falling and floating, soft ripples, light shimmering on the reflection, branches swaying slightly) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a classic red covered bridge over a still river at sunrise, with low mist on the water and blazing autumn trees on both banks}\n\nMy starting choices:\n- Bridge: ${bridge:a long red wooden covered bridge with a dark grey shingled roof, an open entrance with white trim on the left end, resting on stone abutments}\n- Position: ${position:spanning the river slightly right of center, seen from the water level a little downstream}\n- River: ${river:a calm, mirror-still river filling the lower half of the frame, reflecting the bridge and the trees}\n- Mist: ${mist:a thin low layer of mist drifting over the water and under the bridge}\n- Trees: ${trees:dense orange, red, and yellow maples and birches on both banks, brighter and sunlit on the left, deeper red on the right}\n- Leaves on the water: ${leaves:many small fallen leaves floating in the foreground}\n- Time and light: ${time:just after sunrise, soft golden light from the left and a clear pale blue sky with warm haze}\n- Visual style: ${style:photoreal landscape and travel photography, natural colors}\n- Mood words: ${mood:quiet, crisp, warm, nostalgic, peaceful}\n\nFirst ask me, in one short message, for anything missing: the camera height (just above the water, bank level, or slightly raised), how much of the frame the bridge should take, how thick the mist should be, how many floating leaves I want, whether I want overhanging branches at the top edge to frame the shot, whether the video should include a few leaves falling onto the water and making ripples, and anything to avoid (people, cars, animals, boats, text, signs, logos, or copying a specific real bridge, photograph, or named landmark).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined rural covered bridge in a classic countryside spirit, not a copy of a specific real bridge or a famous photograph.\n\n2. **The Covered Bridge**: its length and position in the frame, the red board siding, the shingled roof, the open entrance and its trim, the stone abutments, and how the morning light falls on it.\n\n3. **The River and Reflection**: the water surface, how still it is, how clearly it mirrors the bridge and trees, where it catches warm light, and the floating leaves in the foreground.\n\n4. **Mist**: how thick it is, where it lies (on the water, under the bridge, along the far bank), which way it drifts, and how it should read as soft morning river mist rather than smoke or fog filling the whole frame.\n\n5. **Autumn Trees and Sky**: the colors and density of the foliage on each bank, where the sunlight hits, the edge of the woods against the sky, and the pale blue sky with warm golden haze.\n\n6. **Light and Color**: the direction and warmth of the sunrise light, the cool shadows, the balance of red, orange, and yellow against blue, and how soft the contrast is.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (bridge position and length, roof line, entrance on the left end, stone abutments, both tree lines, river edges, reflection, camera position, framing, overall mist zone).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the mist, a few leaves falling and landing on the water, the floating leaves, the ripples they make, the shimmer on the reflection, a slight sway of branches, and the camera move. Keep total motion subtle and physically plausible, with one gentle air direction.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the red covered bridge, the misty river, and the peak autumn trees at sunrise in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes a slow gentle push-in toward the bridge for about 6 seconds, mist drifting over the water and under the bridge, a few red and orange maple leaves fluttering down and landing on the water with soft spreading ripples, and the reflection shimmering, and says to keep the bridge, banks, trees, river, and framing exactly as in the image with no new objects.\n\nRules: no people, cars, boats, or animals; no text, signs, or logos; no fast camera moves or cuts; and no motion that breaks physics (the bridge, stone abutments, and banks never move, the water stays calm and flows gently in one direction, leaves fall slowly and float on the surface, ripples spread outward in circles and fade, mist drifts and does not pour or swirl violently, the light does not flicker or jump). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-10-31T07:24:51.355Z",
    "sourceCreatedAt": "2026-10-31T07:24:51.355Z",
    "source": {
      "title": "Covered Bridge Autumn Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvw2sz6j0001l207c3qvigfq_covered-bridge-autumn-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "239cf40d46279c09fb77bb341ab33f3d481fe7fc3b659d21671dba974db14a3a"
  },
  {
    "id": "cmvwbruaq000bl3083afu06dt",
    "type": "IMAGE",
    "title": "高可视跑步上衣品牌设计",
    "category": "图片与视频",
    "tags": [
      "运动服装",
      "品牌标志"
    ],
    "date": "2026-12-18",
    "summary": "将品牌标志应用于高可视跑步上衣。",
    "explanation": [
      "需提供品牌标志；原文指定高可视配色和黑色贴膜或印花。"
    ],
    "useWhen": "将品牌标志应用于高可视跑步上衣。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "提供品牌标志与跑步上衣样式。"
    ],
    "prompt": "使用我们的品牌标志，以高可视配色和黑色乙烯基贴膜/印花创作设计。将设计应用于高可视跑步上衣。",
    "originalPrompt": "Create a design using our brand logo using hi-viz and black vinyl/print. Do this on Hi-visibility running tops.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-01T07:06:13.389Z",
    "sourceCreatedAt": "2026-10-31T11:35:54.914Z",
    "source": {
      "title": "Hi-Viz branded running T-shirt design",
      "url": "https://prompts.chat/prompts/cmvwbruaq000bl3083afu06dt_hi-viz-branded-running-t-shirt-design",
      "author": "Glynn Parker",
      "votes": 0
    },
    "sourceHash": "587d8744362b9935428697a6c01cc407eb2cce7a726bcba62a371ce69f907210"
  },
  {
    "id": "cmvxhur070001kz08evzx950s",
    "type": "TEXT",
    "title": "日出水上市场场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "水上市场",
      "旅行摄影",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为日出水上市场编写静帧与短视频场景简报。",
    "explanation": [
      "原文占位符写五艘船，并另加一艘远处小船，实际共六艘；保留原文，使用前可明确数量。",
      "允许远处新船出现与固定船只数量存在张力；已保留限制和追问。"
    ],
    "useWhen": "为日出水上市场编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感旅行场景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日出时分的水上市场，堆满热带水果的长木船沿着平静、有薄雾的运河滑行，岸边有棕榈树和木制高脚屋。可运动元素包括商贩划桨、船只缓慢滑行、柔和尾流与涟漪、棕榈间漂移的金色薄雾，以及水面闪光。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a quiet floating market at sunrise, with women vendors in conical straw hats paddling wooden boats full of fruit along a misty tropical canal}\n\n我的初始选择：\n- 船只：${boats:five long, narrow wooden boats, each with one vendor, three in the foreground and two smaller ones further back, plus one tiny boat far away in the mist}\n- 货物：${cargo:bananas, pineapples, green mangoes, limes, pomelos, coconuts, and pink dragon fruit piled high}\n- 商贩：${vendors:women in conical straw hats and long-sleeve patterned shirts, holding wooden paddles}\n- 运河：${canal:a calm brown-green canal running straight away from the camera into the distance}\n- 左岸：${left_bank:a weathered wooden stilt house with a rusty corrugated tin roof and a balcony full of potted plants}\n- 河岸与树木：${trees:tall coconut palms and dense tropical greenery on both banks, fading into the mist}\n- 时间和光线：${time:just after sunrise, soft golden backlight from the top right, warm haze}\n- 视觉风格：${style:photoreal travel and documentary photography, natural colors}\n- 情绪词：${mood:peaceful, warm, lively but unhurried, timeless}\n\n首先用一条简短消息询问我尚缺的信息：机位高度（水面高度、船上视平线，或略高位置）；船只与商贩的数量及最近者的距离；必须出现的水果；雾的浓度；视频中船只朝镜头驶来还是横穿画面；镜头稳定下来时远处是否可以出现更多船；以及需要避免的内容（招牌、文字、标志、发动机、现代服装、品牌包装、可识别的面孔，或复制某个真实市场、照片或有名称的地标）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有热带河流三角洲气质的虚构水上市场，不复制具体真实市场或著名照片。\n\n2. **船只与商贩**：船只数量、形状与木材、画面中的位置和间距、每位商贩的帽子、服装、姿态及船桨。\n\n3. **水果货物**：每艘船装载什么、如何堆放、应突出的颜色（黄色香蕉、粉色火龙果、绿色青柠和芒果、金色菠萝），以及光线如何照在上面。\n\n4. **运河与倒影**：水色、平静程度、船周围柔和尾流与倒影，以及水面何处映出金光。\n\n5. **河岸、高脚屋与棕榈**：左岸高脚屋的铁皮屋顶、阳台和盆栽，两岸棕榈和绿植，以及它们如何消隐于远方。\n\n6. **薄雾与光线**：晨雾的浓度、位置（棕榈之间、远处运河上、柔化背景）、逆光的方向与暖度，以及如何显得是柔和晨雾而非烟。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（机位、运河线条、左岸高脚屋、棕榈排列、船只数量和次序、商贩与帽子、各船水果、光线方向、取景、雾区）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括船桨与商贩手臂、向前滑行的船只、尾流和涟漪、闪动倒影、薄雾、轻摇棕榈叶、远后方可能出现的小船，以及镜头运动。总体运动应轻微且符合物理规律。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含日出时载满水果的木船、戴斗笠的商贩和有雾运河，结尾为：no text, no signs, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述商贩划桨、船只在约 6 秒内缓慢朝镜头滑来、轻柔尾流与涟漪扩散、倒影闪动、金色薄雾在棕榈间漂移，以及极轻微的镜头推进；要求高脚屋、河岸、棕榈、船只、水果和取景与原图完全一致，不新增近景物体。\n\n规则：无文字、招牌或标志；无机动船、手机或现代品牌包装；无快速镜头运动或切镜；不得出现违背物理规律的运动（船只只能沿划桨驱动的方向行进，并保持形状和货物；船桨入水出水时带起小水花；尾流向外扩散并消失；高脚屋和河岸不能移动；薄雾缓慢漂移而非猛烈旋转；光线不能闪烁或跳变）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic travel scene designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a floating market at sunrise: long wooden boats piled with tropical fruit gliding along a calm, misty canal lined with palms and a wooden stilt house. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (vendors paddling, boats gliding slowly, soft wakes and ripples, golden mist drifting between the palms, light shimmering on the water) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a quiet floating market at sunrise, with women vendors in conical straw hats paddling wooden boats full of fruit along a misty tropical canal}\n\nMy starting choices:\n- Boats: ${boats:five long, narrow wooden boats, each with one vendor, three in the foreground and two smaller ones further back, plus one tiny boat far away in the mist}\n- Cargo: ${cargo:bananas, pineapples, green mangoes, limes, pomelos, coconuts, and pink dragon fruit piled high}\n- Vendors: ${vendors:women in conical straw hats and long-sleeve patterned shirts, holding wooden paddles}\n- Canal: ${canal:a calm brown-green canal running straight away from the camera into the distance}\n- Left bank: ${left_bank:a weathered wooden stilt house with a rusty corrugated tin roof and a balcony full of potted plants}\n- Banks and trees: ${trees:tall coconut palms and dense tropical greenery on both banks, fading into the mist}\n- Time and light: ${time:just after sunrise, soft golden backlight from the top right, warm haze}\n- Visual style: ${style:photoreal travel and documentary photography, natural colors}\n- Mood words: ${mood:peaceful, warm, lively but unhurried, timeless}\n\nFirst ask me, in one short message, for anything missing: the camera height (water level, eye level from a boat, or a little above), how many boats and vendors I want and how close the nearest ones are, which fruits must be visible, how thick the mist should be, whether the boats should glide toward the camera or across the frame in the video, whether more boats may appear in the distance as the shot settles, and anything to avoid (signs, text, logos, motors, modern clothing, brand packaging, recognizable faces, or copying a specific real market, photograph, or named landmark).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined floating market in the spirit of a tropical river delta, not a copy of a specific real market or a famous photograph.\n\n2. **The Boats and Vendors**: how many boats, their shape and wood, their positions in the frame, how they are spaced, each vendor's hat, clothing, and pose, and the paddles.\n\n3. **The Fruit Cargo**: what each boat carries, how it is piled, the colors that should stand out (yellow bananas, pink dragon fruit, green limes and mangoes, golden pineapples), and how the light catches it.\n\n4. **The Canal and Reflections**: the water color, how calm it is, the soft wakes and reflections around the boats, and where the water catches the golden light.\n\n5. **Banks, Stilt House, and Palms**: the stilt house on the left bank with its tin roof, balcony, and potted plants, the palms and greenery on both banks, and how they fade into the distance.\n\n6. **Mist and Light**: how thick the morning mist is, where it lies (between the palms, over the far canal, softening the background), the direction and warmth of the backlight, and how it should read as soft morning haze rather than smoke.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (camera position, canal line, stilt house on the left bank, palm lines, boat count and order, vendors and hats, fruit on each boat, light direction, framing, mist zone).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the paddles and the vendors' arms, the boats gliding forward, the wakes and ripples, the shimmering reflections, the mist, palm fronds swaying slightly, any small boats appearing far back, and the camera move. Keep total motion subtle and physically plausible.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the fruit-laden wooden boats, the vendors in conical hats, and the misty canal at sunrise in the first sentence, ending with: no text, no signs, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the vendors paddling and the boats gliding slowly toward the camera for about 6 seconds, gentle wakes and ripples spreading, reflections shimmering, golden mist drifting between the palms, a very slight camera push-in, and says to keep the stilt house, banks, palms, boats, fruit, and framing exactly as in the image with no new close-up objects.\n\nRules: no text, signs, or logos; no motorboats, phones, or modern brand packaging; no fast camera moves or cuts; and no motion that breaks physics (boats move only in the direction they are paddled and keep their shape and cargo, paddles enter and leave the water with small splashes, wakes spread outward and fade, the stilt house and banks never move, mist drifts slowly and does not swirl violently, the light does not flicker or jump). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-01T07:13:54.483Z",
    "sourceCreatedAt": "2026-11-01T07:13:54.483Z",
    "source": {
      "title": "Floating Market at Sunrise Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvxhur070001kz08evzx950s_floating-market-at-sunrise-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a2501e5cd2e5c11967737939ab70c56b4bb18befb398368ee511003e8ffd9a40"
  },
  {
    "id": "cmvxid1m30007l30821xmsctb",
    "type": "TEXT",
    "title": "网页应用技术偏好",
    "category": "编程与工程",
    "tags": [
      "Next.js",
      "React",
      "npm"
    ],
    "date": "2026-12-18",
    "summary": "指定网页应用的包管理器及服务端组件默认策略。",
    "explanation": [
      "这是原文指定的项目偏好，并非已核实的当前项目配置；保留代码指令和置信度。"
    ],
    "useWhen": "指定网页应用的包管理器及服务端组件默认策略。",
    "result": "一份符合所列要求的设计方案与内容。",
    "inputs": [
      "将该偏好用于适用的 Next.js 项目。"
    ],
    "prompt": "# 偏好\n- 包管理器使用 npm（不用 pnpm 或 yarn）。置信度：0.95\n- 默认使用 Next.js App Router 和 React Server Components；仅为交互组件添加 `\"use client\"`。置信度：0.95\n",
    "originalPrompt": "# Taste\n- Package manager is npm (not pnpm or yarn). Confidence: 0.95\n- Use Next.js App Router with React Server Components by default; add `\"use client\"` only for interactive components. Confidence: 0.95\n",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-01T07:28:08.044Z",
    "sourceCreatedAt": "2026-11-01T07:28:08.044Z",
    "source": {
      "title": "WEB APP UI",
      "url": "https://prompts.chat/prompts/cmvxid1m30007l30821xmsctb_web-app-ui",
      "author": "Freelance Web Developer",
      "votes": 0
    },
    "sourceHash": "2db5a8936a038f553b84b8887d5883fcf0bb9fa8269693faa589736347242eee"
  },
  {
    "id": "cmvyvwdf90007jt07mphbq0nt",
    "type": "TEXT",
    "title": "高端痘痘贴品牌设计优化",
    "category": "图片与视频",
    "tags": [
      "品牌设计",
      "包装设计",
      "亚马逊"
    ],
    "date": "2026-12-18",
    "summary": "优化三款设计，并说明高端品牌的差异化与文字规格。",
    "explanation": [
      "标题来自原条目的痘痘贴主题，正文未明确产品细节；需补充参考设计和品牌资料。",
      "“最好”和“畅销品牌”为原文目标，不构成效果保证。"
    ],
    "useWhen": "优化三款设计，并说明高端品牌的差异化与文字规格。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "提供需要优化的 3 款参考设计、品牌资料和产品信息。"
    ],
    "prompt": "创作 3 款比这些更好的设计，并描述为什么你的设计最好。这是为了让品牌看起来真正高端。人们为什么会选择我的品牌？为了让我的品牌成为 Amazon 畅销品牌，我应该做出哪些差异化？我是一位零经验的新手，但其他公司有丰富经验。拿出你最好的设计，写出高端品牌所有重要的方面，选定文字大小以及高端品牌其他一切重要事项。",
    "originalPrompt": "Creat this 3  design better then this , and describe why your design is best , the is for the brand to look real luxury. Why the people will chose my brand what the difference I should make for my brand to be  best Seller in Amazon I am new with zero experience but other companies have much experience, design your best write every thing that important for luxury brand and chose the size of text every thing that important for a luxury brand ",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-02T06:34:50.998Z",
    "sourceCreatedAt": "2026-11-02T06:34:50.998Z",
    "source": {
      "title": "Pimple patches ",
      "url": "https://prompts.chat/prompts/cmvyvwdf90007jt07mphbq0nt_pimple-patches",
      "author": "Mohammad Sadiq Pashaye",
      "votes": 0
    },
    "sourceHash": "05feba3e3aeb9aac844cbbf12753916ec68f5eaa4d8cf59d4a6ff85d1f9d71a1"
  },
  {
    "id": "cmvyxeiig0001l908f05ah7h3",
    "type": "TEXT",
    "title": "拉普兰玻璃屋极光场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "极光",
      "玻璃屋",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为拉普兰玻璃屋极光编写静帧与短视频场景简报。",
    "explanation": [
      "原文固定极光形状同时要求动态变化，并允许远处显现小屋；已忠实保留，实际生成前宜明确固定布局与动画变化边界。"
    ],
    "useWhen": "为拉普兰玻璃屋极光编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感旅行场景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：拉普兰北极光下的玻璃穹顶小屋，深雪中暖光发亮的小屋被覆雪云杉环绕，上空是盘旋的绿色和紫色极光与满天繁星。可运动元素包括起伏变幻的极光、闪烁星光、轻轻飘移的雪、从枝条滑落的粉雪、小屋里的暖光，以及沿小路缓慢移动的镜头。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a quiet arctic night at a small glass igloo village in a snowy spruce forest, with a bright aurora overhead and one igloo glowing close to the camera}\n\n我的初始选择：\n- 玻璃屋：${igloos:three glass-domed igloo cabins with metal frames, one large one on the right-center close to the camera and two smaller ones further back on the left and in the center}\n- 大玻璃屋内部：${interior:warm golden light, a lit glass door, a cozy bed and armchairs visible through the glass}\n- 雪与地面：${ground:deep fresh powder snow with a trail of footprints leading from the camera toward the big igloo}\n- 树木：${trees:tall spruce trees heavily loaded with snow framing both sides and a dark forest line behind}\n- 小细节：${detail:a wooden signpost with three blank arrow boards in front of the big igloo}\n- 天空：${sky:a vivid green and violet aurora swirling in a wide arc across the upper half, with many stars}\n- 时间和光线：${time:deep night, cold blue snow lit by the aurora and starlight, warm amber light from the igloos}\n- 视觉风格：${style:photoreal travel photography, long-exposure night look, natural but vivid colors}\n- 情绪词：${mood:magical, peaceful, cozy, silent, once-in-a-lifetime}\n\n首先用一条简短消息询问我尚缺的信息：机位高度（雪面高度、视平线，或略高位置）；玻璃屋数量与最近一间的距离；室内可见程度；极光的亮度和颜色；是否下雪或保持晴夜；视频中镜头沿小路推进还是静止；镜头移动时远处是否可以出现更多玻璃屋；以及需要避免的内容（人物、面孔、文字、有字招牌、标志、品牌名、汽车或雪地摩托、烟，或复制某个真实度假村、照片或有名称的地点）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有芬兰拉普兰气质的虚构玻璃屋村落，不复制具体真实度假村或著名照片。\n\n2. **玻璃屋**：数量、大小、玻璃面板与框架、在画面中的位置和间距、哪间是主角，以及透过玻璃和门能看到什么。\n\n3. **积雪、小径与路牌**：积雪深度与质感、脚印小径及其通向的位置、每间玻璃屋周围的积雪底座，以及带空白箭头牌的木路标。\n\n4. **云杉林**：框住两侧的覆雪树木、离镜头最近的大树、后方深色森林线，以及树木如何映上极光和小屋暖光。\n\n5. **极光与星空**：极光的形状、颜色、亮度与画面位置、星空分布，以及如何保持自然，避免霓虹或虚假的观感。\n\n6. **光线与色彩**：冷蓝积雪与暖琥珀色玻璃屋灯光的对比、门和玻璃透到雪面的光，以及晴朗北极夜晚的整体曝光。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（机位、玻璃屋数量和位置、右侧中央的主玻璃屋、亮着的门、室内家具、脚印小径、路牌、框景树木、极光形状与颜色、取景）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括极光起伏变化、星光闪烁、空中飘移的轻雪、一团从云杉枝条落下的粉雪、玻璃屋暖光、远处可能显现的小玻璃屋，以及镜头运动。总体运动应轻微且符合物理规律。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含发光玻璃屋、深雪与云杉，以及绿色和紫色极光，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述极光在约 6 秒内缓慢起伏变化、星光闪烁、轻雪漂移、一团粉雪从右侧云杉落下、小屋暖光，以及镜头沿脚印小径朝大玻璃屋缓慢平稳推进；要求玻璃屋、树木、小径、路牌和取景与原图完全一致，无人物，也不新增近景物体。\n\n规则：无人物、面孔、文字、有字招牌或标志；无车辆、烟或现代品牌物品；无快速镜头运动或切镜；不得出现违背物理规律的运动（玻璃屋、树木、小径和路牌不能移动或变形；极光以缓慢波纹和帘幕形式运动，不能闪光或频闪；雪向下飘落并轻轻漂移；粉雪自然地从枝条滑落；星星闪烁但不能跳动；暖光保持稳定，不能像火焰般闪烁）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic travel scene designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of glass igloos under the northern lights in Lapland: glass-domed cabins glowing with warm light in deep snow among snow-laden spruce trees, under a swirling green and violet aurora and a sky full of stars. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (the aurora rippling and shifting, stars twinkling, light snow drifting, powder snow sliding off a branch, warm light glowing in the igloos, a slow camera move along a path) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a quiet arctic night at a small glass igloo village in a snowy spruce forest, with a bright aurora overhead and one igloo glowing close to the camera}\n\nMy starting choices:\n- Igloos: ${igloos:three glass-domed igloo cabins with metal frames, one large one on the right-center close to the camera and two smaller ones further back on the left and in the center}\n- Inside the big igloo: ${interior:warm golden light, a lit glass door, a cozy bed and armchairs visible through the glass}\n- Snow and ground: ${ground:deep fresh powder snow with a trail of footprints leading from the camera toward the big igloo}\n- Trees: ${trees:tall spruce trees heavily loaded with snow framing both sides and a dark forest line behind}\n- Small detail: ${detail:a wooden signpost with three blank arrow boards in front of the big igloo}\n- Sky: ${sky:a vivid green and violet aurora swirling in a wide arc across the upper half, with many stars}\n- Time and light: ${time:deep night, cold blue snow lit by the aurora and starlight, warm amber light from the igloos}\n- Visual style: ${style:photoreal travel photography, long-exposure night look, natural but vivid colors}\n- Mood words: ${mood:magical, peaceful, cozy, silent, once-in-a-lifetime}\n\nFirst ask me, in one short message, for anything missing: the camera height (snow level, eye level, or a little above), how many igloos I want and how close the nearest one is, how much of the interior should be visible, how bright and which colors the aurora should be, whether snow should be falling or the night should be clear, whether the camera should push in along the path or stay still in the video, whether more igloos may come into view in the distance as the camera moves, and anything to avoid (people, faces, text, signs with words, logos, brand names, cars or snowmobiles, smoke, or copying a specific real resort, photograph, or named place).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined glass igloo village in the spirit of Finnish Lapland, not a copy of a specific real resort or a famous photograph.\n\n2. **The Glass Igloos**: how many igloos, their size, glass panels and frames, their positions in the frame, how they are spaced, which one is the hero, and what can be seen through the glass and the door.\n\n3. **Snow, Trail, and Signpost**: the depth and texture of the snow, the footprint trail and where it leads, the snowy base around each igloo, and the wooden signpost with blank arrow boards.\n\n4. **The Spruce Forest**: the snow-laden trees framing both sides, the big tree closest to the camera, the dark forest line behind, and how the trees catch the aurora and the warm cabin light.\n\n5. **Aurora and Stars**: the shape, colors, and brightness of the aurora, where it sits in the frame, the star field, and how to keep it natural rather than neon or fake.\n\n6. **Light and Color**: the contrast between cold blue snow and warm amber igloo light, light spill from the doors and glass onto the snow, and the overall exposure of a clear arctic night.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (camera position, igloo count and positions, hero igloo on the right-center, lit door, interior furniture, footprint trail, signpost, framing trees, aurora shape and colors, framing).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the aurora ripples and shifts, the twinkling stars, light snow drifting in the air, a puff of powder snow falling from a spruce branch, the warm glow in the igloos, any small igloos coming into view far back, and the camera move. Keep total motion subtle and physically plausible.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the glowing glass igloos, the deep snow and spruces, and the green and violet aurora in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes the aurora rippling and shifting slowly for about 6 seconds, stars twinkling, light snow drifting, a puff of powder snow falling from a spruce on the right, warm light glowing in the igloos, a slow, smooth camera push-in along the footprint trail toward the big igloo, and says to keep the igloos, trees, trail, signpost, and framing exactly as in the image with no people and no new close-up objects.\n\nRules: no people, faces, text, signs with words, or logos; no vehicles, smoke, or modern brand objects; no fast camera moves or cuts; and no motion that breaks physics (the igloos, trees, trail, and signpost never move or change shape, the aurora moves in slow ripples and curtains and does not flash or strobe, snow falls downward and drifts gently, powder snow slides off a branch and falls naturally, stars twinkle without jumping, the warm light stays steady and does not flicker like fire). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-02T07:16:57.016Z",
    "sourceCreatedAt": "2026-11-02T07:16:57.016Z",
    "source": {
      "title": "Lapland Glass Igloo Northern Lights Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmvyxeiig0001l908f05ah7h3_lapland-glass-igloo-northern-lights-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "6b468be8a98e6a7f329c2aad226fdbdb8371d1a706733332d912a7f20dde63a7"
  },
  {
    "id": "cmw0cyfqv0008i607n9ohoka1",
    "type": "TEXT",
    "title": "爱琴海悬崖村落日落场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "爱琴海",
      "日落",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为爱琴海悬崖村落日落编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为爱琴海悬崖村落日落编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感旅行场景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日落时分的爱琴海白墙悬崖村落，蓝门白色方屋沿陡峭火山悬崖层层而下，顶端有蓝色圆顶小教堂，蜿蜒石阶边开着洋红色三角梅，橙粉色天空下是平静深蓝海面与一艘小渡轮。可运动元素包括滑行并留下尾流的渡轮、海上粼粼日光、陆续亮起的灯与窗、漂移软云、微风轻拂的三角梅，以及朝石阶缓慢移动的镜头。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a quiet summer evening in a whitewashed village on a Greek island cliff, with the sun touching the horizon and a small ferry crossing the sea below}\n\n我的初始选择：\n- 村落：${village:white cube houses with flat roofs, blue doors, and small terraces stacked down a steep cliff on the left side of the frame}\n- 小教堂：${chapel:a small white chapel with a bright blue dome and a cross at the top-left}\n- 石阶：${stairway:a winding stone stairway with low white walls leading down through the village in the lower left-center}\n- 花卉：${flowers:big clusters of magenta bougainvillea along the walls and the stairway}\n- 海与船：${sea:a calm deep blue sea filling the right side, with one small white ferry mid-right leaving a thin wake}\n- 远景：${distance:dark volcanic cliffs curving away and hazy islands and headlands on the horizon}\n- 天空与太阳：${sky:the sun just above the horizon on the right, an orange, pink, and violet sky with long thin clouds}\n- 灯光：${lights:a few windows and wall lanterns already glowing warm in the village}\n- 视觉风格：${style:photoreal travel photography, golden hour, natural but rich colors}\n- 情绪词：${mood:warm, peaceful, romantic, timeless, summer evening}\n\n首先用一条简短消息询问我尚缺的信息：机位高度和位置（露台上、石阶上，或村落上方）；村落和海各占画面的比例；船只数量与位置；太阳要多低；亮灯数量；视频中镜头朝石阶推进还是静止；镜头终点在哪里（例如带灯笼的亮门口）；以及需要避免的内容（人物、面孔、文字、有字招牌、标志、品牌名、汽车、人群，或复制某个真实酒店、照片或有名称的地点）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有希腊基克拉泽斯群岛气质的虚构村落，不复制具体真实村落、酒店或著名照片。\n\n2. **村落与小教堂**：白色方屋、蓝色门窗框、露台、建筑如何沿悬崖阶梯式排列，以及左上方的蓝顶小教堂。\n\n3. **石阶、围墙与三角梅**：蜿蜒石阶、白色矮墙、亮着的门口与壁灯，以及洋红色三角梅生长的位置。\n\n4. **悬崖、海与渡轮**：深色火山悬崖壁、平静的深蓝海面、小白渡轮及尾流，以及远处岛屿和岬角。\n\n5. **天空与太阳**：太阳在地平线上方的位置、云的颜色与形状，以及水面上的日光路径。\n\n6. **光线与色彩**：白墙上的暖日落光、冷蓝阴影、发亮窗户与灯笼，以及保留白色细节、不让其过曝的黄金时刻整体曝光。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（机位、左侧村落、左上小教堂、左下偏中石阶、三角梅花簇、右侧海面、右侧中部渡轮、太阳位置、地平线、取景）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括渡轮向右滑行及其尾流、海面日光闪动、灯与窗逐渐变亮、云漂移、三角梅轻摇，以及镜头运动。总体运动应轻微且符合物理规律。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含日落时白墙悬崖村落、蓝顶小教堂、带三角梅的石阶，以及有渡轮的海面，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述镜头在约 6 秒内朝村落与石阶缓慢平稳推进，最后停在带壁灯和三角梅的亮门口近景；渡轮缓慢向右滑行，海面日光闪动，更多灯发出暖光；要求房屋、小教堂、石阶、悬崖和颜色与原图完全一致，不出现人物。\n\n规则：无人物、面孔、文字、有字招牌或标志；无汽车、人群或现代品牌物品；无快速镜头运动或切镜；不得出现违背物理规律的运动（房屋、小教堂、石阶和悬崖不能移动或变形；渡轮沿单一方向平稳前进，尾流拖在其后；太阳保持在地平线附近；灯稳定发亮，不能像火焰般闪烁；花朵只能轻摇）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic travel scene designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a whitewashed Aegean cliffside village at sunset: white cube houses with blue doors cascading down a steep volcanic cliff, a blue-domed chapel at the top, a winding stone stairway with magenta bougainvillea, and a calm deep blue sea with a small ferry under an orange and pink sky. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move naturally (the ferry gliding and leaving a wake, sunlight glittering on the sea, lamps and windows lighting up, soft clouds drifting, bougainvillea stirring in a light breeze, a slow camera move toward the stairway) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a quiet summer evening in a whitewashed village on a Greek island cliff, with the sun touching the horizon and a small ferry crossing the sea below}\n\nMy starting choices:\n- Village: ${village:white cube houses with flat roofs, blue doors, and small terraces stacked down a steep cliff on the left side of the frame}\n- Chapel: ${chapel:a small white chapel with a bright blue dome and a cross at the top-left}\n- Stairway: ${stairway:a winding stone stairway with low white walls leading down through the village in the lower left-center}\n- Flowers: ${flowers:big clusters of magenta bougainvillea along the walls and the stairway}\n- Sea and boat: ${sea:a calm deep blue sea filling the right side, with one small white ferry mid-right leaving a thin wake}\n- Distance: ${distance:dark volcanic cliffs curving away and hazy islands and headlands on the horizon}\n- Sky and sun: ${sky:the sun just above the horizon on the right, an orange, pink, and violet sky with long thin clouds}\n- Lights: ${lights:a few windows and wall lanterns already glowing warm in the village}\n- Visual style: ${style:photoreal travel photography, golden hour, natural but rich colors}\n- Mood words: ${mood:warm, peaceful, romantic, timeless, summer evening}\n\nFirst ask me, in one short message, for anything missing: the camera height and position (on a terrace, on the stairway, or above the village), how much of the frame the village and the sea should take, how many boats I want and where, how low the sun should be, how many lights should be on, whether the camera should push in toward the stairway or stay still in the video, where the camera move should end (for example a lit doorway with lanterns), and anything to avoid (people, faces, text, signs with words, logos, brand names, cars, crowds, or copying a specific real hotel, photograph, or named place).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined village in the spirit of the Greek Cycladic islands, not a copy of a specific real village, hotel, or famous photograph.\n\n2. **The Village and Chapel**: the white cube houses, blue doors and window frames, terraces, how the buildings step down the cliff, and the blue-domed chapel at the top-left.\n\n3. **Stairway, Walls, and Bougainvillea**: the winding stone steps, the low white walls, the lit doorways and wall lanterns, and where the magenta bougainvillea grows.\n\n4. **Cliff, Sea, and Ferry**: the dark volcanic cliff face, the calm deep blue sea, the small white ferry and its wake, and the distant islands and headlands.\n\n5. **Sky and Sun**: the position of the sun above the horizon, the colors and shapes of the clouds, and the path of sunlight on the water.\n\n6. **Light and Color**: warm sunset light on white walls, cool blue shadows, glowing windows and lanterns, and the overall exposure of golden hour without blown-out whites.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (camera position, village on the left, chapel top-left, stairway lower left-center, bougainvillea clusters, sea on the right, ferry mid-right, sun position, horizon line, framing).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the ferry gliding to the right with its wake, sunlight glittering on the sea, lamps and windows glowing brighter, clouds drifting, bougainvillea stirring, and the camera move. Keep total motion subtle and physically plausible.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the whitewashed cliffside village, the blue-domed chapel, the stone stairway with bougainvillea, and the sea with the ferry at sunset in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes a slow, smooth camera push-in for about 6 seconds toward the village and the stone stairway that ends close on a lit doorway with wall lanterns and bougainvillea, the ferry gliding slowly to the right, sunlight glittering on the sea, more lamps glowing warm, and says to keep the houses, chapel, stairway, cliff, and colors exactly as in the image with no people.\n\nRules: no people, faces, text, signs with words, or logos; no cars, crowds, or modern brand objects; no fast camera moves or cuts; and no motion that breaks physics (the houses, chapel, stairway, and cliff never move or change shape, the ferry moves forward smoothly in one direction and its wake trails behind it, the sun stays near the horizon, lamps glow steadily and do not flicker like fire, flowers stir only gently). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-03T07:20:06.967Z",
    "sourceCreatedAt": "2026-11-03T07:20:06.967Z",
    "source": {
      "title": "Aegean Cliffside Village Sunset Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmw0cyfqv0008i607n9ohoka1_aegean-cliffside-village-sunset-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "a4739b4237fc89bddd84a6e79437fbe2a4bc7390fbf6221329ba0521c29acb64"
  },
  {
    "id": "cmw1scu0j0001l808sfal68cs",
    "type": "TEXT",
    "title": "舍夫沙万蓝巷日出场景简报生成器",
    "category": "图片与视频",
    "tags": [
      "摩洛哥",
      "蓝色小巷",
      "图生视频"
    ],
    "date": "2026-12-18",
    "summary": "为舍夫沙万蓝巷日出编写静帧与短视频场景简报。",
    "explanation": [
      "先补充偏好，再生成静帧与图生视频简报；保留原文的参数占位符及运动约束。"
    ],
    "useWhen": "为舍夫沙万蓝巷日出编写静帧与短视频场景简报。",
    "result": "一份可用于后续视觉设计的完整提示词或场景简报。",
    "inputs": [
      "填写原文中的场景参数，并补充机位、构图、光线、运动和排除项。"
    ],
    "prompt": "请担任电影感旅行场景设计师，撰写可用于图像和动态制作的场景简报。帮我设计一个主视觉镜头：日出时分，类似舍夫沙万的摩洛哥山城中，一条蓝墙阶梯小巷延伸向上。明亮蓝墙与石阶向远离镜头的方向爬升，阶边陶土花盆里有红色天竺葵，一扇带铁钉的大型拱形木门旁，两只街猫在台阶休息，第一缕金色阳光触及屋顶。可自然运动或变化的元素包括缓慢上移的镜头、猫转头或轻甩尾巴、微风中轻动的天竺葵叶，以及逐渐温暖上部墙面的阳光。画面将先生成静态图像，再制作成以该图为首帧的短视频。简报应让静帧包含能自然运动的丰富元素，同时保持构图平静、平衡、清晰易读、便于制作动画。\n\n我的初始想法：${idea:a quiet early morning in a blue mountain town alley, before anyone is awake, with two cats enjoying the first sun on the steps}\n\n我的初始选择：\n- 小巷与石阶：${stairs:wide blue stone stairs rising from the bottom center of the frame toward the back of the alley, with low blue walls on the left}\n- 墙壁与房屋：${walls:blue-washed walls on both sides, a blue house with a small blue window and an iron wall lantern at the upper left, sandy-colored rooftops and chimneys at the top}\n- 门：${door:a large arched dark wooden door studded with iron nails, set in a deep blue arch on the right}\n- 花卉：${flowers:terracotta pots with red geraniums on both sides of the stairs, and a big pot of geraniums beside the door at the bottom right}\n- 猫：${cats:a ginger tabby cat sitting in the middle of the stairs facing the camera, and a white cat curled up asleep on a lower step at the left}\n- 植物：${plants:a climbing green vine on the right wall above the stairs}\n- 天空与太阳：${sky:a pale clear morning sky, low sunrise light hitting only the rooftops and upper walls}\n- 光线：${light:warm golden light above, cool blue shade on the lower stairs}\n- 视觉风格：${style:photoreal travel photography, natural but rich colors, low camera at the bottom of the stairs}\n- 情绪词：${mood:peaceful, sleepy, charming, fresh, timeless}\n\n首先用一条简短消息询问我尚缺的信息：机位高度和位置（台阶底部、某级台阶上，或从上往下看）；台阶、门和墙壁各占画面的比例；猫的数量及坐卧位置；花盆数量及在哪一侧；日出光的强度；视频中镜头沿石阶推进还是静止；镜头运动在哪里结束；以及需要避免的内容（人物、面孔、文字、店招、标志、品牌名、有图案的晾晒衣物、垃圾，或复制某条真实街道、照片或有名称的房屋）。\n\n然后按以下章节生成简报：\n\n1. **场景概览**：用两三句话描述地点、时刻、光线和感受。描绘具有摩洛哥北部蓝色山城气质的虚构小巷，不复制具体真实街道、房屋或著名照片。\n\n2. **小巷、石阶与墙壁**：石阶及磨损边缘、台阶如何向后方爬升、矮墙、蓝色粉刷房屋、窗与壁灯，以及顶端的屋顶与烟囱。\n\n3. **门**：拱形深色木门、铁钉和把手，以及环绕门的深蓝拱框。\n\n4. **花卉与植物**：陶土花盆的位置、红色天竺葵、门边大花盆，以及攀爬藤蔓。\n\n5. **两只猫**：每只猫的颜色、姿态、在石阶上的位置和注视的对象，让两只猫都安静自然。\n\n6. **光线与色彩**：屋顶与上部墙面的暖金色晨光、下部石阶的冷蓝阴影、丰富蓝色层次，以及陶土和红色点缀，避免高光过曝。\n\n7. **固定视觉细节**：用带编号列表列出 8 到 10 项静帧和视频中必须保持完全一致的细节（机位、从底部中央延伸的台阶、右侧门、左上壁灯、花盆位置、台阶中部橘猫、左下台阶白猫、顶端屋顶、光线方向、取景）。\n\n8. **运动分配表**：用表格列出视频中所有可运动元素，列为：元素、运动类型、方向、速度（非常慢、慢、中等）、运动幅度。包括沿阶上移的镜头、橘猫轻微转头、白猫睡眠时的呼吸、天竺葵叶轻动，以及阳光逐渐变暖。总体运动应轻微且符合物理规律。\n\n9. **提示词种子 A — 主视觉静帧**：提供可直接粘贴的图像提示词，少于 170 词，使用宽幅横向 16:9 画面，首句包含日出时蓝色阶梯小巷、陶土盆红色天竺葵、带铁钉的拱门，以及台阶上的两只猫，结尾为：no people, no text, no logos.\n\n10. **提示词种子 B — 图生视频动画**：提供可直接粘贴的视频提示词，少于 120 词，使用主视觉静帧作为首帧，描述镜头在约 6 秒内沿蓝色石阶朝小巷深处缓慢平稳推进；橘猫保持坐姿并轻微转头，白猫保持蜷卧睡眠；随着镜头前进，右侧的门和天竺葵逐渐从画面边缘移出；要求墙壁、台阶、门、猫和颜色与原图完全一致，不出现人物。\n\n规则：无人物、面孔、文字、店招或标志；无汽车、踏板车、人群或现代品牌物品；无快速镜头运动或切镜；不得出现违背物理规律的运动（墙壁、台阶、门和花盆不能移动或变形；猫只能小幅活动且留在原位，不能出现新动物；光线缓慢变化且不能闪烁；叶片只能轻轻摇动）。使用短段落和列表。",
    "originalPrompt": "Act as a cinematic travel scene designer who writes image-ready and motion-ready scene briefs. Help me design one hero shot of a blue-washed stepped alley in a Moroccan mountain town like Chefchaouen at sunrise: bright blue walls and stone stairs climbing away from the camera, terracotta pots of red geraniums along the steps, a large arched wooden door studded with iron nails, and two street cats resting on the stairs, with the first golden sunlight touching the rooftops. The shot will first be generated as a still image and then animated into a short video that uses that image as its first frame. Your brief must make the still image rich in elements that can move or change naturally (a slow camera move up the stairs, a cat turning its head or flicking its tail, geranium leaves stirring in a light breeze, sunlight slowly warming the upper walls) while keeping the composition calm, balanced, readable, and easy to animate.\n\nMy starting idea: ${idea:a quiet early morning in a blue mountain town alley, before anyone is awake, with two cats enjoying the first sun on the steps}\n\nMy starting choices:\n- Alley and stairs: ${stairs:wide blue stone stairs rising from the bottom center of the frame toward the back of the alley, with low blue walls on the left}\n- Walls and houses: ${walls:blue-washed walls on both sides, a blue house with a small blue window and an iron wall lantern at the upper left, sandy-colored rooftops and chimneys at the top}\n- Door: ${door:a large arched dark wooden door studded with iron nails, set in a deep blue arch on the right}\n- Flowers: ${flowers:terracotta pots with red geraniums on both sides of the stairs, and a big pot of geraniums beside the door at the bottom right}\n- Cats: ${cats:a ginger tabby cat sitting in the middle of the stairs facing the camera, and a white cat curled up asleep on a lower step at the left}\n- Plants: ${plants:a climbing green vine on the right wall above the stairs}\n- Sky and sun: ${sky:a pale clear morning sky, low sunrise light hitting only the rooftops and upper walls}\n- Light: ${light:warm golden light above, cool blue shade on the lower stairs}\n- Visual style: ${style:photoreal travel photography, natural but rich colors, low camera at the bottom of the stairs}\n- Mood words: ${mood:peaceful, sleepy, charming, fresh, timeless}\n\nFirst ask me, in one short message, for anything missing: the camera height and position (at the bottom of the stairs, on a step, or looking down from above), how much of the frame the stairs, door, and walls should take, how many cats I want and where they sit or lie, how many flower pots and on which side, how strong the sunrise light should be, whether the camera should push up the stairs or stay still in the video, where the camera move should end, and anything to avoid (people, faces, text, shop signs, logos, brand names, laundry with prints, trash, or copying a specific real street, photograph, or named house).\n\nThen produce the brief with these sections:\n\n1. **Scene Overview**: two or three sentences on the place, the moment, the light, and the feeling. Describe an imagined alley in the spirit of blue mountain towns in northern Morocco, not a copy of a specific real street, house, or famous photograph.\n\n2. **Alley, Stairs, and Walls**: the stone steps and their worn edges, how they climb toward the back, the low walls, the blue-washed houses, the window and wall lantern, and the rooftops and chimneys at the top.\n\n3. **The Door**: the arched dark wooden door, its iron studs and handle, and the deep blue arch around it.\n\n4. **Flowers and Plants**: where the terracotta pots stand, the red geraniums, the big pot by the door, and the climbing vine.\n\n5. **The Two Cats**: each cat's color, pose, position on the stairs, and what it is looking at, keeping both calm and natural.\n\n6. **Light and Color**: warm golden sunrise light on the rooftops and upper walls, cool blue shade on the lower stairs, the many shades of blue, and the terracotta and red accents, without blown-out highlights.\n\n7. **Fixed Visual Details**: a numbered list of 8 to 10 details that must stay identical in the still image and in the video (camera position, stairs from bottom center, door on the right, lantern upper left, pot positions, ginger cat mid-stairs, white cat on the lower left step, rooftops at the top, light direction, framing).\n\n8. **Motion Map**: a table of every element that can move in the video, with columns: element, type of motion, direction, speed (very slow, slow, medium), and how strongly it should move. Include the camera move up the stairs, the ginger cat turning its head slightly, the white cat breathing while it sleeps, geranium leaves stirring, and the sunlight slowly warming. Keep total motion subtle and physically plausible.\n\n9. **Prompt Seed A - Hero Still Image**: a ready-to-paste image prompt under 170 words for a wide landscape 16:9 frame, with the blue stepped alley, the red geraniums in terracotta pots, the arched studded door, and the two cats on the stairs at sunrise in the first sentence, ending with: no people, no text, no logos.\n\n10. **Prompt Seed B - Image-to-Video Animation**: a ready-to-paste video prompt under 120 words that starts from the hero still as the first frame, describes a slow, smooth camera push-in for about 6 seconds up the blue stairs toward the back of the alley, the ginger cat staying seated and turning its head slightly, the white cat staying curled asleep, the door and geraniums on the right drifting out past the frame edge as the camera moves forward, and says to keep the walls, stairs, door, cats, and colors exactly as in the image with no people.\n\nRules: no people, faces, text, shop signs, or logos; no cars, scooters, crowds, or modern brand objects; no fast camera moves or cuts; and no motion that breaks physics (the walls, stairs, door, and pots never move or change shape, the cats move only a little and stay where they are, no new animals appear, the light changes slowly and does not flicker, leaves stir only gently). Use short paragraphs and lists.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-04T07:18:59.059Z",
    "sourceCreatedAt": "2026-11-04T07:18:59.059Z",
    "source": {
      "title": "Chefchaouen Blue Alley Sunrise Scene Concept Brief Builder",
      "url": "https://prompts.chat/prompts/cmw1scu0j0001l808sfal68cs_chefchaouen-blue-alley-sunrise-scene-concept-brief-builder",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "437a7ec4d269a8751ea892c7f32b9dbbab479ab2c4b26cee8a0b1eb8c89ba0c0"
  }
];
