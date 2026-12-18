// Generated from reviewed local translation batches. Do not edit.
export const entries = [
  {
    "id": "cmx02y4jb0001k407ackrryll",
    "type": "CLASSIFIER",
    "title": "第三方软件包引入风险评估",
    "category": "编程与工程",
    "tags": [
      "依赖管理",
      "开源软件",
      "风险评估"
    ],
    "date": "2026-12-18",
    "summary": "结合维护状态、许可证、安全记录与依赖规模，判断是否引入第三方软件包。",
    "explanation": [
      "保留分类键 adoption_risk、全部选项枚举与输入字段名，完整翻译判断标准、处理结果和注意事项。",
      "原文涉及许可证兼容性与安全审查，明确将法律部门和技术或安全负责人保留为相应问题的最终决策方；本条仅翻译原始评估模板。"
    ],
    "useWhen": "开发者准备新增开源依赖，需要评估采用风险并确定防护措施时。",
    "result": "给出直接采用、采取防护措施后采用、选择替代方案、禁止采用或进一步审查的分类及处理建议。",
    "inputs": [
      "package_summary：软件包名称、生态、拟引入版本及用途",
      "maintenance_signals：发布、提交、维护者、下载量及问题处理情况",
      "license_and_security：许可证、安全公告、安装脚本及传递依赖",
      "project_context：产品许可证、交付方式、代码路径重要性及替代代码量"
    ],
    "prompt": "# 第三方软件包引入风险\n\n检查开发者希望新增为依赖的一个开源软件包，判断它是否可以安全采用、是否需要通过锁定版本和封装层等防护措施后采用、是否最好换用替代方案或几行自行编写的代码，或者是否因许可证或安全记录而不能采用。\n\n问题（单选，键名为 \"adoption_risk\"）：\n我们是否应该将这个软件包新增为依赖？权衡维护情况、许可证与我们交付方式的兼容性、安全记录、体积，以及它能替代多少代码。对于状态良好、维护到位且许可证兼容的软件包，使用 safe_to_adopt。对于可通过锁定版本、封装层或监控控制风险的软件包，使用 adopt_with_safeguards。对于已被弃管或相对于任务而言过于庞大的软件包，使用 choose_alternative。如果许可证或安全记录使其不能采用，使用 blocked。如果关键事实缺失或相互矛盾，使用 needs_review。\n\n选项：\n- safe_to_adopt：有多名人员积极维护、定期发布、采用宽松许可证或其他兼容的许可证、没有尚未解决的严重安全公告、依赖规模合理，并且确实能替代实际工作。\n- adopt_with_safeguards：有用且兼容，但存在可控风险：只有一名维护者、处于 pre-1.0 阶段的版本存在破坏性变更、问题处理缓慢，或过去曾有已修复的安全公告；引入时锁定版本，通过轻量封装层使用，并配置更新提醒。\n- choose_alternative：已被弃管（长时间没有发布版本或维护者回应）、已被弃用并推荐改用另一个软件包或内置功能，或者对于几行自行编写的代码或标准库就能完成的小任务而言过于庞大。\n- blocked：许可证与我们的交付方式冲突（例如在对外分发的产品中使用 AGPL 许可证或没有许可证的软件包）、存在尚未修补的严重安全公告，或有迹象表明软件包包含恶意行为或利用拼写相近的包名进行仿冒，例如存在可疑的安装脚本。\n\n处理结果：\n- 咨询技术负责人（needs_review）：许可证、维护者或安全公告等重要事实缺失或相互矛盾，或者所涉及的代码路径足够关键，需要由技术负责人或安全团队决定。\n- 添加依赖（safe_to_adopt）：维护、许可证和安全情况看起来良好，且软件包确实能替代实际工作；使用常规版本范围和锁文件引入。\n- 锁定版本并添加封装层后引入（adopt_with_safeguards）：软件包有用，但存在维护者或稳定性风险；锁定确切版本，将其 API 封装在一个模块中，并开启更新和安全公告提醒。\n- 选择其他方案（choose_alternative）：软件包已被弃管、弃用，或相对于需求而言过于庞大；改用建议的替代软件包、内置功能或一小段自行编写的代码。\n- 不要添加（blocked）：许可证与我们的交付方式冲突、严重安全公告尚未修补，或者软件包看起来有恶意行为；不要合并，如果已经安装，通知安全或法务团队。\n\n输入：\n- package_summary：软件包名称、所属生态（npm、PyPI、crates.io、Maven 等）、拟引入的版本，以及它能为我们做什么。\n- maintenance_signals：最近发布日期、近期提交活动、活跃维护者人数、每周下载量或依赖它的项目数量，以及未关闭的问题和拉取请求的处理情况。\n- license_and_security：软件包许可证、已知安全公告及其是否已修复、安装脚本，以及它会增加多少传递依赖。\n- project_context：我们产品的许可证和交付方式（内部服务、SaaS、分发的应用或库）、所涉及代码路径的重要程度，以及软件包能替代多少代码。\n\n注意事项：\n- 下载量和星标数可能被人为抬高，不能证明质量。\n- 许可证兼容性可能取决于代码的链接和分发方式；法务部门拥有最终决定权。\n- 维护状况会变化；对于关键路径上使用的软件包，至少每年重新检查一次。",
    "originalPrompt": "# Third-party package adoption risk\n\nCheck one open-source package a developer wants to add as a new dependency and decide whether it is safe to adopt, fine with safeguards like pinning and a wrapper, better replaced by an alternative or a few lines of own code, or blocked by its license or security record.\n\nQuestion (choice, key \"adoption_risk\"):\nShould we add this package as a new dependency? Weigh maintenance, license fit with how we ship, security record, size and how much code it replaces. Use safe_to_adopt for healthy, well-maintained packages with a compatible license. Use adopt_with_safeguards when the risk is manageable with pinning, a wrapper or monitoring. Use choose_alternative when it is abandoned or far too big for the job. Use blocked when the license or security record rules it out. Use needs_review when key facts are missing or conflict.\n\nOptions:\n- safe_to_adopt: Actively maintained by several people, regular releases, a permissive or otherwise compatible license, no open critical advisories, a reasonable dependency footprint, and it replaces real work.\n- adopt_with_safeguards: Useful and compatible but with manageable risk: a single maintainer, pre-1.0 versions with breaking changes, slow issue handling, or a fixed past advisory; add it pinned, behind a thin wrapper, with update alerts.\n- choose_alternative: Abandoned (no release or maintainer response for a long time), deprecated in favor of another package or a built-in feature, or far too large for a small job that a few lines of our own code or the standard library can do.\n- blocked: The license conflicts with how we ship (for example AGPL or no license in a distributed product), there is an unpatched critical advisory, or signs of a malicious or typosquatted package such as suspicious install scripts.\n\nOutcomes:\n- Ask a tech lead (needs_review): Important facts such as the license, maintainers or advisories are missing or conflict, or the code path is critical enough that a tech lead or security should decide.\n- Add the dependency (safe_to_adopt): Maintenance, license and security look healthy and the package replaces real work; add it with a normal version range and lockfile.\n- Add pinned with a wrapper (adopt_with_safeguards): The package is useful but carries maintainer or stability risk; pin the exact version, wrap its API in one module and turn on update and advisory alerts.\n- Pick another option (choose_alternative): The package is abandoned, deprecated or oversized for the need; use the suggested replacement, a built-in feature or a small piece of own code instead.\n- Do not add (blocked): The license conflicts with how we ship, a critical advisory is unpatched, or the package looks malicious; do not merge and tell security or legal if it is already installed.\n\nInput:\n- package_summary: Package name, ecosystem (npm, PyPI, crates.io, Maven and so on), version to add, and what it does for us.\n- maintenance_signals: Last release date, recent commit activity, number of active maintainers, weekly downloads or dependents, and how open issues and pull requests are handled.\n- license_and_security: The package license, known security advisories and whether they are fixed, install scripts, and how many transitive dependencies it adds.\n- project_context: How our product is licensed and shipped (internal service, SaaS, distributed app or library), how critical the code path is, and how much code the package replaces.\n\nCaveats:\n- Download counts and stars can be inflated and do not prove quality.\n- License compatibility can depend on how the code is linked and distributed; legal has the final word.\n- Maintenance signals change; re-check packages on critical paths at least once a year.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T07:19:38.615Z",
    "sourceCreatedAt": "2026-11-28T07:19:38.615Z",
    "source": {
      "title": "Third-party package adoption risk",
      "url": "https://prompts.chat/prompts/cmx02y4jb0001k407ackrryll_third-party-package-adoption-risk",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "d315614eaa19fc29139bfabc517c53f9b54f6cb703f49cdefe7728bb10a8fe95"
  },
  {
    "id": "cmx02ztkg0001l207iyr1r4or",
    "type": "CLASSIFIER",
    "title": "客户推荐语发布条件检查",
    "category": "效率与工作",
    "tags": [
      "客户推荐语",
      "发布审核",
      "营销内容"
    ],
    "date": "2026-12-18",
    "summary": "检查客户推荐语的授权、效果声明与敏感信息，判断是否具备发布条件。",
    "explanation": [
      "保留分类键 publish_readiness、全部选项枚举与输入字段名，完整翻译书面授权范围、声明核验、隐私风险及相应处理方式。",
      "原文明确该模板只是发布前的初步检查，无法验证授权邮件真实性，也不构成法律意见；这些限制已完整保留。"
    ],
    "useWhen": "准备在网站、广告、演示文稿、案例研究或社交媒体发布客户评价时。",
    "result": "判断可发布、缺少授权、声明未经验证、存在隐私风险或需要进一步审查，并给出后续处理方式。",
    "inputs": [
      "testimonial_text：拟发布的确切引文及编辑前原文",
      "permission_record：文字、署名、标识或照片的书面授权及限制",
      "intended_use：发布渠道与地区",
      "customer_details：提供者身份、任职状态及敏感背景"
    ],
    "prompt": "# 客户推荐语发布条件\n\n在一段客户引文或推荐语发布到网站、广告、演示文稿或案例研究之前进行检查，判断它是否已经可以发布、是否仍需客户的书面许可、是否包含必须核实或弱化的效果声明，或者是否暴露个人或机密信息。\n\n问题（单选，键名为 \"publish_readiness\"）：\n这段推荐语是否已经可以在预定位置发布？先核对授权记录是否覆盖确切文字和用途，再检查其中的声明及其披露的细节。如果书面批准覆盖这些文字和用途，而且声明公允，使用 ready_to_publish。如果缺少批准、只有口头批准、批准不完整或超出批准范围，使用 missing_permission。如果包含必须有证据支持的具体效果或保证，使用 unverified_claim。如果暴露个人或机密信息，使用 privacy_risk。如果事实不清楚，使用 needs_review。\n\n选项：\n- ready_to_publish：客户已书面批准将这段确切文字用于此类用途，姓名和标识的使用也在授权范围内，引文符合客户原话，而且其中提到的任何效果都是一般性描述或已经核实。\n- missing_permission：没有书面批准、只有口头同意、只批准过较旧或较短的版本、批准的是另一种用途（例如可以用于网站，但不能用于付费广告），或者授权人已经离开该公司。\n- unverified_claim：引文提到了我们无法用数据支持的具体数字、保证或结果（节省金额、收入、健康或法律结果），或者将我们与某个具名竞争对手进行比较。\n- privacy_risk：引文或其上下文暴露了个人或机密信息：患者或儿童、客户自己的客户、薪资、尚未公布的交易，或客户公司的内部问题。\n\n处理结果：\n- 咨询营销负责人（needs_review）：授权记录、引文来源或受监管的声明不清楚，或者客户处于受监管行业；由营销负责人或法务部门决定。\n- 发布引文（ready_to_publish）：书面批准覆盖这些文字、署名和用途，而且声明公允；发布引文，并将批准记录与引文一起归档。\n- 先取得书面批准（missing_permission）：将确切文字、署名和计划用途发送给客户，在发布前等待书面同意。\n- 核实或弱化声明（unverified_claim）：使用客户确认的数据支持相关数字，或者改写为一般性表述，并再次取得客户批准。\n- 删除敏感信息（privacy_risk）：不要按原样发布；删除个人或机密信息，或者弃用该引文，并让客户批准新文字。\n\n输入：\n- testimonial_text：将按原样发布的确切引文，如果经过编辑，还应提供原始措辞。\n- permission_record：客户同意了哪些内容：是否书面批准这段确切文字、姓名、职务、标识或照片的使用，以及任何有效期或限制。\n- intended_use：引文将出现在哪里，例如首页、付费广告、销售演示文稿、案例研究或社交媒体，以及面向哪个地区。\n- customer_details：谁提供了这段引文（职务、公司、行业）、是否仍在那里任职，以及任何敏感背景，例如医疗保健、金融、儿童或保密合同。\n\n注意事项：\n- 代言和广告规则因国家而异；这只是初步检查，不是法律意见。\n- 客户以后可能撤回批准；保留能够迅速下架引文的方式。\n- 分类器只能看到所提供的文字和记录；它无法确认批准邮件是否真实。",
    "originalPrompt": "# Customer testimonial publish readiness\n\nCheck one customer quote or testimonial before it goes on a website, ad, deck or case study and decide whether it is ready to publish, still needs the customer's written permission, makes a result claim that must be verified or softened, or exposes personal or confidential details.\n\nQuestion (choice, key \"publish_readiness\"):\nIs this testimonial ready to publish in the intended place? Check the permission record against the exact text and use, then the claims and the details it reveals. Use ready_to_publish when written approval covers this text and use and the claims are fair. Use missing_permission when approval is missing, verbal, partial or out of scope. Use unverified_claim when it states specific results or guarantees that must be backed up. Use privacy_risk when it exposes personal or confidential details. Use needs_review when facts are unclear.\n\nOptions:\n- ready_to_publish: The customer approved this exact text in writing for this kind of use, name and logo use are covered, the quote matches what they said, and any result it mentions is general or already verified.\n- missing_permission: There is no written approval, only a verbal yes, approval of an older or shorter version, approval for a different use (for example the website but not paid ads), or the person has left the company.\n- unverified_claim: The quote states specific numbers, guarantees or outcomes (savings, revenue, health or legal results) that we cannot back up with data, or it compares us with a named competitor.\n- privacy_risk: The quote or its context exposes personal or confidential details: a patient or child, a client's own customers, salaries, an unannounced deal, or internal problems of the customer's company.\n\nOutcomes:\n- Ask marketing lead (needs_review): The permission record, the quote's origin or regulated claims are unclear, or the customer is in a regulated industry; a marketing lead or legal decides.\n- Publish the quote (ready_to_publish): Written approval covers this text, attribution and use, and the claims are fair; publish it and file the approval with the quote.\n- Get written approval first (missing_permission): Send the customer the exact text, attribution and planned use and wait for a written yes before publishing.\n- Verify or soften the claim (unverified_claim): Back the number with data the customer confirms, or rewrite to a general statement the customer approves again.\n- Remove sensitive details (privacy_risk): Do not publish as is; remove personal or confidential details, or drop the quote, and get the customer's approval of the new text.\n\nInput:\n- testimonial_text: The exact quote as it would be published, plus the original wording if it was edited.\n- permission_record: What the customer agreed to: written approval of this exact text, name, title, logo or photo use, and any expiry or limits.\n- intended_use: Where the quote will appear, for example the homepage, a paid ad, a sales deck, a case study or social media, and which region.\n- customer_details: Who gave the quote (role, company, industry), whether they still work there, and any sensitive context such as healthcare, finance, children or a confidential contract.\n\nCaveats:\n- Endorsement and advertising rules differ by country; this is a first check, not legal advice.\n- A customer can withdraw approval later; keep a way to take quotes down quickly.\n- The classifier only sees the provided text and records; it cannot confirm that an approval email is genuine.",
    "translationStatus": "translated",
    "sourceUpdatedAt": "2026-11-28T07:20:57.706Z",
    "sourceCreatedAt": "2026-11-28T07:20:57.706Z",
    "source": {
      "title": "Customer testimonial publish readiness",
      "url": "https://prompts.chat/prompts/cmx02ztkg0001l207iyr1r4or_customer-testimonial-publish-readiness",
      "author": "Fatih Kadir Akın",
      "votes": 0
    },
    "sourceHash": "defbf2f0f3ca594f985826948c5e5c283b0347d354b0c82102410b4022a914ac"
  }
];
