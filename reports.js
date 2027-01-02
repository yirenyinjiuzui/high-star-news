window.REPORTS = [
  {
    "date": "2026-10-26",
    "checkedAt": "2026-10-26 15:59–16:04",
    "pick": {
      "en": "Start with PowerToys for everyday Windows tasks. If you regularly prepare documents for search or AI analysis, try MarkItDown next. Prefer a visual interface for PDF chores? Choose Stirling PDF instead. uv and Open WebUI become more useful when you already have Python or multi-model workflows.",
      "zh": "日常使用 Windows，可以先试 PowerToys。经常把文档交给搜索或 AI 分析，可以再试 MarkItDown；更习惯图形界面、主要整理 PDF，则优先 Stirling PDF。uv 和 Open WebUI 更适合已经有 Python 或多模型使用需求的人。"
    },
    "note": {
      "en": "This first edition reviews five selected public repositories, their READMEs, four release pages, and MarkItDown repository metadata. It is not an exhaustive GitHub ranking. Stars are page-rounded except MarkItDown, whose API count was checked at 15:59 (Asia/Shanghai). No previous-day snapshot exists, so daily star growth is unknown. Features are based on official materials; fit, priority, and scenarios are editorial judgments. These projects were not installed or benchmarked. English and Simplified Chinese are prepared together; switching language does not send text to a translation service.",
      "zh": "首期核对了五个候选项目的公开仓库与说明、其中四个的发布页，以及 MarkItDown 仓库元数据；并非全站排名。除 MarkItDown 在北京时间 15:59 取得精确 API 数值外，星标数均为页面约数。目前没有前一天快照，不能计算每日增量。功能事实来自官方资料，适用性、优先级及场景属于编辑判断。本期未安装或测试这些项目。中英文内容预先准备，切换语言不会将文本发送给翻译服务。"
    },
    "projects": [
      {
        "name": "PowerToys",
        "repo": "microsoft/PowerToys",
        "stars": 140000,
        "approx": true,
        "evidence": "https://github.com/microsoft/PowerToys/releases",
        "en": {
          "category": "Windows productivity · Easy start",
          "tagline": "Small utilities for the Windows tasks you repeat every day.",
          "use": "Microsoft's utility collection includes FancyZones for window layouts, PowerRename for batch renaming, Text Extractor for screen text, and Keyboard Manager for remapping keys. Installers let you use it without compiling source code.",
          "why": "It offers a concrete, low-friction way to test whether a tool improves your routine. Start with an operation you already repeat, rather than learning the entire collection. No measured time-saving claim is made here.",
          "help": [
            "Keep a browser, a PDF, and notes in a repeatable window layout while studying or comparing documents.",
            "Preview a naming rule for downloaded files, then rename test copies with a consistent date or topic."
          ],
          "fit": "A strong first choice for Windows users; it is not a macOS utility. Basic utilities are free and the repository uses the MIT license. Optional features can have additional requirements. Check the official installation guide for supported Windows versions.",
          "try": "Spend 20 minutes setting up one two-column FancyZones layout and previewing a PowerRename rule on five disposable files. Keep the utilities only if those two operations fit your routine.",
          "maintenance": "The releases page lists v0.102.2933.0 on October 21, indicating recent release activity as of this edition."
        },
        "zh": {
          "category": "Windows 效率 · 容易上手",
          "tagline": "把每天重复的 Windows 操作做得更顺手。",
          "use": "微软的实用工具集合，包含 FancyZones 窗口布局、PowerRename 批量重命名、Text Extractor 屏幕取字和 Keyboard Manager 键位调整等，可直接使用安装包，不必编译源码。",
          "why": "推荐它是为了给你一个容易验证收益的起点：从每天重复的操作入手，只试真正需要的功能。本期未测量节省时间，不承诺安装后一定提升效率。",
          "help": [
            "阅读或比较资料时，把浏览器、PDF 和笔记固定在熟悉的窗口区域。",
            "为下载资料添加统一的日期或主题；先在测试副本上预览命名规则，再应用。"
          ],
          "fit": "适合日常使用 Windows 的人，不适用于 macOS。基础工具免费，仓库采用 MIT 许可证；部分可选功能有额外要求。支持的 Windows 版本以官方安装文档为准。",
          "try": "用 20 分钟建立一个双栏窗口布局，对五个可丢弃的测试文件预览一次批量重命名。能顺利重复这两项操作，再决定是否保留常驻。",
          "maintenance": "发布页列出 10 月 21 日的 v0.102.2933.0，说明本期核查时近期仍有版本交付。"
        }
      },
      {
        "name": "MarkItDown",
        "repo": "microsoft/markitdown",
        "stars": 192245,
        "approx": false,
        "evidence": "https://api.github.com/repos/microsoft/markitdown",
        "en": {
          "category": "Document preparation · Some command-line setup",
          "tagline": "Turn office files into structured text for search and analysis.",
          "use": "This Microsoft Python utility converts formats including PDF, Word, PowerPoint, and Excel to Markdown. It focuses on text and structure such as headings, lists, and tables, rather than reproducing the original page layout.",
          "why": "Recommend it as the preparation step between receiving documents and analyzing them. A consistent text format can make material easier to search and process. Summaries, answers, and fact checking still require other tools and judgment.",
          "help": [
            "Convert course or training documents before drafting a topic outline, then check important statements against the originals.",
            "Normalize project descriptions into searchable text so you can compare the same requirement across several files."
          ],
          "fit": "Useful for repeated conversion tasks and people comfortable with a terminal. The README currently requires Python 3.10–3.14. The repository uses MIT licensing. OCR, image descriptions, and optional services can require extra dependencies, configuration, or paid calls; scanned pages are not guaranteed to work out of the box.",
          "try": "In an isolated environment, install the dependencies for one format and run: markitdown sample.pdf -o sample.md. Check one heading, one table, and a paragraph in a non-sensitive text PDF. This example was not executed for the report.",
          "maintenance": "Public repository metadata reported archived=false and a last push at 2026-10-23 17:04 UTC. Recent pushes do not prove that every conversion works correctly."
        },
        "zh": {
          "category": "资料转换 · 需要少量命令行配置",
          "tagline": "把办公文档变成适合检索和分析的结构化文字。",
          "use": "微软的 Python 工具，可把 PDF、Word、PowerPoint 和 Excel 等转为 Markdown，侧重保留标题、列表和表格等文字结构，不追求原文件版式的高保真复刻。",
          "why": "推荐目的是打通拿到文档与分析内容之间的预处理步骤。统一文字格式有助于检索和后续处理，但摘要、回答和事实核对仍需其他工具与人工判断。",
          "help": [
            "把课件或培训资料转换成文本，再整理主题提纲；关键结论回到原件核对。",
            "把多份项目说明统一成可搜索的文字，比较同一个要求在不同文件里的表述。"
          ],
          "fit": "适合经常批量转换资料、愿意使用终端的人。当前说明要求 Python 3.10 至 3.14，仓库为 MIT 许可。文字识别、图像描述及可选服务可能需要额外依赖、配置或付费调用，不能假设扫描件开箱即用。",
          "try": "在独立环境安装所需格式的依赖，用一份非敏感文本型 PDF 尝试 markitdown sample.pdf -o sample.md。检查标题、表格与一段正文，再判断是否适用；本期未运行此示例。",
          "maintenance": "公开元数据显示仓库未归档，最近推送为 2026-10-23 17:04 UTC。近期有推送不代表每种文件都能正确转换。"
        }
      },
      {
        "name": "Stirling PDF",
        "repo": "Stirling-Tools/Stirling-PDF",
        "stars": 95000,
        "approx": true,
        "evidence": "https://github.com/Stirling-Tools/Stirling-PDF/releases",
        "en": {
          "category": "PDF workflow · Visual tools",
          "tagline": "One place for the PDF chores that interrupt real work.",
          "use": "A PDF platform with a desktop client, browser interface, and self-hosting options. Its tools include merging, splitting, compression, conversion, OCR, signatures, and redaction, with APIs and workflows for repeated operations.",
          "why": "It can consolidate common document chores into one familiar interface. Local or self-hosted use can also give you more control over where files are processed, depending on the chosen deployment and feature.",
          "help": [
            "Combine supporting documents into a submission PDF, reorder pages, and compress it to meet an upload size limit.",
            "Extract a chapter from a long document, or try OCR on scanned pages before searching the resulting text."
          ],
          "fit": "A practical choice for frequent PDF preparation; simply reading PDFs does not justify another service. Desktop use is easier than maintaining a server. The project is open-core: do not assume every feature or business use is free. Review current licensing and plans. Check formulas, tables, and OCR output before relying on conversions.",
          "try": "Follow the official desktop instructions and spend 20 minutes merging two test files, splitting selected pages, and compressing a copy. Check the page order, page count, legibility, and output size.",
          "maintenance": "The releases page lists v3.2.2 on October 24, with viewer fixes and annotation improvements."
        },
        "zh": {
          "category": "PDF 处理 · 提供图形界面",
          "tagline": "把打断工作的 PDF 小任务集中处理。",
          "use": "提供桌面端、浏览器界面和自托管方式的 PDF 平台，支持合并、拆分、压缩、转换、文字识别、签名和涂黑等，并提供接口与重复任务工作流。",
          "why": "推荐目的是把常见文档操作集中到熟悉的入口。选择本地或自托管方式时，也能更直接地控制文件处理位置；具体仍取决于部署方式和使用的功能。",
          "help": [
            "提交材料前合并多份证明，调整页序，再按上传体积限制压缩。",
            "从长文档中拆出指定章节，或尝试识别扫描页中的文字以便检索。"
          ],
          "fit": "适合经常整理 PDF 的人；只阅读文件时无需增加一套服务。桌面端起步相对简单，自托管需要维护环境。项目采用开放核心模式，不应假设全部功能或商业使用免费；需核对当前许可证和方案。公式、表格和识别结果应抽查。",
          "try": "按官方文档选择桌面版，用 20 分钟对测试文件完成合并、拆页和压缩，再检查页数、顺序、清晰度与输出体积。",
          "maintenance": "发布页列出 10 月 24 日的 v3.2.2，包含查看器修复和批注改进。"
        }
      },
      {
        "name": "uv",
        "repo": "astral-sh/uv",
        "stars": 91200,
        "approx": true,
        "evidence": "https://github.com/astral-sh/uv/releases",
        "en": {
          "category": "Python development · Terminal workflow",
          "tagline": "Make Python environments easier to create and rebuild.",
          "use": "Astral's Python package and project manager handles Python versions, virtual environments, dependencies, lockfiles, and scripts. It supports Windows, macOS, and Linux.",
          "why": "Environment setup often blocks the first attempt to run a Python project from GitHub. Bringing those steps together and recording dependencies makes a future setup less dependent on memory. Installation speed still depends on your network and packages; no benchmark was run here.",
          "help": [
            "Give a data-cleaning script its own project and dependency record, so another machine has a clearer setup path.",
            "Try a Python tool in an isolated project environment to reduce conflicts with unrelated projects."
          ],
          "fit": "A good fit for Python users willing to learn a few terminal commands, with little immediate benefit if you never run Python. Licensing is Apache-2.0 or MIT. Lockfiles do not solve missing data, GPU drivers, or operating-system libraries. There is no need to replace a working Conda setup just to follow a trend.",
          "try": "In a disposable directory, try uv init demo, enter demo, run uv add requests, and run uv run python -c \"import requests; print(requests.__version__)\". Inspect pyproject.toml and uv.lock. These commands are suggestions, not an executed test.",
          "maintenance": "The releases page marks 0.13.5 as latest. GitHub shows October 22, while the release text says October 21; these are recorded as separate source dates."
        },
        "zh": {
          "category": "Python 开发 · 终端工作流",
          "tagline": "让 Python 环境更容易建立和重建。",
          "use": "Astral 的 Python 包与项目管理器，支持管理 Python 版本、虚拟环境、依赖、锁定文件和脚本，适用于 Windows、macOS 与 Linux。",
          "why": "运行 GitHub 上的 Python 工具时，环境配置往往是第一道门槛。集中管理这些步骤并记录依赖，有助于减少重建环境时的猜测；安装速度受网络与包类型影响，本期未做性能测试。",
          "help": [
            "为数据清洗脚本建立独立项目与依赖记录，让换电脑时有清楚的配置依据。",
            "在项目环境中试用 Python 工具，减少与其他项目共用环境导致的冲突。"
          ],
          "fit": "适合使用 Python、愿意学习少量终端命令的人；不运行 Python 时即时收益有限。采用 Apache-2.0 或 MIT 双许可。锁定文件不能自动解决缺少数据、显卡驱动和系统库的问题，也无需为了追热点替换已经稳定的 Conda 环境。",
          "try": "在测试目录依次尝试 uv init demo、进入 demo、uv add requests，再使用 uv run 运行导入 requests 的简短脚本。查看 pyproject.toml 与 uv.lock 的区别；这些是建议步骤，本期未实际执行。",
          "maintenance": "发布页将 0.13.5 标为最新，页面显示 10 月 22 日，正文记载 10 月 21 日，按两个来源日期分别记录。"
        }
      },
      {
        "name": "Open WebUI",
        "repo": "open-webui/open-webui",
        "stars": 156800,
        "approx": true,
        "evidence": "https://github.com/open-webui/open-webui/releases",
        "en": {
          "category": "AI workspace · Deployment required",
          "tagline": "A shared interface for local models and compatible cloud APIs.",
          "use": "A self-hosted AI interface that connects to Ollama and OpenAI-compatible services, with model configuration, knowledge features, and tool extensions. It provides the interface; the connected model supplies the underlying answer capability.",
          "why": "Consider it when you already use several model services or want a local-model workspace. One interface can make switching between them more consistent. For occasional chat, its setup and maintenance may outweigh the benefit.",
          "help": [
            "Connect a local model and a cloud API, then compare their summaries or rewrites of the same public text.",
            "Configure questions over a small collection of public documents, then verify whether answers can be traced to the actual source text."
          ],
          "fit": "Best for users with an existing model service and basic deployment knowledge. Cloud API credits are not included; local inference needs suitable memory, storage, and possibly a GPU. A self-hosted interface can still send data to cloud models or tools. Review the current license before rebranding or redistribution. Retrieval does not eliminate model errors.",
          "try": "First choose local inference or a cloud API and read the deployment guide. If your environment is ready, connect one model and test a summary, a question, and source verification on public text. Otherwise, use the first 30 minutes to assess requirements.",
          "maintenance": "The releases page lists v0.12.4 on October 25, showing recent update activity at the time of this edition."
        },
        "zh": {
          "category": "AI 工作台 · 需要部署环境",
          "tagline": "用一个界面连接本地模型与兼容的云端接口。",
          "use": "可自托管的 AI 界面，支持 Ollama 和兼容 OpenAI 接口的服务，并提供模型配置、知识功能和工具扩展。它负责交互，回答能力来自实际连接的模型。",
          "why": "推荐给已经使用多个模型服务，或准备建立本地模型工作台的人。统一入口有助于按任务选择模型；偶尔聊天时，搭建和维护成本可能高于收益。",
          "help": [
            "连接本地模型与云端接口，对同一份公开短文分别测试摘要或改写效果。",
            "围绕少量公开文档配置问答，再检查回答能否追溯到实际原文。"
          ],
          "fit": "更适合已有模型服务且了解基本部署的人。工具不附赠云端模型额度，本地推理需要适当的内存、存储，可能还需要显卡。自托管界面仍可能把数据发送给云端模型或外部工具；改品牌或分发前需查看当前许可证。检索不能消除模型错误。",
          "try": "先决定使用本地模型还是云接口，并阅读部署说明。环境已就绪时连接一个模型，用公开短文测试摘要、提问和原文核查；否则先用 30 分钟评估资源要求。",
          "maintenance": "发布页列出 10 月 25 日的 v0.12.4，说明本期核查时近期仍有更新。"
        }
      }
    ]
  },
  {
    "date": "2026-10-27",
    "checkedAt": "2026-10-27 16:03–16:05",
    "pick": {
      "en": "Try LocalSend first if you move files between a phone and computer: one successful transfer gives an immediate, observable result. For organizing study notes or research summaries, try Joplin next. Excalidraw is the easiest browser-based alternative when your main need is explaining an idea visually. Save Syncthing for recurring folder synchronization, and ripgrep for text-heavy or coding workflows.",
      "zh": "如果常在手机和电脑之间传资料，先试 LocalSend，一次成功传输就能验证是否合适。整理学习笔记或研究摘要，可以再试 Joplin；主要需要画图解释想法，则选浏览器里的 Excalidraw。Syncthing 留给持续同步文件夹的需求，ripgrep 更适合大量文本或代码检索。"
    },
    "note": {
      "en": "Checked on October 27, 2026, at 16:03–16:05 Asia/Shanghai; this is the actual research time, not a claim that the scheduled 09:00 run happened on time. Selection combines a GitHub productivity search with five manually chosen, non-repeating candidates. All five have over 10,000 stars and were not archived at the check. Star counts are exact API snapshots, not daily growth. These repositories were absent from yesterday's edition, so no comparable previous-day snapshot is available. Features and platforms were checked against official READMEs; maintenance statements use repository pushed_at metadata, which is not a release date or proof that every feature is stable. Joplin's root LICENSE and Syncthing's getting-started and file-versioning documentation were also checked. Recommendations, scenarios, and priorities are editorial judgments; no recommended software was installed, run, or benchmarked. The website's existing English/Chinese controls and both README language buttons are preserved. GitHub Pages was not enabled at this check; repository publication does not mean the website has been deployed.",
      "zh": "实际核查时间为北京时间 2026 年 10 月 27 日 16:03–16:05，并不表示原计划 09:00 已准时执行。本期结合 GitHub 效率主题搜索和人工候选筛选，五个项目均超过一万星，核查时未归档，且与昨天不重复。星标来自 API 精确快照，不是每日增量；昨天没有这些项目的可比快照，因此不能计算日增量。功能与平台根据官方说明核查；维护情况采用仓库最近推送时间，并非版本发布日期，也不能证明全部功能稳定。另核对了 Joplin 根许可证、Syncthing 入门与文件版本管理文档。推荐理由、场景及优先级属于编辑判断，未安装、运行或测试这些推荐软件。既有网页中英文切换及两份自述文件的语言按钮均保留。核查时 GitHub Pages 尚未启用，发布仓库文件不等于网站已经部署。"
    },
    "projects": [
      {
        "name": "LocalSend",
        "repo": "localsend/localsend",
        "stars": 95963,
        "approx": false,
        "evidence": "https://api.github.com/repos/localsend/localsend",
        "en": {
          "category": "Nearby file transfer · Easy start",
          "tagline": "Move files between nearby devices without a cloud detour.",
          "use": "A free, open-source app for sending files and messages over a local network, without an internet connection or third-party transfer server. Official downloads cover Windows, macOS, Linux, Android, and iOS. The README describes HTTPS-based communication between devices.",
          "why": "Its purpose in this shortlist is to remove a small, repeated handoff problem: getting material from one device to another. It is most useful when those devices can reach each other on the same network. It is not a recommendation for unattended folder synchronization or sending a file to someone across the internet.",
          "help": [
            "Move a phone's lecture photos or scanned notes to a computer before sorting them into a study folder, without first attaching them to a chat message.",
            "Send a presentation draft from one nearby laptop to another before a meeting, then check that the recipient received the intended file."
          ],
          "fit": "Good for mixed-device households or workspaces. The repository uses Apache-2.0 licensing and the app is free. Install it on both devices and use a network that permits local device communication. Guest-network isolation or firewall rules can prevent discovery; follow the official troubleshooting steps rather than weakening network protections. Throughput depends on the network and devices.",
          "try": "In 15–20 minutes, install from the official distribution links on two compatible devices you control. Send one non-sensitive text file or photo, accept it on the receiver, and open the result. Check the receiver name and destination folder before attempting a larger batch. No transfer was performed for this report.",
          "maintenance": "API snapshot: 95,963 stars, not archived; last repository push 2026-10-25 12:11 UTC. Source: repository metadata. The README's download and troubleshooting sections provide the starting instructions."
        },
        "zh": {
          "category": "附近设备传文件 · 容易上手",
          "tagline": "让附近设备直接传文件，减少绕行云端的步骤。",
          "use": "免费的开源应用，可通过局域网发送文件和消息，无需互联网连接或第三方中转服务器。官方下载覆盖 Windows、macOS、Linux、Android 和 iOS，说明文档介绍了设备之间基于 HTTPS 的通信方式。",
          "why": "推荐目的是解决反复出现的小问题：把资料从一台设备交到另一台设备。两台设备在同一网络内可以互相访问时更实用。它适合单次传输，不用于代替无人值守的文件夹同步，也不能理解为跨互联网给任意人发文件。",
          "help": [
            "把手机拍摄的课堂照片或扫描笔记传到电脑，再整理进学习目录，减少先发聊天附件的步骤。",
            "开会前把演示文稿从一台附近电脑传到另一台，随后核对接收方和文件内容。"
          ],
          "fit": "适合同时使用多种设备的人。仓库采用 Apache-2.0 许可，应用免费。双方都需要安装，并使用允许设备互通的网络。访客网络隔离或防火墙规则可能影响发现设备，应按官方排障说明处理，不随意降低网络防护；速度取决于网络与设备。",
          "try": "用 15 至 20 分钟从官方渠道在两台自有兼容设备上安装，用一份非敏感文本或照片尝试传输，在接收端确认并打开结果。先检查设备名与保存位置，再考虑大量传输。本期未实际传文件。",
          "maintenance": "API 快照为 95,963 星，未归档；最近仓库推送为 2026-10-25 12:11 UTC。依据为仓库元数据，下载与排障步骤可见官方说明。"
        }
      },
      {
        "name": "Joplin",
        "repo": "laurent22/joplin",
        "stars": 56895,
        "approx": false,
        "evidence": "https://api.github.com/repos/laurent22/joplin",
        "en": {
          "category": "Notes and study organization · Easy to moderate",
          "tagline": "Keep searchable notes available even when you are offline.",
          "use": "An offline-first note-taking and to-do application with notebooks, tags, full-text search, Markdown, and attachments. Official clients cover Windows, macOS, Linux, Android, and iOS. It can import Markdown and Evernote exports, and offers browser clipping and synchronization options.",
          "why": "Recommend it when the bottleneck is retrieving your own notes, rather than producing more of them. A small notebook-and-tag convention can connect reading notes, open questions, and follow-up tasks. It does not automatically validate citations or replace a dedicated reference manager.",
          "help": [
            "Keep each course or learning topic in a notebook; add a source link, a short summary, and an unresolved question to each reading note.",
            "Build a searchable record of project decisions and troubleshooting notes, so the next similar issue starts from your previous reasoning."
          ],
          "fit": "Useful for people who want local access plus optional cross-device sync. The application is free; Joplin Cloud is a separate paid service, while other sync targets have their own requirements. End-to-end encryption is supported but must be configured. The root LICENSE specifies AGPL-3.0-or-later with directory-specific exceptions and separate branding terms; do not assume every component shares one license. A stable existing notes workflow may be preferable to migrating immediately.",
          "try": "Spend 20–30 minutes creating one notebook and three notes from non-sensitive material. Tag them, search for a phrase, export a Markdown copy, and confirm you can read it outside the app. Evaluate this basic loop before configuring sync or importing a large archive.",
          "maintenance": "API snapshot: 56,895 stars, not archived; last repository push 2026-10-27 00:06 UTC. Platform, offline, search, and sync claims come from the README; licensing was checked in the root LICENSE."
        },
        "zh": {
          "category": "笔记与学习整理 · 低至中等门槛",
          "tagline": "离线也能查看和搜索自己的笔记。",
          "use": "以离线使用为先的笔记和待办应用，提供笔记本、标签、全文搜索、Markdown 和附件。官方客户端覆盖 Windows、macOS、Linux、Android 与 iOS，可导入 Markdown 和 Evernote 导出资料，也提供网页剪藏与同步选项。",
          "why": "推荐给主要难点在于找回已有笔记的人。简单的笔记本与标签约定，可以把阅读摘要、待解决问题和后续任务联系起来。它不会自动验证引文，也不能直接替代专业文献管理器。",
          "help": [
            "为课程或学习主题建立笔记本，每篇阅读笔记保留来源链接、简短摘要和一个未解决问题。",
            "记录项目决策与排障经过，下次遇到类似问题时可以找到此前的判断过程。"
          ],
          "fit": "适合希望本地可用、按需跨设备同步的人。应用免费，Joplin Cloud 是单独收费的服务，其他同步目标也有自身要求。支持端到端加密，但需配置。根许可证为 AGPL-3.0-or-later，同时有子目录例外及品牌条款，不能假设所有组件许可相同；现有笔记流程稳定时不必立刻迁移。",
          "try": "用 20 至 30 分钟建立一个笔记本和三篇非敏感笔记，添加标签、搜索短语，再导出 Markdown 并确认能在应用之外阅读。先验证这套基本流程，再考虑配置同步或导入全部旧笔记。",
          "maintenance": "API 快照为 56,895 星，未归档；最近仓库推送为 2026-10-27 00:06 UTC。平台、离线、搜索与同步能力来自官方说明，许可另核对根 LICENSE 文件。"
        }
      },
      {
        "name": "Syncthing",
        "repo": "syncthing/syncthing",
        "stars": 89792,
        "approx": false,
        "evidence": "https://api.github.com/repos/syncthing/syncthing",
        "en": {
          "category": "Continuous folder sync · Moderate setup",
          "tagline": "Keep selected folders aligned between computers you control.",
          "use": "A continuous file-synchronization program for two or more devices. You pair devices using their IDs and choose which folders to share. The core includes a browser administration interface; the README links to Windows, macOS, and Linux GUI wrappers and official setup documentation.",
          "why": "Recommend it for a repeated folder workflow where manually sending the latest copy has become unreliable. Unlike a one-off transfer app, it keeps watching the selected folders. Use it for ordinary file directories, not an application's live database unless that application explicitly supports such use.",
          "help": [
            "Keep a folder of exported Markdown notes and reference text aligned between a desktop and laptop, without manually selecting files each time.",
            "Maintain the same non-sensitive project assets on two computers, while keeping unrelated directories outside the shared folder."
          ],
          "fit": "Free software under MPL-2.0, with moderate setup and ongoing device-management needs. Synchronization is not an independent backup: deletions and replacements can propagate. Official versioning documentation says version history is off by default and applies to changes received from another device, not every local edit. Keep a separate backup and check platform-specific clients; this core repository does not establish equivalent support on every phone platform.",
          "try": "Use 30 minutes to read the getting-started guide, pair two computers, and share only a new folder containing disposable files. Verify one edit propagates. Read the versioning settings before using important data. If you have only one suitable device, finish the setup plan instead of forcing a live trial. Official guides: https://docs.syncthing.net/intro/getting-started.html and https://docs.syncthing.net/users/versioning.html.",
          "maintenance": "API snapshot: 89,792 stars, not archived; last repository push 2026-10-27 01:21 UTC. README and official setup/versioning documentation were checked. This recommendation is about the core desktop synchronization workflow."
        },
        "zh": {
          "category": "持续同步文件夹 · 中等配置门槛",
          "tagline": "让自己管理的电脑保持选定文件夹一致。",
          "use": "面向两台或更多设备的持续文件同步程序，通过设备 ID 配对并选择共享文件夹。核心程序带浏览器管理界面，官方说明链接到 Windows、macOS 与 Linux 的图形封装及入门文档。",
          "why": "推荐给反复需要手动发送最新文件、容易混淆版本的人。它会持续关注选定文件夹，而不是只发送一次。适合普通文件目录；应用程序的实时数据库只有在该应用明确支持时才考虑使用。",
          "help": [
            "在台式机和笔记本之间同步导出的 Markdown 笔记与参考文本，不必每次逐个选择文件。",
            "让两台电脑拥有一致的非敏感项目素材，只共享相关目录，其他文件不加入同步。"
          ],
          "fit": "采用 MPL-2.0 许可的软件，免费，但需配置并持续管理设备。同步不等于独立备份，删除和覆盖也可能传播。官方版本管理说明指出，默认不保留旧版本，启用后主要记录从其他设备接收的变更，并非所有本地编辑；重要资料仍需单独备份。核心仓库也不能证明每种手机平台都有等同客户端。",
          "try": "用 30 分钟阅读入门说明、配对两台电脑，只共享装有测试文件的新目录，验证一次编辑能否传播。使用重要资料前先了解版本设置。只有一台合适设备时先完成配置计划。官方入门：https://docs.syncthing.net/intro/getting-started.html；版本管理：https://docs.syncthing.net/users/versioning.html。",
          "maintenance": "API 快照为 89,792 星，未归档；最近仓库推送为 2026-10-27 01:21 UTC。核对了官方说明、入门和版本管理文档。本项推荐以核心桌面同步流程为主。"
        }
      },
      {
        "name": "ripgrep",
        "repo": "BurntSushi/ripgrep",
        "stars": 69483,
        "approx": false,
        "evidence": "https://api.github.com/repos/BurntSushi/ripgrep",
        "en": {
          "category": "Text and code search · Terminal basics",
          "tagline": "Find matching lines across a directory instead of opening files one by one.",
          "use": "A command-line search tool, invoked as rg, that recursively searches text using literal strings or regular expressions. It supports Windows, macOS, and Linux. By default it respects ignore rules and skips hidden and binary files; file-type filters and line-number output help narrow the search.",
          "why": "Recommend it as a retrieval tool for text-heavy work. If you know a phrase but not which file contains it, directory-wide search can provide a short list of locations. It is a literal/regex search tool, not a semantic question-answering system, and no speed benchmark was run for this edition.",
          "help": [
            "Search a folder of Markdown notes for a concept or exact quotation, then open the matching files with line numbers for context.",
            "Locate a configuration key or error message across a code checkout before changing anything, and compare where the same text appears."
          ],
          "fit": "A good fit for people comfortable with a terminal and text-based files. The README offers MIT or Unlicense licensing. Scanned PDFs and Word documents need appropriate text extraction rather than being treated as plain text. A no-match result does not prove a phrase is absent from ignored, hidden, binary, or differently encoded material. Regex syntax also changes how patterns are interpreted.",
          "try": "In 15–20 minutes, install from an official release or documented package source. In a folder containing three test Markdown files, compare rg -n -F \"project deadline\" . with rg -n -g \"*.md\" \"deadline\" . . Check the matching line and its context. These are suggested commands, not a software execution performed for this report.",
          "maintenance": "API snapshot: 69,483 stars, not archived; last repository push 2026-10-23 20:00 UTC. Default filtering, supported platforms, licensing, and search options were checked in the official README."
        },
        "zh": {
          "category": "文本与代码搜索 · 需要终端基础",
          "tagline": "跨目录定位匹配行，减少逐个打开文件。",
          "use": "命令名为 rg 的文本搜索工具，可递归检索普通字符串或正则表达式，支持 Windows、macOS 和 Linux。默认遵守忽略规则，跳过隐藏及二进制文件，并提供文件类型筛选和行号输出。",
          "why": "推荐目的是改善大量文本的检索。只记得一句话、却不知道在哪个文件时，可以先找出少量候选位置。它提供字符串或正则搜索，不是语义问答系统；本期也没有进行速度测试。",
          "help": [
            "在 Markdown 笔记目录里查找某个概念或准确引文，结合行号回到相关文件查看上下文。",
            "修改代码之前，先跨整个项目定位配置键或报错文本，比较同样内容出现在哪里。"
          ],
          "fit": "适合愿意使用终端、主要处理文本文件的人。官方说明提供 MIT 或 Unlicense 许可。扫描 PDF 和 Word 文件需要合适的文字提取流程，不能直接当纯文本处理。未找到结果不代表忽略、隐藏、二进制或其他编码资料中一定不存在，正则符号也会改变匹配含义。",
          "try": "用 15 至 20 分钟按官方渠道安装，在含三份测试 Markdown 的目录中，比较 rg -n -F \"project deadline\" . 和 rg -n -g \"*.md\" \"deadline\" . 的结果，核对匹配行和上下文。本期未安装或执行这些建议命令。",
          "maintenance": "API 快照为 69,483 星，未归档；最近仓库推送为 2026-10-23 20:00 UTC。默认过滤、平台、许可与搜索选项根据官方 README 核查。"
        }
      },
      {
        "name": "Excalidraw",
        "repo": "excalidraw/excalidraw",
        "stars": 134629,
        "approx": false,
        "evidence": "https://api.github.com/repos/excalidraw/excalidraw",
        "en": {
          "category": "Visual explanation · Browser-based start",
          "tagline": "Sketch a flow, a system, or a rough interface before polishing slides.",
          "use": "An open-source whiteboard editor with a hand-drawn appearance, shapes, arrows, text, images, and reusable shape libraries. It exports PNG, SVG, and editable .excalidraw files. The hosted app adds collaboration, local browser autosave, shareable links, and offline-capable PWA behavior.",
          "why": "Recommend it when a visual explanation could reveal missing steps or relationships faster than another page of prose. Rough diagrams can help you discuss an idea before investing in a polished presentation. A diagram still needs accurate labels and evidence; appearance does not validate a technical argument.",
          "help": [
            "Draw a research or software workflow with inputs, processing steps, and outputs, then use the diagram to ask where assumptions or dependencies are missing.",
            "Sketch a proposed screen or learning plan as simple boxes and arrows, export an image for discussion, and retain the editable file for later revision."
          ],
          "fit": "Useful for learners, writers, and developers who need informal visual explanations. The editor is free and MIT-licensed; Excalidraw+ is a separate commercial offering. Hosted-app features are not automatically identical to embedding the npm editor. Browser autosave should not be your only durable copy: export the editable file. Read sharing behavior before using sensitive material.",
          "try": "Spend 15–20 minutes in the official editor at https://excalidraw.com/ using public or invented content. Draw five labeled boxes and their arrows, export a PNG and an .excalidraw file, then reopen the editable export. No hosted editor session or sharing action was performed for this report.",
          "maintenance": "API snapshot: 134,629 stars, not archived; last repository push 2026-10-26 22:29 UTC. README sections distinguish editor capabilities from the hosted app's additional functionality."
        },
        "zh": {
          "category": "可视化解释 · 浏览器即可起步",
          "tagline": "先用草图说明流程、系统或界面，再考虑精修演示稿。",
          "use": "具有手绘风格的开源白板，提供形状、箭头、文字、图片和形状库，可导出 PNG、SVG 与可继续编辑的 .excalidraw 文件。官方托管应用另提供协作、浏览器本地自动保存、分享链接与支持离线的渐进式网页应用功能。",
          "why": "推荐给需要借助图形发现步骤或关系遗漏的人。先画粗略示意图，便于在投入精修演示稿之前讨论想法。图形仍需准确标注和证据，美观并不能证明技术论点成立。",
          "help": [
            "把研究或软件流程画成输入、处理与输出，借助图示查找遗漏的假设和依赖。",
            "用简单方框与箭头画出拟议界面或学习计划，导出图片讨论，同时保留可编辑文件继续修改。"
          ],
          "fit": "适合需要非正式图示的学习者、写作者和开发者。编辑器免费且采用 MIT 许可，Excalidraw+ 是单独的商业服务；托管应用的功能不等于嵌入 npm 编辑器后自动全部具备。浏览器自动保存不应作为唯一长期副本，应导出可编辑文件，敏感资料使用前先了解分享行为。",
          "try": "用 15 至 20 分钟打开官方编辑器 https://excalidraw.com/，使用公开或虚构内容画五个带标签的方框和箭头，导出 PNG 与 .excalidraw 文件，再重新打开可编辑导出文件。本期未操作托管编辑器或执行分享。",
          "maintenance": "API 快照为 134,629 星，未归档；最近仓库推送为 2026-10-26 22:29 UTC。官方说明区分编辑器本身与托管应用的附加能力。"
        }
      }
    ]
  },
  {
    "date": "2026-10-28",
    "checkedAt": "2026-10-28 16:06–16:55",
    "pick": {
      "en": "Today's theme is a small terminal toolbox. Start with fd if finding the right filename is your main frustration, or jq if you regularly inspect API responses and JSON exports. bat helps you read the resulting files; fzf helps choose from long lists; delta helps review changes before committing. Try one tool against a real recurring task before combining them. If you rarely use a terminal, today's selection is lower priority than yesterday's visual and device-transfer tools.",
      "zh": "今天聚焦小型终端工具箱：经常找不到文件名，可以先试 fd；需要检查接口返回值或 JSON 导出数据，可以先试 jq。bat 帮助阅读文件，fzf 帮助从长列表中选择，delta 帮助提交前检查改动。先用一个工具验证真实的重复任务，再考虑组合使用。很少使用终端的人，可以优先回看昨天的图形和跨设备工具。"
    },
    "note": {
      "en": "Research was checked on October 28, 2026, at 16:06–16:55 Asia/Shanghai. This is the actual checking window, not a claim of an on-time 09:00 execution. This edition intentionally focuses on five developer/terminal utilities selected by practical role, not a global popularity ranking. All five had at least 10,000 stars and were unarchived in the repository API snapshots. Counts are exact snapshots and are not daily star gains; these candidates have no comparable snapshot in prior editions. Official READMEs and repository metadata support the feature and maintenance descriptions; additional license files were checked for fd, bat, fzf, and delta. jq's README explains its code, documentation, and included-library license distinctions. Last-push timestamps are not release dates and do not prove product quality. Proposed benefits and priorities are editorial judgments. No recommended tool was installed, run, or benchmarked. A secondary documentation web lookup was unavailable; the report relies on the successfully retrieved official repository materials. Existing website language controls, README language buttons, and earlier editions are preserved. GitHub Pages remained disabled when checked; uploading repository files is not website deployment.",
      "zh": "实际核查窗口为北京时间 2026 年 10 月 28 日 16:06–16:55，不表示原计划 09:00 已准时执行。本期按实际分工挑选五个开发与终端工具，并非全站热度排名。仓库 API 快照显示五个项目均超过一万星且未归档，星标为当次精确值，不是每日新增；这些候选在前几期没有可比快照，不能计算日增量。功能和维护情况根据成功读取的官方说明与仓库元数据核查，另检查 fd、bat、fzf 和 delta 的许可文件；jq 的官方说明区分了代码、文档和所含第三方库的许可。最近推送时间不是版本发布日期，也不证明产品质量。收益与优先级属于编辑判断，未安装、运行或测试这些推荐工具。补充文档的网页检索不可用，本期以已成功读取的官方仓库资料为依据。保留网页语言切换、自述文件双语按钮与历史版次。核查时 GitHub Pages 仍未启用，上传文件不等于网站部署。"
    },
    "projects": [
      {
        "name": "jq",
        "repo": "jqlang/jq",
        "stars": 35982,
        "approx": false,
        "evidence": "https://api.github.com/repos/jqlang/jq",
        "en": {
          "category": "Structured data · Terminal basics",
          "tagline": "Ask precise questions of JSON without writing a full script.",
          "use": "A lightweight command-line JSON processor for selecting fields, filtering arrays, mapping records, and transforming structured data. The README describes a portable C implementation with no runtime dependencies and links to standalone release executables. Its filters operate on JSON values, rather than treating the file as unstructured text.",
          "why": "Recommend it when you repeatedly open an API response or exported JSON just to retrieve a few fields. A short saved filter makes the extraction explicit and repeatable. It is useful between a raw response and a spreadsheet or script, but it does not infer the meaning of fields or decide whether the source data is correct.",
          "help": [
            "Extract project names and star counts from an already-downloaded JSON export, instead of copying them one record at a time.",
            "Filter a list of task records by an explicit status and inspect only the fields needed for a report; keep the original export for comparison."
          ],
          "fit": "Good for people comfortable with terminal commands and nested data. Official release binaries are the easiest starting point; choose the asset for your operating system. The README states MIT licensing for jq code, CC BY 3.0 for documentation, and separate ICU terms for included decNumber code. JSON input, filter syntax, shell quoting, and missing fields still need care. For substantial multi-step business logic, an ordinary script may be clearer.",
          "try": "Spend 20 minutes making a disposable sample.json with three objects in an items array, each with name and status fields. Try jq '.items[] | select(.status == \"open\") | .name' sample.json using quoting appropriate to your shell. Compare each output to the source and try a missing field. No command was executed for this report.",
          "maintenance": "Snapshot: 35,982 stars; not archived; last repository push 2026-10-25 05:40 UTC. Features and license distinctions were checked in the official README. The push timestamp is maintenance evidence, not a release date."
        },
        "zh": {
          "category": "结构化数据处理 · 需要终端基础",
          "tagline": "对 JSON 做准确筛选，不必先写完整脚本。",
          "use": "轻量的命令行 JSON 处理器，可提取字段、筛选数组、映射记录和转换结构。官方说明介绍了使用可移植 C 编写、无运行时依赖的实现，并提供独立发布文件入口。它按 JSON 数据结构工作，而不是把文件当作没有层级的文字。",
          "why": "推荐给经常打开接口返回值或 JSON 导出文件、只为找出几个字段的人。保存简短筛选表达式，可以让提取规则明确且便于重复。适合连接原始返回值与表格或脚本，但不能推断字段含义，也不会判断源数据是否真实正确。",
          "help": [
            "从已下载的 JSON 导出资料中提取项目名和星标数，减少逐条复制。",
            "按明确状态筛选任务记录，只查看报告需要的字段，同时保留原始文件供核对。"
          ],
          "fit": "适合愿意使用终端并理解嵌套数据的人，可从适配操作系统的官方发布文件起步。README 说明代码为 MIT 许可、文档为 CC BY 3.0，所含 decNumber 代码另有 ICU 条款。仍需注意 JSON 格式、表达式、终端引号及缺失字段；较复杂的多步骤业务逻辑可能用普通脚本更清楚。",
          "try": "用 20 分钟准备含三条测试记录的 sample.json，items 数组内各记录有 name 和 status 字段。按当前终端的引号规则尝试 jq '.items[] | select(.status == \"open\") | .name' sample.json，逐项与原文比较，再试缺失字段。本期未运行命令。",
          "maintenance": "快照为 35,982 星，未归档；最近仓库推送为 2026-10-25 05:40 UTC。功能与许可区别来自官方 README，推送时间仅用于了解维护活动，不是版本发布日期。"
        }
      },
      {
        "name": "fd",
        "repo": "sharkdp/fd",
        "stars": 44878,
        "approx": false,
        "evidence": "https://api.github.com/repos/sharkdp/fd",
        "en": {
          "category": "File discovery · Simple terminal workflow",
          "tagline": "Find filenames and directory entries with a small, readable command.",
          "use": "A filesystem search utility with regular-expression and glob patterns, extension filters, and optional full-path matching. It searches recursively, uses smart-case behavior, and by default omits hidden entries and paths ignored by Git. It aims to cover common find-style tasks with opinionated defaults, not every advanced feature of find.",
          "why": "Recommend it for the moment when you remember part of a filename or its extension but not the containing folder. It complements yesterday's ripgrep: fd locates entries by name or path, while ripgrep searches text inside files. That separation helps choose the right search instead of opening many folders manually.",
          "help": [
            "Locate all Markdown files whose names contain a topic across a notes directory, then open only the relevant candidates.",
            "Find a configuration filename in a large checkout and inspect its full path before deciding which environment it belongs to."
          ],
          "fit": "Good for terminal users who navigate large directory trees. Official distributions cover common desktop platforms; choose the documented installation route. The repository provides MIT and Apache-2.0 license files. Default hidden/ignore filtering can omit a file you expect, and patterns are regex unless another mode is chosen. It is not a document-content or semantic search engine. Leave command-execution features out of the first trial.",
          "try": "Spend 15–20 minutes in a disposable directory with nested text and Markdown files. Compare fd -e md with fd -g '*.md', then search for a fragment of a known filename. Read the help for hidden and ignored entries and verify why a result is present or absent. Do not attach deletion or other bulk actions to the search.",
          "maintenance": "Snapshot: 44,878 stars; not archived; last repository push 2026-10-28 07:16 UTC. The official README documents default filtering, glob/regex matching, extensions, and full-path behavior; the MIT file was also checked."
        },
        "zh": {
          "category": "定位文件 · 简单终端工作流",
          "tagline": "用简短易读的命令查找文件名与目录项。",
          "use": "文件系统搜索工具，支持正则表达式、通配模式、扩展名筛选和按完整路径匹配。递归搜索，采用智能大小写规则，默认跳过隐藏项及 Git 忽略的路径。侧重常见 find 类任务的便捷默认行为，不追求覆盖 find 的每个高级功能。",
          "why": "推荐给只记得文件名的一部分或扩展名、却不知道在哪个目录的人。它与昨天的 ripgrep 分工不同：fd 定位文件名或路径，ripgrep 查找文件内容，明确分工后能减少来回打开目录的步骤。",
          "help": [
            "在笔记目录中找出文件名含某主题的 Markdown 文件，再只打开相关候选。",
            "在大型项目中定位配置文件名，先查看完整路径，再判断属于哪个环境。"
          ],
          "fit": "适合经常通过终端浏览目录树的人，常见桌面平台可按官方文档选择安装渠道。仓库同时提供 MIT 和 Apache-2.0 许可文件。隐藏与忽略过滤可能排除预期结果，默认模式还是正则表达式；它不负责文档正文或语义搜索。首次试用先不用执行外部命令的高级功能。",
          "try": "用 15 至 20 分钟，在含嵌套测试文件的目录里比较 fd -e md 与 fd -g '*.md'，再搜索已知文件名片段。查看帮助了解隐藏和忽略行为，解释为何某文件出现或缺失。先只定位，不把删除或批量修改动作接到结果上。",
          "maintenance": "快照为 44,878 星，未归档；最近仓库推送为 2026-10-28 07:16 UTC。默认过滤、正则与通配、扩展名和完整路径行为来自官方 README，另核对 MIT 文件。"
        }
      },
      {
        "name": "bat",
        "repo": "sharkdp/bat",
        "stars": 60975,
        "approx": false,
        "evidence": "https://api.github.com/repos/sharkdp/bat",
        "en": {
          "category": "Reading text files · Easy after installation",
          "tagline": "Read code and configuration with syntax context and visible changes.",
          "use": "A cat-like terminal viewer with syntax highlighting, Git modification indicators, line numbers, and optional display of non-printable characters. It pages long interactive output, supports explicit language selection, and prints plain content when it detects redirected output. The README also describes integration with file finders and other tools.",
          "why": "Recommend it when the file is already located but reading it in a terminal is awkward. Syntax cues and line numbers can help discuss a small configuration fragment or understand a code sample without opening a full editor. It is a viewer: highlighting does not validate syntax, execute code, or explain the author's intent.",
          "help": [
            "Read a configuration file beside an error message and use line numbers to identify the exact setting that needs further investigation.",
            "Inspect a Markdown or source-code example in a checkout, with local Git modification indicators helping distinguish edited lines from the indexed version."
          ],
          "fit": "Useful for terminal-based text and code work; a regular editor may be better for navigation and editing large documents. Official packages are available on common desktop platforms. The repository supplies MIT and Apache-2.0 terms; the MIT file was checked. Some distributions call the executable batcat. Pager behavior, terminal colors, and display decorations can affect copying, so use documented plain-output options when needed. No default shell aliases need changing for a first test.",
          "try": "Use 15 minutes to compare bat README.md with bat --paging=never README.md in a test folder. Inspect a small JSON file with explicit syntax selection, then use bat -A on disposable text containing tabs. Confirm whether what you see is file content or a viewer decoration. These are proposed checks, not tests performed on the tool.",
          "maintenance": "Snapshot: 60,975 stars; not archived; last repository push 2026-10-20 19:18 UTC. README sections on syntax, Git integration, paging, copying, and non-printable characters were reviewed."
        },
        "zh": {
          "category": "阅读文本文件 · 安装后容易起步",
          "tagline": "借助语法与改动提示，更清楚地阅读代码和配置。",
          "use": "类似 cat 的终端查看器，提供语法高亮、Git 修改标记、行号及不可打印字符显示。交互查看长内容时会分页，可指定语言；检测到重定向时会输出普通内容。官方说明还介绍了与文件查找等工具的组合。",
          "why": "推荐给已经找到文件、却觉得终端阅读不方便的人。语法提示和行号有助于讨论配置片段或理解代码示例，不必总是打开完整编辑器。它是查看器，高亮不等于语法验证、运行代码或解释作者意图。",
          "help": [
            "对照报错阅读配置，用行号准确指出需要进一步检查的设置。",
            "查看项目中的 Markdown 或代码示例，通过 Git 修改标记区分本地编辑行与暂存索引中的版本。"
          ],
          "fit": "适合终端中的文本与代码阅读，复杂导航和编辑通常仍用编辑器更合适。常见桌面平台有官方推荐包渠道。仓库提供 MIT 与 Apache-2.0 条款，本期核对 MIT 文件；部分发行版命令名为 batcat。分页、颜色和装饰可能影响复制，需要时用官方普通输出选项，初次试用无需改变默认终端别名。",
          "try": "用 15 分钟在测试目录比较 bat README.md 与 bat --paging=never README.md，再对小 JSON 文件指定语法，使用 bat -A 观察含制表符的测试文本。确认看到的是文件内容还是查看器装饰。这些是建议步骤，本期未运行工具。",
          "maintenance": "快照为 60,975 星，未归档；最近仓库推送为 2026-10-20 19:18 UTC。核查了官方说明中的语法、Git 集成、分页、复制及不可打印字符功能。"
        }
      },
      {
        "name": "fzf",
        "repo": "junegunn/fzf",
        "stars": 83838,
        "approx": false,
        "evidence": "https://api.github.com/repos/junegunn/fzf",
        "en": {
          "category": "Interactive selection · Moderate terminal setup",
          "tagline": "Narrow a long list interactively when you remember only fragments.",
          "use": "A general-purpose fuzzy finder and terminal interface toolkit. It accepts candidate lists, lets you filter them interactively, and can support file selection, command-history browsing, previews, and custom menus. Official documentation lists binaries and package options, including Windows, plus integrations for several shells and editors.",
          "why": "Recommend it for choosing among many already-available candidates instead of repeatedly retyping exact paths. It is especially useful once fd, a script, or another tool has produced the candidate list. It does not discover facts beyond its input, and fuzzy matching does not establish that the top result is the one you intended.",
          "help": [
            "Choose a notes filename from a generated list by typing a few memorable fragments, then inspect the selected path before opening it.",
            "Browse a prepared list of task names or project directories interactively, reducing manual scrolling without changing any files."
          ],
          "fit": "Best for people who already work in terminals. MIT-licensed and free, with standalone binaries for a basic trial. Windows availability does not mean Bash/Zsh/Fish keybindings automatically apply to PowerShell. Shell integration is a separate setup step, and optional previews or execute bindings run configured commands. Start with a static, non-sensitive list and leave command-executing integrations unconfigured until you understand them.",
          "try": "In 20 minutes, create a three-line list of invented filenames and pipe it into fzf using your shell's normal text-input command. Filter, select, and cancel; confirm exactly what is returned. Then try a larger disposable list. Leave global keybindings and previews for a later decision. No shell integration was changed for this report.",
          "maintenance": "Snapshot: 83,838 stars; not archived; last repository push 2026-10-25 13:44 UTC. README introduction, Windows package options, shell-integration instructions, and MIT licensing were checked."
        },
        "zh": {
          "category": "交互式筛选 · 中等终端配置门槛",
          "tagline": "只记得片段时，也能从长列表中逐步缩小选择范围。",
          "use": "通用模糊查找器与终端交互工具，可接收候选列表并让你交互筛选，用于选文件、浏览命令历史、预览或制作菜单。官方说明列出包括 Windows 在内的发布文件和安装包，以及多种终端和编辑器集成方式。",
          "why": "推荐目的是帮助你从已有候选中做选择，减少反复输入准确路径。fd、脚本或其他工具先产生列表时尤其适用。它不会发现输入之外的信息，模糊匹配排第一的结果也不一定就是你要的文件。",
          "help": [
            "从生成的笔记文件名列表输入几个记得的片段进行筛选，确认路径后再打开。",
            "交互浏览事先准备的任务名或项目目录列表，减少手动滚动，同时不修改文件。"
          ],
          "fit": "更适合已有终端工作流的人，采用 MIT 许可且免费，基本试用可用独立发布文件。支持 Windows 不代表 Bash、Zsh 或 Fish 快捷键自动适用于 PowerShell；终端集成需另配置，可选预览或执行绑定还会运行所设命令。先用非敏感静态列表，理解后再决定高级集成。",
          "try": "用 20 分钟写三行虚构文件名，按当前终端的文本输入方式传给 fzf，尝试筛选、选择与取消，确认输出究竟是什么，再用更长的测试列表。全局快捷键和预览留待后续决定；本期没有修改任何终端集成。",
          "maintenance": "快照为 83,838 星，未归档；最近仓库推送为 2026-10-25 13:44 UTC。核查官方简介、Windows 包渠道、终端集成说明与 MIT 许可。"
        }
      },
      {
        "name": "delta",
        "repo": "dandavison/delta",
        "stars": 32597,
        "approx": false,
        "evidence": "https://api.github.com/repos/dandavison/delta",
        "en": {
          "category": "Reviewing Git changes · Git knowledge required",
          "tagline": "Make the difference between two versions easier to inspect.",
          "use": "A pager for Git, diff, and grep output with syntax highlighting, word-level change emphasis, side-by-side layouts, line numbers, and navigation between sections. The README documents improved merge-conflict and blame displays. Package managers often call the package git-delta, while the executable is delta.",
          "why": "Recommend it for the final review before a commit: clearly seeing what changed can reveal an accidental edit or missing context. It changes presentation, not the underlying patch or correctness of a change. Keep the plain Git output available when you need an unstyled reference or want to resolve ambiguity.",
          "help": [
            "Review a Markdown report edit and distinguish a small word change from a whole rewritten paragraph before publishing.",
            "Inspect a code diff side by side, then check whether the surrounding logic supports the change rather than relying only on colored lines."
          ],
          "fit": "Useful for people already using Git in a terminal; occasional repository readers may prefer GitHub's built-in diff. MIT-licensed and free, with common desktop installation options in the official guidance. A compatible terminal and pager configuration matter. Colors can be misleading or inaccessible depending on theme, and narrow windows can make side-by-side review awkward. You can try a command-scoped pager without changing global Git settings.",
          "try": "Spend 20–30 minutes in a disposable Git repository with one small committed text file and an uncommitted edit. After installing through the documented channel, compare git --no-pager diff with git -c core.pager=delta diff. Verify the same changes appear in both. Keep this local to the command until you choose a layout; the report made no Git configuration changes.",
          "maintenance": "Snapshot: 32,597 stars; not archived; last repository push 2026-10-28 02:45 UTC. Official README features and setup guidance plus the MIT license file were reviewed. Last-push activity is not a functional test."
        },
        "zh": {
          "category": "检查 Git 改动 · 需要 Git 基础",
          "tagline": "让两个版本之间的差异更容易核对。",
          "use": "面向 Git、diff 和 grep 输出的分页查看工具，提供语法高亮、单词级修改提示、并排布局、行号和区块跳转，官方说明还介绍合并冲突与 blame 显示改进。安装包常名为 git-delta，实际命令为 delta。",
          "why": "推荐用于提交前的最后一次检查：清楚地看见变化，有助于发现误改或遗漏上下文。它改变的是展示方式，不会改变底层补丁或证明修改正确。存在歧义或需要无样式参考时，仍应查看普通 Git 输出。",
          "help": [
            "发布前检查 Markdown 日报修改，分辨是个别措辞变化还是整段重写。",
            "并排查看代码差异，再结合周边逻辑判断修改是否合理，不仅依赖着色结果。"
          ],
          "fit": "适合已通过终端使用 Git 的人；偶尔阅读仓库时，GitHub 内置差异页可能已经足够。采用 MIT 许可且免费，官方指导提供常见桌面安装方式。终端和分页设置会影响体验，颜色受主题与可读性影响，窄窗口也未必适合并排布局。可先用单条命令指定分页工具，无需修改全局 Git 设置。",
          "try": "用 20 至 30 分钟，在一次性测试 Git 仓库中准备已提交的小文本文件及一处未提交编辑。按官方渠道安装后，对比 git --no-pager diff 与 git -c core.pager=delta diff，确认变化一致。选择布局前先局限于单条命令；本期没有更改 Git 配置。",
          "maintenance": "快照为 32,597 星，未归档；最近仓库推送为 2026-10-28 02:45 UTC。核查官方 README 功能、配置说明和 MIT 文件。近期推送不等于功能实测通过。"
        }
      }
    ]
  },
  {
    "date": "2026-10-30",
    "checkedAt": "2026-10-30 08:56–08:57",
    "pick": {
      "en": "Today's theme is a practical data-analysis workflow. Start with pandas if you already know basic Python and repeatedly clean tables; choose DuckDB first if SQL feels more natural. JupyterLab gives an exploratory workspace, Streamlit can turn a useful analysis into an interactive local app, and MLflow becomes relevant when you need to inspect and evaluate repeated AI application runs. These are complementary roles, not five packages that everyone needs to install.",
      "zh": "今天聚焦实用数据分析流程。已有 Python 基础且经常清洗表格，可以先试 pandas；更熟悉 SQL 则先选 DuckDB。JupyterLab 提供探索工作区，Streamlit 可把有用分析做成可交互的本地应用；反复调试与评估 AI 应用时再考虑 MLflow。这些是互补分工，不需要把五个项目全部安装。"
    },
    "note": {
      "en": "Checked October 30, 2026, at 08:56–08:57 Asia/Shanghai. Five manually selected active public repositories were checked through official READMEs and GitHub repository metadata, rather than an exhaustive ranking. All exceeded 10,000 stars and were unarchived. Counts are exact API snapshots; last-push timestamps are maintenance evidence, not release dates. No previous-day snapshots for these five projects exist in this report's history, so daily star growth cannot be calculated. The fetched archive contains October 26–28; this edition is dated October 30 and does not fabricate an October 29 edition. Functions, installation routes, and license labels come from official project materials; benefits, priorities, and example workflows are editorial judgments. No recommended package was installed, run, or benchmarked, and no model API call was made. Hosting, compute, storage, optional services, and dependencies can carry costs beyond the open-source package. Existing bilingual controls, README language buttons, and past editions are preserved. GitHub Pages remained disabled at the check; repository synchronization is not website deployment.",
      "zh": "实际核查时间为北京时间 2026 年 10 月 30 日 08:56–08:57。人工选择五个活跃公开仓库，核对官方说明和 GitHub 仓库元数据，并非全站排名。五个项目均超过一万星且未归档。星标为 API 精确快照，最近推送仅说明维护活动，不是发布日期。历史中没有这些项目的前一天快照，不能计算每日增长。读取的归档包含 10 月 26 至 28 日，本期使用真实日期 10 月 30 日，不虚构 29 日版次。功能、安装渠道与许可标签来自官方资料，收益、优先级与示例流程属于编辑判断。本期未安装、运行或测试推荐软件，也没有调用模型接口；托管、算力、存储、可选服务和依赖可能另有成本。保留网页中英文切换、自述文件语言按钮和历史日报。核查时 GitHub Pages 尚未启用，同步仓库不等于网站部署。"
    },
    "projects": [
      {
        "name": "pandas",
        "repo": "pandas-dev/pandas",
        "stars": 50256,
        "approx": false,
        "evidence": "https://api.github.com/repos/pandas-dev/pandas",
        "en": {
          "category": "Table cleaning · Basic Python required",
          "tagline": "Turn repeated spreadsheet transformations into an explicit analysis.",
          "use": "A Python toolkit for labeled and tabular data, built around structures such as DataFrame. Official features include missing-value handling, selection, merging, grouping, reshaping, time-series operations, and reading or writing formats such as CSV and Excel. It can express a sequence of transformations that would otherwise be performed manually in a workbook.",
          "why": "Recommend it when the same cleanup must be repeated each week or across several files. A saved transformation can make your assumptions visible and easier to revisit. It does not decide what missing values mean, whether two identifiers really match, or whether an apparent trend supports a conclusion.",
          "help": [
            "Combine similarly structured survey or course-result CSV exports, standardize date fields, and count records by category while checking the original row totals.",
            "Compare two project inventory tables by an explicit identifier, inspecting unmatched records before treating them as additions or removals."
          ],
          "fit": "Useful for people with basic Python and recurring table work; an occasional small edit may be easier in a spreadsheet. The repository uses BSD-3-Clause licensing. Python, dependencies, and optional file-format engines need compatible versions; data and intermediate objects consume memory. Identifier types, missing values, duplicate keys, and implicit alignment can change results. Package availability does not guarantee that a large dataset fits your computer.",
          "try": "Use 20–30 minutes to prepare a disposable ten-row CSV with an identifier, category, and one missing value. In an isolated Python environment, follow the official installation instructions, read the file, group counts by category, and export a new CSV. Manually check the row count and treatment of the missing value. These are proposed steps, not executed tests.",
          "maintenance": "API snapshot: 50,256 stars, not archived; last push 2026-10-29 23:58 UTC. The README documents table operations, I/O, installation, and BSD licensing; see its linked user guides for specific operations."
        },
        "zh": {
          "category": "表格清洗 · 需要 Python 基础",
          "tagline": "把反复执行的表格转换写成明确的分析流程。",
          "use": "处理带标签和表格数据的 Python 工具，以 DataFrame 等结构为基础，提供缺失值处理、筛选、合并、分组、重塑、时间序列及 CSV、Excel 读写。可将原本在工作簿里手动重复的转换表达成连续步骤。",
          "why": "推荐给每周或多份文件都要重复清洗数据的人。保存转换流程有助于看清并复查假设，但工具不会判断缺失值的含义、两个编号是否确实对应，也不能决定某趋势是否支持结论。",
          "help": [
            "合并结构相近的问卷或课程结果 CSV，统一日期并按类别统计，同时核对原始总行数。",
            "用明确编号比较两份项目清单，先检查未匹配记录，再判断是否新增或移除。"
          ],
          "fit": "适合有 Python 基础且经常处理表格的人，偶尔少量编辑仍可能直接用表格软件更省事。仓库为 BSD-3-Clause 许可；Python、依赖及可选格式引擎需要兼容版本。数据和中间结果占用内存，编号类型、缺失值、重复键和自动对齐会影响结果，安装成功不代表大数据一定装得下。",
          "try": "用 20 至 30 分钟准备含编号、类别和一项缺失值的十行测试 CSV。在独立 Python 环境按官方说明安装，读入、按类别计数并导出新 CSV，人工核对总行数和缺失值处理。本期未执行这些建议步骤。",
          "maintenance": "API 快照为 50,256 星，未归档；最近推送为 2026-10-29 23:58 UTC。官方 README 说明表格操作、读写、安装和 BSD 许可，具体操作可查其链接的用户指南。"
        }
      },
      {
        "name": "DuckDB",
        "repo": "duckdb/duckdb",
        "stars": 42674,
        "approx": false,
        "evidence": "https://api.github.com/repos/duckdb/duckdb",
        "en": {
          "category": "Local SQL analytics · SQL basics required",
          "tagline": "Query analytical files without setting up a separate database server.",
          "use": "An in-process analytical database with a standalone command-line client and language clients including Python and R. The README demonstrates querying CSV and Parquet files directly and describes JSON support, joins, window functions, and integrations with data tools. Extensions add further formats and database connectors.",
          "why": "Recommend it when an analysis is naturally a SQL query over files and a separately managed server would add work. It can complement pandas rather than replace every data tool. Its suitability depends on query shape, available memory, disk, file layout, and extension needs; no performance comparison was run here.",
          "help": [
            "Summarize exported transaction-like or event records by category and date without first importing them into a separately administered database.",
            "Join two local CSV or Parquet datasets to find missing identifiers, then inspect a small result before producing a report."
          ],
          "fit": "A good fit for analysts who know SQL or want to learn it, with common desktop client options. Core licensing is MIT. It is oriented toward analytical queries; that alone does not make it the right backend for every multi-user transactional app. Optional extensions may require downloads and their own terms. Remote-file queries can use network services and credentials; a local start needs neither. Storage and compute still cost resources.",
          "try": "Spend 20–30 minutes with the official CLI or Python client and a small non-sensitive CSV. Run a count, a grouped total, and one query selecting a known identifier; compare all results with the source rows. Keep the first trial local, and inspect the selected data types before trusting totals. Official documentation is linked from the README.",
          "maintenance": "API snapshot: 42,674 stars, not archived; last push 2026-10-29 20:58 UTC. The README supports the embedded architecture, CLI/client choices, direct-file examples, and extension caveats; repository metadata identifies MIT licensing."
        },
        "zh": {
          "category": "本地 SQL 分析 · 需要 SQL 基础",
          "tagline": "无需另搭数据库服务器，也能查询分析文件。",
          "use": "运行在进程内的分析数据库，提供独立命令行及 Python、R 等客户端。README 演示直接查询 CSV 和 Parquet，说明 JSON、连接、窗口函数及数据工具集成，额外格式和数据库连接可由扩展提供。",
          "why": "推荐给适合用 SQL 查询文件、但不想额外管理服务器的分析任务。它能与 pandas 配合，不必替代全部数据工具；适用性取决于查询形式、内存、磁盘、文件布局和扩展要求，本期没有性能比较。",
          "help": [
            "按类别与日期汇总事件记录或业务导出数据，不必先导入单独运维的数据库。",
            "连接两份本地 CSV 或 Parquet，查找缺失编号，先检查小范围结果再生成报告。"
          ],
          "fit": "适合了解或准备学习 SQL 的分析者，常见桌面系统有客户端选择。核心为 MIT 许可。面向分析查询不代表适合作为所有多人事务应用的后端；可选扩展可能要下载并有自身条款。远程查询还可能涉及网络服务和凭据，第一次本地试用无需这些配置，算力与存储仍需资源。",
          "try": "用 20 至 30 分钟，选择官方命令行或 Python 客户端，读取小型非敏感 CSV，做一次计数、分组总计和已知编号查询，对照原始记录核实。先限定本地数据，并检查识别的数据类型后再信任汇总；官方文档入口见 README。",
          "maintenance": "API 快照为 42,674 星，未归档；最近推送为 2026-10-29 20:58 UTC。嵌入式架构、客户端、直接查询文件与扩展信息来自官方说明，MIT 标签来自仓库元数据。"
        }
      },
      {
        "name": "JupyterLab",
        "repo": "jupyterlab/jupyterlab",
        "stars": 15381,
        "approx": false,
        "evidence": "https://api.github.com/repos/jupyterlab/jupyterlab",
        "en": {
          "category": "Exploratory workspace · Python environment setup",
          "tagline": "Keep explanatory notes, code, and outputs together while exploring.",
          "use": "A browser-based interface for the Jupyter ecosystem, combining notebooks, a text editor, terminal, file browser, and rich outputs. It supports extensions and installation through pip, conda, or mamba. Launching jupyter lab opens the working interface in a browser while computation runs in configured kernels.",
          "why": "Recommend it for learning or exploratory work where you want to inspect an intermediate result and explain the next step beside the code. It helps communicate an analysis, but a notebook is not automatically reproducible: execution order, data files, and package versions still matter.",
          "help": [
            "Explore a small dataset in stages, placing a short explanation beside each cleaning decision and output table.",
            "Prepare a learning example with input assumptions and visible results, then check that another run from a clean kernel follows the same sequence."
          ],
          "fit": "Useful for interactive analysis; a simple script may suit a finished unattended task better. The repository uses BSD-3-Clause licensing. A compatible Python setup, browser, and relevant kernel packages are needed. Notebook files can contain outputs and embedded data; review them before sharing. Avoid running an unfamiliar notebook merely because it displays harmless-looking text, and keep the first workspace local.",
          "try": "In 20–30 minutes, follow the README's installation route in an isolated environment and start a local workspace. Make a disposable notebook with an explanation, a tiny invented table, and a calculation; restart its kernel and run cells in order. Save and inspect the result. This edition did not create or execute a notebook.",
          "maintenance": "API snapshot: 15,381 stars, not archived; last push 2026-10-29 21:28 UTC. The README describes interface components, package installation, browser use, and links to the official user documentation."
        },
        "zh": {
          "category": "探索式工作区 · 需要配置 Python 环境",
          "tagline": "探索过程中把说明、代码和结果放在一起。",
          "use": "Jupyter 体系的浏览器工作界面，集合笔记本、文本编辑器、终端、文件浏览器与丰富输出，可扩展并通过 pip、conda 或 mamba 安装。运行 jupyter lab 后在浏览器操作，计算由所配置的内核完成。",
          "why": "推荐给需要逐步查看中间结果、并在代码旁解释判断的学习与探索任务。它方便交流分析，但笔记本不自动保证复现，单元执行顺序、数据文件和依赖版本仍会影响结果。",
          "help": [
            "分步探索小型数据集，每次清洗都配简短原因和输出表，方便之后复查。",
            "准备含输入假设与可见结果的学习案例，再检查从干净内核开始是否能按相同顺序完成。"
          ],
          "fit": "适合交互分析，已稳定的无人值守任务可能直接写脚本更合适。仓库为 BSD-3-Clause 许可，需要兼容的 Python、浏览器及内核依赖。笔记本可能包含输出和嵌入数据，分享前要检查；陌生笔记本即使文字看起来正常也不应直接运行，首次工作区保持本地即可。",
          "try": "用 20 至 30 分钟，在独立环境按 README 安装并启动本地工作区，建立包含说明、虚构小表和计算的测试笔记本，重启内核后按顺序运行并保存检查。本期没有创建或执行笔记本。",
          "maintenance": "API 快照为 15,381 星，未归档；最近推送为 2026-10-29 21:28 UTC。界面组件、安装渠道、浏览器操作及官方用户文档入口来自 README。"
        }
      },
      {
        "name": "Streamlit",
        "repo": "streamlit/streamlit",
        "stars": 46164,
        "approx": false,
        "evidence": "https://api.github.com/repos/streamlit/streamlit",
        "en": {
          "category": "Interactive data app · Basic Python required",
          "tagline": "Give an analysis a usable interface before building a full web product.",
          "use": "A Python framework for interactive data applications, with widgets, tables, charts, layouts, and multi-page capabilities. The README shows a slider driving a calculation and describes running an app with streamlit run. You can start locally; hosting is a separate deployment choice.",
          "why": "Recommend it when a notebook result is useful but someone needs to change an input without editing your code. It can make a prototype easier to review. It does not supply sound analysis, access controls, or a production operations plan simply because a page opens successfully.",
          "help": [
            "Build a local dashboard over a public dataset where a category selector changes the displayed table and chart.",
            "Turn a small planning calculation into a slider-based prototype, allowing a reviewer to inspect how assumptions change the result."
          ],
          "fit": "Good for Python users making internal prototypes or small data tools; complex custom frontends may need another approach. The repository uses Apache-2.0 licensing. Local execution requires Python and dependencies; remote hosting, storage, model APIs, and other services may add cost or limits. A published app changes who can access data, so treat deployment as a separate decision. No hosting account is needed for a local first test.",
          "try": "Spend 20–30 minutes following the official quickstart in an isolated environment. Use invented inputs, add one slider and one calculated output, and run the app locally. Change the input and confirm the result matches a manual calculation. Test a boundary value before adding real data. No app or deployment was created for this recommendation.",
          "maintenance": "API snapshot: 46,164 stars, not archived; last push 2026-10-30 00:43 UTC. Installation, widgets, tables, charts, and the quickstart example were checked in the official README; licensing comes from repository metadata."
        },
        "zh": {
          "category": "交互数据应用 · 需要 Python 基础",
          "tagline": "先为分析做出可用界面，再考虑完整网站产品。",
          "use": "使用 Python 编写交互数据应用的框架，提供控件、表格、图表、布局和多页面能力。官方示例用滑块驱动计算，通过 streamlit run 启动应用；可以从本地使用开始，托管部署另行选择。",
          "why": "推荐给分析结果已有价值、但使用者需要调整输入又不想改代码的情况。原型更方便审阅，但页面能打开不代表分析正确、访问控制完备或生产运维方案已经成立。",
          "help": [
            "用公开数据做本地仪表盘，通过类别选择器改变表格和图表。",
            "把小型规划计算做成滑块原型，让审阅者观察假设变化如何影响结果。"
          ],
          "fit": "适合用 Python 做内部原型或小数据工具的人，复杂定制前端可能需要其他方案。仓库为 Apache-2.0 许可，本地需 Python 与依赖；远程托管、存储、模型接口和其他服务可能另收费或有限额。发布应用会改变数据访问范围，应把部署作为单独决策，本地首次试用无需托管账号。",
          "try": "用 20 至 30 分钟，在独立环境按官方快速入门，用虚构输入制作一个滑块和一个计算结果，运行本地应用，改变输入并人工核算，再检查边界值后考虑真实资料。本项推荐没有实际创建或部署应用。",
          "maintenance": "API 快照为 46,164 星，未归档；最近推送为 2026-10-30 00:43 UTC。安装、控件、表格、图表和快速示例来自官方 README，许可标签来自仓库元数据。"
        }
      },
      {
        "name": "MLflow",
        "repo": "mlflow/mlflow",
        "stars": 28587,
        "approx": false,
        "evidence": "https://api.github.com/repos/mlflow/mlflow",
        "en": {
          "category": "AI application inspection · Moderate setup",
          "tagline": "Make repeated AI runs easier to inspect and compare.",
          "use": "An open-source AI engineering platform for agents, LLM applications, and models. Its README describes tracing, evaluation, prompt management, and integrations, plus a local server and logging setup. The practical role here is to retain evidence about a run rather than relying only on its final answer.",
          "why": "Recommend it when you are already building an AI application and need to understand a failure or compare revisions. Captured traces can show where to investigate, while evaluation records can organize checks. Neither automated scores nor a trace prove that a system is reliable; representative examples and human review remain necessary.",
          "help": [
            "Inspect the steps of a toy AI workflow to distinguish a retrieval problem from an unexpected model response before changing the prompt.",
            "Compare a small fixed set of test cases across two prompt revisions and record both successes and failure examples, rather than judging from one appealing output."
          ],
          "fit": "Useful for developers with an existing model or agent workflow; occasional chatbot use does not justify this setup. The repository is Apache-2.0 licensed. A local server, storage, instrumentation, and framework-compatible dependencies require attention. Model providers and hosted platforms may charge separately. Traces can contain prompts, retrieved text, and outputs, so decide what to record before logging real material.",
          "try": "Use 30 minutes to read the official quickstart, identify one existing non-sensitive toy workflow, and decide which steps and outputs should be logged. If its environment is already ready, follow the local-server and manual logging instructions and inspect a single test trace. Otherwise, finish the instrumentation plan first; no need to buy model credits just to evaluate the tool.",
          "maintenance": "API snapshot: 28,587 stars, not archived; last push 2026-10-30 00:22 UTC. The README supports the tracing/evaluation focus, local server setup, and integration scope. This edition made no model API calls and does not claim an end-to-end integration test."
        },
        "zh": {
          "category": "AI 应用检查 · 中等配置门槛",
          "tagline": "让重复的 AI 运行更容易检查和比较。",
          "use": "面向智能体、大模型应用和模型的开源 AI 工程平台。官方说明介绍追踪、评估、提示词管理与多种集成，并展示本地服务器及日志配置。本期关注的是保留运行证据，而不是只看最终回答。",
          "why": "推荐给已经开发 AI 应用、需要理解失败原因或比较修改版本的人。追踪可帮助定位检查方向，评估记录有助于组织验证；自动评分和追踪都不能证明系统可靠，仍需有代表性的案例与人工审阅。",
          "help": [
            "查看测试 AI 流程的步骤，先区分是检索问题还是意外模型回答，再决定是否改提示词。",
            "用一组固定小测试集比较两版提示词，同时记录成功和失败案例，避免只凭一次漂亮输出判断。"
          ],
          "fit": "适合已有模型或智能体工作流的开发者，偶尔聊天无需为此配置。仓库为 Apache-2.0 许可，但本地服务器、存储、埋点和框架兼容依赖需要管理，模型提供方及托管平台可能另收费。追踪可能包含提示词、检索内容与输出，记录真实材料前应先明确日志范围。",
          "try": "用 30 分钟阅读官方快速入门，选择现有非敏感测试流程，明确需要记录的步骤和结果。环境已就绪时按本地服务器与手动日志说明检查一次测试追踪；否则先完成埋点计划，不必为了试工具购买模型额度。",
          "maintenance": "API 快照为 28,587 星，未归档；最近推送为 2026-10-30 00:22 UTC。追踪评估、本地服务器和集成范围来自官方 README。本期未调用模型接口，也不声称完成集成实测。"
        }
      }
    ]
  },
  {
    "date": "2026-10-31",
    "checkedAt": "2026-10-31 08:59–09:00",
    "pick": {
      "en": "For the quickest browser-based trial, start with CyberChef using invented text. For long-term document protection, evaluate restic through a small backup-and-restore exercise before choosing storage. rclone is useful when transfers span storage providers. Kavita and Immich are more involved self-hosting choices for reading collections and photos; assess storage and maintenance before importing real libraries. These tools solve different jobs: transfer, recovery, reading, media organization, and text conversion.",
      "zh": "最快的浏览器试用可先选 CyberChef，使用虚构文本即可。希望长期保护文档，可先用 restic 做小型备份与恢复练习，再选择存储。跨存储提供方搬运文件时考虑 rclone。Kavita 和 Immich 分别面向阅读资料与照片管理，自托管门槛更高，导入真实资料前先评估存储和维护。五个工具的分工是传输、恢复、阅读、媒体整理与文本转换。"
    },
    "note": {
      "en": "Checked October 31, 2026, at 08:59–09:00 Asia/Shanghai. This edition reviews five manually selected public repositories through official READMEs and repository API metadata, not an exhaustive GitHub ranking. All exceeded 10,000 stars and were unarchived. Counts are exact snapshots; last-push timestamps show repository activity, not release dates or verified reliability. None repeats the archived October 26–30 recommendations. There are no comparable prior-day snapshots for these five projects, so daily star growth is unknown. Features and license labels are sourced; priorities and suggested benefits are editorial judgments. No recommended application was installed or run, no files were transferred or backed up, and no service was deployed. Open-source licensing does not include storage, hosting, or paid extensions. The existing website and README language controls and earlier reports are preserved. GitHub Pages was disabled at the check; publishing repository files is not website deployment.",
      "zh": "实际核查时间为北京时间 2026 年 10 月 31 日 08:59–09:00。本期人工挑选五个公开仓库，核对官方 README 与 API 元数据，并非全站排名。均超过一万星且未归档；星标为精确快照，最近推送代表仓库活动，不是版本发布日期或可靠性实测。与现有 10 月 26 至 30 日归档推荐均不重复。没有这五个项目的前日可比快照，无法计算日增量。功能与许可标签有来源，优先级及收益建议属于编辑判断。未安装或运行推荐应用，没有传输、备份文件或部署服务。开源许可不包含存储、托管或付费扩展成本。网页和自述文件语言按钮、历史报告均保留。核查时 GitHub Pages 未启用，发布仓库文件不等于部署网站。"
    },
    "projects": [
      {
        "name": "rclone",
        "repo": "rclone/rclone",
        "stars": 60656,
        "approx": false,
        "evidence": "https://api.github.com/repos/rclone/rclone",
        "en": {
          "category": "Storage transfers · Terminal and account setup",
          "tagline": "Use one transfer tool across different storage providers.",
          "use": "A command-line program for transferring and synchronizing files between local storage and many cloud backends. Its README distinguishes copying new or changed files, making a directory identical with one-way sync, bidirectional synchronization, and checking file hashes. Optional backends provide encryption, compression, and other behavior.",
          "why": "Recommend it when repeated transfers between providers have become a manual download-and-upload routine. An explicit source, destination, and operation can make the workflow easier to repeat. It is not a substitute for deciding retention rules or verifying recovery; a synchronized directory alone is not a versioned backup strategy.",
          "help": [
            "Copy a non-sensitive exported report folder to a configured storage destination, with a clear plan for what is transferred.",
            "Move a collection between storage providers and separately check the resulting files before retiring the original copy."
          ],
          "fit": "Useful for terminal users managing several storage locations; a single occasional transfer may be simpler in the provider's interface. MIT-licensed, with Windows, macOS, and Linux distributions. Cloud storage, requests, and data egress may cost money. Provider access and supported operations differ. Sync is a stronger operation than copying and can change destination contents; verify its documentation before choosing it.",
          "try": "Spend 20–30 minutes reading the official Copy, Sync, and Check links in the README. Use two disposable local folders first, copy a few test files, and inspect the result. Do not begin with an important cloud directory or configure automatic synchronization until you can explain the chosen operation. This report performed no transfer.",
          "maintenance": "Snapshot: 60,656 stars; not archived; last push 2026-10-30 17:11 UTC. Feature distinctions come from the README's Features section; MIT licensing is stated there."
        },
        "zh": {
          "category": "存储间传输 · 需要终端和账号配置",
          "tagline": "用同一套工具处理不同存储提供方的文件传输。",
          "use": "在本地与多种云存储之间传输和同步文件的命令行工具。README 区分复制新增或变化文件、让目录一致的单向同步、双向同步和文件哈希校验，可选后端还提供加密、压缩等行为。",
          "why": "推荐给经常在不同存储之间手动下载再上传的人。明确源、目标与操作类型有助于重复执行，但仍需自己决定保留规则和验证恢复；同步目录本身不能当作版本化备份方案。",
          "help": [
            "把非敏感导出报告目录复制到已配置的存储目标，明确本次传哪些文件。",
            "在不同提供方之间迁移资料，另外核对结果，再决定何时停用原始副本。"
          ],
          "fit": "适合用终端管理多个存储位置的人，偶尔传一次也许直接用服务界面更简单。采用 MIT 许可，提供 Windows、macOS 与 Linux 发行方式。云存储、请求及出站流量可能收费，不同提供方权限和能力也不同；同步比复制影响更大，选择前应读清目标内容会如何变化。",
          "try": "用 20 至 30 分钟阅读 README 中 Copy、Sync 与 Check 文档入口，先在两个一次性本地文件夹中复制少量测试文件并检查结果。能解释所选操作前，不使用重要云目录或自动同步。本期没有传输文件。",
          "maintenance": "快照为 60,656 星，未归档；最近推送为 2026-10-30 17:11 UTC。功能区别来自官方 Features 章节，README 也明确 MIT 许可。"
        }
      },
      {
        "name": "restic",
        "repo": "restic/restic",
        "stars": 36892,
        "approx": false,
        "evidence": "https://api.github.com/repos/restic/restic",
        "en": {
          "category": "Versioned backups · Restore practice required",
          "tagline": "Keep recoverable snapshots instead of only another current copy.",
          "use": "A backup program for Windows, macOS, Linux, and additional systems. It stores snapshots, deduplicates repeated data, protects backup confidentiality and integrity, and supports local directories and remote backends. The README demonstrates initialization, backup, and restoration, and stresses that recovery matters more than merely creating a backup.",
          "why": "Recommend it when an accidental overwrite or lost file must be recoverable from an earlier state. It addresses a different need from live synchronization. Its value depends on a restore procedure you have actually checked, suitable storage separation, and access to the required repository password.",
          "help": [
            "Keep snapshots of exported notes or project documents so a previous version can be restored after a mistaken edit.",
            "Prepare a recovery copy of a small project archive on independently managed storage, then practice restoring a sample into another folder."
          ],
          "fit": "Good for users willing to manage backup storage and verify restores. BSD-2-Clause licensed; storage and network backends may have their own costs. The README warns that losing the repository password makes the data unrecoverable, and that same-machine copies alone are not a complete strategy. Snapshot retention and maintenance need planning; do not start by pruning existing backups.",
          "try": "Use 30 minutes with disposable files and a separate test repository. Follow the official quickstart, make an initial snapshot, edit a test file, and restore the earlier copy into a different directory. Verify its contents. Store the password appropriately and keep the trial independent from real backups. No backup or restore was performed here.",
          "maintenance": "Snapshot: 36,892 stars; not archived; last push 2026-10-18 14:23 UTC. This is recent repository activity, not a claim of daily updates. Snapshot, backend, password, and restoration details come from the official README."
        },
        "zh": {
          "category": "版本化备份 · 需要练习恢复",
          "tagline": "保存可恢复的快照，而不只是另一份当前副本。",
          "use": "支持 Windows、macOS、Linux 等系统的备份程序，保存快照、对重复数据去重，并保护备份机密性和完整性，支持本地目录与远程后端。官方说明展示初始化、备份与恢复，强调恢复比仅生成备份更重要。",
          "why": "推荐给需要在误覆盖或丢失文件后找回先前状态的人，解决的需求与实时同步不同。价值取决于已验证的恢复流程、适当分离的存储，以及能否取得仓库密码。",
          "help": [
            "为导出的笔记或项目文档保存快照，误编辑后可以恢复旧版。",
            "在独立管理的存储上准备小型项目归档，再练习将样本恢复到另一个文件夹。"
          ],
          "fit": "适合愿意管理备份存储并验证恢复的人。采用 BSD-2-Clause 许可，存储和网络后端可能收费。README 提醒仓库密码丢失会导致无法恢复，同机副本也不是完整策略。需要规划保留与维护，不应从清理现有备份开始试用。",
          "try": "用 30 分钟，准备测试文件和单独测试仓库，按官方入门创建初始快照，编辑一个文件，再将旧副本恢复到另一目录并核对内容。妥善保存密码，测试与真实备份分开。本期没有执行备份或恢复。",
          "maintenance": "快照为 36,892 星，未归档；最近推送为 2026-10-18 14:23 UTC，只说明近期仓库活动，不代表每日更新。快照、后端、密码和恢复信息来自官方 README。"
        }
      },
      {
        "name": "Kavita",
        "repo": "Kareadita/Kavita",
        "stars": 11980,
        "approx": false,
        "evidence": "https://api.github.com/repos/Kareadita/Kavita",
        "en": {
          "category": "Reading library · Self-hosting required",
          "tagline": "Give an owned collection a searchable shelf and browser reader.",
          "use": "A self-hosted reading server for books and comics, including EPUB and PDF. The README describes responsive readers, metadata search and filtering, collections, reading lists, user roles, and EPUB annotations/highlights. Some enhanced metadata and related features are provided through the separate Kavita+ offering.",
          "why": "Recommend it when files are scattered across folders but you want a consistent reading interface on different devices. It organizes access to a collection you already have; it does not provide books or settle copyright permissions. If you read only a handful of files, a standalone reader may be enough.",
          "help": [
            "Organize legally held EPUB study material into a themed reading list and return to it from a tablet browser.",
            "Keep public-domain comics or books on a household server with separate user access instead of copying the entire library to every device."
          ],
          "fit": "Useful for people prepared to run a server; Windows, Linux, macOS, and container installation choices should be checked against the official setup wiki. The repository is GPL-3.0, while Kavita+ is paid. Hosting, storage, metadata quality, and updates require attention. The checked README describes ongoing development and warns about possible data loss or restarts; keep original files and back up server state before upgrades.",
          "try": "Spend 30 minutes reading the setup wiki linked in the README and evaluating whether you have a suitable always-available host. If a test environment already exists, import two public-domain EPUB/PDF samples and check indexing and reading on one device. Otherwise finish the storage and maintenance plan first. No server was installed for this report.",
          "maintenance": "Snapshot: 11,980 stars; not archived; last push 2026-10-30 23:15 UTC. Formats, collections, roles, paid features, and the development notice were checked in the official README."
        },
        "zh": {
          "category": "阅读资料库 · 需要自托管",
          "tagline": "为自有阅读资料提供可检索书架和浏览器阅读器。",
          "use": "面向图书和漫画的自托管阅读服务器，包含 EPUB 与 PDF，提供适配不同屏幕的阅读器、元数据搜索筛选、合集、阅读列表、用户角色和 EPUB 批注高亮。部分增强元数据等能力由独立的 Kavita+ 提供。",
          "why": "推荐给资料分散在文件夹、希望跨设备使用统一阅读界面的人。它管理已有资料，不提供书籍或替你解决版权授权；只有少量文件时，单独阅读器可能就够用。",
          "help": [
            "将合法持有的 EPUB 学习材料整理为主题阅读列表，在平板浏览器中继续阅读。",
            "在家庭服务器管理公版漫画或图书，为不同用户设置访问，减少给每台设备复制完整资料库。"
          ],
          "fit": "适合愿意维护服务器的人，Windows、Linux、macOS 与容器安装条件应按官方设置指南核对。仓库为 GPL-3.0 许可，Kavita+ 收费，托管、存储、元数据质量和更新都需要管理。核查的 README 仍有开发阶段和可能丢失数据或重建的提示，升级前保留原始文件并备份服务状态。",
          "try": "用 30 分钟阅读 README 链接的设置指南，评估是否有合适的常开主机。已有测试环境时，用两份公版 EPUB/PDF 检查索引及单设备阅读；否则先完成存储与维护计划。本期未安装服务器。",
          "maintenance": "快照为 11,980 星，未归档；最近推送为 2026-10-30 23:15 UTC。格式、合集、角色、付费功能及开发提示来自官方 README。"
        }
      },
      {
        "name": "Immich",
        "repo": "immich-app/immich",
        "stars": 117746,
        "approx": false,
        "evidence": "https://api.github.com/repos/immich-app/immich",
        "en": {
          "category": "Photos and video · Server and storage planning",
          "tagline": "Manage a personal media collection with your own hosting.",
          "use": "A self-hosted photo and video management system with mobile and web interfaces. The README lists uploads, albums, multi-user support, metadata views, search, facial grouping, and mobile backup behavior. Server administration is a distinct responsibility from using its gallery.",
          "why": "Recommend it for people who want more control over organizing and accessing personal media and are comfortable maintaining a service. It is not a way to avoid storage planning: originals, database state, and recovery copies need consideration. A successful upload does not by itself prove the media is safely recoverable.",
          "help": [
            "Browse a test set of owned photos by album and metadata from both a browser and phone, checking whether this matches how you actually find images.",
            "Keep an organized family-event collection under a server you manage, making deliberate choices about users and album access."
          ],
          "fit": "Best for users ready to maintain a supported server and mobile/web clients. The repository uses AGPL-3.0 licensing. Storage, compute, upgrades, and any hosting services require resources; advanced processing can add load. The project's own README emphasizes an independent 3-2-1 backup plan. Mobile background behavior and format support should be tested on your devices rather than assumed.",
          "try": "Use 30 minutes to review the official requirements and a backup plan. If a disposable server is already ready, import a few non-sensitive owned photos, check metadata and download them back, and compare the recovered files. Otherwise assess disk, memory, and maintenance needs first. This report uploaded no personal media and deployed no service.",
          "maintenance": "Snapshot: 117,746 stars; not archived; last push 2026-10-30 23:51 UTC. Web/mobile capabilities and the backup warning come from the official README; AGPL labeling appears in project materials."
        },
        "zh": {
          "category": "照片与视频 · 需要规划服务器和存储",
          "tagline": "通过自己的托管环境管理个人媒体资料。",
          "use": "提供手机与网页界面的自托管照片视频管理系统，README 列出上传、相册、多用户、元数据查看、搜索、人脸分组及手机备份行为。使用相册和维护服务器是两项不同责任。",
          "why": "推荐给希望更自主整理和访问个人媒体、同时愿意维护服务的人。它不能省去存储规划，原文件、数据库状态和恢复副本都要考虑；上传成功本身也不证明资料可以安全恢复。",
          "help": [
            "用一组自有测试照片，在浏览器和手机按相册及元数据浏览，判断是否符合自己的查找习惯。",
            "在自己管理的服务器整理家庭活动照片，明确决定用户与相册访问范围。"
          ],
          "fit": "适合能维护受支持服务器及手机、网页客户端的人。仓库采用 AGPL-3.0 许可，存储、算力、升级与托管需要资源，额外处理会增加负载。项目 README 自身强调独立的 3-2-1 备份计划，手机后台行为和格式兼容应在实际设备验证，不宜默认一致。",
          "try": "用 30 分钟查阅官方硬件要求与备份方案。已有一次性服务器时，导入少量非敏感自有照片，检查元数据并下载回来比较；否则先评估磁盘、内存和维护。本期未上传个人媒体或部署服务。",
          "maintenance": "快照为 117,746 星，未归档；最近推送为 2026-10-30 23:51 UTC。手机网页能力与备份提示来自官方 README，AGPL 标注见项目资料。"
        }
      },
      {
        "name": "CyberChef",
        "repo": "gchq/CyberChef",
        "stars": 36268,
        "approx": false,
        "evidence": "https://api.github.com/repos/gchq/CyberChef",
        "en": {
          "category": "Text and data conversion · Browser-based start",
          "tagline": "Chain small conversion steps and inspect the intermediate result.",
          "use": "A browser application for encoding conversions, hashes, checksums, compression, timestamp transformations, and other data operations. You compose a recipe from operations, inspect input/output, and can step through stages. Its README states that processing happens client-side and describes local use.",
          "why": "Recommend it when a small conversion would otherwise require finding several unrelated websites or writing throwaway code. Visible recipe steps help you describe the transformation. Automatic encoding guesses are hints, not proof of what data means, and Base64 is encoding rather than confidentiality protection.",
          "help": [
            "Decode an invented Base64 string, then compare the result with the original text to understand the representation.",
            "Convert sample timestamp or hexadecimal values and inspect each stage before applying an equivalent process to a non-sensitive dataset."
          ],
          "fit": "A practical option for occasional conversions without terminal experience. Apache-2.0 licensed, with an official browser app and local deployment choices. Large inputs may consume substantial memory or stall processing. The README says shared URLs can include both recipe and input; inspect them before sharing. Client-side operation does not make every possible sharing action private.",
          "try": "Spend 15–20 minutes in the official app using invented text only. Apply To Base64 followed by From Base64, remove one operation to understand the intermediate value, and save the recipe without sensitive input. You can also examine the official local-use instructions. No browser recipe was run or shared for this edition.",
          "maintenance": "Snapshot: 36,268 stars; not archived; last push 2026-10-30 03:06 UTC. Recipe behavior, browser processing, URL contents, local use, and Apache licensing were checked in the official README."
        },
        "zh": {
          "category": "文本与数据转换 · 浏览器即可起步",
          "tagline": "连接小型转换步骤，逐步检查中间结果。",
          "use": "浏览器数据处理应用，提供编码转换、哈希校验、压缩、时间戳转换等操作。将操作组合成配方后查看输入输出，并可逐步检查阶段。README 明确介绍客户端处理和本地运行方式。",
          "why": "推荐给只需做少量转换、不想临时找多个网站或写一次性代码的人。可见步骤有助于说明处理过程，但自动编码识别只是线索，不证明数据含义，Base64 也是编码而非保密加密。",
          "help": [
            "解码虚构 Base64 字符串，再对比原始文字理解表示方式。",
            "转换测试时间戳或十六进制值，检查每一步后，再考虑应用于非敏感数据。"
          ],
          "fit": "适合偶尔转换数据且不熟悉终端的人，采用 Apache-2.0 许可，提供官方网页与本地部署选择。大量输入可能占用很多内存或导致处理缓慢；README 提醒分享链接可包含配方和输入，分享前应检查。客户端处理不代表所有分享操作都自动保密。",
          "try": "用 15 至 20 分钟在官方应用输入虚构文字，依次添加 To Base64 和 From Base64，移除一步观察中间值，再保存不含敏感输入的配方，也可先阅读官方本地使用说明。本期未运行或分享浏览器配方。",
          "maintenance": "快照为 36,268 星，未归档；最近推送为 2026-10-30 03:06 UTC。配方、浏览器处理、链接输入、本地使用及 Apache 许可均根据官方 README 核查。"
        }
      }
    ]
  },
  {
    "date": "2026-11-01",
    "checkedAt": "2026-11-01 09:54–09:55",
    "pick": {
      "en": "Start with Anki for material you need to recall repeatedly, or Zotero when the problem is keeping research sources and citations organized. For broader knowledge work, choose one workspace to test: AppFlowy for documents and task databases, Logseq for linked notes, or AFFiNE for combining writing with a canvas. The last three overlap; trial one with a small non-critical project instead of migrating your entire collection.",
      "zh": "需要反复记忆的材料先试 Anki；研究来源与引文容易混乱则先试 Zotero。综合知识管理只选一个工作区测试：AppFlowy 偏文档与任务数据库，Logseq 偏关联笔记，AFFiNE 偏文字和画布结合。后三项有重叠，先用小型非关键项目试用，不必迁移全部资料。"
    },
    "note": {
      "en": "Checked November 1, 2026, at 09:54–09:55 Asia/Shanghai; this is the actual research window, not an on-time 09:00 execution claim. Five manually selected public projects were checked against official READMEs and repository API metadata, with Anki's official homepage, Zotero's quick-start guide, and the Anki/Zotero/AFFiNE license files as additional sources. All exceeded 10,000 stars, were unarchived, and do not repeat the existing archive. Counts are exact API snapshots, not daily growth; these candidates lack prior-day snapshots in this report's history. Last-push timestamps are maintenance evidence, not release dates or stability guarantees. Features and license descriptions are sourced; suggested benefits, scenarios, and priorities are editorial judgments. No software was installed, no cards or libraries were imported, and no AI service was called. Paid clients, hosted services, AI access, and storage may have separate terms and costs. Existing bilingual website/README controls and previous editions are preserved. GitHub Pages remained disabled at the check; repository publication is not website deployment.",
      "zh": "实际核查窗口为北京时间 2026 年 11 月 1 日 09:54–09:55，不表示计划中的 09:00 已准时执行。人工选择五个公开项目，核对官方 README 和仓库 API，并补查 Anki 官网、Zotero 入门指南，以及 Anki、Zotero、AFFiNE 许可文件。均超过一万星且未归档，与已有归档不重复。星标为精确快照，不是每日增长；历史中没有这些项目的前日快照。最近推送仅代表维护活动，不是发布日期或稳定性保证。功能与许可有来源，收益、场景和优先级属于编辑判断。没有安装软件、导入卡片或资料库，也未调用 AI 服务。付费客户端、托管、AI 和存储可能有额外条款或费用。保留网页、自述文件双语按钮和历史版次。核查时 GitHub Pages 未启用，发布仓库不等于部署网站。"
    },
    "projects": [
      {
        "name": "Anki",
        "repo": "ankitects/anki",
        "stars": 32437,
        "approx": false,
        "evidence": "https://api.github.com/repos/ankitects/anki",
        "en": {
          "category": "Recall practice · Easy initial trial",
          "tagline": "Turn a small set of important facts into scheduled retrieval practice.",
          "use": "A spaced-repetition flashcard application. The desktop repository points to the official site, which describes review scheduling based on your recall rating, media-rich cards, deck organization, and optional AnkiWeb synchronization. It is a review tool rather than a full course or an automatic explanation engine.",
          "why": "Recommend it for information you repeatedly forget but need to recall without looking it up. Small question-and-answer cards can turn passive rereading into a concrete practice routine. The benefit depends on meaningful prompts and consistent review; it cannot guarantee an exam result or replace understanding the underlying topic.",
          "help": [
            "Make a few vocabulary cards that include a phrase and a usage example, then check whether you can recall the meaning before revealing it.",
            "Convert recurring mistakes from a technical topic into focused questions, keeping a source reference so incorrect cards can be corrected."
          ],
          "fit": "Useful for learners willing to review regularly; unsuitable for treating an entire textbook as thousands of unedited cards. Desktop versions cover major operating systems and are free. The official iOS AnkiMobile client is paid, while AnkiDroid is a separate contributor-developed Android app. The desktop LICENSE is AGPL-3.0-or-later with listed exceptions; do not assume identical licensing or pricing across all clients.",
          "try": "Spend 15–20 minutes with the official desktop release. Create five original cards on one non-sensitive topic, review them, and revise any ambiguous prompt. Choose a deliberately small review workload before importing shared decks. Official product and download details: https://apps.ankiweb.net/ . No deck or client was installed for this report.",
          "maintenance": "Snapshot: 32,437 stars; not archived; last push 2026-10-29 14:31 UTC. Repository README and LICENSE plus the official homepage support the product, platform, synchronization, and pricing distinctions."
        },
        "zh": {
          "category": "主动回忆练习 · 容易开始",
          "tagline": "把少量重要知识变成有计划的回忆练习。",
          "use": "间隔重复记忆卡片应用。桌面仓库链接的官网介绍按回忆评分安排复习、卡片媒体、牌组与可选 AnkiWeb 同步。它用于复习，不是完整课程或自动解释引擎。",
          "why": "推荐给反复遗忘、却需要不查资料就能想起的内容。简短问答卡可把被动重读变成具体练习，但效果取决于问题质量和持续复习，不能保证考试成绩或替代理解。",
          "help": [
            "制作少量含短语与例句的词汇卡，在揭示答案前先尝试回忆意思。",
            "把某技术主题的重复错题改成聚焦问题，并保留来源，方便修正错误卡片。"
          ],
          "fit": "适合愿意规律复习的人，不适合把整本书直接塞成未经整理的大量卡片。主要桌面系统客户端免费；官方 iOS AnkiMobile 收费，AnkiDroid 是贡献者另行开发的 Android 应用。桌面 LICENSE 为 AGPL-3.0-or-later 并有例外，不能假设所有客户端许可或价格一致。",
          "try": "用 15 至 20 分钟，选择官方桌面版本，为一个非敏感主题自制五张卡并复习，遇到歧义立即改题。导入共享牌组前，先确定小而能坚持的复习量。官方说明与下载：https://apps.ankiweb.net/ 。本期未安装客户端或导入牌组。",
          "maintenance": "快照 32,437 星，未归档；最近推送为 2026-10-29 14:31 UTC。产品、平台、同步与收费区别根据仓库 README、LICENSE 及官网核查。"
        }
      },
      {
        "name": "Zotero",
        "repo": "zotero/zotero",
        "stars": 15820,
        "approx": false,
        "evidence": "https://api.github.com/repos/zotero/zotero",
        "en": {
          "category": "Sources and citations · Low to moderate setup",
          "tagline": "Keep a research claim connected to the source you actually used.",
          "use": "A reference manager for collecting, organizing, citing, and sharing research sources. The official quick-start guide covers item metadata, collections, tags, notes and attachments, searches, identifier-based capture, and bibliographies. Word-processor integrations can insert citations into supported writing tools.",
          "why": "Recommend it when the difficult part of reading is finding the right source again or formatting references consistently. A structured library can keep a paper, your notes, and its bibliographic record connected. Automatically captured metadata and generated references still need verification against the original publication.",
          "help": [
            "Create a collection for a small literature question, attach source notes, and record which passages support a claim.",
            "Generate a bibliography from a handful of checked records, then inspect author names, dates, titles, and identifiers before submitting a document."
          ],
          "fit": "Useful for students, researchers, and writers who handle repeated citations; a few casual bookmarks may not need a reference manager. Desktop clients are available for major operating systems. The app is free; optional attachment storage and other services can have separate limits or costs. COPYING specifies AGPLv3 source licensing and notes third-party rights. Tool organization does not grant access to paywalled full text.",
          "try": "Use 20–30 minutes to add three public sources, verify their metadata, put them into a collection, and attach a short note to each. Export a small bibliography and compare it with the originals. Start without importing an entire existing library. Official guide: https://www.zotero.org/support/quick_start_guide . No library changes were made here.",
          "maintenance": "Snapshot: 15,820 stars; not archived; last push 2026-10-31 12:01 UTC. Features were checked in the official README and quick-start guide; source licensing was checked in COPYING."
        },
        "zh": {
          "category": "来源与引文管理 · 低至中等配置",
          "tagline": "让研究中的表述始终能回到实际使用的来源。",
          "use": "用于收集、整理、引用和分享研究来源的文献管理器。官方入门介绍条目元数据、合集、标签、笔记附件、搜索、标识符导入与参考文献，文字处理器集成可在受支持写作工具中插入引文。",
          "why": "推荐给阅读后难以找回来源、或要反复统一引用格式的人。结构化资料库有助于把论文、笔记和书目信息对应起来，但自动抓取元数据与生成引文仍需对照原出版物核实。",
          "help": [
            "为一个小型文献问题建合集，附阅读笔记，标明支持某论点的段落。",
            "用少量已核对记录生成参考文献，交稿前检查作者、日期、标题和标识符。"
          ],
          "fit": "适合经常引用文献的学生、研究者和写作者，少量普通书签未必需要。主要操作系统有桌面客户端，应用免费，可选附件存储或服务另有额度和费用。COPYING 说明源码采用 AGPLv3 并有第三方权利信息；管理工具不等于获得付费全文权限。",
          "try": "用 20 至 30 分钟添加三份公开来源，核对元数据，放进合集并各附简短笔记，导出小型参考文献与原件比较。先不导入全部旧库。官方指南：https://www.zotero.org/support/quick_start_guide 。本期未修改资料库。",
          "maintenance": "快照 15,820 星，未归档；最近推送为 2026-10-31 12:01 UTC。功能根据官方 README 和入门指南核查，源码许可另查 COPYING。"
        }
      },
      {
        "name": "AppFlowy",
        "repo": "AppFlowy-IO/AppFlowy",
        "stars": 78046,
        "approx": false,
        "evidence": "https://api.github.com/repos/AppFlowy-IO/AppFlowy",
        "en": {
          "category": "Documents and tasks · Workspace trial",
          "tagline": "Connect a project's notes with a visible task database.",
          "use": "An open-source workspace whose README presents documents, task/project databases, kanban views, comments, and desktop/mobile access, with self-hosting documentation. It also advertises AI features, which should be evaluated separately from the basic document-and-task workflow.",
          "why": "Recommend it when project notes and action items currently live in unrelated places. A small shared structure may make the next action easier to identify. It overlaps with other workspace tools; the point is to test whether its model fits one project, not to assume immediate feature parity with every alternative.",
          "help": [
            "Keep a learning plan beside a simple task board, linking a task to the note explaining what finished means.",
            "Collect project decisions and pending questions in a workspace so that a status update refers back to the relevant document."
          ],
          "fit": "Useful for people wanting structured documents and databases; plain files may suit a lightweight personal workflow better. Official downloads cover Windows, macOS, Linux, iPhone, and supported Android devices. The repository uses AGPL-3.0 labeling. Cloud, AI, collaboration tiers, and self-hosting resources can have separate requirements or costs; open-source source access does not include every hosted capability.",
          "try": "Spend 20–30 minutes reviewing the official desktop download and creating a disposable workspace with one document and a three-item task board. Move one task between statuses and check how its related note is opened. Review export and synchronization documentation before moving important material. No workspace was created or synchronized for this report.",
          "maintenance": "Snapshot: 78,046 stars; not archived; last push 2026-10-28 06:07 UTC. The official README supplies installation links, project/task and document examples, AGPL labeling, and self-hosting references."
        },
        "zh": {
          "category": "文档与任务 · 工作区试用",
          "tagline": "把项目说明与可见的任务数据库联系起来。",
          "use": "开源工作区，README 展示文档、任务与项目数据库、看板、评论及桌面手机使用，并链接自托管说明。还宣传 AI 能力，但应与基本文档任务流程分开评估。",
          "why": "推荐给项目笔记和行动项分散在不同地方的人。简单统一结构可能更容易看清下一步，但它与其他工作区工具重叠，应验证一个项目是否适合，而不是默认与所有替代品功能完全一致。",
          "help": [
            "把学习计划和小型任务板放在一起，任务链接到说明完成标准的笔记。",
            "在同一工作区记录项目决定和待确认问题，让状态更新能回到相应文档。"
          ],
          "fit": "适合希望结合结构化文档与数据库的人，轻量个人流程也许普通文件就够用。官方提供 Windows、macOS、Linux、iPhone 和受支持 Android 下载；仓库标注 AGPL-3.0。云端、AI、协作套餐与自托管资源可能有额外要求或费用，源码开放不代表全部托管能力免费。",
          "try": "用 20 至 30 分钟查看官方桌面下载，建立含一份文档和三项任务的测试工作区，移动任务状态并检查如何打开相关笔记。迁移重要资料前先了解导出与同步。本期未创建或同步工作区。",
          "maintenance": "快照 78,046 星，未归档；最近推送为 2026-10-28 06:07 UTC。下载、项目任务与文档示例、AGPL 标注和自托管入口来自官方 README。"
        }
      },
      {
        "name": "Logseq",
        "repo": "logseq/logseq",
        "stars": 45437,
        "approx": false,
        "evidence": "https://api.github.com/repos/logseq/logseq",
        "en": {
          "category": "Linked knowledge · Version choice matters",
          "tagline": "Build connections between small notes, questions, and tasks.",
          "use": "A knowledge-management and collaboration platform with linked-note workflows, PDF annotation, task management, and support for formats including Markdown and Org-mode. The README separately describes database graphs, a newer mobile app, and real-time collaboration, with different maturity levels from the established workflows.",
          "why": "Recommend it when your notes contain recurring ideas across topics and you want to revisit their connections. Linking a question to earlier notes can support reflection, but the graph does not establish that the relationship is scientifically valid. This is an alternative workspace to trial, not another archive to maintain automatically.",
          "help": [
            "Connect reading notes on the same concept and keep a short question about where two sources disagree.",
            "Link a project task to the note containing its assumptions so that later revisions retain the original context."
          ],
          "fit": "Useful for people comfortable with structured linked notes; linear documents may be easier for others. The repository is AGPL-3.0 labeled. Crucially, the checked README calls the DB version beta and its new mobile/RTC features alpha, with possible data loss. File-based and DB workflows have different storage and migration behavior; verify the chosen version. Do not assume Android or synchronization parity across versions.",
          "try": "Use 20–30 minutes to read the version distinctions and create only a dedicated non-critical test graph. Add three notes and two links, then inspect the chosen version's export and backup options before adding more. Avoid migrating an existing library during the first trial. No graph, sync connection, or migration was created here.",
          "maintenance": "Snapshot: 45,437 stars; not archived; last push 2026-11-01 01:36 UTC. Functional scope and explicit beta/alpha cautions were checked in the official README rather than inferred from the star count."
        },
        "zh": {
          "category": "关联知识管理 · 需要区分版本",
          "tagline": "把小型笔记、问题与任务建立联系。",
          "use": "知识管理与协作平台，提供关联笔记、PDF 批注、任务管理，以及 Markdown、Org-mode 等格式支持。README 另外介绍数据库图谱、新手机应用和实时协作，各项成熟度与已有流程不同。",
          "why": "推荐给笔记中经常出现跨主题概念、希望回看关联的人。将问题链接到旧笔记有助于反思，但图谱不证明关联在科学上有效。它是可选择的替代工作区，不必自动再维护一份档案。",
          "help": [
            "关联讨论同一概念的阅读笔记，记录两份来源在哪一点不同。",
            "把项目任务链接到记有假设的笔记，后续修改仍能看到原始背景。"
          ],
          "fit": "适合习惯结构化关联笔记的人，也有人更适合线性文档。仓库标注 AGPL-3.0。特别要注意本次 README 将 DB 版标为测试版，新手机与 RTC 仍为早期测试，可能丢失数据；文件版和数据库版存储迁移不同，不能假设 Android 或同步能力完全一致。",
          "try": "用 20 至 30 分钟阅读版本差别，只建非关键测试图谱，添加三篇笔记和两个链接，检查所选版本导出与备份后再增加内容。首次不迁移旧库。本期未创建图谱、同步连接或迁移。",
          "maintenance": "快照 45,437 星，未归档；最近推送为 2026-11-01 01:36 UTC。功能和测试阶段提示直接根据官方 README 核查，不由星标数推断。"
        }
      },
      {
        "name": "AFFiNE",
        "repo": "toeverything/AFFiNE",
        "stars": 74026,
        "approx": false,
        "evidence": "https://api.github.com/repos/toeverything/AFFiNE",
        "en": {
          "category": "Documents and canvas · Low to moderate setup",
          "tagline": "Explain the same project in prose and on a visual canvas.",
          "use": "A local-first workspace combining documents, whiteboard/canvas blocks, tables, linked pages, and planning. The README describes web and cross-platform clients, synchronization/collaboration, AI features, and a self-hosting path. Hosted, local, and self-hosted usage should be distinguished before selecting a workflow.",
          "why": "Recommend it when an idea needs both a written explanation and a spatial arrangement of notes or shapes. Keeping those representations together may reduce the friction of updating separate tools. It overlaps with AppFlowy and Logseq; choose it if visual arrangement is central, not merely because it has many stars.",
          "help": [
            "Place a project brief and a visual dependency sketch in one workspace, keeping the explanation beside the diagram.",
            "Organize reading questions as canvas notes, then turn a chosen cluster into a written outline with links back to source pages."
          ],
          "fit": "Useful for mixed writing-and-diagram work; a simple text document may be sufficient for a small checklist. The top-level LICENSE is mixed: much content is MIT, while specified backend/native directories have separately defined terms and third-party components retain their own licenses. Do not describe the entire repository as uniformly MIT. Hosted plans, AI usage, and server resources can add costs; inspect export and backup options.",
          "try": "Spend 20–30 minutes following the official client links with invented material. Make one brief and a canvas of five related notes, then check whether you can preserve or export the result in a usable form. Leave AI and remote collaboration out of the initial trial. This report did not create an account, workspace, or deployment.",
          "maintenance": "Snapshot: 74,026 stars; not archived; last push 2026-10-31 14:58 UTC. Document/canvas, local-first and self-hosting descriptions come from the README; mixed licensing was checked in the root LICENSE."
        },
        "zh": {
          "category": "文档与画布 · 低至中等配置",
          "tagline": "同一个项目同时用文字和画布解释。",
          "use": "将文档、白板画布、表格、链接页面与规划结合的本地优先工作区。README 介绍网页和跨平台客户端、同步协作、AI 及自托管路径，选择前应区分托管、本地与自托管模式。",
          "why": "推荐给需要同时写说明和空间排列便笺或图形的想法。让两种表达在一起，可能减少分开维护的步骤。它与 AppFlowy、Logseq 重叠，重点看画布是否是核心需求，不只看星标。",
          "help": [
            "把项目简述与依赖草图放同一工作区，让解释靠近图示。",
            "在画布上整理阅读问题，将某一组转成文字提纲，并保留指向来源页的链接。"
          ],
          "fit": "适合文字和图示混合工作，小清单可能普通文档足够。根 LICENSE 采用混合条款：很多内容为 MIT，指定 backend、native 目录有单独许可，第三方保留原许可，不能将全仓库笼统称为 MIT。托管套餐、AI 和服务器资源可能增加费用，需检查导出与备份。",
          "try": "用 20 至 30 分钟按官方客户端入口，以虚构资料制作一份简述及五张相关便笺画布，检查是否能保存或导出可用结果。初次先不启用 AI 或远程协作。本期没有注册账号、建立工作区或部署。",
          "maintenance": "快照 74,026 星，未归档；最近推送为 2026-10-31 14:58 UTC。文档画布、本地优先和自托管说明来自 README，混合许可另核对根 LICENSE。"
        }
      }
    ]
  },
  {
    "date": "2026-11-02",
    "checkedAt": "2026-11-02 11:32–11:33",
    "pick": {
      "en": "For repeated work across apps, start with n8n and a manual workflow that uses sample data. For a first local-model experiment, choose Ollama; for audio-to-text, choose whisper.cpp instead. Langflow helps you understand and prototype an AI pipeline visually, while LiteLLM is worth considering once you actually need more than one model provider. You do not need to deploy all five together.",
      "zh": "跨应用反复处理同类任务，可以先从 n8n 和使用样例数据的手动流程入手。想试本地模型，选 Ollama；主要需要语音转文字，选 whisper.cpp。Langflow 适合用可视化方式理解和试做 AI 流程；真正需要多个模型供应商时，再考虑 LiteLLM。没有必要把这五个一起部署。"
    },
    "note": {
      "en": "Research checked five selected repositories' metadata and official READMEs, plus the n8n and LiteLLM license files, during the time shown above. This edition was prepared after the scheduled 09:00 slot and uses the actual research time. All five exceed 10,000 stars; displayed counts are exact API snapshots, not rounded estimates or a GitHub-wide ranking. None appeared in the six available previous editions. There is no previous-day snapshot for these five, so daily star growth cannot be calculated. Repository pushed_at timestamps below show recent repository activity, not a security audit, release guarantee, or evidence that every feature is stable. Capabilities and license boundaries come from official materials; priorities, scenarios, and proposed trials are editorial judgments. No recommended software was installed, executed, or benchmarked. Trials are suggestions for the reader and may take longer if downloads or hardware setup are needed. Cloud/API charges and model licenses are separate from repository licenses. Both languages are prepared in reports.js; the static page makes no translation-service or live GitHub API requests. GitHub Pages remains disabled for this repository; source publication does not mean a hosted site is deployed.",
      "zh": "在上述实际核查时段内，检查了五个精选仓库的元数据与官方 README，并补查 n8n、LiteLLM 的许可证文件。本期晚于计划的 09:00 时点制作，因此记录实际研究时间。五个项目均超过 1 万 stars；显示数值为 API 的精确快照，不是四舍五入约数，也不是全 GitHub 排名。六期既有日报中没有推荐过这五个项目。缺少它们的前一天快照，不能计算每日 star 增量。下文 pushed_at 仅表示近期仓库活动，不代表安全审计、正式发布保证或所有功能均稳定。功能与许可范围来自官方材料，推荐顺序、帮助场景及试用建议属于编辑判断。本期未安装、运行或测试这些软件；入门尝试由读者自行决定，下载或硬件配置可能使耗时超过建议窗口。云服务/API 费用及模型许可与仓库许可证分开计算。双语预先写入 reports.js，静态页面不会调用在线翻译或实时 GitHub API。该仓库仍未启用 GitHub Pages，源码同步不等于网站已上线。"
    },
    "projects": [
      {
        "name": "n8n",
        "repo": "n8n-io/n8n",
        "stars": 209316,
        "approx": false,
        "evidence": "https://api.github.com/repos/n8n-io/n8n",
        "en": {
          "category": "Cross-app automation · intermediate",
          "tagline": "Connect triggers, data transformations, app actions, and optional AI steps on a visual canvas.",
          "use": "n8n builds workflows from connected nodes, with conditions, integrations, and custom JavaScript or Python where supported. Its official README describes self-hosting or cloud use, model-provider connections, and human approval steps. This is a workflow service that you configure and operate; it does not automatically discover safe automations for your accounts.",
          "why": "Recommended to make a recurring process explicit: what starts it, which fields move between apps, and where a person should review the result. It is most useful when the same structured task happens repeatedly. Start without AI if ordinary rules can do the job, and add a model only for a step that needs interpretation.",
          "help": [
            "Prepare a draft weekly reading digest from a small sample list: transform titles and links, filter a chosen category, and inspect the resulting text before connecting a publishing destination.",
            "Convert a test form payload into a normalized task record, branch on missing fields, and route incomplete records to review rather than silently creating bad entries."
          ],
          "fit": "Fits someone willing to learn credentials, workflow logic, and service maintenance; less suitable for a one-off copy/paste task or someone expecting zero setup. The editor runs in a browser; self-hosting needs a running host, persistent storage, and, for the documented Docker route, Docker. Cloud, enterprise features, external APIs, and hosting can cost money. n8n is source-available fair-code under Sustainable Use and Enterprise licenses, not an unrestricted MIT-style project. The root license limits ordinary use to internal business or personal/non-commercial purposes and treats redistribution and enterprise files separately. Check the official license before offering a hosted product to others. Retries or repeated triggers can repeat external actions; review behavior before enabling unattended writes.",
          "try": "15–30 minutes after setup: follow the official README's Docker instructions or use a cloud trial if available, create Manual Trigger → sample data transformation → conditional branch, and inspect both branches. Keep it manual and disconnected from real write destinations until the output is correct. License source: https://github.com/n8n-io/n8n/blob/master/LICENSE.md .",
          "maintenance": "Not archived at check time; repository metadata reports pushed_at 2026-11-02T00:35:19Z. README and root LICENSE.md were checked. Recent pushes are activity evidence only; select a documented release for an actual deployment."
        },
        "zh": {
          "category": "跨应用自动化 · 中等门槛",
          "tagline": "用可视化画布连接触发、数据转换、应用操作，以及按需加入的 AI 步骤。",
          "use": "n8n 将节点连接成工作流，支持条件判断、应用集成，以及在支持的环境中使用 JavaScript 或 Python 自定义逻辑。官方 README 介绍自托管、云端运行、连接模型供应商和人工审批步骤。它是需要你配置与维护的流程服务，不会自动为你的账号发现并安排可靠的自动化。",
          "why": "推荐它的目的是把重复流程讲清楚：什么触发任务，哪些字段在应用间传递，以及哪里需要人工复核。同一种结构化任务反复发生时更值得用。如果普通规则已经能完成任务，先不加 AI；只有需要理解语义的步骤再引入模型。",
          "help": [
            "用少量样例阅读条目试做每周摘要：整理标题与链接、按类别过滤，先检查生成文本，再决定是否连接发布位置。",
            "把测试表单数据整理成统一任务记录，对缺失字段分支处理，将不完整记录留给人工审核，避免悄悄创建错误条目。"
          ],
          "fit": "适合愿意学习凭据管理、流程逻辑与服务维护的人；一次性的复制粘贴任务、期待完全免配置的人收益较小。编辑器在浏览器运行，自托管需要持续运行的主机、持久存储；官方 Docker 路线需要 Docker。云服务、企业功能、外部 API 和主机可能收费。n8n 属于源码可见的 fair-code，采用 Sustainable Use 与 Enterprise 许可证，不能按无限制的 MIT 项目理解。根许可证将一般用途限定为企业内部或个人/非商业用途，分发和企业文件另有条件；向他人提供托管产品前应核对官方许可。重试或重复触发可能重复执行外部操作，开启无人值守写入前要检查行为。",
          "try": "配置完成后用 15–30 分钟，按官方 README 的 Docker 指引或可用的云端试用方式，建立“手动触发 → 样例数据转换 → 条件分支”，检查两个分支。在输出正确前保持手动运行，不接入真实写入目标。许可证来源：https://github.com/n8n-io/n8n/blob/master/LICENSE.md 。",
          "maintenance": "核查时未归档；仓库元数据 pushed_at 为 2026-11-02T00:35:19Z。已读 README 与根目录 LICENSE.md。近期推送仅作活动证据，实际部署应选有文档的正式版本。"
        }
      },
      {
        "name": "Langflow",
        "repo": "langflow-ai/langflow",
        "stars": 156235,
        "approx": false,
        "evidence": "https://api.github.com/repos/langflow-ai/langflow",
        "en": {
          "category": "Visual AI prototyping · intermediate",
          "tagline": "Build and inspect AI workflows visually, then expose them through APIs or MCP.",
          "use": "Langflow connects model, prompt, retrieval, and tool components in a visual editor. Its playground supports step-by-step experimentation, Python components can be customized, and workflows can be exported as JSON or served through built-in API and MCP interfaces. It helps assemble an application pipeline; choosing good sources and evaluating the generated answers remain your work.",
          "why": "Recommended for learning what happens between an input and an AI answer. Seeing each component can make it easier to isolate a bad prompt, missing retrieval result, or wrong model configuration than starting with a large opaque assistant. It also offers a path from a prototype to a callable flow, without implying that the prototype is ready for production.",
          "help": [
            "Create a small question-answering experiment over two non-sensitive notes, then ask one question the notes answer and one they do not; inspect retrieved context and whether the answer admits missing evidence.",
            "Make a reusable text-classification flow with fixed labels, test ten sample inputs in the playground, and export the flow definition for review before connecting another application."
          ],
          "fit": "Fits curious builders who can configure a model and understand inputs/outputs; less useful for someone who only wants a finished chat application. Desktop packages are available for Windows and macOS; Python and Docker routes support other suitable environments. The current README lists Python 3.10–3.14 for the package route. Repository code is MIT licensed, but model APIs, vector storage, cloud hosting, and hardware are separate costs. Local models need their own resources. Use authentication for a server, and keep provider keys out of exported or shared examples. Retrieval can omit relevant passages and models can invent answers; visual wiring is not an accuracy guarantee.",
          "try": "15–30 minutes after installation: use the Desktop option or follow the current package quickstart at https://github.com/langflow-ai/langflow#readme . Start with input → prompt → one configured model → output, run three ordinary and two ambiguous inputs, then export the JSON. If using an official server package, follow the README's password/authentication setup rather than copying old auto-login tutorials.",
          "maintenance": "Not archived; metadata reports pushed_at 2026-11-02T00:26:45Z. Official README and its current installation/authentication instructions were checked; metadata identifies MIT. Recent activity does not certify the security or reliability of an exported flow."
        },
        "zh": {
          "category": "可视化 AI 原型 · 中等门槛",
          "tagline": "以可视化方式搭建和检查 AI 流程，再通过 API 或 MCP 提供调用。",
          "use": "Langflow 在可视化编辑器中连接模型、提示词、检索与工具组件。交互试验区支持逐步检查，组件可以用 Python 修改，流程能导出为 JSON，或通过内置 API、MCP 接口提供服务。它负责组装应用流程；选择可靠资料、评价回答质量仍由你完成。",
          "why": "推荐目的是帮助理解输入到 AI 回答之间发生了什么。逐个查看组件，比直接面对庞大助手更容易定位提示词不合适、检索漏掉资料或模型配置错误。它也提供从原型到可调用流程的路径，但原型完成并不等于可以直接投入生产。",
          "help": [
            "使用两篇无敏感信息的笔记做小型问答试验，各问一个资料能够回答和无法回答的问题，检查检索上下文，以及回答是否承认缺少依据。",
            "制作固定标签的文本分类流程，在试验区测试十条样例，导出流程定义供复核，再考虑接入其他应用。"
          ],
          "fit": "适合愿意配置模型、理解输入输出的搭建者；只想直接使用成品聊天应用的人不一定需要。桌面版提供 Windows、macOS，Python 或 Docker 路线可用于其他合适环境；当前 README 的包安装路线列出 Python 3.10–3.14。仓库代码采用 MIT，但模型 API、向量存储、云主机与硬件费用另计，本地模型也有资源要求。服务端应配置认证，导出和分享样例时避免带上供应商密钥。检索可能漏掉关键段落，模型也可能编造回答；可视化连线不保证正确率。",
          "try": "安装后用 15–30 分钟，选择桌面版或按当前包安装指引 https://github.com/langflow-ai/langflow#readme ，先搭建“输入 → 提示词 → 一个已配置模型 → 输出”，测试三条普通输入和两条模糊输入，再导出 JSON。使用官方服务端包时按 README 设置密码与认证，避免照搬旧版自动登录教程。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-11-02T00:26:45Z。已核查官方 README、当前安装与认证说明，元数据标明 MIT。近期活动不能证明导出流程的安全性或可靠性。"
        }
      },
      {
        "name": "Ollama",
        "repo": "ollama/ollama",
        "stars": 185614,
        "approx": false,
        "evidence": "https://api.github.com/repos/ollama/ollama",
        "en": {
          "category": "Local model runtime · beginner to intermediate",
          "tagline": "Run supported language models locally and make them available through a command line or HTTP API.",
          "use": "Ollama downloads and runs supported models, offers interactive chat, and serves model-management and inference APIs. Official Python and JavaScript libraries can call the runtime. The README also describes cloud models and application integrations; local execution and a cloud-backed session are different operating choices.",
          "why": "Recommended to test whether a local model is useful on hardware you already own before building a larger AI stack. It can provide one model endpoint for multiple experiments. The point is control over model choice and execution location, not a promise that a laptop will match a hosted model's speed or answer quality.",
          "help": [
            "Try rewriting a short, non-sensitive draft with a small local model and compare the result against the original for missing facts, awkward wording, and measured wait time.",
            "Point a small test script at the local chat API and classify ten sample notes into a fixed set of categories, keeping expected answers so you can judge whether local inference is sufficient."
          ],
          "fit": "Fits someone prepared to download model files and check RAM/VRAM; less suitable if storage is tight or you need guaranteed low-latency answers without hardware planning. Installers support Windows, macOS, and Linux, with Docker also documented. The runtime is MIT licensed; model weights have their own licenses, and cloud access may involve plans or usage charges. Local execution still uses storage, memory, compute, and electricity. Requirements depend on model size, quantization, and context length; there is no universal minimum that makes every model work. A locally running model does not make a connected app's plugins, logs, or cloud calls local. Generated facts still need verification.",
          "try": "15–30 minutes: inspect the official model library and your available disk/RAM, then choose one small supported model whose license fits your use. Follow the README installation route and run `ollama run <model-name>` with the selected real name. Ask the same three short prompts and record accuracy and wait time. Confirm you selected a local model rather than a cloud entry. Downloads may exceed the trial window.",
          "maintenance": "Not archived; metadata reports pushed_at 2026-11-02T03:30:35Z. Official README, API examples, download options, and metadata license were reviewed. No model was downloaded or benchmarked for this report."
        },
        "zh": {
          "category": "本地模型运行环境 · 初级至中等门槛",
          "tagline": "在本机运行支持的语言模型，通过命令行或 HTTP API 使用它们。",
          "use": "Ollama 提供模型下载与运行、交互聊天，以及模型管理和推理 API；官方 Python、JavaScript 库能够调用运行环境。README 也介绍了云端模型与应用集成；本地执行和连接云模型是不同的使用方式。",
          "why": "推荐目的是先用现有电脑检验本地模型是否有实际价值，再决定是否搭建更大的 AI 系统。它能为不同试验提供统一的模型入口。价值在于选择模型和执行位置的控制权，不是保证笔记本能达到云端模型的速度或回答质量。",
          "help": [
            "用小型本地模型改写一段不含敏感信息的草稿，对照原文检查遗漏事实、不自然表达，并记录等待时间。",
            "让小型测试脚本调用本地聊天 API，把十条样例笔记归到固定类别，保留预期答案，用结果判断本地推理是否够用。"
          ],
          "fit": "适合愿意下载模型文件、检查内存与显存的人；磁盘空间紧张、希望完全不规划硬件就获得稳定低延迟的人需要谨慎选择。提供 Windows、macOS、Linux 安装方式，也有 Docker 文档。运行环境采用 MIT；模型权重有独立许可，云端访问可能涉及套餐或用量费用。本地运行仍消耗磁盘、内存、计算与电力。需求随模型大小、量化方式、上下文长度变化，不存在能适用所有模型的统一最低配置。模型在本机运行，不代表连接它的应用插件、日志和云端调用也都留在本机；生成的事实仍需核对。",
          "try": "用 15–30 分钟先查看官方模型库及可用磁盘/内存，选择一个许可合适的小型支持模型。按 README 安装后，以选中的真实名称运行 `ollama run <model-name>`。重复测试三条短提示词，记录正确性与等待时间，并确认选的是本地模型而非云端条目。模型下载可能超过建议试用窗口。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-11-02T03:30:35Z。已核对官方 README、API 示例、下载方式及元数据许可。本期没有下载模型或测试性能。"
        }
      },
      {
        "name": "whisper.cpp",
        "repo": "ggml-org/whisper.cpp",
        "stars": 54849,
        "approx": false,
        "evidence": "https://api.github.com/repos/ggml-org/whisper.cpp",
        "en": {
          "category": "Offline speech-to-text · intermediate",
          "tagline": "Transcribe audio on your own device using a C/C++ implementation of Whisper inference.",
          "use": "whisper.cpp runs Whisper speech recognition with CPU-only and several hardware-accelerated backends. The repository includes command-line transcription, an HTTP server example, streaming examples, quantization, and voice-activity detection. It performs inference rather than training. With a compatible model already downloaded, supported workflows can process audio without sending it to a transcription service.",
          "why": "Recommended when you want searchable text from recordings and can tolerate setup and proofreading. It provides a concrete local alternative to paying for each transcription request, while leaving hardware time and review effort visible. It is not a finished meeting-management product or a guarantee of accurate speaker names.",
          "help": [
            "Turn a two-minute recording of your own spoken study notes into a draft transcript, then correct names and technical terms while listening to the audio.",
            "Create draft captions for a short video you are allowed to process, inspect timestamps and omissions, and revise the transcript before sharing it."
          ],
          "fit": "Fits users comfortable with a CLI or developers embedding speech recognition; less suitable for someone expecting a polished recorder with no setup or an unreviewed verbatim transcript. Windows, macOS, Linux, mobile examples, and WebAssembly are documented. Code is MIT licensed; obtain model files and check their own terms. A compiler/CMake or an appropriate prebuilt route, model storage, and CPU/GPU resources are needed. The official table gives base roughly 142 MiB on disk and about 388 MB memory, and large roughly 2.9 GiB and about 3.9 GB; actual backend/runtime use can differ. Noise, overlapping voices, language choice, and silence can cause mistakes or invented text. The documented CLI expects 16-bit WAV input.",
          "try": "15–30 minutes if build tools are ready: follow the official quickstart, choose tiny/base for a short trial, and run the CLI on the included sample before a one-minute personal recording converted to 16 kHz mono PCM 16-bit WAV. For Chinese, use a multilingual model rather than a `.en` variant. Compare every line with the audio; stop the trial at setup verification if downloading or compilation takes longer.",
          "maintenance": "Not archived; metadata reports pushed_at 2026-10-30T05:51:01Z. Official README was checked for supported platforms, quickstart, memory table, audio format, and inference-only limitation; metadata identifies MIT. No transcription speed or accuracy was measured."
        },
        "zh": {
          "category": "离线语音转文字 · 中等门槛",
          "tagline": "通过 Whisper 的 C/C++ 推理实现，在自己的设备上转写音频。",
          "use": "whisper.cpp 支持 CPU 推理和多种硬件加速后端。仓库提供命令行转写、HTTP 服务示例、流式示例、量化及语音活动检测。它用于推理而非训练；下载兼容模型后，支持的使用流程可以不向转写服务上传音频。",
          "why": "当你希望把录音变成可搜索文本，并能接受配置和校对时，值得考虑。它提供具体的本地转写路线，可以避开逐次 API 转写计费，但仍需计算硬件耗时和人工复核成本。它不是完整的会议管理产品，也不能保证准确识别说话人姓名。",
          "help": [
            "将自己录制的两分钟学习口述转成初稿，一边听原音一边修正姓名和专业词汇。",
            "为你有权处理的短视频生成字幕初稿，检查时间戳和遗漏内容，修订后再分享。"
          ],
          "fit": "适合熟悉命令行的人或需要集成语音识别的开发者；希望完全免配置录音、直接得到无需复核的逐字稿时并不合适。官方列出 Windows、macOS、Linux、移动端示例及 WebAssembly。代码为 MIT，模型文件需单独获取并核对相应条款。需要编译器/CMake 或合适的预构建方式、模型磁盘空间和 CPU/GPU 资源。官方表格给出 base 磁盘约 142 MiB、内存约 388 MB，large 磁盘约 2.9 GiB、内存约 3.9 GB；实际后端与运行环境会改变资源占用。噪声、多人重叠、语言选择和静音可能造成错字或凭空出现的文字。文档中的 CLI 要求 16 位 WAV 输入。",
          "try": "构建工具已就绪时，用 15–30 分钟按官方快速入门选择 tiny/base 进行短试验，先转写自带样例，再尝试一段转换为 16 kHz 单声道 PCM 16 位 WAV 的一分钟个人录音。中文应选多语言模型，不选 `.en` 版本。逐行对照原音；若下载或编译过久，本次先完成环境核对即可。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-10-30T05:51:01Z。已核查官方 README 的平台、快速入门、内存表、音频格式与仅推理限制，元数据标明 MIT。本期未测量转写速度或准确率。"
        }
      },
      {
        "name": "LiteLLM",
        "repo": "BerriAI/litellm",
        "stars": 62509,
        "approx": false,
        "evidence": "https://api.github.com/repos/BerriAI/litellm",
        "en": {
          "category": "Multi-provider AI integration · intermediate to advanced",
          "tagline": "Use a common interface for model providers, either in a Python SDK or through a shared gateway.",
          "use": "LiteLLM maps requests to many model providers using a common API format. The Python SDK supports direct integration; the proxy adds a central endpoint with routing, virtual keys, spend tracking, and management features. Provider support varies by endpoint and model, so a familiar request shape does not imply identical tool calling, output, or errors everywhere.",
          "why": "Recommended when a real application already needs multiple providers, controlled fallback, or a place to observe model spending. It can reduce repeated integration work and centralize configuration. For a single small script with one provider, the original provider SDK may be simpler; do not add a gateway just because it is popular.",
          "help": [
            "Send the same ten non-sensitive classification examples through two supported models using one calling interface, then compare label accuracy, latency, and reported usage before choosing a default.",
            "Give two test applications separate virtual keys through a local gateway so usage can be attributed separately, and inspect how a deliberately failed request is reported before enabling fallback."
          ],
          "fit": "Fits developers and service operators who can manage provider credentials, request semantics, and deployment; not a consumer chat app. A supported Python environment is enough for SDK experiments; a shared proxy needs a running host and may need persistent database configuration for management features. The root LICENSE grants MIT terms outside `enterprise/`; that directory uses separate terms. Hosted and enterprise services, provider tokens, hosting, and storage can cost money. Fallback may create extra billable requests and must respect data-location requirements; gateway logs can contain prompts. Usage and cost tracking depend on provider data and configuration, so inspect actual billing rather than treating a dashboard as a guaranteed spending cap.",
          "try": "15–30 minutes: follow the Python SDK section in the official README in a fresh environment, use one provider key from an environment variable, and make one short non-sensitive completion with an explicit small output limit. Save the response, usage fields, and error behavior before trying a second provider. Choose the regular SDK distribution for this trial; the README warns not to install overlapping `litellm` and `litellm-core` distributions together. License: https://github.com/BerriAI/litellm/blob/main/LICENSE .",
          "maintenance": "Not archived; metadata reports pushed_at 2026-11-02T03:28:48Z. Official README, endpoint/provider descriptions, installation warning, and root LICENSE were checked. Activity is not a guarantee that all providers or enterprise features work with the same version; no gateway was deployed here."
        },
        "zh": {
          "category": "多供应商 AI 集成 · 中高门槛",
          "tagline": "通过 Python SDK 或共享网关，用统一接口调用不同模型供应商。",
          "use": "LiteLLM 用统一 API 格式将请求映射到不同模型供应商。Python SDK 用于直接集成；代理网关提供集中入口，并加入路由、虚拟密钥、用量费用跟踪与管理功能。不同模型和端点的支持范围不同，因此请求格式相似不代表工具调用、输出和错误行为完全一致。",
          "why": "真正已有应用需要多个供应商、受控回退或集中观察模型开销时，才值得引入。它可以减少重复接入工作并集中配置。只有一个供应商的小脚本，直接用原厂 SDK 可能更简单，不应仅因高 star 就增加网关。",
          "help": [
            "用同一套调用方式，把十条无敏感信息的分类样例发给两个受支持模型，对比标签准确性、延迟和返回用量，再决定默认模型。",
            "通过本地网关给两个测试应用分配独立虚拟密钥，以便分别归集用量；刻意制造一次失败请求，确认错误如何呈现，再决定是否开启回退。"
          ],
          "fit": "适合能够管理供应商凭据、请求差异和部署的开发者或服务维护者，不是面向普通用户的聊天应用。SDK 试验需要兼容的 Python 环境；共享代理需要持续运行的主机，管理功能可能需要持久数据库配置。根 LICENSE 将 `enterprise/` 之外的内容置于 MIT，企业目录另有条款。托管与企业服务、模型 token、主机和存储均可能收费。回退可能额外产生付费请求，也必须符合数据处理地域要求；网关日志可能包含提示词。用量与费用跟踪依赖供应商数据及配置，应核对实际账单，不能把仪表盘视作保证生效的支出上限。",
          "try": "用 15–30 分钟，在新环境中按官方 README 的 Python SDK 部分，使用环境变量传入一个供应商密钥，做一次无敏感信息的短补全请求，并明确设置较小输出上限。保存响应、用量字段与错误表现，再考虑第二个供应商。本次选常规 SDK 发行包；README 提醒 `litellm` 与 `litellm-core` 文件重叠，不应一起安装。许可证：https://github.com/BerriAI/litellm/blob/main/LICENSE 。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-11-02T03:28:48Z。已核查官方 README、端点与供应商说明、安装注意事项及根 LICENSE。近期活动不保证同一版本下所有供应商或企业功能均可用；本期没有部署网关。"
        }
      }
    ]
  },
  {
    "date": "2026-11-03",
    "checkedAt": "2026-11-03 16:48–16:50",
    "pick": {
      "en": "Choose one API client first: Bruno if you want request collections as local files reviewed in Git, or Hoppscotch if a browser-first interface fits better. xh is the small command-line option for inspecting an individual request. DBeaver addresses a different problem: exploring database tables and SQL results. Reserve mitmproxy for diagnosing traffic in an application you own or are authorized to test. These are options for different tasks, not a stack you need to install together.",
      "zh": "接口客户端先选一个：希望把请求集合保存为本地文件并用 Git 审阅，选 Bruno；更习惯浏览器界面，选 Hoppscotch。xh 适合在命令行检查单个请求。DBeaver 解决另一类问题：查看数据库表和 SQL 结果。mitmproxy 则留给你拥有或已获授权测试的应用流量排查。它们分别服务不同任务，无需一起安装。"
    },
    "note": {
      "en": "Checked five selected repositories' official READMEs and GitHub metadata, plus Bruno and Hoppscotch root license files, during the actual research window above. Publication is later than the scheduled 09:00 slot. Four exceed 10,000 stars. xh is an explicit exception at 8,165: it has recent repository activity and a focused single-binary HTTP inspection workflow that complements the visual tools. Counts are exact API snapshots (approx=false), not rounded estimates or a complete GitHub ranking. These five do not repeat the seven available previous editions. Without yesterday's snapshots for these projects, daily star growth cannot be calculated. pushed_at is repository activity evidence, not a release date or a security/stability assessment. Capabilities and licensing statements come from official sources; recommendations, fit, and sample tasks are editorial judgments. No recommended program was installed, executed, or benchmarked. The 15–30 minute trials are proposed exercises after prerequisite setup; downloads can take longer. Prices, enterprise features, hosted services, and third-party database/API charges should be checked separately. Complete English and Simplified Chinese are bundled in reports.js; the page uses no live translation or visitor GitHub API calls. GitHub Pages remains disabled; the repository update is not a hosted-site deployment.",
      "zh": "在上述实际时段核查五个精选仓库的官方 README、GitHub 元数据，以及 Bruno、Hoppscotch 根许可证。本期制作晚于计划的 09:00。四个项目超过 1 万 stars；xh 为明确例外，快照 8,165 stars：近期仍有仓库活动，单文件 HTTP 检查流程明确，可补充图形工具。数值为精确 API 快照（approx=false），不是四舍五入约数，也不是全站排名。五个项目均未与既有七期重复。缺少这些项目昨日的快照，不能计算每日增量。pushed_at 仅表示仓库活动，不等于发布日期或安全、稳定性评价。功能与许可说明来自官方来源，推荐、适用性和样例任务为编辑判断。本期未安装、运行或测试推荐软件；15–30 分钟为前置配置完成后的建议练习，下载可能耗时更长。价格、企业功能、托管服务及第三方数据库/API 费用需要分别核对。完整中英文保存在 reports.js，页面不调用实时翻译或访客 GitHub API。仓库仍未开启 GitHub Pages，此次同步不代表网站已部署。"
    },
    "projects": [
      {
        "name": "Bruno",
        "repo": "usebruno/bruno",
        "stars": 48002,
        "approx": false,
        "evidence": "https://api.github.com/repos/usebruno/bruno",
        "en": {
          "category": "Local API collections · beginner to intermediate",
          "tagline": "Keep reusable API requests in local text files that can travel with your code.",
          "use": "Bruno is a desktop API client that stores collections in filesystem folders using the Bru text format. The official README describes Git-based collaboration, offline-only collection storage without built-in cloud sync, and a CLI for running collections in automated workflows. Requests still contact the chosen API: offline storage does not mean network requests happen without a network.",
          "why": "Recommended when an API example should be reviewable and reusable alongside a project. A changed URL or request field can be inspected in a version-control diff instead of being buried in someone's personal client workspace. It is less compelling if you only need to send a single request once.",
          "help": [
            "Save a test service's health and list requests in a small collection, then change one query parameter and inspect exactly which local file changed.",
            "Prepare a reproducible bug example using sample data: store the request and expected response notes so a collaborator can reproduce it without copying your real credentials."
          ],
          "fit": "Fits people testing APIs and teams comfortable with files or Git; it does not replace knowing the API's authentication and semantics. Downloads support Windows, macOS, and Linux. Repository code is MIT licensed, while the project also sells commercial editions; check the edition for any specific feature. Desktop installation needs disk and memory, and the CLI needs its documented runtime or Docker route. API usage may be billed. Local collections can still leak secrets if committed or shared, and imported request scripts should be reviewed. Avoid assuming another client's imports will preserve every setting.",
          "try": "15–30 minutes after installation: create a new collection outside a sensitive project, save two read-only requests against a service you control, change a harmless parameter, and inspect the Bru files. Add only sanitized examples to version control. Official README: https://github.com/usebruno/bruno/blob/main/readme.md ; license: https://github.com/usebruno/bruno/blob/main/license.md .",
          "maintenance": "Not archived at check time; metadata pushed_at 2026-11-03T06:19:02Z. The actual lowercase readme.md and license.md were checked, including the CLI and commercial-edition distinction. Recent pushes do not guarantee import fidelity or that all features are included in the free edition."
        },
        "zh": {
          "category": "本地接口请求集合 · 初级至中等门槛",
          "tagline": "把可复用的 API 请求保存为本地文本文件，与代码一起管理。",
          "use": "Bruno 是桌面 API 客户端，将请求集合保存在文件夹中，使用 Bru 文本格式。官方 README 介绍基于 Git 的协作、不内置云同步的离线集合存储，以及可在自动化流程运行集合的 CLI。请求仍然会连接指定 API；离线存储并不代表没有网络也能发送请求。",
          "why": "推荐目的是让 API 示例能够随项目审阅和复用。URL 或请求字段变化可以在版本差异中直接查看，不再只留在某人的私人客户端工作区。仅需偶尔发送一次请求时，未必值得建立集合。",
          "help": [
            "把测试服务的健康检查与列表查询保存成小集合，修改一个查询参数，查看究竟哪个本地文件发生变化。",
            "用样例数据准备可复现的问题请求，保存请求及预期响应说明，让协作者无需拿到真实凭据也能复现。"
          ],
          "fit": "适合接口测试者和愿意使用文件或 Git 的团队；不能替代对认证和 API 行为的理解。支持 Windows、macOS、Linux。仓库代码为 MIT，同时存在商业版本，具体功能应核对所属版本。桌面安装需要磁盘与内存；CLI 需要文档对应运行环境或 Docker。API 使用可能收费。本地集合被提交或分享时仍可能泄漏密钥，导入的请求脚本需要先审阅，也不能假定其他客户端的所有设置都能完整导入。",
          "try": "安装后用 15–30 分钟，在非敏感目录建立集合，保存两个指向自己服务的只读请求，修改无害参数并查看 Bru 文件。仅把脱敏示例加入版本管理。官方 README：https://github.com/usebruno/bruno/blob/main/readme.md ；许可：https://github.com/usebruno/bruno/blob/main/license.md 。",
          "maintenance": "核查时未归档；元数据 pushed_at 为 2026-11-03T06:19:02Z。已读实际采用小写名称的 readme.md、license.md，并核对 CLI 与商业版本区别。近期推送不保证导入完全一致，也不代表所有功能都在免费版。"
        }
      },
      {
        "name": "Hoppscotch",
        "repo": "hoppscotch/hoppscotch",
        "stars": 80727,
        "approx": false,
        "evidence": "https://api.github.com/repos/hoppscotch/hoppscotch",
        "en": {
          "category": "Browser-first API exploration · beginner to intermediate",
          "tagline": "Explore HTTP and realtime APIs in a visual client with collections and environments.",
          "use": "Hoppscotch offers request construction, formatted response views, collections, environment variables, pre-request scripts, and post-request tests. Its README also describes GraphQL, WebSocket and other realtime interfaces, browser/PWA use, desktop clients, and self-hosting. It helps inspect and organize calls; it does not prove the remote service behaves correctly under load.",
          "why": "Recommended for learning the relationship between method, URL, headers, body, and response without starting with shell syntax. Compared with a local-file workflow, its browser-first and workspace options may fit quick exploration better. Choose it or Bruno according to how you want to store and share requests.",
          "help": [
            "Explore a public demonstration API with non-sensitive data, change a filter, and compare status, response headers, and returned JSON before writing integration code.",
            "Store two test environments with different base URLs, reuse the same read-only request, and add a simple status assertion to spot an accidental environment mismatch."
          ],
          "fit": "Fits visual learners and API users; less suited to someone needing only a tiny terminal command. Web/PWA and Windows, Linux, macOS desktop clients are documented. The root repository license is MIT, but hosted, enterprise, collaboration, and infrastructure terms must be checked separately; README feature lists do not guarantee identical availability in every edition. Self-hosting takes deployment resources. Browser CORS rules can prevent direct requests; an extension or proxy changes how traffic travels. A proxy or cloud sync can receive request content, so do not assume a web client keeps everything local, and sanitize shared URLs and exported collections.",
          "try": "15–30 minutes: use the official web or desktop option from the README, enter a read-only demonstration endpoint, inspect headers and JSON, save a collection, then export it and check what it contains. Use dummy tokens. If CORS blocks it, read the documented connection options before choosing a proxy. Source: https://github.com/hoppscotch/hoppscotch#readme ; license: https://github.com/hoppscotch/hoppscotch/blob/main/LICENSE .",
          "maintenance": "Not archived; metadata pushed_at 2026-10-31T09:16:29Z. Official README and root LICENSE were checked. No hosted plan, extension, or self-hosted deployment was tested."
        },
        "zh": {
          "category": "浏览器优先的接口探索 · 初级至中等门槛",
          "tagline": "通过图形客户端、集合和环境变量探索 HTTP 与实时接口。",
          "use": "Hoppscotch 提供请求构建、格式化响应、集合、环境变量、请求前脚本和响应后测试。README 也介绍 GraphQL、WebSocket 等实时接口、浏览器/PWA、桌面客户端和自托管。它帮助查看与整理调用，不代表已经验证远端服务的负载能力。",
          "why": "推荐给希望先理解方法、URL、请求头、正文和响应之间关系，而不想先学习命令行语法的人。浏览器优先与工作区方式适合快速探索；与 Bruno 之间，可根据希望怎样保存和分享请求来选择。",
          "help": [
            "用无敏感信息的公开演示 API 修改过滤条件，对比状态码、响应头和 JSON，再动手编写接入代码。",
            "建立两个基础 URL 不同的测试环境，复用同一只读请求，加一个简单状态断言，帮助发现误选环境。"
          ],
          "fit": "适合喜欢图形界面的学习者和接口使用者；只需要终端小命令时不一定必要。文档列出 Web/PWA 和 Windows、Linux、macOS 桌面版。根许可证为 MIT，但托管、企业、协作与基础设施条款需另查；README 列出功能不代表每个版本均提供。自托管需要部署资源。浏览器 CORS 规则可能阻止直接请求，扩展或代理会改变流量路径。代理、云同步可能接触请求内容，不能假定网页客户端的数据全部留在本机；分享 URL、导出集合应脱敏。",
          "try": "用 15–30 分钟从官方 README 选择网页或桌面方式，访问只读演示端点，检查响应头与 JSON，保存集合再导出查看内容。仅使用虚拟 token。遇到 CORS 时先读连接选项再决定代理方式。来源：https://github.com/hoppscotch/hoppscotch#readme ；许可：https://github.com/hoppscotch/hoppscotch/blob/main/LICENSE 。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-10-31T09:16:29Z。已核对官方 README、根 LICENSE。本期未测试托管套餐、扩展或自托管部署。"
        }
      },
      {
        "name": "DBeaver Community",
        "repo": "dbeaver/dbeaver",
        "stars": 52283,
        "approx": false,
        "evidence": "https://api.github.com/repos/dbeaver/dbeaver",
        "en": {
          "category": "Database exploration and SQL · intermediate",
          "tagline": "Inspect database schemas and query results through one desktop workspace.",
          "use": "DBeaver is a multi-database desktop tool with a SQL editor, schema browsing, data viewing/editing, diagrams, and data export/import tools. The README separates Community-supported drivers from commercial extensions. This is a client for an existing database, not a database engine or an automatic backup system.",
          "why": "Recommended to make unfamiliar tables and query results easier to inspect across different database systems. The value is seeing structure and data together while you learn or debug SQL. SQL dialects, permissions, and transaction behavior still belong to the connected database.",
          "help": [
            "Open a copy of a small SQLite dataset, inspect column types and relationships, and run a SELECT with a row limit to understand its contents before analysis.",
            "Connect a read-only account to a test database, check the rows behind a report, and export a small sanitized result for comparison with a spreadsheet."
          ],
          "fit": "Fits people learning SQL or working with databases; unnecessary for someone who only needs to open a plain text file. Desktop distributions target Windows, macOS, and Linux and require Java; the current README says distributions include OpenJDK 25. Community code uses Apache-2.0, while PRO products, some drivers/connectors, AI services, and the database itself can have separate terms or charges. Runtime, drivers, and result grids use disk/RAM, and large queries consume server resources. Table editing and SQL can modify real data; use a copy or read-only credentials for exploration. AI integrations can send schema context to a configured provider; they are not required for the core exercise.",
          "try": "15–30 minutes: choose the official Community download, connect to a noncritical SQLite copy or existing test database, inspect one table, run one SELECT with a dialect-appropriate limit, and export ten sanitized rows. Check the connection and transaction settings before any edits. Official source and downloads: https://github.com/dbeaver/dbeaver#readme .",
          "maintenance": "Not archived; metadata pushed_at 2026-11-03T08:45:17Z. Official README, Community/PRO driver lists, runtime notes, and metadata license were checked. No database connection or SQL execution was performed."
        },
        "zh": {
          "category": "数据库查看与 SQL · 中等门槛",
          "tagline": "通过统一桌面工作区查看数据库结构与查询结果。",
          "use": "DBeaver 是多数据库桌面工具，提供 SQL 编辑、结构浏览、数据查看/编辑、关系图及导入导出。README 区分社区版支持的驱动与商业扩展。它连接已有数据库，不是数据库引擎，也不是自动备份系统。",
          "why": "推荐目的是在学习或排查 SQL 时，同时看清陌生表的结构和数据，并能在不同数据库之间使用类似的操作界面。SQL 方言、权限与事务行为仍由连接的数据库决定。",
          "help": [
            "打开小型 SQLite 数据集的副本，查看列类型与关系，用带行数限制的 SELECT 先了解内容，再开展分析。",
            "用只读账号连接测试数据库，核查报表背后的记录，导出少量脱敏结果，与电子表格对照。"
          ],
          "fit": "适合学习 SQL 或需要操作数据库的人；只想打开普通文本文件时没有必要。桌面发行版面向 Windows、macOS、Linux，依赖 Java；当前 README 说明发行包含 OpenJDK 25。社区代码采用 Apache-2.0，PRO 产品、部分驱动/连接器、AI 服务和数据库本身可能有独立条款与费用。运行环境、驱动和结果网格占用磁盘/内存，大查询也消耗服务器资源。表编辑与 SQL 可能改动真实数据，探索时使用副本或只读凭据。AI 集成可能向所配供应商发送结构上下文，本次基础练习无需启用 AI。",
          "try": "用 15–30 分钟选择官方 Community 下载，连接不重要的 SQLite 副本或已有测试库，查看一张表，运行一条符合对应方言、限制行数的 SELECT，导出十行脱敏数据。编辑前先检查连接及事务设置。官方来源与下载：https://github.com/dbeaver/dbeaver#readme 。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-11-03T08:45:17Z。已核对官方 README、社区/PRO 驱动列表、运行环境说明及元数据许可。本期未连接数据库或执行 SQL。"
        }
      },
      {
        "name": "mitmproxy",
        "repo": "mitmproxy/mitmproxy",
        "stars": 46590,
        "approx": false,
        "evidence": "https://api.github.com/repos/mitmproxy/mitmproxy",
        "en": {
          "category": "Application traffic debugging · advanced",
          "tagline": "Observe HTTP traffic through a local debugging proxy with terminal and web interfaces.",
          "use": "mitmproxy is an interactive SSL/TLS-capable intercepting proxy. The README lists HTTP/1, HTTP/2, and WebSocket support, mitmproxy's console interface, mitmdump for command-line use, and mitmweb for a browser interface. Unlike constructing a standalone API request, this workflow lets you examine the traffic generated by a configured client.",
          "why": "Recommended when your own application sends something different from what you expected and ordinary application logs do not show enough detail. Seeing the actual request and response can help distinguish a client configuration problem from a server error. It adds network setup complexity, so use a normal API client first if that answers the question.",
          "help": [
            "Route only a test client's harmless HTTP request through the proxy and compare its actual URL, headers, and response with the application's intended request.",
            "Reproduce an error in an authorized test environment, inspect the response returned to that client, and record a sanitized example for debugging rather than collecting unrelated browsing traffic."
          ],
          "fit": "Fits developers comfortable with proxies, TLS trust, and network configuration; not a general speed booster or a way to gain access to another person's traffic. Consult the official installation page for your OS and supported interface; do not assume console and web interfaces have identical platform support. Code is MIT licensed. A local process and storage for captured flows are needed; large sessions consume memory/disk. HTTPS inspection requires an explicitly configured trust setup, and certificate-pinned clients may refuse it. Captures can contain tokens and personal data. Use a dedicated test client and only traffic you own or are authorized to inspect; remove temporary proxy/trust configuration afterward.",
          "try": "15–30 minutes: read the installation guide linked by the official README at https://github.com/mitmproxy/mitmproxy#readme , choose the appropriate interface, and observe a single non-sensitive HTTP request from an explicitly configured test client. Begin without adding an HTTPS interception certificate. Compare the request, close the proxy, and restore the client's settings. Treat HTTPS trust setup as a separate deliberate exercise.",
          "maintenance": "Not archived; metadata pushed_at 2026-11-01T22:07:37Z. Official README was checked for the three interfaces and protocol scope; metadata identifies MIT. No proxy, interception certificate, or traffic capture was configured for this report."
        },
        "zh": {
          "category": "应用流量排查 · 较高门槛",
          "tagline": "通过本地调试代理及终端、网页界面观察 HTTP 流量。",
          "use": "mitmproxy 是支持 SSL/TLS 的交互式拦截代理。README 列出 HTTP/1、HTTP/2、WebSocket 支持，以及 mitmproxy 控制台、mitmdump 命令行、mitmweb 网页三种界面。与单独构造 API 请求不同，这种方式可以检查已配置客户端实际发出的流量。",
          "why": "当自己的应用实际发送内容与预期不同，而普通日志又缺少细节时，值得考虑。查看真实请求与响应可以帮助区分客户端配置问题和服务端错误。它增加网络配置复杂度；普通接口客户端已能回答的问题，先用简单工具即可。",
          "help": [
            "仅让测试客户端的一次无敏感信息 HTTP 请求经过代理，将实际 URL、请求头和响应与应用预期对照。",
            "在已授权测试环境复现错误，查看返回给客户端的真实响应，记录脱敏示例供调试，而不是收集无关浏览流量。"
          ],
          "fit": "适合熟悉代理、TLS 信任和网络配置的开发者；不是通用加速器，也不能用于获取他人的流量。按官方安装页核对系统及界面支持，不能假定控制台和网页界面支持的平台完全相同。代码为 MIT。需要本地进程及流量存储空间，大会话消耗内存/磁盘。HTTPS 检查需要明确配置信任，证书固定的客户端可能拒绝连接。捕获内容可能含 token、个人信息；只使用专门测试客户端，检查自己拥有或已获授权的流量，结束后撤销临时代理及信任配置。",
          "try": "用 15–30 分钟阅读官方 README 链接的安装指南 https://github.com/mitmproxy/mitmproxy#readme ，选择合适界面，从明确配置的测试客户端观察一次无敏感信息 HTTP 请求。先不添加 HTTPS 拦截证书。对照请求后关闭代理、恢复客户端设置；HTTPS 信任配置作为单独、明确的后续练习。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-11-01T22:07:37Z。已读官方 README 的三种界面及协议范围，元数据标明 MIT。本期未配置代理、拦截证书或捕获流量。"
        }
      },
      {
        "name": "xh",
        "repo": "ducaale/xh",
        "stars": 8165,
        "approx": false,
        "evidence": "https://api.github.com/repos/ducaale/xh",
        "en": {
          "category": "HTTP command-line inspection · intermediate · threshold exception",
          "tagline": "Construct readable HTTP requests in a small command-line tool, including an offline preview mode.",
          "use": "xh implements much of HTTPie's request syntax in Rust, with JSON/form fields, headers, authentication, sessions, formatted output, HTTP/2 support, and translation to curl commands. Its --offline mode constructs a request without sending it. The README also lists missing HTTPie features and the absence of a plugin system; it is not a complete drop-in replacement.",
          "why": "At 8,165 stars, this is today's explicit exception below 10,000. Recent maintenance and a narrow single-binary workflow justify inclusion: it is useful when you want a request you can inspect or paste into a bug report without opening a full workspace. The project claims speed advantages; this report did not benchmark them.",
          "help": [
            "Preview a JSON request with dummy fields offline, checking that strings, numeric JSON values, and query parameters are placed where intended before sending anything.",
            "Inspect a read-only development endpoint from a terminal, then generate a curl equivalent to share a sanitized reproduction with someone who uses another client."
          ],
          "fit": "Fits terminal users and people learning HTTP syntax; less suited to visual collection management or workflows dependent on HTTPie plugins. Prebuilt binaries cover Windows, macOS, and Linux; source builds need the documented Rust toolchain. Code is MIT licensed, with local binary storage and network access sufficient for basic use; external APIs may charge. Different package builds can have different TLS options. Shell quoting matters, command history can retain secrets, and network requests can change server data. A successful request is not proof that an API is reliable or secure.",
          "try": "15–30 minutes after choosing an official binary/package: run `xh --offline https://example.com/test name=demo count:=2` and inspect the generated request. Next read `xh help`, then try a read-only endpoint you control and inspect the curl translation with `--curl`. Use dummy credentials and explicit HTTPS. Source, syntax, and limitations: https://github.com/ducaale/xh#readme .",
          "maintenance": "Not archived; metadata pushed_at 2026-10-29T19:36:51Z. Official README was checked for installation, offline mode, syntax, and compatibility limitations; metadata identifies MIT. The star threshold exception is explicit, and no performance comparison was run."
        },
        "zh": {
          "category": "HTTP 命令行检查 · 中等门槛 · star 门槛例外",
          "tagline": "用小型命令行工具构造易读 HTTP 请求，支持离线预览。",
          "use": "xh 用 Rust 实现 HTTPie 的大部分请求语法，支持 JSON/表单字段、请求头、认证、会话、格式化输出、HTTP/2，以及生成 curl 命令。--offline 只构造请求而不发送。README 也列出尚未实现的 HTTPie 功能与没有插件系统的限制，不能视为完全兼容替代品。",
          "why": "本期快照 8,165 stars，明确低于 1 万门槛。保留它是因为近期仍有维护，单文件流程集中：无需打开完整工作区就能检查请求或准备问题复现。项目声称有速度优势，但本期没有做性能对比。",
          "help": [
            "用虚拟字段离线预览 JSON 请求，确认字符串、JSON 数字与查询参数的位置，再决定是否发送。",
            "从终端检查只读开发端点，再生成 curl 等价命令，向使用其他客户端的人分享脱敏复现示例。"
          ],
          "fit": "适合终端用户或希望学习 HTTP 语法的人；需要可视化集合管理、依赖 HTTPie 插件的流程不一定合适。提供 Windows、macOS、Linux 预构建程序，源码构建需要文档对应的 Rust 工具链。代码为 MIT，基本使用需要本地程序存储与网络，外部 API 可能收费。不同软件包构建的 TLS 选项可能不同。要注意 shell 引号，命令历史可能保留密钥，网络请求也可能修改服务端数据。单次请求成功不能证明接口可靠或安全。",
          "try": "选择官方程序/软件包后用 15–30 分钟，先运行 `xh --offline https://example.com/test name=demo count:=2` 检查生成请求，再读 `xh help`，然后尝试自己控制的只读端点，并用 `--curl` 查看转换。使用虚拟凭据与明确的 HTTPS。来源、语法及限制：https://github.com/ducaale/xh#readme 。",
          "maintenance": "未归档；元数据 pushed_at 为 2026-10-29T19:36:51Z。已读官方 README 的安装、离线模式、语法和兼容限制，元数据标明 MIT。已明确说明 star 门槛例外，本期未做性能对比。"
        }
      }
    ]
  },
  {
    "date": "2026-11-04",
    "checkedAt": "2026-11-04 13:01–13:02",
    "pick": {
      "en": "Choose by the output you need: Pandoc for another editable format, Typst for a typeset PDF, Docling for extracting data from an existing PDF, Paperless-ngx for a permanent searchable archive, or Mermaid for a small diagram in your docs. If you only have one file to process, start with that file and the tool for its specific task.",
      "zh": "按交付物选工具：需要另一种可编辑格式，用 Pandoc；要排版后的 PDF，用 Typst；要从现成 PDF 提取数据，用 Docling；要长期保存并搜索扫描件，用 Paperless-ngx；要在说明文档中放一张小图，用 Mermaid。手头只有一份文件时，先选能解决这份文件具体问题的工具。"
    },
    "note": {
      "en": "Reviewed the official READMEs, repository metadata and release records for five selected public repositories, plus Paperless-ngx’s feature documentation. Times in the check header are in Asia/Shanghai; release and push timestamps use UTC. Counts are exact API snapshots at the time of review, with no rounding. All five meet the 10,000-star threshold and none repeats an existing edition. This selection is not a GitHub-wide ranking, and daily star gains cannot be calculated without a prior-day snapshot for the same repositories. Use cases and trial plans are editorial suggestions; the programs were not installed, run or benchmarked. Trial estimates assume setup is complete. GitHub Pages is not enabled for this report repository; the bilingual buttons run when the HTML is opened in a browser.",
      "zh": "核查范围为五个精选公开仓库的官方 README、仓库元数据和发行记录，并补查 Paperless-ngx 的功能文档。页首核查时段采用北京时间，发行与推送时间使用 UTC。星标数为核查时的 API 精确快照，未取约数。五个项目均达到 1 万 stars，且未与既有日报重复。本期不是 GitHub 全站排名；缺少同一批仓库的前日快照，不能计算日增量。应用场景与试用方案是编辑建议；本期没有安装、运行或测试项目性能，入门估时假定前置配置已就绪。日报仓库未启用 GitHub Pages，在浏览器打开 HTML 才能使用双语按钮。"
    },
    "projects": [
      {
        "name": "Pandoc",
        "repo": "jgm/pandoc",
        "stars": 46794,
        "approx": false,
        "evidence": "https://github.com/jgm/pandoc/releases/tag/3.13",
        "en": {
          "category": "Document conversion · intermediate",
          "tagline": "Turn a structured document into another format from the command line.",
          "use": "Pandoc reads a document into a common structure and writes it in a target format. It supports conversions such as Markdown to DOCX or HTML and DOCX to Markdown. Its Markdown dialect supports tables, footnotes and citations. PDF output uses a separate engine, with setup varying by the route you choose.",
          "why": "Use it when one source needs to serve several readers or publishing systems. Maintaining one Markdown file can make revisions easier to track while still giving someone an editable Word copy. Check one representative document before committing to a batch conversion.",
          "help": [
            "Keep a project handout in Markdown and generate DOCX for reviewers who prefer Word. Check headings, links and the image caption in the result.",
            "Convert a copy of a legacy Word guide to Markdown for a documentation repository. Compare the original and output to identify tables or callouts that need repair."
          ],
          "fit": "Fits readers comfortable with a terminal and simple text files. If exact Word layout or tracked review is central, keep the original editing workflow. Local CLI builds are available for Windows, macOS and Linux; plain DOCX/HTML conversion needs no hosted service. The README says GPL v2 or later; check separate terms for templates, fonts and PDF engines. Complex tables, custom styling and page margins may not survive conversion.",
          "try": "15–25 minutes after installation: create notes.md with two headings, a link and a small table. Run `pandoc notes.md -o notes.docx` and `pandoc notes.md -s -o notes.html`. Compare structure in both outputs. Leave PDF and complicated layouts for a second test. Official guide: https://pandoc.org/MANUAL.html .",
          "maintenance": "Not archived at review. GitHub reports a repository push at 2026-11-03T16:48:02Z; the latest release returned by GitHub is 3.13, published 2026-10-26T21:37:45Z. This is maintenance evidence, not a compatibility test."
        },
        "zh": {
          "category": "文档格式转换 · 中等门槛",
          "tagline": "通过命令行将结构化文档转换为另一种格式。",
          "use": "Pandoc 先读取文档结构，再写出目标格式。它支持 Markdown 转 DOCX 或 HTML、DOCX 转 Markdown 等操作。它的 Markdown 方言支持表格、脚注与引用。输出 PDF 需要另配引擎，具体依赖取决于所选方案。",
          "why": "当同一份源文件需要交给不同读者或发布系统时值得试用。维护一份 Markdown 便于追踪修订，同时可以给他人提供可编辑的 Word 副本。批量转换前先选一份有代表性的文档验证。",
          "help": [
            "将项目讲义保存在 Markdown 中，给习惯 Word 的审阅人生成 DOCX，检查标题、链接和图片说明。",
            "把旧版 Word 指南的副本转换成 Markdown 放入文档仓库，对照原文，找出需要修补的表格或提示框。"
          ],
          "fit": "适合能使用终端和文本文件的人。如果必须保留 Word 的精确版式或修订流程，宜继续用原有编辑方式。Windows、macOS、Linux 有本地 CLI；普通 DOCX/HTML 转换无需托管服务。README 标明 GPL v2 或更高版本；模板、字体与 PDF 引擎的许可另查。复杂表格、自定义样式及页边距可能无法保留。",
          "try": "安装后用 15–25 分钟创建 notes.md，放入两个标题、一个链接和小表格。运行 `pandoc notes.md -o notes.docx` 和 `pandoc notes.md -s -o notes.html`，对比两个输出的结构。PDF 与复杂版式留到第二次验证。官方指南：https://pandoc.org/MANUAL.html 。",
          "maintenance": "核查时未归档。GitHub 记录的仓库推送时间为 2026-11-03T16:48:02Z；GitHub 返回的最新发行为 3.13，发布于 2026-10-26T21:37:45Z。这些是维护记录，不代表兼容性测试。"
        }
      },
      {
        "name": "Typst",
        "repo": "typst/typst",
        "stars": 56970,
        "approx": false,
        "evidence": "https://github.com/typst/typst/releases/tag/v0.15.1",
        "en": {
          "category": "Technical typesetting · beginner to intermediate",
          "tagline": "Write a document as text and compile it into a designed PDF.",
          "use": "Typst combines markup for headings, lists and equations with rules and functions for styling. The CLI compiles local .typ files and can rebuild when a source file changes. It can use additional font directories and supports bibliographies, useful when documents include formulas and citations.",
          "why": "Try it when your recurring output is a printable PDF and you want to reuse page and heading styles. A small template can keep the layout consistent between editions while you revise the content in a text editor.",
          "help": [
            "Build a one-page formula sheet with numbered sections and equations, then change the page margins once to see how the whole page reflows.",
            "Make a reusable two-page report with the same heading style and a bibliography; edit one reference and regenerate the PDF before sharing it."
          ],
          "fit": "Fits people willing to learn lightweight markup; may not suit a journal that mandates a specific LaTeX template or collaborators who need editable DOCX. The Apache-2.0 CLI has releases for Windows, macOS and Linux. It needs the binary, relevant fonts and any template packages; hosted collaboration plans and third-party font or package terms are separate. Font substitution and package versions can change the result, so inspect the exported PDF.",
          "try": "15–25 minutes: create a .typ file with a heading, list and one equation. Run `typst compile sample.typ`, add numbered headings, and compile again. If writing in Chinese, include a Chinese line and check that your installed font covers it. Official docs: https://typst.app/docs/ .",
          "maintenance": "Not archived at review. GitHub reports a repository push at 2026-10-30T02:02:23Z; the latest release returned by GitHub is v0.15.1, published 2026-07-17T11:12:06Z. This is maintenance evidence, not a compatibility test."
        },
        "zh": {
          "category": "技术排版 · 初级至中等门槛",
          "tagline": "以文本写文档，再编译成排版后的 PDF。",
          "use": "Typst 用标记写标题、列表与公式，用规则和函数控制样式。CLI 能编译本地 .typ 文件，并在源文件变化时重建。它支持额外字体目录与参考文献，适合含公式和引用的文档。",
          "why": "如果反复交付可打印的 PDF，并希望复用页面和标题样式，可以尝试。用小模板固定各期版式，内容继续在文本编辑器里修改。",
          "help": [
            "做一张带编号小节和公式的单页速查表，只改一次页边距，观察整页如何重新排版。",
            "做一份带统一标题与参考文献的两页报告模板，修改一条参考文献，重新生成 PDF 后再分享。"
          ],
          "fit": "适合愿意学轻量标记的人；必须使用指定 LaTeX 模板的期刊、需要可编辑 DOCX 的协作者可能不适用。Apache-2.0 CLI 有 Windows、macOS、Linux 发行版。需要程序、所用字体及模板依赖包；托管协作套餐、第三方字体和包的条款另算。字体替换、包版本会改变成品，须打开 PDF 检查。",
          "try": "用 15–25 分钟建立 .typ 文件，写标题、列表和一个公式。运行 `typst compile sample.typ`，添加标题编号再编译一次。如要写中文，加入一行中文检查所装字体是否覆盖。官方文档：https://typst.app/docs/ 。",
          "maintenance": "核查时未归档。GitHub 记录的仓库推送时间为 2026-10-30T02:02:23Z；GitHub 返回的最新发行为 v0.15.1，发布于 2026-07-17T11:12:06Z。这些是维护记录，不代表兼容性测试。"
        }
      },
      {
        "name": "Docling",
        "repo": "docling-project/docling",
        "stars": 70081,
        "approx": false,
        "evidence": "https://github.com/docling-project/docling/releases/tag/v2.146.0",
        "en": {
          "category": "Document extraction and OCR · intermediate to advanced",
          "tagline": "Extract document content into Markdown or structured data for later processing.",
          "use": "Docling parses documents such as PDF and DOCX, and its PDF pipeline can identify layout, reading order and table structure. OCR handles image-based input, and the CLI and Python library can export Markdown or structured formats such as JSON. Local execution is supported; some configurations use different models or services.",
          "why": "Recommended when copying text or extracting a table by hand is the bottleneck. It helps prepare material for search or analysis, and gives you output you can inspect before passing it to an AI system.",
          "help": [
            "Extract a two-column technical article, then compare the order of headings and paragraphs against the PDF before using the text for search.",
            "Convert a public PDF with a table, inspect merged headers, units and five cells against the source, and decide whether automated extraction is dependable enough for similar documents."
          ],
          "fit": "Fits readers comfortable with Python or a CLI. Less suitable for perfect visual reproduction or unattended extraction of critical figures. The README lists Python 3.10+ on Windows, macOS and Linux. Code is MIT; model licenses vary. Installations can need model downloads and appreciable RAM, disk and CPU time. GPU needs depend on the pipeline; optional remote services may charge. Scans, complex layout and OCR can introduce errors; verify values and reading order.",
          "try": "15–30 minutes once installed and models are ready: choose a short public PDF or a local sample without private data, run `docling sample.pdf`, then compare the Markdown with three headings and a table in the original. Decide whether the misses are acceptable before processing a folder. Official docs: https://docling-project.github.io/docling/ .",
          "maintenance": "Not archived at review. GitHub reports a repository push at 2026-11-03T17:22:40Z; the latest release returned by GitHub is v2.146.0, published 2026-11-03T06:40:56Z. This is maintenance evidence, not a compatibility test."
        },
        "zh": {
          "category": "文档提取与 OCR · 中高门槛",
          "tagline": "将文档内容提取为 Markdown 或结构化数据，方便后续处理。",
          "use": "Docling 能解析 PDF、DOCX 等文档，PDF 流程可识别版面、阅读顺序及表格结构。OCR 处理图像输入，CLI 和 Python 库可以导出 Markdown 或 JSON 等结构化格式。它支持本地执行；不同配置可能使用不同模型或服务。",
          "why": "手工复制正文或抄表是瓶颈时值得尝试。它可以为搜索、分析准备材料，也能先让你检查输出，再交给 AI 系统。",
          "help": [
            "提取一篇双栏技术文章，对照 PDF 核对标题和段落顺序，再决定是否用于检索。",
            "转换一份有表格的公开 PDF，对照核查合并表头、单位和五个单元格，再判断能否把提取流程用于同类文档。"
          ],
          "fit": "适合熟悉 Python 或命令行的人。需要完美复刻视觉版式、无人复核地提取关键数字时不合适。README 列出 Windows、macOS、Linux 及 Python 3.10+。代码为 MIT；模型许可各异。可能需要下载模型，并占用内存、磁盘和 CPU 时间；GPU 要求取决于处理流程，可选远程服务可能收费。扫描件、复杂排版及 OCR 都可能引入错误，须核对数值与阅读顺序。",
          "try": "安装和模型准备好后，用 15–30 分钟选一份简短公开 PDF 或无私人内容的本地样例，运行 `docling sample.pdf`，将输出与原件的三个标题和一张表对照。先判断遗漏是否可接受，再处理整个文件夹。官方文档：https://docling-project.github.io/docling/ 。",
          "maintenance": "核查时未归档。GitHub 记录的仓库推送时间为 2026-11-03T17:22:40Z；GitHub 返回的最新发行为 v2.146.0，发布于 2026-11-03T06:40:56Z。这些是维护记录，不代表兼容性测试。"
        }
      },
      {
        "name": "Paperless-ngx",
        "repo": "paperless-ngx/paperless-ngx",
        "stars": 47658,
        "approx": false,
        "evidence": "https://github.com/paperless-ngx/paperless-ngx/releases/tag/v3.4.2",
        "en": {
          "category": "Searchable document archive · intermediate to advanced",
          "tagline": "Make scanned documents searchable and organize them in a self-hosted web library.",
          "use": "Paperless-ngx imports documents, runs OCR, indexes full text, and lets you organize the archive with tags, correspondents and document types. The docs describe storing an archival PDF/A alongside the original. Its default workflow is useful for keeping and finding documents over time.",
          "why": "Recommended when finding a specific phrase or sender inside older scans is harder than adding a file. It puts text search and filters in one place. The benefit comes from consistent intake and maintenance; decide on a backup plan before replacing any existing archive.",
          "help": [
            "Import mock receipts with inconsistent filenames, tag them by category, then find one by a phrase inside the scan rather than by filename.",
            "Create a saved view for example notices of one type, filter by sender, and compare the scan with its OCR text before relying on the index."
          ],
          "fit": "Fits households or teams able to manage a server, storage and backups; a folder and desktop search may be easier for a handful of PDFs. The GPL-3.0 project documents Docker Compose and a browser interface. Budget for host storage, backups and OCR CPU/RAM; optional external OCR or AI services can cost money and may process data remotely. OCR can miss words; keep originals, configure access, and test restores. A running service alone does not protect against disk loss.",
          "try": "15–25 minutes: explore the demo linked by the official README using only existing demo data, or import two fabricated scans in your own test instance. Try a text search and tag filter, open the original, then read the setup and backup guidance before a real import. Official docs: https://docs.paperless-ngx.com/ .",
          "maintenance": "Not archived at review. GitHub reports a repository push at 2026-11-04T01:25:12Z; the latest release returned by GitHub is v3.4.2, published 2026-11-03T21:57:15Z. This is maintenance evidence, not a compatibility test."
        },
        "zh": {
          "category": "可搜索文档归档 · 中高门槛",
          "tagline": "把扫描文档变成可搜索内容，在自托管网页库里整理。",
          "use": "Paperless-ngx 导入文档、执行 OCR、建立全文索引，可按标签、往来方与文档类型管理。文档说明可在保留原件的同时保存归档 PDF/A。适合长期保存并检索资料。",
          "why": "如果找旧扫描件里的某句话或发件方比录入文件更麻烦，可以尝试。它把正文搜索和筛选放在一个界面中。收益来自持续录入和维护；替代原有档案前先制定备份方案。",
          "help": [
            "导入文件名不统一的模拟收据，添加类别标签，再通过扫描件正文中的词句找回一张，而不用依赖文件名。",
            "为一种样例通知建立保存视图，按发件方筛选，比较原始扫描件与 OCR 文本，再决定能否依赖索引。"
          ],
          "fit": "适合能管理服务器、存储和备份的个人或团队；只有几份 PDF 时，文件夹加桌面搜索更省事。项目采用 GPL-3.0，官方说明提供 Docker Compose 及浏览器界面。要考虑主机磁盘、备份及 OCR 的 CPU/内存开销；可选外部 OCR 或 AI 服务可能收费并在远端处理数据。OCR 会漏字；保留原件，配置访问权限并试做恢复。服务正常运行本身无法防止磁盘故障导致的数据丢失。",
          "try": "用 15–25 分钟查看官方 README 链接的演示，仅使用已有演示数据；或在自己的测试实例导入两份虚构扫描件。试正文搜索、标签过滤及打开原件，再读部署与备份指引后考虑真实导入。官方文档：https://docs.paperless-ngx.com/ 。",
          "maintenance": "核查时未归档。GitHub 记录的仓库推送时间为 2026-11-04T01:25:12Z；GitHub 返回的最新发行为 v3.4.2，发布于 2026-11-03T21:57:15Z。这些是维护记录，不代表兼容性测试。"
        }
      },
      {
        "name": "Mermaid",
        "repo": "mermaid-js/mermaid",
        "stars": 91004,
        "approx": false,
        "evidence": "https://github.com/mermaid-js/mermaid/releases/tag/%40mermaid-js/tiny%4012.3.0",
        "en": {
          "category": "Diagrams from text · beginner",
          "tagline": "Describe flows and interactions in text that can be rendered alongside documentation.",
          "use": "Mermaid is a JavaScript renderer for diagrams written with a Markdown-inspired syntax. It supports flowcharts, sequence diagrams and more. GitHub renders supported Mermaid blocks in Markdown, and the project links a live editor for prototyping. Diagrams are stored as text, so their changes can be reviewed as diffs.",
          "why": "Use it for small diagrams that should stay close to the instructions or code they explain. A reviewer can inspect changes to a step or arrow without opening a separate design file. A good diagram still needs correct labels and a clear scope.",
          "help": [
            "Add a three-step document approval flow to a README and change one branch when the process changes. Check that the written instructions and arrows agree.",
            "Draw a short sequence for an app request and an error response, then use it during a handoff to identify which component should handle the failure."
          ],
          "fit": "Fits people who prefer editing labels and relationships as text. Detailed print layouts, pixel-specific placement and very large diagrams may be better in a visual tool. The core code is MIT; supported hosts can render it in a browser, while embedding requires a compatible JavaScript environment. Hosted products may have separate terms. Rendering and feature support vary by host/version, so verify the target viewer. Avoid putting private workflow details into a shared editor or URL.",
          "try": "15–25 minutes: use a harmless example in a supported Markdown preview or the editor linked by the README. Start with `flowchart LR` and `A --> B`, then add a decision and label both exits. Check how the actual destination renders it before sharing. Official docs: https://mermaid.ai/open-source/ .",
          "maintenance": "Not archived at review. GitHub reports a repository push at 2026-11-03T16:38:45Z; the Tiny package release is @mermaid-js/tiny@12.3.0, published 2026-11-03T13:11:22Z. This is maintenance evidence, not a compatibility test."
        },
        "zh": {
          "category": "文本绘图 · 初级门槛",
          "tagline": "用文本描述流程与交互，并在文档旁渲染成图。",
          "use": "Mermaid 是 JavaScript 绘图渲染器，使用类似 Markdown 的文本语法。它支持流程图、时序图等。GitHub 可渲染支持的 Mermaid Markdown 代码块；项目也提供在线编辑器链接用于试画。图源是文本，可以审阅版本差异。",
          "why": "适合需要与说明或代码放在一起的小图。步骤或箭头变化时，审阅人不用另开设计文件就能看到差异。图是否有用仍取决于标注是否正确、范围是否清楚。",
          "help": [
            "给 README 加一张三步文档审批图，流程变化时修改一个分支，检查箭头与文字说明是否一致。",
            "画一张应用请求与错误响应的简短时序图，交接时用它确定应由哪个组件处理失败。"
          ],
          "fit": "适合愿意用文本编辑标签与关系的人。复杂印刷版式、精确位置控制和大型图可能更适合图形工具。核心代码为 MIT；兼容平台可以在浏览器渲染，自行嵌入需要兼容的 JavaScript 环境。托管产品条款另查。不同平台和版本的渲染与功能支持不一，须在最终查看环境确认。共享编辑器或 URL 不宜包含私密流程细节。",
          "try": "用 15–25 分钟在支持的 Markdown 预览或 README 所链编辑器里使用无敏感信息的示例。先写 `flowchart LR` 和 `A --> B`，再加入一个判断并标明两条出口。分享前检查实际发布位置能否正确渲染。官方文档：https://mermaid.ai/open-source/ 。",
          "maintenance": "核查时未归档。GitHub 记录的仓库推送时间为 2026-11-03T16:38:45Z；Tiny 包的发布记录为 @mermaid-js/tiny@12.3.0，发布于 2026-11-03T13:11:22Z。这些是维护记录，不代表兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-06",
    "checkedAt": "2026-11-06 17:19–17:22",
    "pick": {
      "en": "Choose one recurring friction: Espanso for repeated typing, CopyQ for reusing copied material, or ShareX for annotated Windows screenshots. AutoHotkey needs more scripting effort; ActivityWatch helps review a session rather than automate it. Try only one first.",
      "zh": "先选一个反复遇到的问题：重复打字试 Espanso，复用复制内容试 CopyQ，Windows 截图标注试 ShareX。AutoHotkey 需要更多脚本学习；ActivityWatch 用于复盘时间，而非代替操作。先试一个即可。"
    },
    "note": {
      "en": "This edition reviews five selected repositories using their current official READMEs and GitHub repository metadata, not an exhaustive ranking. All exceed 10,000 stars and do not repeat the previous nine editions. Counts are exact API snapshots at review; no previous-day snapshot exists for these projects, so daily growth cannot be calculated. Recent push timestamps are maintenance signals only. Features are official descriptions; fit, scenarios and priority are editorial judgments. No recommended application or script was installed or executed. English and Simplified Chinese are prepared together; no live translation service or visitor GitHub API calls are needed.",
      "zh": "本期核对五个候选仓库的当前官方 README 与 GitHub 仓库元数据，并非全站排名。全部超过 1 万 stars，与此前九期不重复。星标为核查时 API 精确快照；没有这些项目的前日快照，不能计算日增量。近期推送仅作为维护信号。功能依据官方说明，适用性、场景与优先级属于编辑判断。本期未安装或运行推荐应用及脚本。中英文预先准备，不需要在线翻译或访问者实时调用 GitHub API。"
    },
    "projects": [
      {
        "name": "Espanso",
        "repo": "espanso/espanso",
        "en": {
          "category": "Text expansion · beginner with YAML configuration",
          "tagline": "Turn a short trigger into a reusable piece of text in desktop applications.",
          "use": "Espanso watches for configured keywords and expands them into text. Official features include dates, images, forms, app-specific rules and optional scripts. Its rules live in files, so a small set of frequently used phrases can be edited and backed up without maintaining a separate web service.",
          "why": "Recommended for text you already type repeatedly. A few explicit triggers are easier to evaluate than a large automation: check whether each expansion is correct in the applications you actually use.",
          "help": [
            "Create a trigger for the structure of a weekly update, then fill in the actual progress and dates before sharing it.",
            "Keep a reusable code-comment or document-reference pattern and insert it while moving between an editor and a browser."
          ],
          "fit": "Windows, macOS and Linux; the free project uses GPL-3.0. It runs locally and needs an OS-compatible installation, background input access and YAML rules, without a model or GPU. Not ideal if you rarely repeat text or cannot grant input permissions. Input methods and application behavior can affect expansion; Wayland support is experimental. Scripts and shell extensions add their own requirements and behavior.",
          "try": "15–20 minutes after installation: follow https://espanso.org/docs/ and add a harmless :hello trigger with a short replacement to the match file. Test in a text editor and a browser field, then add one date-based expansion. Check punctuation and your input method, and learn how to pause the tool before expanding your library.",
          "maintenance": "At review, archived=false and repository pushed_at=2026-11-01T00:16:57Z. This is recent repository activity, not proof of a stable release or a test of the features above."
        },
        "zh": {
          "category": "文字展开 · 需要配置 YAML，初级门槛",
          "tagline": "在桌面应用里用短触发词插入可复用文字。",
          "use": "Espanso 检测配置好的关键词并替换成文字。官方功能还包括日期、图片、表单、按应用设置规则及可选脚本。规则保存在文件中，少量常用短语可以直接编辑和备份，无需维护网页服务。",
          "why": "推荐用于你已经反复输入的文字。先配置几个明确的触发词，更容易判断是否有用，并在实际使用的应用里检查展开结果。",
          "help": [
            "为每周进度更新建立一个结构模板，插入后再填写真实进展和日期，核对后分享。",
            "保存常用代码注释或文档引用格式，在编辑器与浏览器之间切换时直接插入。"
          ],
          "fit": "支持 Windows、macOS、Linux，免费项目采用 GPL-3.0。它在本地运行，需要兼容系统的安装包、后台输入权限及 YAML 规则，不需要模型或 GPU。很少重复输入、无法授予输入权限时不适合。输入法和应用行为可能影响展开；Wayland 支持仍为实验性质。脚本与 Shell 扩展另有依赖和执行行为。",
          "try": "安装后用 15–20 分钟按 https://espanso.org/docs/ 在匹配文件中添加无敏感内容的 :hello 触发词与短文本。在文本编辑器和浏览器输入框分别测试，再添加一项日期展开。检查标点与输入法兼容，并学会暂停后再扩充规则。",
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-01T00:16:57Z。这是近期仓库活动证据，不等于稳定版发布，也不代表本期已测试上述功能。"
        },
        "stars": 14723,
        "approx": false,
        "evidence": "https://api.github.com/repos/espanso/espanso"
      },
      {
        "name": "CopyQ",
        "repo": "hluk/CopyQ",
        "en": {
          "category": "Clipboard history · beginner; scripting optional",
          "tagline": "Find and reuse something you copied earlier instead of copying it again.",
          "use": "CopyQ stores clipboard entries in configurable tabs and lets you search, edit, tag and paste them. It supports text, HTML, images and other formats, keyboard shortcuts and optional command-line scripting. Saved history is restored on the next launch.",
          "why": "Useful when moving several pieces of information between documents. Searchable history can reduce back-and-forth copying, while named tabs can separate reusable snippets from transient work.",
          "help": [
            "Copy three public reference URLs and short notes from different pages, then find the right one while writing a draft.",
            "Keep a tab of harmless sample commands or table headings, edit one entry, and reuse it in a scratch document."
          ],
          "fit": "Free GPL-3.0 desktop app for Windows, Linux and macOS; the README currently specifies macOS 13+. Windows offers installer and portable packages. Needs a running background app and storage for retained entries; images increase storage use. Skip it if built-in clipboard history already meets your needs. History can retain secrets you copy: use exclusions and deletion controls, and do not treat it as a password manager. Clipboard integration varies by desktop environment.",
          "try": "15–25 minutes: use the official package linked at https://hluk.github.io/CopyQ/ . Copy three fabricated text items and one small image, search for the second item, paste it into a scratch document, and create a named tab. Delete test history and inspect exclusion settings before retaining normal clipboard activity.",
          "maintenance": "At review, archived=false and repository pushed_at=2026-11-02T01:09:48Z. This is recent repository activity, not proof of a stable release or a test of the features above."
        },
        "zh": {
          "category": "剪贴板历史 · 初级门槛，脚本可选",
          "tagline": "找回之前复制过的内容，减少来回重复制。",
          "use": "CopyQ 将剪贴板内容存入可配置标签页，可搜索、编辑、加标签并粘贴。支持文本、HTML、图片和其他格式，也提供快捷键及可选命令行脚本。下次启动会恢复已保存历史。",
          "why": "适合在多份文档间搬运多段信息时使用。可搜索历史有助于减少反复切回来源复制；命名标签页可以把常用片段与临时内容分开。",
          "help": [
            "从不同网页复制三条公开参考链接和短笔记，写草稿时搜索并找回需要的一条。",
            "用单独标签页保存无敏感内容的示例命令或表格标题，编辑其中一项后复用到测试文档。"
          ],
          "fit": "免费 GPL-3.0 桌面应用，支持 Windows、Linux、macOS；当前 README 要求 macOS 13+。Windows 提供安装版与便携版。需要后台运行，并占用历史内容存储，图片会增加磁盘使用。系统自带剪贴板已够用时可跳过。历史可能保留复制过的秘密，应配置排除和删除，不将它当密码管理器。桌面环境不同，剪贴板兼容性也会不同。",
          "try": "用 15–25 分钟通过 https://hluk.github.io/CopyQ/ 所链官方包起步。复制三条虚构文本和一张小图片，搜索第二条并粘贴到测试文档，再建立命名标签页。删除测试历史，检查排除设置后再考虑保留日常剪贴板。",
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-02T01:09:48Z。这是近期仓库活动证据，不等于稳定版发布，也不代表本期已测试上述功能。"
        },
        "stars": 12602,
        "approx": false,
        "evidence": "https://api.github.com/repos/hluk/CopyQ"
      },
      {
        "name": "ShareX",
        "repo": "ShareX/ShareX",
        "en": {
          "category": "Windows capture and annotation · beginner to intermediate",
          "tagline": "Capture, explain and save a screen result through one configurable workflow.",
          "use": "ShareX combines region and window capture, scrolling screenshots, video/GIF recording, annotations, image editing and configurable after-capture tasks. It can save locally, copy results or upload to configured destinations; these actions are choices in the workflow, not interchangeable guarantees of local processing.",
          "why": "Recommended when a plain screenshot needs arrows, numbered steps or a short reproduction clip. A repeatable capture-and-save workflow can make instructions more consistent without assembling images in several programs.",
          "help": [
            "Document a software problem with one annotated screenshot and numbered steps, saving the result locally for review.",
            "Record a short demonstration on fabricated data, then inspect whether the clip clearly shows the action and outcome before sharing it."
          ],
          "fit": "Free GPL-3.0 Windows desktop application, with installer and portable downloads. No account is required for basic use. Recordings consume disk space and can require recording dependencies; external hosting has separate terms or costs. Not a macOS/Linux capture solution. Many options can overwhelm someone who only needs occasional snips. Review after-capture tasks and destinations; do not assume uploads are disabled. Inspect the final image for unintended visible content.",
          "try": "20–30 minutes: use https://getsharex.com/downloads and configure a region-capture hotkey with local save and image editing. Explicitly disable upload tasks for this exercise. Capture a harmless test window, add two numbered arrows, save it, and reopen the file to verify its content and location. Video can wait until the basic workflow is familiar.",
          "maintenance": "At review, archived=false and repository pushed_at=2026-11-06T01:37:41Z. This is recent repository activity, not proof of a stable release or a test of the features above."
        },
        "zh": {
          "category": "Windows 截图与标注 · 初级至中等门槛",
          "tagline": "用一套可配置流程完成截图、说明与保存。",
          "use": "ShareX 集合区域及窗口截图、滚动截图、视频/GIF 录制、标注、图像编辑及截图后任务。可以本地保存、复制结果或上传到配置的目标；这些是不同流程选项，不能据此默认所有处理都在本地。",
          "why": "当普通截图还需要箭头、步骤编号或简短复现录屏时值得试用。固定截图与保存流程，有助于保持说明一致，减少在多个软件里拼装图片。",
          "help": [
            "用带标注的截图与步骤编号说明软件问题，先在本地保存供检查。",
            "用虚构数据录制一段操作演示，检查视频是否清楚显示动作和结果后再分享。"
          ],
          "fit": "免费 GPL-3.0 Windows 桌面应用，提供安装及便携下载；基础使用不要求账号。录屏会占用磁盘，可能需要录制依赖；外部托管服务另有条款或费用。不适用于 macOS/Linux 截图。只偶尔截图时，大量选项可能增加学习成本。检查截图后任务及目标，不能默认上传已关闭；查看最终图片中是否有意外可见内容。",
          "try": "用 20–30 分钟从 https://getsharex.com/downloads 起步，配置区域截图快捷键，选择本地保存和图像编辑。本练习明确关闭上传任务。截取无敏感内容的测试窗口，添加两个编号箭头，保存并重新打开，核对内容及保存位置。熟悉基础流程后再试录屏。",
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-06T01:37:41Z。这是近期仓库活动证据，不等于稳定版发布，也不代表本期已测试上述功能。"
        },
        "stars": 40655,
        "approx": false,
        "evidence": "https://api.github.com/repos/ShareX/ShareX"
      },
      {
        "name": "AutoHotkey",
        "repo": "AutoHotkey/AutoHotkey",
        "en": {
          "category": "Windows hotkeys and automation · intermediate scripting",
          "tagline": "Bind a repeated desktop action to a short, inspectable script.",
          "use": "AutoHotkey is a Windows scripting language and runtime for macros and keyboard shortcuts. It can connect hotkeys to actions such as launching programs or sending text and keystrokes. The official repository distinguishes v2 from the no-longer-maintained v1, so examples must match the installed major version.",
          "why": "Recommended when a specific repeated action falls outside a ready-made utility. Start with one hotkey whose effect is easy to see and undo; a short script is easier to inspect than a long chain of timing-dependent clicks.",
          "help": [
            "Create a shortcut that opens your chosen note editor, reducing the steps needed to start a recurring writing session.",
            "Use a hotkey in a scratch editor to insert a harmless checklist heading, then decide whether a script offers more value than plain text expansion."
          ],
          "fit": "Free GPL-2.0 Windows runtime; no model or GPU is required. README says v2 should run on Windows 7+, but each release is tested only on Windows 11. Choose a stable v2 release rather than treating the repository's alpha branch as the normal download. Requires learning syntax and keeping scripts running. Not suitable for macOS/Linux or unattended workflows that depend on fragile focus and screen coordinates. v1 scripts are not automatically compatible with v2; hotkeys can conflict with existing shortcuts.",
          "try": "15–30 minutes after installing stable v2 from https://www.autohotkey.com/ : follow the official v2 tutorial, create a script declaring #Requires AutoHotkey v2.0, and bind one unused hotkey to a message box. Run it, verify the shortcut, and exit via its tray icon. Add a non-destructive editor action only after that check; avoid multi-step click automation on the first attempt.",
          "maintenance": "At review, archived=false and repository pushed_at=2026-11-05T03:48:15Z. This is recent repository activity, not proof of a stable release or a test of the features above."
        },
        "zh": {
          "category": "Windows 快捷键自动化 · 需要脚本，中等门槛",
          "tagline": "把重复桌面操作绑定到简短、可检查的脚本。",
          "use": "AutoHotkey 是用于宏和快捷键的 Windows 脚本语言及运行时。可以让快捷键触发启动程序、输入文字或发送按键等操作。官方仓库区分 v2 与已停止维护的 v1，因此示例必须匹配安装的主版本。",
          "why": "当现成小工具不能覆盖某项明确的重复操作时值得试用。先做一个效果清楚、容易撤回的快捷键；短脚本比依赖点击时序的长流程更容易检查。",
          "help": [
            "设置快捷键打开选定的笔记编辑器，减少开始固定写作任务时的操作步骤。",
            "在测试编辑器中用快捷键插入无敏感内容的清单标题，再判断脚本是否比普通文字展开更适合。"
          ],
          "fit": "免费 GPL-2.0 Windows 运行时，不需要模型或 GPU。README 表示 v2 应能运行于 Windows 7+，但每次发行只在 Windows 11 测试。应选稳定 v2，不将仓库 alpha 分支当普通下载。需要学习语法并保持脚本运行。不适合 macOS/Linux，也不宜直接用于依赖焦点与屏幕坐标的无人值守流程。v1 脚本不会自动兼容 v2，快捷键可能与现有软件冲突。",
          "try": "从 https://www.autohotkey.com/ 安装稳定 v2 后，用 15–30 分钟按官方 v2 教程新建声明 #Requires AutoHotkey v2.0 的脚本，将一个未占用快捷键绑定到消息框。运行并验证快捷键，再通过托盘退出。通过后再添加不会修改重要内容的编辑器操作，首次不要编写多步点击自动化。",
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-05T03:48:15Z。这是近期仓库活动证据，不等于稳定版发布，也不代表本期已测试上述功能。"
        },
        "stars": 13430,
        "approx": false,
        "evidence": "https://api.github.com/repos/AutoHotkey/AutoHotkey"
      },
      {
        "name": "ActivityWatch",
        "repo": "ActivityWatch/activitywatch",
        "en": {
          "category": "Personal activity review · beginner; watcher setup varies",
          "tagline": "Review recorded application activity to understand where a work session went.",
          "use": "ActivityWatch stores activity data locally and uses watchers for active applications and window titles, browser tabs and URLs, and keyboard/mouse activity to detect time away. A browser watcher needs its corresponding setup; the dashboard summarizes recorded events rather than understanding the quality or purpose of your work.",
          "why": "Recommended for comparing your impression of a session with a recorded timeline. A short review can reveal frequent switching or a miscategorized app, but time in an application is not a measure of learning, output or productivity.",
          "help": [
            "Record a short reading-and-writing session, compare the timeline with your own notes, and identify one category that needs correction.",
            "Review whether repeated switches between a document and browser interrupt a planned block, then try one scheduling change in a later session."
          ],
          "fit": "The repository uses MPL-2.0 and lists Windows, macOS, Linux and Android, with no iOS support. Start with the desktop app; platform and watcher coverage vary. The local open-source application is distinct from optional Pro offerings. Needs background watchers, local storage and permissions; no GPU is needed. Not a billing or performance-assessment instrument. Titles and URLs can contain private data, local storage needs protection, and AFK thresholds or unsupported apps can distort totals. Do not assume cross-device sync is turnkey.",
          "try": "20–30 minutes: follow https://docs.activitywatch.net/en/latest/getting-started.html and run the desktop package. Use a 10-minute fabricated task, inspect window and AFK events in the dashboard, correct one category, and learn how to stop watchers and remove test data. Add browser tracking only after reviewing what it records.",
          "maintenance": "At review, archived=false and repository pushed_at=2026-11-04T13:56:01Z. This is recent repository activity, not proof of a stable release or a test of the features above."
        },
        "zh": {
          "category": "个人活动复盘 · 初级门槛，采集器配置因平台而异",
          "tagline": "查看应用活动记录，核对一段时间实际花在哪里。",
          "use": "ActivityWatch 将活动数据保存在本地，通过采集器记录当前应用与窗口标题、浏览器标签页及 URL，并根据键鼠活动判断是否离开。浏览器采集器需要相应配置；仪表盘汇总事件，不会理解工作质量或目的。",
          "why": "推荐用于将一段时间的主观印象与时间线对照。简短复盘可能暴露频繁切换或分类错误，但应用使用时长不能代表学习效果、产出或效率。",
          "help": [
            "记录一段阅读与写作活动，对照自己的笔记查看时间线，找出一个需要修正的分类。",
            "查看文档与浏览器之间的频繁切换是否打断计划时段，再在下一次尝试一项安排调整。"
          ],
          "fit": "仓库采用 MPL-2.0，列出 Windows、macOS、Linux、Android，不支持 iOS。建议先用桌面端，平台和采集器覆盖各异。本地开源应用与可选 Pro 服务有所区别。需要后台采集器、本地存储和权限，不需要 GPU。不适合作为计费或绩效评判依据。标题和 URL 可能含私人数据，本地存储应保护；离开阈值或不支持的应用会影响统计。不能假设跨设备同步开箱即用。",
          "try": "用 20–30 分钟按 https://docs.activitywatch.net/en/latest/getting-started.html 启动桌面包。进行 10 分钟虚构任务，在仪表盘查看窗口及离开事件，修正一个分类，并学会停止采集和删除测试数据。了解浏览器采集内容后再决定是否启用。",
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-04T13:56:01Z。这是近期仓库活动证据，不等于稳定版发布，也不代表本期已测试上述功能。"
        },
        "stars": 19524,
        "approx": false,
        "evidence": "https://api.github.com/repos/ActivityWatch/activitywatch"
      }
    ]
  },
  {
    "date": "2026-11-07",
    "checkedAt": "2026-11-07 16:06–16:09",
    "pick": {
      "en": "Start with tldr-pages for command lookup or zoxide for repeated navigation. Choose Lazygit if you already understand basic Git. Lazydocker needs an existing Docker environment; btop fits resource inspection on its supported operating systems.",
      "zh": "查命令先试 tldr-pages，反复切目录先试 zoxide。已有 Git 基础再试 Lazygit；Lazydocker 需要现成 Docker 环境，btop 用于支持系统上的资源查看。"
    },
    "note": {
      "en": "Five selected official READMEs and repository metadata were reviewed. All exceed 10,000 stars and do not repeat the previous ten editions. Stars are exact API snapshots, not a global ranking; no previous-day snapshot is available for these projects, so daily growth is unknown. Recommendations and scenarios are editorial judgments. No recommended code was installed or run; recent pushes do not establish feature correctness. English and Chinese are prewritten with no visitor-side GitHub or translation API calls.",
      "zh": "核对五个项目的官方 README 和仓库元数据，全部超过 1 万 stars，与此前十期不重复。星标为 API 精确快照，并非全站排名；缺少这些项目的前日快照，日增量未知。推荐与场景为编辑判断。本期未安装或运行推荐代码，近期推送不等于功能正确。中英文预先编写，不依赖访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "Lazygit",
        "repo": "jesseduffield/lazygit",
        "stars": 83698,
        "approx": false,
        "evidence": "https://api.github.com/repos/jesseduffield/lazygit",
        "en": {
          "category": "Git review · intermediate",
          "tagline": "A terminal interface for reviewing and staging Git changes.",
          "use": "Shows files, diffs, branches and commits, with hunk/line staging and interactive history operations. The interface exposes Git operations rather than replacing the underlying repository.",
          "why": "Recommended when reviewing a mixed working tree is cumbersome. Selecting a small, coherent change can make commits easier to understand.",
          "fit": "MIT; free binaries for Windows, macOS and Linux, with Git and a compatible terminal required. No GPU or hosted service needed. Not a substitute for understanding Git. Reset and rebase operations can discard changes or rewrite history; undo does not cover every working-tree action.",
          "try": "20–30 minutes in a disposable local Git repository: edit two files, launch lazygit, inspect diffs, stage one hunk and make one local commit. Compare the result with git status. Leave reset, rebase and remote push for later. Follow the README basics tutorial.",
          "help": [
            "Separate documentation edits from code edits before committing.",
            "Compare two commits while tracing when behavior changed."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-06T20:45:48Z at review. Push activity is maintenance evidence, not a release or compatibility test."
        },
        "zh": {
          "category": "Git 审阅 · 中等门槛",
          "tagline": "用终端界面查看和暂存 Git 改动。",
          "use": "显示文件、差异、分支和提交，支持按片段或行暂存及交互式历史操作。界面呈现 Git 操作，不会替代底层仓库。",
          "why": "当混杂工作区难以审阅时值得尝试。选择小而完整的改动，有助于让每次提交更清楚。",
          "fit": "MIT 免费程序，提供 Windows、macOS、Linux 二进制，需要 Git 和兼容终端，不需要 GPU 或托管服务。不能代替 Git 知识；重置和变基可能丢弃内容或改写历史，撤销不覆盖所有工作区操作。",
          "try": "在一次性本地 Git 仓库用 20–30 分钟修改两个文件，运行 lazygit，查看差异、暂存一个片段并做一次本地提交。用 git status 对照结果，重置、变基和远程推送留到以后。按 README 基础教程起步。",
          "help": [
            "提交前将文档改动与代码改动分开暂存。",
            "比较两个提交，追查某项行为何时发生变化。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-06T20:45:48Z。推送仅为维护证据，不代表发布或兼容性测试。"
        }
      },
      {
        "name": "Lazydocker",
        "repo": "jesseduffield/lazydocker",
        "stars": 53281,
        "approx": false,
        "evidence": "https://api.github.com/repos/jesseduffield/lazydocker",
        "en": {
          "category": "Container inspection · intermediate",
          "tagline": "See container state, logs and resource graphs in one terminal.",
          "use": "Offers a terminal UI for Docker and optional Compose services, including log viewing, metrics, image layers and lifecycle actions.",
          "why": "Useful when checking several local services otherwise requires many terminals. Keeping status and logs together helps identify which service needs closer investigation.",
          "fit": "MIT free client for Linux, macOS and Windows. Requires a compatible running Docker engine and access to it; current README specifies Docker 29.0.0+, with Compose optional. Engine/Desktop licensing, container images and compute costs are separate. Not useful without containers. Restart, remove and prune actions can disrupt services or delete data; resource graphs do not establish root cause.",
          "try": "15–25 minutes with an existing disposable Docker environment: run lazydocker, inspect a container's state, logs and image layers, then exit without lifecycle actions. Check README requirements against your installed engine before setup; this report does not provision a container environment.",
          "help": [
            "Select a failed demo service and inspect its logs beside its state.",
            "Compare resource graphs for two development containers before changing their settings."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-04-19T02:51:06Z at review. Push activity is maintenance evidence, not a release or compatibility test."
        },
        "zh": {
          "category": "容器查看 · 中等门槛",
          "tagline": "在一个终端中查看容器状态、日志和资源图。",
          "use": "为 Docker 及可选 Compose 服务提供终端界面，包含日志、指标、镜像层和生命周期操作。",
          "why": "检查多个本地服务需要开很多终端时值得尝试。将状态和日志放在一起，有助于确定需进一步调查的服务。",
          "fit": "MIT 免费客户端，支持 Linux、macOS、Windows。需要兼容且正在运行的 Docker 引擎及访问权限；当前 README 要求 Docker 29.0.0+，Compose 可选。引擎/Desktop 许可、镜像和计算资源费用另算。没有容器时无需使用。重启、删除、清理可能中断服务或删除数据，资源图本身不能证明根因。",
          "try": "已有一次性 Docker 环境时，用 15–25 分钟启动 lazydocker，查看容器状态、日志和镜像层，不执行生命周期操作后退出。配置前对照 README 检查引擎要求；本期未搭建容器环境。",
          "help": [
            "选择失败的演示服务，对照其状态检查日志。",
            "调整配置前比较两个开发容器的资源图。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-04-19T02:51:06Z。推送仅为维护证据，不代表发布或兼容性测试。"
        }
      },
      {
        "name": "btop",
        "repo": "aristocratos/btop",
        "stars": 35276,
        "approx": false,
        "evidence": "https://api.github.com/repos/aristocratos/btop",
        "en": {
          "category": "Resource monitoring · beginner in a terminal",
          "tagline": "Inspect CPU, memory, disk, network and processes together.",
          "use": "A C++ terminal resource monitor with graphs, a process list and keyboard/mouse navigation. GPU coverage depends on platform, build options and available driver libraries.",
          "why": "Recommended for a first look at a slow local task. Multiple resource views can suggest whether to investigate CPU, memory or I/O next, without claiming a definitive diagnosis.",
          "fit": "Apache-2.0 free software for Linux, macOS and supported BSD systems; native Windows is a separate btop4win project. Needs a compatible terminal, fonts and OS metrics access. No AI model needed. GPU monitoring is not universal. Not a long-term telemetry archive, and WSL observations describe that environment rather than all Windows activity.",
          "try": "15–20 minutes after installing the appropriate package: run btop, identify CPU and memory panels, sort the process list, and compare idle readings with a harmless file copy. Do not terminate processes during this exercise. Read the README prerequisites if symbols or graphs render incorrectly.",
          "help": [
            "Watch memory and CPU while a small data conversion runs.",
            "Compare idle network and disk activity with activity during a file copy."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-06T04:58:56Z at review. Push activity is maintenance evidence, not a release or compatibility test."
        },
        "zh": {
          "category": "资源监控 · 终端初级门槛",
          "tagline": "集中查看 CPU、内存、磁盘、网络与进程。",
          "use": "C++ 终端资源监控器，提供图表、进程列表与键鼠导航。GPU 支持取决于平台、编译选项及驱动库。",
          "why": "适合先观察本地任务为何变慢。多个资源视图可提示下一步调查 CPU、内存或 I/O，但不能据此保证找到根因。",
          "fit": "Apache-2.0 免费软件，适用于 Linux、macOS 及支持的 BSD；原生 Windows 是另一个 btop4win 项目。需要兼容终端、字体和系统指标访问，不需要 AI 模型。GPU 监控并非普遍可用，不是长期遥测档案；WSL 所见也不代表完整 Windows 活动。",
          "try": "安装合适包后用 15–20 分钟启动 btop，识别 CPU 与内存面板，排序进程列表，对照空闲与一次无害文件复制的读数。练习中不终止进程，符号或图表异常时查看 README 前置要求。",
          "help": [
            "小规模资料转换时观察内存与 CPU。",
            "比较空闲时与复制文件时的网络、磁盘活动。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-06T04:58:56Z。推送仅为维护证据，不代表发布或兼容性测试。"
        }
      },
      {
        "name": "zoxide",
        "repo": "ajeetdsouza/zoxide",
        "stars": 40484,
        "approx": false,
        "evidence": "https://api.github.com/repos/ajeetdsouza/zoxide",
        "en": {
          "category": "Directory navigation · beginner with shell setup",
          "tagline": "Jump to frequently visited directories using a short name.",
          "use": "Remembers visited directories and ranks matches for its z command. Multiple keywords narrow matches; optional interactive selection uses fzf. Shell initialization connects directory tracking to normal navigation.",
          "why": "Recommended for repeatedly switching between deeply nested project folders. It shortens navigation once your own directory history has useful entries.",
          "fit": "MIT free binary for Windows, macOS and Linux; supports PowerShell and major Unix shells. Needs shell initialization and a small local directory database; fzf is optional for interactive selection. Not a file-content search tool. Rankings may choose an unexpected path and a new database has little history; verify the current directory before subsequent commands.",
          "try": "15–25 minutes: follow the README setup for your actual shell, visit three disposable directories normally, then try z with one and two keywords. Print the current directory after each jump. If shell behavior changes unexpectedly, remove the initialization line to return to normal cd usage.",
          "help": [
            "Move between a report folder and a source folder using distinct keywords.",
            "Disambiguate two similarly named projects with a second directory keyword."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-07T03:44:01Z at review. Push activity is maintenance evidence, not a release or compatibility test."
        },
        "zh": {
          "category": "目录跳转 · 需配置 Shell，初级门槛",
          "tagline": "用简短名称跳转到经常访问的目录。",
          "use": "记住访问过的目录，为 z 命令排序匹配结果。多个关键词可缩小范围，可选交互选择使用 fzf。Shell 初始化将目录记录接入日常导航。",
          "why": "反复切换深层项目目录时值得尝试。有了自己的目录记录后，可以减少输入路径的步骤。",
          "fit": "MIT 免费程序，适用于 Windows、macOS、Linux，支持 PowerShell 和主要 Unix Shell。需要 Shell 初始化及小型本地目录数据库，交互选择可选 fzf。它不是文件正文搜索器；排序可能选中意外路径，新数据库也缺少历史，因此后续执行命令前应确认当前目录。",
          "try": "用 15–25 分钟按 README 配置实际使用的 Shell，正常访问三个测试目录，再尝试单关键词和双关键词 z 跳转。每次打印当前目录核对；Shell 行为异常时可移除初始化行，恢复普通 cd 用法。",
          "help": [
            "用不同关键词切换报告目录与源码目录。",
            "用第二个目录关键词区分两个名称相近的项目。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-07T03:44:01Z。推送仅为维护证据，不代表发布或兼容性测试。"
        }
      },
      {
        "name": "tldr-pages",
        "repo": "tldr-pages/tldr",
        "stars": 64152,
        "approx": false,
        "evidence": "https://api.github.com/repos/tldr-pages/tldr",
        "en": {
          "category": "Command examples · beginner",
          "tagline": "Look up common command patterns before reading the full manual.",
          "use": "A community-maintained Markdown collection of concise command examples. Official Python and Rust clients, a web client and downloadable PDFs provide different ways to read the pages; translations vary in coverage.",
          "why": "Recommended as a starting point for an unfamiliar command or a forgotten option. Examples provide context quickly, while the command's own help remains important for version-specific details.",
          "fit": "Pages use CC BY 4.0; clients have separate licenses and runtime requirements. Free reading via the linked web client or local client on supported platforms; downloaded caches/PDFs need disk space. Not every flag or platform is covered. Examples can differ from your command version; do not paste destructive commands without understanding their targets.",
          "try": "15–20 minutes: open the web client linked by the official README at https://tldr.inbrowser.app and read tar and git diff pages. Compare two examples with local --help or the relevant manual. Try only a read-only example on disposable files if desired, and check whether a translation covers the same options.",
          "help": [
            "Find a tar listing example before inspecting an archive.",
            "Look up a git diff example, then compare its options with your installed Git help."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-07T06:26:03Z at review. Push activity is maintenance evidence, not a release or compatibility test."
        },
        "zh": {
          "category": "命令示例 · 初级门槛",
          "tagline": "先查常见命令用法，再阅读完整手册。",
          "use": "社区维护的精简 Markdown 命令示例集合。官方 Python、Rust 客户端、网页客户端和 PDF 提供不同阅读方式，各语言翻译覆盖不一。",
          "why": "适合第一次接触命令或忘记选项时起步。示例能快速提供使用情境，具体版本差异仍要对照命令自带帮助。",
          "fit": "页面为 CC BY 4.0，客户端另有许可证和运行时要求。可通过所链网页或支持平台上的本地客户端免费阅读；离线缓存/PDF 占用磁盘。不覆盖所有选项与平台，示例可能与本机版本不同；不理解目标时不要粘贴破坏性命令。",
          "try": "用 15–20 分钟打开官方 README 所链 https://tldr.inbrowser.app ，阅读 tar 与 git diff 页面。将两个示例与本机 --help 或手册对照；如要实操，仅在测试文件上试只读示例，并查看译文是否覆盖相同选项。",
          "help": [
            "检查归档前查找 tar 的列目录示例。",
            "查看 git diff 示例，再将选项与本机 Git 帮助对照。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-07T06:26:03Z。推送仅为维护证据，不代表发布或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-08",
    "checkedAt": "2026-11-08 14:48–14:50",
    "pick": {
      "en": "Choose the step you need: Polars prepares tables, scikit-learn establishes a baseline, Optuna searches its parameters, Plotly.py explains results interactively, and Gradio gives a function a demo interface. These are complementary roles, not five required installations.",
      "zh": "按需要选一步：Polars 整理表格，scikit-learn 建立基线，Optuna 搜索参数，Plotly.py 交互展示结果，Gradio 给函数加演示界面。这些是互补职责，无需全部安装。"
    },
    "note": {
      "en": "Reviewed five official READMEs, scikit-learn's getting-started source and current repository metadata. All exceed 10,000 stars and are new relative to the previous eleven editions. Counts are exact API snapshots, not a global ranking. No previous-day snapshot exists for these projects, so daily growth is unknown. Fit and scenarios are editorial judgments; no recommended project was installed or run, and no performance benefit was measured. English and Chinese are prewritten; the page needs no visitor GitHub API or translation calls.",
      "zh": "核对五个官方 README、scikit-learn 入门文档源码及当前仓库元数据。全部超过 1 万 stars，与此前十一期不重复。数字为 API 精确快照，并非全站排名；缺少这些项目的前日快照，日增量未知。适用性与场景属于编辑判断，本期未安装或运行推荐项目，也未测量性能收益。中英文预先编写，页面不需要访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "Polars",
        "repo": "pola-rs/polars",
        "stars": 40283,
        "approx": false,
        "evidence": "https://api.github.com/repos/pola-rs/polars",
        "en": {
          "category": "Data preparation · intermediate Python",
          "tagline": "Express table transformations as queries that can be inspected and reused.",
          "use": "A Rust-based analytical engine with DataFrame and SQL interfaces, expression-based filtering, grouping and joins, lazy query optimization and parallel execution. Python is one supported interface; GPU acceleration is optional.",
          "why": "Try it when repeated CSV/Parquet transformations have outgrown manual spreadsheet edits. Explicit expressions can make the cleaning rules easier to review; speed depends on the workload and is not benchmarked here.",
          "fit": "MIT local library on compatible Windows, macOS and Linux environments. Needs Python and a suitable binary/CPU, RAM and disk for data; optional GPU or cloud products have separate requirements and costs. Not a drop-in pandas replacement: expressions, null behavior and data types need checking. Larger-than-memory capability does not make every query fit any machine.",
          "try": "20–30 minutes in a fresh environment: follow https://docs.pola.rs/ , load a tiny fabricated table, filter one category and group totals. Repeat using a lazy query, inspect its plan and compare row counts and sums by hand. Scale up only after correctness checks.",
          "help": [
            "Summarize a public orders table by customer after filtering cancelled rows.",
            "Join two small reference tables and inspect missing matches before exporting a cleaned dataset."
          ],
          "maintenance": "At review archived=false; repository pushed_at=2026-11-07T11:15:51Z. This is maintenance activity, not a release or executed feature test."
        },
        "zh": {
          "category": "表格预处理 · Python 中等门槛",
          "tagline": "把表格转换写成可以检查和复用的查询。",
          "use": "基于 Rust 的分析引擎，提供 DataFrame、SQL、表达式筛选、分组与连接，支持惰性查询优化和并行执行。Python 是支持接口之一，GPU 加速可选。",
          "why": "当反复处理 CSV/Parquet 已超出手工表格修改范围时可尝试。明确表达式有助于审阅清洗规则；速度取决于任务，本期未测试性能。",
          "fit": "MIT 本地库，适用于兼容的 Windows、macOS、Linux 环境。需要 Python、合适二进制与 CPU，以及数据所需内存和磁盘；可选 GPU 或云产品另有要求及费用。不是 pandas 的直接替代品，表达式、空值行为和类型需核对；超内存能力不等于任意查询都能在任意机器执行。",
          "try": "在独立环境用 20–30 分钟按 https://docs.pola.rs/ 读取虚构小表，筛选一个类别并分组求和。改用惰性查询查看计划，手工对照行数和总和，正确后再扩大规模。",
          "help": [
            "筛除取消订单后，按客户汇总公开订单表。",
            "连接两张小型参考表，检查缺失匹配后再导出清洗结果。"
          ],
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-07T11:15:51Z。这是维护活动，不代表稳定版发布或已执行功能测试。"
        }
      },
      {
        "name": "scikit-learn",
        "repo": "scikit-learn/scikit-learn",
        "stars": 68090,
        "approx": false,
        "evidence": "https://api.github.com/repos/scikit-learn/scikit-learn",
        "en": {
          "category": "Classical machine learning · intermediate",
          "tagline": "Build and evaluate a modest baseline before trying a larger model.",
          "use": "Provides supervised and unsupervised estimators, preprocessing, pipelines, model selection and evaluation. The official getting-started guide uses a consistent fit/predict interface and demonstrates combining transformations with an estimator.",
          "why": "Recommended for learning a complete baseline workflow, including held-out evaluation, rather than judging a model by training accuracy alone.",
          "fit": "BSD-3-Clause library for compatible Python environments on major desktop OSs. The development README currently specifies Python 3.12+ and numerical dependencies; check the chosen stable release separately. CPU/RAM requirements grow with data and estimator; no GPU is required for a small baseline. Not a general deep-learning framework. Leakage, unsuitable splits and biased data can make scores misleading.",
          "try": "20–30 minutes after environment setup: follow https://scikit-learn.org/stable/getting_started.html using a small bundled dataset, a train/test split and one pipeline. Record the split seed and test metric; do not tune repeatedly on the held-out test set. This is a learning example, not evidence of real-world model validity.",
          "help": [
            "Compare a simple classifier with a trivial baseline on a small public dataset.",
            "Put scaling and prediction in one pipeline so validation fits preprocessing on training data rather than the full dataset."
          ],
          "maintenance": "At review archived=false; repository pushed_at=2026-11-06T12:37:21Z. This is maintenance activity, not a release or executed feature test."
        },
        "zh": {
          "category": "传统机器学习 · 中等门槛",
          "tagline": "先建立并评估小型基线，再考虑更大模型。",
          "use": "提供监督与无监督估计器、预处理、流水线、模型选择及评估。官方入门指南采用一致的 fit/predict 接口，演示将转换与估计器组合。",
          "why": "推荐用于学习包含留出评估的完整基线流程，避免只用训练准确率判断模型。",
          "fit": "BSD-3-Clause 库，可在主要桌面系统的兼容 Python 环境使用。开发版 README 当前要求 Python 3.12+ 和数值依赖，所选稳定版本需另查。CPU/内存需求随数据与估计器增长，小基线不需要 GPU。不是通用深度学习框架；泄漏、不合适划分或数据偏差会使分数误导。",
          "try": "环境准备后用 20–30 分钟按 https://scikit-learn.org/stable/getting_started.html 选择内置小数据、训练测试划分和一个流水线，记录随机种子及测试指标。不反复用留出测试集调参；这是学习示例，不代表实际模型有效性。",
          "help": [
            "在小型公开数据上将简单分类器与朴素基线比较。",
            "将缩放与预测放入流水线，让验证时的预处理只拟合训练数据。"
          ],
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-06T12:37:21Z。这是维护活动，不代表稳定版发布或已执行功能测试。"
        }
      },
      {
        "name": "Optuna",
        "repo": "optuna/optuna",
        "stars": 15013,
        "approx": false,
        "evidence": "https://api.github.com/repos/optuna/optuna",
        "en": {
          "category": "Parameter search · intermediate to advanced",
          "tagline": "Turn a parameter experiment into a bounded, recorded study.",
          "use": "An optimization framework with Python-defined search spaces, samplers, pruning and parallel studies. Each trial executes your objective; optional visualization and a separate dashboard help inspect trial histories.",
          "why": "Useful after a meaningful objective and validation strategy already exist. It replaces ad hoc parameter edits with an explicit search budget, but cannot repair a poorly chosen metric.",
          "fit": "MIT Python library; current README lists Python 3.10–3.15. Runs across supported OS environments. Objective evaluations consume CPU/GPU and time according to your model; storage/dashboard dependencies and cloud compute are additional. Not an accuracy guarantee. Repeated validation optimization can overfit and parallel workers multiply cost.",
          "try": "15–25 minutes: follow https://optuna.readthedocs.io/en/stable/tutorial/ with a cheap quadratic objective and a budget of 20 trials. Inspect best parameters and trial history, then set an explicit timeout before adapting to a model. Keep a final test set outside the search.",
          "help": [
            "Search a small model's depth range using the same cross-validation objective.",
            "Compare a handful of preprocessing parameters while recording failed and completed trials."
          ],
          "maintenance": "At review archived=false; repository pushed_at=2026-11-04T07:56:15Z. This is maintenance activity, not a release or executed feature test."
        },
        "zh": {
          "category": "参数搜索 · 中高门槛",
          "tagline": "将参数实验变成有预算和记录的研究流程。",
          "use": "优化框架，提供 Python 定义搜索空间、采样器、剪枝和并行研究。每次 trial 执行目标函数，可选可视化和独立仪表盘帮助检查历史。",
          "why": "适合已定义合理目标及验证策略之后使用。把随手改参数变成明确预算的搜索，但不能修复选错的指标。",
          "fit": "MIT Python 库，当前 README 列出 Python 3.10–3.15，可在支持的系统环境运行。目标评估按模型消耗 CPU/GPU 与时间，存储、仪表盘依赖及云计算另算。不能保证准确率提升；反复优化验证指标可能过拟合，并行会放大成本。",
          "try": "用 15–25 分钟按 https://optuna.readthedocs.io/en/stable/tutorial/ 先对低成本二次函数执行 20 次试验，查看最佳参数及历史。迁移到模型前设置明确超时，并将最终测试集留在搜索之外。",
          "help": [
            "使用相同交叉验证目标，搜索小模型的深度范围。",
            "比较少量预处理参数，同时保留失败及完成的试验记录。"
          ],
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-04T07:56:15Z。这是维护活动，不代表稳定版发布或已执行功能测试。"
        }
      },
      {
        "name": "Plotly.py",
        "repo": "plotly/plotly.py",
        "stars": 18881,
        "approx": false,
        "evidence": "https://api.github.com/repos/plotly/plotly.py",
        "en": {
          "category": "Interactive charts · beginner to intermediate Python",
          "tagline": "Share a chart readers can zoom, inspect and filter visually.",
          "use": "Python charting built on plotly.js, with graph objects and the higher-level Plotly Express interface. Charts render in compatible notebooks or standalone HTML; static export uses Kaleido and requires Chrome/Chromium.",
          "why": "Recommended when readers need to inspect individual points or change the visible range. Interactive HTML can accompany a written interpretation rather than replacing a clear chart design.",
          "fit": "MIT code; compatible Python, a supported dataframe library for Express, and a browser/notebook renderer are needed. Works on major desktop OSs; no cloud account needed for local charts. Hosted services have separate terms. Large datasets can overwhelm browser memory. HTML can embed the underlying data; static output loses interaction and needs extra dependencies.",
          "try": "15–25 minutes: follow https://plotly.com/python/ to create a tiny bar or scatter chart. Add axis units, hover labels and a meaningful title; save as standalone HTML with bundled JavaScript and reopen locally. Check whether the shared file contains only data intended for readers.",
          "help": [
            "Plot a public time series and zoom into a short interval to inspect a spike.",
            "Compare groups in a scatter plot with hover labels, then verify that units and category colors are clear."
          ],
          "maintenance": "At review archived=false; repository pushed_at=2026-11-06T21:47:19Z. This is maintenance activity, not a release or executed feature test."
        },
        "zh": {
          "category": "交互图表 · Python 初级至中等门槛",
          "tagline": "让读者缩放图表、查看具体点并探索范围。",
          "use": "基于 plotly.js 的 Python 绘图库，提供 graph objects 和较高层的 Plotly Express。可在兼容笔记本或独立 HTML 查看；静态导出使用 Kaleido，并需要 Chrome/Chromium。",
          "why": "当读者需要查看点值或改变可见范围时值得尝试。交互 HTML 可以配合文字解读，不能代替清晰的图表设计。",
          "fit": "代码为 MIT，需要兼容 Python、Express 所需的支持表格库以及浏览器/笔记本渲染器，主要桌面系统均可用。本地图表无需云账号，托管服务另有条款。大数据可能耗尽浏览器内存；HTML 可包含底层数据，静态输出丢失交互且需额外依赖。",
          "try": "用 15–25 分钟按 https://plotly.com/python/ 创建小型柱状或散点图，加入单位、悬浮标签与明确标题。保存为捆绑 JavaScript 的独立 HTML 后本地重开，检查文件仅包含准备交给读者的数据。",
          "help": [
            "绘制公开时间序列，缩放短区间检查峰值。",
            "用带悬浮标签的散点图比较类别，再核对单位和分类颜色是否清楚。"
          ],
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-06T21:47:19Z。这是维护活动，不代表稳定版发布或已执行功能测试。"
        }
      },
      {
        "name": "Gradio",
        "repo": "gradio-app/gradio",
        "stars": 44002,
        "approx": false,
        "evidence": "https://api.github.com/repos/gradio-app/gradio",
        "en": {
          "category": "Python function demos · beginner with Python",
          "tagline": "Wrap a working function in a browser interface for a small demonstration.",
          "use": "Interface maps input/output components to a Python function. Blocks supports custom layouts and events, while ChatInterface provides a chat-oriented UI. A local launch serves a browser app; optional share links make it publicly reachable.",
          "why": "Recommended when a collaborator should test a function without editing Python. Start with a deterministic function before adding a model or a remote API.",
          "fit": "Apache-2.0 package; README requires Python 3.10+. A compatible Windows/macOS/Linux Python environment and browser are needed. UI code does not include model weights, GPU resources or API credits. Not a complete production deployment plan. Public sharing changes who can access the app; compute remains on the running host and function errors remain your responsibility.",
          "try": "20–30 minutes: follow https://www.gradio.app/getting-started/ and wrap a greeting or string-length function with Interface. Launch locally without share=True, test empty and long input, and stop the server after review. Add model calls only after checking dependencies and costs.",
          "help": [
            "Let someone vary two harmless numeric inputs and inspect the computed result.",
            "Build a small text-cleaning demo to compare input and output on fabricated examples."
          ],
          "maintenance": "At review archived=false; repository pushed_at=2026-11-07T20:13:49Z. This is maintenance activity, not a release or executed feature test."
        },
        "zh": {
          "category": "Python 函数演示 · 有 Python 基础即可",
          "tagline": "把可运行函数包装成浏览器界面，用于小型演示。",
          "use": "Interface 将输入输出组件映射到 Python 函数，Blocks 支持自定义布局和事件，ChatInterface 提供聊天界面。本地启动提供浏览器应用，可选分享链接可使其公开访问。",
          "why": "当协作者需要测试函数、又不想编辑 Python 时值得尝试。先用确定性函数验证，再加入模型或远程 API。",
          "fit": "Apache-2.0 包，README 要求 Python 3.10+，需要兼容的 Windows/macOS/Linux Python 环境和浏览器。界面不附带模型权重、GPU 或 API 额度，不是完整生产部署方案。公开分享改变访问范围，计算仍在运行主机进行，函数错误仍需自行处理。",
          "try": "用 20–30 分钟按 https://www.gradio.app/getting-started/ 用 Interface 包装问候或字符串长度函数。本地启动，不设 share=True，测试空输入与长输入，检查后停止服务。确认依赖和费用后再加入模型调用。",
          "help": [
            "让他人调整两个无敏感内容的数值输入，查看计算结果。",
            "建立小型文字清洗演示，用虚构样例比较输入和输出。"
          ],
          "maintenance": "核查时 archived=false，仓库 pushed_at=2026-11-07T20:13:49Z。这是维护活动，不代表稳定版发布或已执行功能测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-09",
    "checkedAt": "2026-11-09 19:11–19:13",
    "pick": {
      "en": "For an existing Python script, start with one meaningful pytest check or Ruff reporting. Use Pydantic at a data boundary and FastAPI only when HTTP access is useful. Add pre-commit after you know which checks should run consistently.",
      "zh": "已有 Python 脚本可先添加一项有意义的 pytest 检查或 Ruff 报告。数据边界用 Pydantic，需要 HTTP 访问再用 FastAPI。确定需一致执行的检查后，再接入 pre-commit。"
    },
    "note": {
      "en": "Reviewed five official READMEs, pre-commit's official documentation and repository metadata. All exceed 10,000 stars and are new relative to the previous twelve editions. Exact API star snapshots do not establish ranking or daily growth; no previous-day snapshot exists for these projects. Recommendations and scenarios are editorial judgments. No recommended code was installed or run, and no speed or defect-reduction benefit was measured. English and Chinese are prepared together without visitor API or translation calls.",
      "zh": "核对五个官方 README、pre-commit 官方文档与仓库元数据，全部超过 1 万 stars，与此前十二期不重复。精确 API 星标快照不能证明排名或日增量，这些项目没有前日快照。推荐与场景属于编辑判断；本期未安装或运行推荐代码，未测量提速或缺陷减少。中英文预先准备，不需要访问者 API 或翻译调用。"
    },
    "projects": [
      {
        "name": "FastAPI",
        "repo": "fastapi/fastapi",
        "stars": 104589,
        "approx": false,
        "evidence": "https://api.github.com/repos/fastapi/fastapi",
        "en": {
          "category": "Python APIs · intermediate",
          "tagline": "Expose a Python operation through a documented HTTP interface.",
          "use": "Uses type hints, Starlette and Pydantic to define endpoints, validate request data and generate OpenAPI-based interactive documentation.",
          "why": "Useful when another program needs a stable interface to an existing function. Defining inputs explicitly helps clients discover what to send without reading implementation code.",
          "fit": "MIT library for compatible Python on Windows, macOS and Linux. Needs a server process and framework dependencies, not a GPU; hosting, databases and external API use cost separately. Not a complete application or deployment. Authentication, resource limits and business rules still require design; async endpoints do not automatically speed CPU-heavy work.",
          "try": "20–30 minutes: follow https://fastapi.tiangolo.com/tutorial/ to create one local read-only endpoint. Inspect /docs and compare one valid input with an invalid one. Stop the development server afterward; leave deployment and model integration for a separate exercise.",
          "help": [
            "Provide a small conversion function as a local endpoint for a separate UI.",
            "Try valid and invalid request examples through generated API documentation."
          ],
          "maintenance": "Not archived at review; repository pushed_at=2026-11-08T18:01:45Z. This is maintenance evidence, not a stable-release claim or executed test."
        },
        "zh": {
          "category": "Python 接口 · 中等门槛",
          "tagline": "通过有文档的 HTTP 接口提供 Python 操作。",
          "use": "使用类型提示、Starlette 和 Pydantic 定义端点、校验请求，并生成基于 OpenAPI 的交互文档。",
          "why": "已有函数需要让其他程序调用时值得尝试。明确输入能帮助调用方了解如何传参，无需阅读实现。",
          "fit": "MIT 库，可用于兼容 Python 的 Windows、macOS、Linux。需要服务进程和框架依赖，不需要 GPU；托管、数据库及外部 API 另有费用。不是完整应用或部署方案，认证、资源限制与业务规则仍需设计；异步不会自动加速 CPU 密集工作。",
          "try": "用 20–30 分钟按 https://fastapi.tiangolo.com/tutorial/ 建立本地只读端点，在 /docs 对比合法与非法输入后停止开发服务。部署与模型集成留到后续练习。",
          "help": [
            "为独立界面提供本地小型转换函数接口。",
            "通过生成的文档对比合法与非法请求。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-08T18:01:45Z。这是维护证据，不代表稳定版发布或已执行测试。"
        }
      },
      {
        "name": "Pydantic",
        "repo": "pydantic/pydantic",
        "stars": 29401,
        "approx": false,
        "evidence": "https://api.github.com/repos/pydantic/pydantic",
        "en": {
          "category": "Data validation · intermediate Python",
          "tagline": "State the expected shape of incoming data and inspect failures.",
          "use": "Uses Python type hints and models to validate input and create typed objects. Its README demonstrates conversion of compatible values, so validation is not the same as refusing every differing input type.",
          "why": "Recommended at a boundary where configuration or request data becomes internal state. A declared model makes assumptions visible; domain truth still needs explicit rules.",
          "fit": "MIT local Python library, usable on major OSs with compatible packages and compiled core wheels. No service or GPU is necessary; Logfire is a separate product. V1/V2 have breaking differences. Coercion may accept inputs you expected to reject, so review strictness; valid structure does not prove factual correctness.",
          "try": "15–25 minutes: follow the documentation linked by the README, define a two-field BaseModel and compare valid, missing and invalid inputs. Inspect the parsed values and errors, then compare strict behavior for one field. Use fabricated data and match examples to your installed major version.",
          "help": [
            "Validate a fabricated settings object before a script uses it.",
            "Check missing fields and invalid values in mock request records."
          ],
          "maintenance": "Not archived at review; repository pushed_at=2026-11-09T08:46:17Z. This is maintenance evidence, not a stable-release claim or executed test."
        },
        "zh": {
          "category": "数据校验 · Python 中等门槛",
          "tagline": "声明输入结构，并检查失败原因。",
          "use": "使用 Python 类型提示与模型校验输入并创建类型化对象。README 演示兼容值转换，因此校验不等于拒绝所有类型不同的输入。",
          "why": "适合在配置或请求进入内部状态的边界使用。声明模型让假设可见，领域事实仍需明确规则。",
          "fit": "MIT 本地 Python 库，主要系统需有兼容包与编译核心 wheel，不需要服务或 GPU；Logfire 是独立产品。V1/V2 有不兼容变化，类型转换可能接受你原本想拒绝的输入，应检查严格程度；结构正确不证明事实正确。",
          "try": "用 15–25 分钟按 README 所链文档建立两个字段的 BaseModel，对比合法、缺失、非法输入，查看解析值和错误，再比较一个字段的严格行为。使用虚构数据，示例与安装主版本匹配。",
          "help": [
            "脚本使用配置前先校验虚构设置对象。",
            "检查模拟请求中缺失字段及非法值。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-09T08:46:17Z。这是维护证据，不代表稳定版发布或已执行测试。"
        }
      },
      {
        "name": "pytest",
        "repo": "pytest-dev/pytest",
        "stars": 14675,
        "approx": false,
        "evidence": "https://api.github.com/repos/pytest-dev/pytest",
        "en": {
          "category": "Behavior tests · beginner with Python",
          "tagline": "Turn a concrete expected behavior into a repeatable check.",
          "use": "Discovers test functions, reports plain-assert failures and offers fixtures for shared test resources. It also supports existing unittest suites and optional plugins.",
          "why": "Recommended for a bug or behavior that matters enough to preserve. A small example with a known expected result is easier to assess than a large suite mirroring implementation.",
          "fit": "MIT framework; README lists Python 3.10+ or PyPy3. Runs locally on compatible Windows, macOS and Linux, with CPU/time costs determined by the tested code. No GPU unless that code needs one. Not proof of completeness: tests only cover selected cases, and plugins or test imports can execute code.",
          "try": "15–25 minutes: follow https://docs.pytest.org/en/stable/getting-started.html in a disposable environment. Write two small tests with manually known results, deliberately make one fail, inspect the failure, then correct the expectation or function as appropriate. Do not add a plugin until a real need appears.",
          "help": [
            "Record a regression where a parser previously mishandled an empty value.",
            "Use a temporary test fixture for a small file-reading function."
          ],
          "maintenance": "Not archived at review; repository pushed_at=2026-11-09T06:57:30Z. This is maintenance evidence, not a stable-release claim or executed test."
        },
        "zh": {
          "category": "行为测试 · 有 Python 基础即可",
          "tagline": "把明确的预期行为变成可重复检查。",
          "use": "发现测试函数、报告普通 assert 失败，并提供 fixture 管理共享测试资源，也支持已有 unittest 和可选插件。",
          "why": "适合需要长期保留的缺陷或行为。结果已知的小例子，比照抄实现的大量测试更容易判断。",
          "fit": "MIT 框架，README 列出 Python 3.10+ 或 PyPy3，可在兼容 Windows、macOS、Linux 本地运行，CPU/时间取决于被测代码，除非代码需要，否则无需 GPU。通过不证明完备性，仅覆盖选定案例；插件和测试导入可以执行代码。",
          "try": "用 15–25 分钟按 https://docs.pytest.org/en/stable/getting-started.html 在测试环境写两个预期明确的小测试，故意让一个失败，查看提示后按实际情况修正预期或函数。没有实际需求不添加插件。",
          "help": [
            "记录解析器曾错误处理空值的回归用例。",
            "用临时测试资源检查小型文件读取函数。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-09T06:57:30Z。这是维护证据，不代表稳定版发布或已执行测试。"
        }
      },
      {
        "name": "Ruff",
        "repo": "astral-sh/ruff",
        "stars": 51129,
        "approx": false,
        "evidence": "https://api.github.com/repos/astral-sh/ruff",
        "en": {
          "category": "Python lint and format · beginner",
          "tagline": "Check common code issues and formatting with one tool.",
          "use": "A Rust-based Python linter and formatter with pyproject.toml configuration, editor integration, caching and optional fixes. Rule coverage is selectable; linting and formatting are distinct operations.",
          "why": "Recommended when repeated style and simple static issues distract from code review. Start with reporting, then inspect any changes before enabling automatic fixes.",
          "fit": "MIT; binaries and Python-package installation on supported Windows, macOS and Linux systems. Needs disk for the executable/cache, no GPU or hosted service. Not a type checker, test runner or logic verifier. Formatting and fixes can change files; rule choices should match the project. No speed benchmark was run for this report.",
          "try": "15–20 minutes after installation: follow https://docs.astral.sh/ruff/ and use ruff check plus ruff format --check on a disposable file. Read the diagnostic, fix one issue manually, then inspect the diff. Introduce automatic fixes only after understanding the selected rule.",
          "help": [
            "Find an unused import in a small script.",
            "Check whether a changed file matches the project's formatting policy before submitting it."
          ],
          "maintenance": "Not archived at review; repository pushed_at=2026-11-09T11:04:12Z. This is maintenance evidence, not a stable-release claim or executed test."
        },
        "zh": {
          "category": "Python 检查与格式 · 初级门槛",
          "tagline": "用一个工具检查常见代码问题和格式。",
          "use": "基于 Rust 的 Python linter 与 formatter，支持 pyproject.toml、编辑器集成、缓存和可选修复。规则可选择，静态检查与格式化是不同操作。",
          "why": "当格式与简单静态问题分散审阅精力时值得尝试。先仅报告，再检查修改后决定是否启用自动修复。",
          "fit": "MIT，支持系统可使用二进制或 Python 包安装，覆盖 Windows、macOS、Linux。需要程序和缓存磁盘，不需要 GPU 或托管服务。不是类型检查器、测试运行器或逻辑验证器；格式化和修复会改文件，规则应匹配项目。本期未做速度测试。",
          "try": "安装后用 15–20 分钟按 https://docs.astral.sh/ruff/ 在测试文件执行 ruff check 与 ruff format --check，阅读提示，手动修正一项并查看差异。理解所选规则后再引入自动修复。",
          "help": [
            "在小脚本中发现未使用的导入。",
            "提交前检查改动文件是否符合项目格式。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-09T11:04:12Z。这是维护证据，不代表稳定版发布或已执行测试。"
        }
      },
      {
        "name": "pre-commit",
        "repo": "pre-commit/pre-commit",
        "stars": 15688,
        "approx": false,
        "evidence": "https://api.github.com/repos/pre-commit/pre-commit",
        "en": {
          "category": "Git checks · intermediate setup",
          "tagline": "Keep a small chosen set of checks close to the commit workflow.",
          "use": "Runs configured hooks and manages their environments. Documentation at https://pre-commit.com/ explains setup and manual execution. It coordinates checks; it does not decide which policies suit a project.",
          "why": "Recommended when an already useful check is easy to forget. Begin with one check and add others only when the team understands their purpose.",
          "fit": "MIT framework for compatible Python/Git environments on major OSs. Hook runtimes, caches and first setup can need network/disk/time; service offerings are separate. Not a substitute for CI or review. Hooks execute selected code and may modify files; pinned revisions and inspected diffs matter.",
          "try": "20–30 minutes: follow https://pre-commit.com/ in a disposable Git repository, configure one reviewed hook at a fixed revision and run it manually. Compare a valid file with a deliberately invalid test copy and inspect changes. Install the Git hook only after the manual run behaves as expected.",
          "help": [
            "Run a selected YAML check before reviewing a configuration change.",
            "Apply the same pinned hook configuration to a small repository's contributors."
          ],
          "maintenance": "Not archived at review; repository pushed_at=2026-11-04T20:54:57Z. This is maintenance evidence, not a stable-release claim or executed test."
        },
        "zh": {
          "category": "Git 检查 · 配置中等门槛",
          "tagline": "让少量选定检查贴近提交流程。",
          "use": "运行配置的钩子并管理其环境。https://pre-commit.com/ 说明配置和手动执行方式。它负责编排，不会替项目决定政策。",
          "why": "当已有有用检查却容易忘记时可尝试。先加一项，团队理解目的后再逐步增加。",
          "fit": "MIT 框架，需要主要系统上兼容的 Python/Git。钩子运行时、缓存和首次配置可能消耗网络、磁盘与时间，服务产品另算。不替代 CI 或审阅；钩子执行所选代码且可能修改文件，应固定版本并检查差异。",
          "try": "用 20–30 分钟按 https://pre-commit.com/ 在一次性 Git 仓库配置一项已审阅、固定版本的钩子并手动执行，比较合法文件与故意无效的测试副本，检查修改。确认手动运行符合预期后再安装 Git 钩子。",
          "help": [
            "审阅配置改动前运行选定 YAML 检查。",
            "在小仓库中为协作者使用相同固定版本的钩子配置。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-04T20:54:57Z。这是维护证据，不代表稳定版发布或已执行测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-10",
    "checkedAt": "2026-11-10 10:13–10:16",
    "pick": {
      "en": "For a small first trial, choose the role you need: Actual Budget for sample records, Mealie for recipes, linkding for links, wallabag for article text, or Home Assistant for supported devices. Most server options involve maintenance; a demo or requirements review is a valid first session.",
      "zh": "按需求选一项小试：Actual Budget 试记录，Mealie 整理食谱，linkding 保存链接，wallabag 保存正文，Home Assistant 查看支持设备。多数服务端方案需要维护，首次只看演示或评估要求也合理。"
    },
    "note": {
      "en": "Reviewed five selected official READMEs and current repository metadata. All exceed 10,000 stars and do not repeat the previous thirteen editions. Stars are exact API snapshots, not a global ranking. No previous-day snapshot exists for these projects, so daily growth is unknown. Fit and scenarios are editorial judgments. No recommended software was installed or run; no savings or productivity gain was measured. English and Chinese are prewritten without visitor API or translation calls.",
      "zh": "核对五个官方 README 与当前仓库元数据，全部超过 1 万 stars，与此前十三期不重复。星标为 API 精确快照，并非全站排名；这些项目缺少前日快照，日增量未知。适用性与场景为编辑判断。本期未安装或运行推荐软件，未测量省钱或效率收益。中英文预先准备，不依赖访问者 API 或翻译调用。"
    },
    "projects": [
      {
        "name": "Actual Budget",
        "repo": "actualbudget/actual",
        "stars": 30128,
        "approx": false,
        "evidence": "https://api.github.com/repos/actualbudget/actual",
        "en": {
          "category": "Personal records · beginner locally, intermediate for sync",
          "tagline": "Keep a local-first household budget record with optional synchronization.",
          "use": "A personal finance application organized around envelope budgeting, with local-only desktop apps and server-based synchronization options. The README links account-management and migration guides.",
          "why": "Recommended as a way to evaluate whether a consistent record-keeping workflow suits you. Software organization does not determine a financial plan or guarantee savings.",
          "fit": "MIT free application with Windows, macOS and Linux desktop options. Sync/self-hosting adds server, backup and configuration work; managed hosting and optional providers cost separately. No GPU is needed. Not investment advice or a substitute for checking balances. Imports and category mappings need review, and local-first does not eliminate backup needs.",
          "try": "20–30 minutes: follow https://actualbudget.org/docs/getting-started/starting-fresh with a local test budget and five fabricated entries. Check categories and totals manually, close and reopen it, then read backup/export guidance before adding real records.",
          "help": [
            "Enter fictional transactions and compare two expense categories.",
            "Explore a fresh sample budget before considering migration of an existing record."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T00:05:24Z at review. Recent push activity is not a stable-release or compatibility test."
        },
        "zh": {
          "category": "个人记录 · 本地初级，同步中等门槛",
          "tagline": "本地优先保存家庭预算记录，可选同步。",
          "use": "围绕信封预算法的个人财务应用，提供仅本地桌面程序及服务端同步选项。README 链接账户管理与迁移指南。",
          "why": "推荐用于判断一致的记录流程是否适合自己。软件整理不决定财务计划，也不保证省钱。",
          "fit": "MIT 免费应用，提供 Windows、macOS、Linux 桌面方式。同步与自托管增加服务、备份和配置工作，托管与可选提供方另有费用。不需要 GPU；不是投资建议，也不能替代余额核对。导入与分类映射需复核，本地优先也仍需备份。",
          "try": "用 20–30 分钟按 https://actualbudget.org/docs/getting-started/starting-fresh 建立本地测试预算并录入五笔虚构记录，手工核对类别与总计，关闭重开。读完备份/导出指南再加入真实记录。",
          "help": [
            "录入虚构交易，比较两类支出记录。",
            "先探索新建测试预算，再考虑迁移现有记录。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T00:05:24Z。近期推送不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "Mealie",
        "repo": "mealie-recipes/mealie",
        "stars": 13863,
        "approx": false,
        "evidence": "https://api.github.com/repos/mealie-recipes/mealie",
        "en": {
          "category": "Recipes and meal planning · intermediate hosting",
          "tagline": "Put recipes, a meal plan and a shopping list in one web workspace.",
          "use": "A self-hosted recipe manager with manual entry and URL import, cookbooks, meal planning and shopping lists. Its API supports integration with other applications, and Docker deployment is documented.",
          "why": "Useful when recipes scattered across pages make planning awkward. Keeping a few repeatable recipes together can help assemble a list, without claiming dietary or nutrition benefits.",
          "fit": "AGPL-3.0 application accessed in a browser; needs a compatible server/container host, persistent storage and backups. Client browsers can be on major desktop/mobile platforms. Hosting, electricity and optional services are separate costs. Not a diet planner or proof of ingredient safety. Imports can miss quantities, and automatic lists require manual checks.",
          "try": "15–25 minutes: explore existing data in the demo linked at https://docs.mealie.io/ without adding private data. If you already have a test instance, add one invented recipe and inspect a two-meal list. Use the first session to assess deployment requirements rather than assuming installation fits within that time.",
          "help": [
            "Group three familiar recipes into a cookbook for later reference.",
            "Plan two meals and inspect ingredient quantities before using the shopping list."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T00:23:27Z at review. Recent push activity is not a stable-release or compatibility test."
        },
        "zh": {
          "category": "食谱与餐单 · 自托管中等门槛",
          "tagline": "在一个网页工作区整理食谱、餐单和购物清单。",
          "use": "自托管食谱管理器，支持手工录入、URL 导入、食谱集、餐单与购物清单。API 可与其他应用集成，官方说明提供 Docker 部署。",
          "why": "食谱散落多个网页、安排时难查找时值得尝试。集中少量常做食谱有助于汇总清单，不承诺饮食或营养收益。",
          "fit": "AGPL-3.0 网页应用，需要兼容服务器/容器主机、持久存储与备份，主要桌面及移动浏览器可作为客户端。托管、电力与可选服务另算。不是膳食方案，也不证明食材安全；导入可能遗漏数量，自动清单需人工检查。",
          "try": "用 15–25 分钟查看 https://docs.mealie.io/ 所链演示的已有数据，不加入私人信息。已有测试实例时可建一份虚构食谱、检查两餐清单。首次以评估部署要求为主，不默认能在此时长内装好。",
          "help": [
            "将三份熟悉食谱归入食谱集方便查找。",
            "安排两餐，使用购物清单前检查配料数量。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T00:23:27Z。近期推送不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "linkding",
        "repo": "sissbruecker/linkding",
        "stars": 11404,
        "approx": false,
        "evidence": "https://api.github.com/repos/sissbruecker/linkding",
        "en": {
          "category": "Bookmarks · intermediate hosting",
          "tagline": "Find saved links through tags, notes and a focused interface.",
          "use": "Self-hosted bookmark management with tags, bulk editing, Markdown notes, read-later status, browser extensions and HTML import/export. It can retrieve metadata and offers local or external website-archiving options.",
          "why": "Recommended when browser bookmarks lack the context needed to find a link again. A short note explaining why it was saved may be more valuable than a large unreviewed archive.",
          "fit": "MIT web application with Docker setup and browser clients on major platforms; server disk and backup administration are required. Managed hosting costs separately. Not a guarantee that a linked page remains accessible. Metadata retrieval and external archiving can contact other services; stored pages take additional space.",
          "try": "15–25 minutes: inspect the demo linked by https://linkding.link/ using only existing data. With a test instance, save three public links with distinct tags and notes, search for one, and export the small test set. Review archiving settings before using confidential URLs.",
          "help": [
            "Tag public documentation links by project and add a sentence about their relevance.",
            "Import a small test bookmark file, then check an exported copy before migrating more."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-10-26T04:13:35Z at review. Recent push activity is not a stable-release or compatibility test."
        },
        "zh": {
          "category": "书签管理 · 自托管中等门槛",
          "tagline": "通过标签、笔记与简洁界面找回保存链接。",
          "use": "自托管书签管理器，支持标签、批量编辑、Markdown 笔记、稍后读、浏览器扩展及 HTML 导入导出。可取得网页元数据，并提供本地或外部网页归档选项。",
          "why": "浏览器书签缺少找回链接所需上下文时值得尝试。简短记录为何保存，可能比大量未整理归档更有用。",
          "fit": "MIT 网页应用，支持 Docker 配置，主要平台可用浏览器访问。需要服务器磁盘和备份管理，托管另收费。不能保证链接永远可访问；元数据获取及外部归档可能联系其他服务，网页存档额外占用空间。",
          "try": "用 15–25 分钟查看 https://linkding.link/ 所链演示的已有数据。已有测试实例时保存三条公开链接，分别加标签和笔记，搜索一条并导出测试集。使用保密 URL 前先检查归档设置。",
          "help": [
            "按项目标记公开文档链接，并写一句关联说明。",
            "导入小型测试书签文件，检查导出副本后再迁移更多。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-10-26T04:13:35Z。近期推送不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "wallabag",
        "repo": "wallabag/wallabag",
        "stars": 13056,
        "approx": false,
        "evidence": "https://api.github.com/repos/wallabag/wallabag",
        "en": {
          "category": "Read later · intermediate hosting",
          "tagline": "Save extracted article content for a quieter reading view.",
          "use": "A web application that extracts page content for later reading, with browser-extension and mobile-app options linked by the project. It can be self-hosted or used through its separate hosted service.",
          "why": "Consider it when you save an article to read, rather than just save its address. Extraction can reduce page clutter, but should be checked against the source.",
          "fit": "MIT server application accessed through browsers and supported clients; self-hosting requires the documented web stack, database/storage and backups. Hosted accounts have separate terms and pricing. Not a universal page archiver: dynamic pages, access controls and complex layouts may not extract correctly. Saving an article does not grant redistribution rights.",
          "try": "15–25 minutes: read https://doc.wallabag.org installation requirements and compare hosting choices. If a test instance is already available, save one public article, check three headings and an image against the source, then reopen it. Avoid using a real personal reading library for the first trial.",
          "help": [
            "Save an openly accessible tutorial for a later focused reading session.",
            "Compare an extracted long article with the original headings and images before relying on it."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-09T22:07:28Z at review. Recent push activity is not a stable-release or compatibility test."
        },
        "zh": {
          "category": "稍后阅读 · 自托管中等门槛",
          "tagline": "保存提取后的文章正文，以较少干扰的视图阅读。",
          "use": "提取网页内容供稍后阅读的网页应用，项目链接浏览器扩展与移动应用。可自托管，也可选独立托管服务。",
          "why": "目的在于阅读文章、而非仅收藏地址时可考虑。正文提取有助于减少页面干扰，但仍需对照来源检查。",
          "fit": "MIT 服务端应用，通过浏览器及支持客户端访问。自托管需要文档规定的网页环境、数据库/存储及备份，托管账户另有条款和价格。不是通用网页归档器，动态页面、访问限制及复杂排版可能提取失败；保存不授予再分发权。",
          "try": "用 15–25 分钟阅读 https://doc.wallabag.org 部署要求并比较托管方式。已有测试实例时保存一篇公开文章，对照三个标题与一张图片，再重新打开。首次不要迁入真实个人阅读库。",
          "help": [
            "保存公开教程，留给后续专注阅读时段。",
            "依赖长文章提取内容前，核对原文标题与图片。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-09T22:07:28Z。近期推送不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "Home Assistant",
        "repo": "home-assistant/core",
        "stars": 92110,
        "approx": false,
        "evidence": "https://api.github.com/repos/home-assistant/core",
        "en": {
          "category": "Home automation · intermediate to advanced",
          "tagline": "Bring supported home devices and automations into a locally controlled platform.",
          "use": "A modular home-automation system with integrations, dashboards and automation documentation. The core repository recommends a Raspberry Pi or local server; actual device support depends on its integration and connection method.",
          "why": "Recommended only when supported devices and a reason to combine them already exist. A single overview can clarify device state; start with observation before automating physical actions.",
          "fit": "Apache-2.0 core; needs compatible hardware or a VM/appliance environment, storage, power and ongoing updates. Browser clients work across common platforms. Devices, radios, hosting and optional cloud services cost separately. Local control varies by integration; some require vendor clouds. Not suitable as an unverified safety-critical control system, and automations can act on real devices.",
          "try": "20–30 minutes: use the official demo at https://demo.home-assistant.io to inspect dashboards and states. Read https://www.home-assistant.io/getting-started/ and check compatibility for one device you actually own. Do not buy hardware or enable a real automation for this first evaluation.",
          "help": [
            "Inspect supported sensor states together instead of opening several vendor apps.",
            "Sketch a simple lighting routine, then verify each device's integration requirements before enabling it."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T01:25:47Z at review. Recent push activity is not a stable-release or compatibility test."
        },
        "zh": {
          "category": "家庭自动化 · 中高门槛",
          "tagline": "将支持的家居设备与自动化接入本地控制平台。",
          "use": "模块化家庭自动化系统，提供集成、仪表盘与自动化文档。核心仓库推荐树莓派或本地服务器，实际设备支持取决于集成及连接方式。",
          "why": "已有支持设备、且确需集中管理时再考虑。统一视图有助于了解设备状态，先观察，再让自动化触发实物动作。",
          "fit": "核心采用 Apache-2.0，需要兼容硬件或虚拟机/专用系统、存储、电力和持续更新，常见平台可浏览器访问。设备、无线适配器、托管及可选云服务另收费。本地控制因集成而异，有些依赖厂商云；未经验证不宜用于安全关键控制，自动化会影响真实设备。",
          "try": "用 20–30 分钟在 https://demo.home-assistant.io 查看仪表盘和状态，阅读 https://www.home-assistant.io/getting-started/ 并核对一个已有设备兼容性。首次评估不购买硬件、不启用真实自动化。",
          "help": [
            "集中查看支持传感器状态，减少切换厂商应用。",
            "先草拟简单照明流程，核实每个设备集成要求后再启用。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T01:25:47Z。近期推送不代表稳定版发布或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-11",
    "checkedAt": "2026-11-11 17:04–17:07",
    "pick": {
      "en": "Begin with Datasets for a tiny data-preparation exercise or Transformers for a clearly specified model task. llama.cpp targets local inference, vLLM targets serving, and ONNX Runtime targets exported-model execution. Pick one role; these are not five mandatory installations.",
      "zh": "先用 Datasets 做微型数据准备，或用 Transformers 尝试明确模型任务。llama.cpp 面向本地推理，vLLM 面向服务，ONNX Runtime 面向导出模型执行。按角色选一项，无需全部安装。"
    },
    "note": {
      "en": "Reviewed five official READMEs and current repository metadata. All exceed 10,000 stars and do not repeat the previous fourteen editions. Exact API star snapshots are not a global ranking; no previous-day snapshot exists for these projects, so daily growth is unknown. Fit and scenarios are editorial judgments. No models, datasets or recommended code were downloaded or executed, and no throughput or quality benchmark was run. Library licenses do not determine model or dataset licenses. English and Chinese are prewritten without visitor API or translation calls.",
      "zh": "核对五个官方 README 与当前仓库元数据，全部超过 1 万 stars，与此前十四期不重复。精确 API 星标快照并非全站排名，这些项目缺少前日快照，日增量未知。适用性与场景为编辑判断；本期未下载或执行模型、数据集及推荐代码，未做吞吐或质量测试。库许可不决定模型或数据许可。中英文预先准备，不依赖访问者 API 或翻译调用。"
    },
    "projects": [
      {
        "name": "Transformers",
        "repo": "huggingface/transformers",
        "stars": 168795,
        "approx": false,
        "evidence": "https://api.github.com/repos/huggingface/transformers",
        "en": {
          "category": "Model use and customization · intermediate Python",
          "tagline": "Load supported pretrained models through a common model-definition framework.",
          "use": "Provides model definitions and high-level pipelines for text, vision, audio and multimodal inference and training. Tokenizers and preprocessing connect raw inputs to each model's expected representation.",
          "why": "Useful when a task needs a known model and reproducible configuration. It exposes more modeling choices than a chat interface, but still requires selecting and evaluating an appropriate checkpoint.",
          "fit": "Apache-2.0 library; current README specifies Python 3.11+ and PyTorch 2.6+. Compatible environments exist on major desktop OSs, but accelerators and packages vary. Model downloads consume disk; RAM/VRAM depends on model and task. Model licenses, gated access and cloud compute are separate. Not a guarantee of factual answers or suitability; remote model code deserves explicit review.",
          "try": "20–30 minutes: follow https://huggingface.co/docs/transformers/pipeline_tutorial and first inspect a small model card, license and download size. If an environment is ready, try a small task on fabricated inputs and record model/revision/settings. Otherwise spend the session assessing requirements, without downloading a large checkpoint.",
          "help": [
            "Compare a small text classifier's outputs on ten fabricated sentences.",
            "Inspect a tokenizer's output before preparing inputs for a supported model."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-11T08:55:43Z at review. Recent activity is maintenance evidence, not a stable-release or compatibility test."
        },
        "zh": {
          "category": "模型使用与定制 · Python 中等门槛",
          "tagline": "通过统一模型定义框架加载支持的预训练模型。",
          "use": "提供文本、视觉、音频和多模态推理与训练的模型定义及高层 pipeline。分词与预处理将原始输入转成各模型需要的表示。",
          "why": "任务需要明确模型及可复现配置时值得尝试。相比聊天界面可控制更多模型细节，仍需选择并评估合适权重。",
          "fit": "库采用 Apache-2.0，当前 README 要求 Python 3.11+、PyTorch 2.6+。主要桌面系统存在兼容环境，加速器和包支持各异。模型下载占磁盘，内存/显存取决于任务；模型许可、受限访问及云资源另算。不能保证回答真实或适用，远程模型代码需明确审查。",
          "try": "用 20–30 分钟按 https://huggingface.co/docs/transformers/pipeline_tutorial 先查小模型卡、许可与下载体积。环境已就绪再用虚构输入尝试，记录模型/修订/配置；否则仅评估要求，不下载大权重。",
          "help": [
            "用十句虚构文本比较小型分类模型的输出。",
            "为支持模型准备输入前，先检查分词结果。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-11T08:55:43Z。近期活动为维护证据，不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "Datasets",
        "repo": "huggingface/datasets",
        "stars": 22125,
        "approx": false,
        "evidence": "https://api.github.com/repos/huggingface/datasets",
        "en": {
          "category": "Dataset preparation · intermediate Python",
          "tagline": "Load and transform examples with explicit, reusable preprocessing steps.",
          "use": "Loads public datasets or local files and supports map-based preprocessing, caching, Arrow-backed storage and streaming. Optional dependencies enable different media formats and framework integrations.",
          "why": "Recommended when dataset preparation needs to be repeatable rather than a sequence of manual edits. Inspecting features and a tiny subset first can expose schema assumptions.",
          "fit": "Apache-2.0 library for compatible Python environments on major OSs; CPU, disk/cache and network depend on input. Media extras add dependencies; no GPU is needed for a small text example. Dataset licenses are independent. Streaming still transfers data and does not make every operation available or free of memory limits. Cache reuse does not prove data quality or split validity.",
          "try": "15–25 minutes: follow https://huggingface.co/docs/datasets/ using five local fabricated JSONL records. Load them, inspect features, map one derived field and verify every result. Before trying a Hub dataset, read its card, license and split provenance; do not download a full large corpus for the first attempt.",
          "help": [
            "Load a local fabricated JSONL file and add a text-length column.",
            "Inspect a small public dataset subset and compare its documented split definitions before use."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T17:24:28Z at review. Recent activity is maintenance evidence, not a stable-release or compatibility test."
        },
        "zh": {
          "category": "数据集预处理 · Python 中等门槛",
          "tagline": "以明确、可复用步骤加载与转换样本。",
          "use": "加载公开数据集或本地文件，支持 map 预处理、缓存、Arrow 存储与流式读取。可选依赖支持不同媒体格式及框架集成。",
          "why": "预处理需要可重复、而非不断手动编辑时值得尝试。先看字段和极小子集，可以暴露结构假设。",
          "fit": "Apache-2.0 库，主要系统需兼容 Python。CPU、缓存磁盘和网络取决于输入，媒体额外包增加依赖，小文本不需要 GPU。数据许可独立；流式仍传输数据，也不代表支持全部操作或没有内存限制。缓存复用不证明质量或划分有效。",
          "try": "用 15–25 分钟按 https://huggingface.co/docs/datasets/ 加载五条本地虚构 JSONL，检查字段、映射派生列并逐条核对。尝试 Hub 数据前看卡片、许可及划分来源，首次不下载大型完整语料。",
          "help": [
            "加载虚构本地 JSONL 文件并增加文本长度列。",
            "检查小型公开数据子集，对照文档划分定义后再使用。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T17:24:28Z。近期活动为维护证据，不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "llama.cpp",
        "repo": "ggml-org/llama.cpp",
        "stars": 134033,
        "approx": false,
        "evidence": "https://api.github.com/repos/ggml-org/llama.cpp",
        "en": {
          "category": "Local model inference · intermediate setup",
          "tagline": "Run supported language models through a C/C++ inference stack.",
          "use": "Provides local inference tools, a compatible API server, quantized-model support and CPU/GPU backends. CPU and GPU execution can be combined, depending on build and supported model.",
          "why": "Consider it to understand local inference requirements and control an actual model file. It is a lower-level option than a packaged chat application; quantization trades memory and other behavior that must be evaluated.",
          "fit": "MIT engine with Windows, macOS and Linux build/binary options. Requires supported weights, disk, RAM and compatible backend libraries; GPU acceleration is optional, not universal. Model licenses are separate. No cloud API credits are included. Unsupported architectures or excessive context can fail or exhaust memory, and local output can still be wrong.",
          "try": "20–30 minutes: read the official README and build/backend guide, compare one small GGUF model's size with available memory, and inspect its license. If already installed with suitable weights, run a short prompt locally and record settings. Otherwise stop at a resource plan; this report did not run a model.",
          "help": [
            "Compare a small quantized model's responses on a fixed set of harmless prompts.",
            "Explore a local API server as the backend for an existing test UI."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-11T08:55:56Z at review. Recent activity is maintenance evidence, not a stable-release or compatibility test."
        },
        "zh": {
          "category": "本地模型推理 · 配置中等门槛",
          "tagline": "通过 C/C++ 推理栈运行支持的语言模型。",
          "use": "提供本地推理工具、兼容 API 服务、量化模型支持及 CPU/GPU 后端。根据构建与模型，可结合 CPU 与 GPU 执行。",
          "why": "希望了解本地推理要求、直接控制模型文件时可考虑。比打包聊天应用更底层，量化改变内存占用及其他行为，需要评估。",
          "fit": "MIT 引擎，提供 Windows、macOS、Linux 构建/二进制方式。需要支持权重、磁盘、内存和兼容后端库；GPU 可选且非通用，模型许可另算，不附云 API 额度。不支持架构或过长上下文可能失败、耗尽内存，本地输出也会错误。",
          "try": "用 20–30 分钟阅读官方 README 与构建/后端指南，将一个小型 GGUF 体积与可用内存对照并查许可。已有合适环境与权重再运行短提示、记录设置，否则只完成资源计划。本期未运行模型。",
          "help": [
            "对固定无敏感提示比较小型量化模型响应。",
            "将本地 API 服务作为已有测试界面的后端。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-11T08:55:56Z。近期活动为维护证据，不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "vLLM",
        "repo": "vllm-project/vllm",
        "stars": 96716,
        "approx": false,
        "evidence": "https://api.github.com/repos/vllm-project/vllm",
        "en": {
          "category": "Model serving · advanced deployment",
          "tagline": "Serve supported models with request scheduling and memory-management features.",
          "use": "An inference and serving engine with continuous batching, PagedAttention, caching, quantization options and compatible API endpoints. Supported backends and model architectures vary, with plugins for some hardware.",
          "why": "Recommended when serving several requests is an actual requirement. It offers scheduling infrastructure; any throughput advantage must be measured with the intended model, hardware and workload.",
          "fit": "Apache-2.0 software; choose a documented OS/backend/hardware combination rather than assuming a generic desktop install works. Model weights, driver stack, RAM/VRAM and compilation caches can be substantial. GPU/cloud costs and model terms are separate. Not the simplest first local-chat option. Batching can change latency, and unsupported kernels/models can block setup.",
          "try": "20–30 minutes: review https://docs.vllm.ai/en/latest/getting_started/ and supported models. Write down model, backend, available memory and a tiny request budget. If a ready test deployment exists, inspect its configuration; otherwise do not provision paid compute merely to finish the exercise. No serving benchmark was executed here.",
          "help": [
            "Plan a controlled comparison of single-request latency and concurrent-request throughput.",
            "Expose an already validated model behind a test client while observing resource use."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-11T08:52:54Z at review. Recent activity is maintenance evidence, not a stable-release or compatibility test."
        },
        "zh": {
          "category": "模型服务 · 高部署门槛",
          "tagline": "利用请求调度与内存管理特性提供支持模型服务。",
          "use": "推理与服务引擎，提供连续批处理、PagedAttention、缓存、量化选项及兼容 API。后端与架构支持各异，部分硬件依赖插件。",
          "why": "确有多请求服务需求时推荐评估。它提供调度设施，吞吐优势仍需在目标模型、硬件和负载下实测。",
          "fit": "Apache-2.0 软件，应选择文档支持的系统/后端/硬件组合，不能假设通用桌面直接可装。权重、驱动、内存/显存和编译缓存可能很大，GPU/云费用与模型条款另算。不是首次本地聊天最简单选择；批处理会影响延迟，不兼容内核或模型可阻断配置。",
          "try": "用 20–30 分钟查看 https://docs.vllm.ai/en/latest/getting_started/ 及模型列表，记录模型、后端、可用内存和小请求预算。已有测试服务再查配置，否则不为完成练习而开付费资源。本期未做服务性能测试。",
          "help": [
            "计划受控比较单请求延迟与并发吞吐。",
            "将已验证模型接入测试客户端，同时观察资源。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-11T08:52:54Z。近期活动为维护证据，不代表稳定版发布或兼容性测试。"
        }
      },
      {
        "name": "ONNX Runtime",
        "repo": "microsoft/onnxruntime",
        "stars": 22281,
        "approx": false,
        "evidence": "https://api.github.com/repos/microsoft/onnxruntime",
        "en": {
          "category": "Model deployment runtime · intermediate to advanced",
          "tagline": "Execute a supported exported model through a cross-platform runtime.",
          "use": "Runs machine-learning models with graph optimizations and execution providers for different hardware. The repository covers inference and training; this recommendation focuses on inference of an already exported model.",
          "why": "Useful when deployment should be decoupled from a training framework. Conversion and execution are separate stages: verify numerical agreement before assessing speed.",
          "fit": "MIT runtime with platform-specific packages and providers, including major desktop environments. Needs a compatible model/opset, CPU or supported accelerator and provider dependencies. Optional GPU drivers and cloud resources cost separately. Not every operation exports or runs on every provider. README notes possible telemetry; review privacy settings. No speedup is guaranteed.",
          "try": "20–30 minutes: follow https://onnxruntime.ai/docs/ and choose a tiny official inference example. Inspect model inputs, shapes, opset and provider requirements first. In an existing environment compare a few outputs against reference results; otherwise record conversion/installation requirements before trying a large model.",
          "help": [
            "Run a small public ONNX sample and inspect input/output names and shapes.",
            "Compare a converted model's outputs against its original framework on the same test inputs."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-11T08:54:13Z at review. Recent activity is maintenance evidence, not a stable-release or compatibility test."
        },
        "zh": {
          "category": "模型部署运行时 · 中高门槛",
          "tagline": "以跨平台运行时执行支持的导出模型。",
          "use": "使用图优化及不同硬件执行提供程序运行机器学习模型。仓库涵盖推理与训练，本推荐聚焦已有导出模型的推理。",
          "why": "希望部署与训练框架解耦时有用。转换和执行是不同步骤，应先验证数值一致性，再评估速度。",
          "fit": "MIT 运行时，按平台与提供程序选包，包含主要桌面环境。需要兼容模型/opset、CPU 或支持加速器与对应依赖；GPU 驱动、云资源另算。不是所有操作都能导出或在所有后端运行。README 提及可能的遥测，应检查隐私设置；不保证提速。",
          "try": "用 20–30 分钟按 https://onnxruntime.ai/docs/ 选择微型官方推理示例，先检查输入、形状、opset 与后端要求。环境已就绪再对比少量参考输出，否则先记录转换/安装要求，不直接尝试大模型。",
          "help": [
            "运行小型公开 ONNX 样例，检查输入输出名称和形状。",
            "同一测试输入下，将转换模型输出与原框架比较。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-11T08:54:13Z。近期活动为维护证据，不代表稳定版发布或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-12",
    "checkedAt": "2026-11-12 12:32–12:36",
    "pick": {
      "en": "Choose VitePress for a built static documentation project, docsify for browser-rendered Markdown, or Sphinx for technical cross-references. BookStack and Outline fit browser-editing teams but require server administration. Outline has BSL restrictions; Sphinx is today's explicit star-threshold exception.",
      "zh": "构建式静态文档选 VitePress，浏览器渲染 Markdown 选 docsify，技术交叉引用考虑 Sphinx。BookStack 与 Outline 面向浏览器编辑团队，但需服务管理。Outline 有 BSL 限制，Sphinx 是本期明确星标例外。"
    },
    "note": {
      "en": "Reviewed official READMEs and repository metadata for five final selections, plus Outline's LICENSE. Four exceed 10,000 stars; Sphinx is the explained exception. No repeats among the previous fifteen editions. Counts are exact API snapshots; no previous-day snapshot means daily growth is unknown. Fit and scenarios are editorial judgments. No recommended code was installed or executed. Candidate Material for MkDocs announces end of life on May 5, 2027 and is not presented as a fresh starting point here. English and Chinese are prewritten without visitor API or translation calls.",
      "zh": "核对五个最终项目的官方 README、仓库元数据及 Outline LICENSE。四个超过 1 万 stars，Sphinx 为已解释例外，与此前十五期不重复。数字为精确 API 快照，缺少前日快照，日增量未知。适用性与场景为编辑判断，本期未安装或执行推荐代码。候选 Material for MkDocs 公告于 2027 年 5 月 5 日结束维护，本期不作为新项目起点。中英文预先准备，无需访问者 API 或翻译调用。"
    },
    "projects": [
      {
        "name": "VitePress",
        "repo": "vuejs/vitepress",
        "stars": 18488,
        "approx": false,
        "evidence": "https://api.github.com/repos/vuejs/vitepress",
        "en": {
          "category": "Static documentation · intermediate Node.js",
          "tagline": "Build a documentation website from text sources with a Vue-based toolchain.",
          "use": "A static site generator powered by Vue and Vite. It builds deployable site assets; content and configuration stay in a project rather than a running collaborative editor.",
          "why": "Recommended when documentation should be reviewed with source changes and published as static files. It fits an existing Node.js workflow better than a nontechnical team editing pages directly.",
          "fit": "MIT software; requires a compatible Node.js/package-manager environment on Windows, macOS or Linux and browser testing. Hosting is separate; no database or GPU is needed for a small static site. Dependencies and custom components require maintenance. Not a ready-made permission-controlled team wiki, and generated pages still need layout/link review.",
          "try": "20–30 minutes: follow https://vitepress.dev/guide/getting-started in a disposable project. Add two Markdown pages and a navigation link, preview locally, build the site and check links in the output. Do not publish until the content and base path are checked.",
          "help": [
            "Publish a small installation guide beside a code repository.",
            "Organize a project walkthrough into linked topic pages."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T13:33:47Z at review. Push activity is not a release or compatibility test."
        },
        "zh": {
          "category": "静态文档 · Node.js 中等门槛",
          "tagline": "用基于 Vue 的工具链从文本源码建立文档站。",
          "use": "基于 Vue 与 Vite 的静态站点生成器，构建可部署资源；内容和配置保存在项目中，而非持续运行的协作编辑器。",
          "why": "文档需要随源码审阅、以静态文件发布时值得尝试。更适合已有 Node.js 工作流，而非非技术团队直接编辑页面。",
          "fit": "MIT 软件，需要 Windows、macOS、Linux 上兼容的 Node.js/包管理环境及浏览器检查，托管另算。小静态站无需数据库或 GPU，依赖与自定义组件需维护。不是现成的权限团队 Wiki，生成页面仍需检查版式和链接。",
          "try": "用 20–30 分钟按 https://vitepress.dev/guide/getting-started 建立测试项目，加两页 Markdown 和导航，本地预览、构建并检查输出链接。内容与基础路径确认后再发布。",
          "help": [
            "在代码仓库旁发布小型安装指南。",
            "将项目操作说明整理成互相链接的主题页。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T13:33:47Z。推送不代表发布或兼容性测试。"
        }
      },
      {
        "name": "docsify",
        "repo": "docsifyjs/docsify",
        "stars": 31583,
        "approx": false,
        "evidence": "https://api.github.com/repos/docsifyjs/docsify",
        "en": {
          "category": "Browser-rendered documentation · beginner to intermediate",
          "tagline": "Serve Markdown as a documentation site without a static-page build step.",
          "use": "Uses browser-side rendering to turn Markdown files into a website, with themes and optional search/plugins. Unlike a static HTML generator, it relies on JavaScript while readers navigate the content.",
          "why": "Useful for a small documentation collection where avoiding a build pipeline matters. The tradeoff is runtime rendering and responsibility for scripts and plugins.",
          "fit": "MIT project; needs a static web server and a JavaScript-capable browser. CLI setup may use Node.js, while hosting and CDN services have separate terms. No database/GPU required. Not ideal when JavaScript-free reading or prebuilt page HTML is essential. Pin or host dependencies deliberately; plugins and remote assets affect reliability.",
          "try": "15–25 minutes: follow https://docsify.js.org/#/quickstart with harmless sample pages on a local static server. Add a second page and sidebar link, test navigation, then inspect what scripts are loaded. Verify the eventual hosting path before sharing.",
          "help": [
            "Turn a few public Markdown instructions into a browsable manual.",
            "Try a searchable FAQ prototype before selecting a larger publishing system."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-10T06:32:13Z at review. Push activity is not a release or compatibility test."
        },
        "zh": {
          "category": "浏览器渲染文档 · 初中级门槛",
          "tagline": "无需静态页面构建步骤，将 Markdown 提供为文档站。",
          "use": "浏览器端渲染 Markdown，提供主题及可选搜索/插件。与静态 HTML 生成器不同，读者浏览时依赖 JavaScript。",
          "why": "小型文档集合希望避免构建流水线时适用，代价是运行时渲染，以及对脚本与插件的管理。",
          "fit": "MIT 项目，需要静态网页服务器和支持 JavaScript 的浏览器。CLI 配置可能用 Node.js，托管/CDN 另有条款，无需数据库或 GPU。需要无 JavaScript 阅读或预构建 HTML 时不理想，应明确固定或自托管依赖，插件及远程资源影响可靠性。",
          "try": "用 15–25 分钟按 https://docsify.js.org/#/quickstart 在本地静态服务器使用无敏感样页，加第二页与侧栏链接，测试导航并检查加载脚本。分享前验证目标托管路径。",
          "help": [
            "将几份公开 Markdown 操作说明整理成可浏览手册。",
            "选择更大系统前试做可搜索 FAQ 原型。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-10T06:32:13Z。推送不代表发布或兼容性测试。"
        }
      },
      {
        "name": "BookStack",
        "repo": "BookStackApp/BookStack",
        "stars": 19140,
        "approx": false,
        "evidence": "https://api.github.com/repos/BookStackApp/BookStack",
        "en": {
          "category": "Editable knowledge base · intermediate hosting",
          "tagline": "Give contributors a structured place to write and organize documentation.",
          "use": "A documentation platform designed for simple, word-processor-like content creation. Its README links a demo, administrator installation guidance and documentation; current development links point to Codeberg.",
          "why": "Recommended when contributors should edit through a browser rather than Git. An opinionated structure can reduce setup decisions, but should match the way a team retrieves information.",
          "fit": "MIT application; needs the documented server/database stack, persistent storage and backups, accessed through common browsers. Hosting and administration cost separately; no GPU required. Not a general-purpose extensible application builder. Access settings, updates and restore procedures remain operator responsibilities. GitHub activity alone does not describe all upstream work.",
          "try": "15–25 minutes: visit the demo linked by https://www.bookstackapp.com/docs and inspect existing sample organization. In your own test instance, create a harmless procedure page and retrieve it again. Read installation/backup requirements before deciding to migrate real documents.",
          "help": [
            "Organize a small onboarding guide and recurring procedure pages.",
            "Evaluate whether nontechnical contributors can update a sample instruction without source control."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-12T04:31:10Z at review. Push activity is not a release or compatibility test."
        },
        "zh": {
          "category": "可编辑知识库 · 托管中等门槛",
          "tagline": "给协作者结构化的文档编写与整理空间。",
          "use": "文档平台，设计为类似基础文字处理器的内容编辑体验。README 链接演示、管理员部署和文档，当前开发链接指向 Codeberg。",
          "why": "协作者希望通过浏览器编辑、而非 Git 提交时可考虑。固定结构减少配置决策，但应符合团队找资料的方式。",
          "fit": "MIT 应用，需要文档指定的服务器/数据库、持久存储与备份，通过常见浏览器访问，托管和管理另算，无需 GPU。不是通用可扩展应用构建器，权限、更新和恢复仍需运营方负责。GitHub 活动不代表全部上游工作。",
          "try": "用 15–25 分钟查看 https://www.bookstackapp.com/docs 所链演示的现有组织方式。在自己的测试实例建立无敏感操作页并找回，迁移真实文档前阅读部署与备份要求。",
          "help": [
            "整理小型入职指南和常用操作页面。",
            "评估非技术协作者能否不使用源码管理就更新示例说明。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-12T04:31:10Z。推送不代表发布或兼容性测试。"
        }
      },
      {
        "name": "Outline",
        "repo": "outline/outline",
        "stars": 41239,
        "approx": false,
        "evidence": "https://api.github.com/repos/outline/outline",
        "en": {
          "category": "Collaborative team knowledge · intermediate hosting",
          "tagline": "Evaluate a browser-based knowledge workspace with an explicit hosting and license decision.",
          "use": "A React/Node.js collaborative knowledge base, available through the vendor's hosted service or a self-hosted production configuration documented by the project.",
          "why": "Recommended when a team wants shared browser editing and an organized knowledge destination. Compare the actual editing workflow and administration burden before moving existing notes.",
          "fit": "Current source is BSL 1.1, not OSI open source; the fetched license restricts commercial Document Service offerings for third parties. Review the exact version's LICENSE for your use. Hosted plans cost separately; self-hosting needs documented services, identity configuration, storage, backups and updates. Browser clients work across common platforms. Not a zero-maintenance notes folder.",
          "try": "20–30 minutes: read https://docs.getoutline.com/s/guide and https://docs.getoutline.com/s/hosting/ , compare hosted/self-hosted requirements and the repository LICENSE. If an authorized test workspace exists, draft one harmless page and check retrieval. Do not create a paid account or migrate documents just to complete this evaluation.",
          "help": [
            "Draft a shared project handover using fabricated information.",
            "Evaluate how a small team would find and update one recurring procedure."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-12T04:32:31Z at review. Push activity is not a release or compatibility test."
        },
        "zh": {
          "category": "协作团队知识库 · 托管中等门槛",
          "tagline": "在明确托管与许可选择后评估浏览器知识工作区。",
          "use": "基于 React/Node.js 的协作知识库，可用厂商托管服务，也可按项目生产部署文档自托管。",
          "why": "团队需要共享浏览器编辑与集中知识入口时可考虑。迁移笔记前，应比较真实编辑流程及管理成本。",
          "fit": "当前源码采用 BSL 1.1，并非 OSI 开源；已读许可限制向第三方提供商业 Document Service。应对照所用版本 LICENSE 核查用途。托管套餐另收费，自托管需要文档指定服务、身份配置、存储、备份与更新，常见平台浏览器可访问。不是零维护笔记文件夹。",
          "try": "用 20–30 分钟阅读 https://docs.getoutline.com/s/guide 与 https://docs.getoutline.com/s/hosting/ ，比较托管/自托管要求及仓库 LICENSE。已有授权测试空间再建无敏感页并测试查找，不为完成评估开付费账户或迁移资料。",
          "help": [
            "用虚构信息起草共享项目交接页。",
            "评估小团队如何找到并更新一项常用流程。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-12T04:32:31Z。推送不代表发布或兼容性测试。"
        }
      },
      {
        "name": "Sphinx",
        "repo": "sphinx-doc/sphinx",
        "stars": 8091,
        "approx": false,
        "evidence": "https://api.github.com/repos/sphinx-doc/sphinx",
        "en": {
          "category": "Technical reference · intermediate; below-star-threshold exception",
          "tagline": "Generate linked technical documentation and multiple output formats.",
          "use": "Uses reStructuredText, semantic cross-references, document trees, indices and extensions for API documentation. Its builders support HTML and formats including EPUB and PDF through appropriate tooling.",
          "why": "Included despite fewer than 10,000 stars because cross-references, API-oriented extensions and multi-format output make it a distinct technical-documentation option. It remains recently active; this is an explicit exception rather than a lowered general threshold.",
          "fit": "BSD-2-Clause according to README; Python/pip and compatible dependencies on major desktop OSs are needed. PDF may need a separate TeX toolchain and fonts; extensions add requirements. Hosting and build resources cost separately. Not a visual team editor. Broken references and extension/version conflicts need review; do not assume a PDF build works out of the box.",
          "try": "20–30 minutes: follow https://www.sphinx-doc.org/ to create two tiny reStructuredText pages, a contents tree and one cross-reference. Build HTML and inspect warnings and links. Treat PDF tooling as a later decision rather than installing a large toolchain for the first test.",
          "help": [
            "Link a function reference to an explanatory tutorial without manually duplicating the URL.",
            "Build a small reference manual as HTML and assess another output format's dependencies."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-09T01:54:44Z at review. Push activity is not a release or compatibility test."
        },
        "zh": {
          "category": "技术参考文档 · 中等门槛，星标例外",
          "tagline": "生成相互链接的技术文档及多种输出格式。",
          "use": "使用 reStructuredText、语义交叉引用、文档树、索引及 API 文档扩展。构建器支持 HTML，也可配合相应工具输出 EPUB、PDF 等。",
          "why": "虽少于 1 万 stars，仍因交叉引用、API 扩展与多格式输出的独特技术文档场景纳入，近期仍有活动。这是明确例外，不降低一般门槛。",
          "fit": "README 标明 BSD-2-Clause，需要主要系统上兼容 Python/pip 与依赖。PDF 可能另需 TeX 工具链和字体，扩展增加要求，托管和构建资源另算。不是团队图形编辑器；坏引用、扩展与版本冲突需处理，不默认 PDF 开箱即用。",
          "try": "用 20–30 分钟按 https://www.sphinx-doc.org/ 建立两页微型 reStructuredText、目录树和一个交叉引用，构建 HTML，检查警告与链接。PDF 环境留到后续决策，首次不安装大型工具链。",
          "help": [
            "将函数参考链接到解释教程，避免手工复制 URL。",
            "构建小型 HTML 参考手册，并评估另一输出格式的依赖。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-09T01:54:44Z。推送不代表发布或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-13",
    "checkedAt": "2026-11-13 15:40–15:43",
    "pick": {
      "en": "Choose NumPy for numerical arrays, SymPy for symbolic expressions, marimo for dependent notebook calculations, Manim for animated explanation, or Quarto for a narrative report. Start with one small example rather than installing all five. Quarto is today's explicit star-threshold exception.",
      "zh": "数值数组选 NumPy，符号表达式选 SymPy，依赖计算笔记选 marimo，动画讲解选 Manim，文字报告选 Quarto。从一个小示例开始，无需全部安装。Quarto 是本期明确星标例外。"
    },
    "note": {
      "en": "Reviewed five final official READMEs and repository metadata. Four exceed 10,000 stars; Quarto is the explained exception. No repeats among the previous sixteen editions. Stars are exact API snapshots; without a previous-day snapshot for these projects, daily growth is unknown. Scenarios and fit are editorial judgments. No recommended code was installed or run, and no performance or educational benefit was measured. English and Chinese are prewritten without visitor GitHub or translation API calls.",
      "zh": "核对五个最终项目官方 README 与仓库元数据。四个超过 1 万 stars，Quarto 为已解释例外，与此前十六期不重复。数字为精确 API 快照，缺少这些项目前日快照，日增量未知。场景与适用性为编辑判断。本期未安装或运行推荐代码，未测量性能或教学收益。中英文预先准备，不需要访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "marimo",
        "repo": "marimo-team/marimo",
        "stars": 23555,
        "approx": false,
        "evidence": "https://api.github.com/repos/marimo-team/marimo",
        "en": {
          "category": "Reactive notebooks · intermediate Python",
          "tagline": "Keep dependent calculations connected to the inputs they use.",
          "use": "Reactive Python notebooks stored as .py files: changing a cell or UI value reruns dependent cells, or marks them stale in a lazy configuration. Notebooks can also run as scripts or apps.",
          "why": "Recommended when manual cell reruns make it hard to track which results match current inputs. Dependency tracking helps manage execution order but does not establish that the analysis itself is correct.",
          "fit": "Apache-2.0 software for compatible Python environments on Windows, macOS and Linux, with a browser editor. Needs RAM/CPU for your code; no GPU for a tiny example. Optional AI APIs and hosting have separate costs. Existing Jupyter workflows may need adaptation. Automatic reruns can repeat expensive or external side effects; configure lazy behavior where appropriate.",
          "try": "20–30 minutes: follow https://docs.marimo.io/ and the intro tutorial. Build three tiny cells: one input, one calculation and one output. Change the input and observe dependencies, then inspect the saved Python file. Use only local, harmless calculations in the first trial.",
          "help": [
            "Use a slider to vary a harmless parameter and inspect dependent outputs.",
            "Review a notebook's .py diff alongside a change in a calculation."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-13T06:58:04Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "响应式笔记 · Python 中等门槛",
          "tagline": "让依赖计算随实际输入保持关联。",
          "use": "保存为 .py 的响应式 Python 笔记：改动单元格或界面值会重跑依赖单元格，惰性配置则标记过期，也可作为脚本或应用运行。",
          "why": "手工重跑单元格导致结果与输入难对应时值得尝试。依赖跟踪帮助管理执行顺序，不证明分析本身正确。",
          "fit": "Apache-2.0 软件，需要 Windows、macOS、Linux 上兼容 Python 及浏览器编辑器。CPU/内存取决于代码，小示例无需 GPU；可选 AI API 与托管另收费。已有 Jupyter 工作流可能需调整，自动重跑可能重复昂贵计算或外部副作用，应适时用惰性配置。",
          "try": "用 20–30 分钟按 https://docs.marimo.io/ 入门教程建立输入、计算、输出三个小单元格，改输入观察依赖，再查看保存的 Python 文件。首次仅用无害本地计算。",
          "help": [
            "用滑块改变无敏感参数，观察依赖输出。",
            "修改计算时，连同笔记 .py 差异一起审阅。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-13T06:58:04Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "NumPy",
        "repo": "numpy/numpy",
        "stars": 33353,
        "approx": false,
        "evidence": "https://api.github.com/repos/numpy/numpy",
        "en": {
          "category": "Numerical arrays · beginner to intermediate Python",
          "tagline": "Represent numerical data as arrays and calculate across dimensions.",
          "use": "Provides N-dimensional arrays, broadcasting, linear algebra, Fourier transforms and random-number capabilities. It underpins many scientific Python workflows but is useful directly for small, explicit calculations.",
          "why": "Recommended for learning shapes, axes and vectorized operations before adding a larger data or modeling framework. Correct dimensions and data types matter more than shorter syntax.",
          "fit": "Free scientific Python package; check the repository license and bundled dependency notices. Compatible wheels exist for major OSs and supported Python versions. CPU/RAM and temporary array storage grow with data; standard use does not require a GPU. Not symbolic algebra or a spreadsheet UI. Broadcasting can silently express the wrong calculation if shapes are misunderstood; floating-point values are approximate.",
          "try": "15–25 minutes: follow https://numpy.org/doc/ with a 2-by-3 array. Print its shape and dtype, calculate row and column sums and compare each with manual totals. Try one deliberate shape mismatch and read the error before using larger data.",
          "help": [
            "Compute column summaries for a small fabricated measurements matrix.",
            "Compare a matrix operation with a hand-worked two-by-two example."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-13T04:17:37Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "数值数组 · Python 初中级门槛",
          "tagline": "用数组表示数值数据并按维度计算。",
          "use": "提供多维数组、广播、线性代数、傅里叶变换和随机数能力，是许多科学 Python 工作流基础，也可直接用于小型明确计算。",
          "why": "增加更大数据或建模框架前，推荐先理解形状、轴和向量化。正确维度与类型比代码更短重要。",
          "fit": "免费科学 Python 包，需查看仓库许可及捆绑依赖声明。主要系统和支持 Python 版本提供兼容 wheel，CPU/内存及临时数组存储随数据增长，标准使用无需 GPU。不是符号代数或表格界面；误解形状时广播可能算出错误含义，浮点数是近似值。",
          "try": "用 15–25 分钟按 https://numpy.org/doc/ 创建 2×3 数组，打印形状和类型，分别求行列和并手工对照。故意制造一次形状不匹配，读懂错误后再处理大数据。",
          "help": [
            "对虚构测量矩阵计算各列汇总。",
            "将矩阵操作与手算二阶示例比较。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-13T04:17:37Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "SymPy",
        "repo": "sympy/sympy",
        "stars": 15084,
        "approx": false,
        "evidence": "https://api.github.com/repos/sympy/sympy",
        "en": {
          "category": "Symbolic mathematics · intermediate",
          "tagline": "Work with expressions as symbols before substituting numbers.",
          "use": "A Python symbolic-mathematics library. The README demonstrates exact symbolic expressions and series expansion; its documentation covers the supported algebraic operations and assumptions.",
          "why": "Useful for checking a small derivation or obtaining an expression that remains parameterized. Symbolic output should be interpreted with its domain and assumptions rather than treated as an unrestricted identity.",
          "fit": "README identifies the New BSD license, with exceptions noted per file. Runs in compatible Python on major desktop OSs, without a GPU for small algebra. Large expressions can consume substantial time/RAM. Not a proof of every modeling assumption; branch choices, domains and simplification conventions matter. Numerical approximation and symbolic equality are different tasks.",
          "try": "15–25 minutes: follow https://docs.sympy.org/ using one symbol and the README's series example. Check the first few terms manually, substitute a value away from singularities, and inspect how assumptions change a simple expression. Keep the problem small rather than sending a long expression to an unrestricted simplifier.",
          "help": [
            "Compare a short series expansion with a manually derived term.",
            "Substitute sample values into a symbolic expression to check a derivation's implementation."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-13T00:35:58Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "符号数学 · 中等门槛",
          "tagline": "代入数值前先以符号表达式运算。",
          "use": "Python 符号数学库，README 演示精确符号表达式和级数展开，支持的代数操作与假设见官方文档。",
          "why": "适合核对小段推导或保留参数表达式。应结合定义域与假设解释输出，不能当作无限制恒等式。",
          "fit": "README 标明 New BSD 许可，个别文件例外另看。主要桌面系统兼容 Python 可用，小代数无需 GPU，大表达式可能耗费大量时间和内存。不证明全部建模假设，分支、定义域和化简约定都重要；数值近似与符号相等不同。",
          "try": "用 15–25 分钟按 https://docs.sympy.org/ 用一个符号重现 README 级数示例，手算前几项，避开奇点代入数值，并查看假设如何改变简单表达式。保持问题小，不直接无限制化简长表达式。",
          "help": [
            "将简短级数展开与手工推导项比较。",
            "代入样本值，检查推导在程序中的实现。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-13T00:35:58Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "Manim Community",
        "repo": "manimCommunity/manim",
        "stars": 42459,
        "approx": false,
        "evidence": "https://api.github.com/repos/manimCommunity/manim",
        "en": {
          "category": "Explanatory animation · intermediate Python",
          "tagline": "Describe mathematical animations as explicit scenes and transformations.",
          "use": "A programmatic animation engine for explanatory math videos. The community edition supplies scenes, geometric objects and transformations, with low-quality preview options and notebook integration.",
          "why": "Recommended when a change over time communicates more than a static picture. It lets you control the sequence precisely, but good teaching still needs a clear explanation and correct labels.",
          "fit": "MIT community edition; follow its own OS-specific instructions for Windows, macOS or Linux. Python, rendering dependencies and disk for video are required; formula rendering may add TeX/font needs. Render time grows with scene complexity. Not interchangeable with 3b1b/manim examples. More animation does not establish mathematical correctness.",
          "try": "20–30 minutes after setup: follow https://docs.manim.community/ and render the README's SquareToCircle at low quality. Change one color or timing and compare outputs. If dependencies are not ready, use the officially linked trial environment or spend the session assessing requirements rather than installing a large toolchain.",
          "help": [
            "Animate a square changing into a circle while identifying the transformation.",
            "Show a vector or geometric construction in a few deliberate steps."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-12T13:43:17Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "解释性动画 · Python 中等门槛",
          "tagline": "用明确场景与变换描述数学动画。",
          "use": "面向数学讲解的视频动画引擎，社区版提供场景、几何对象和变换，支持低质量预览及笔记集成。",
          "why": "时间变化比静态图片更能解释问题时可试。可精确控制顺序，教学仍需清楚解说与正确标注。",
          "fit": "MIT 社区版，需遵循自身 Windows、macOS、Linux 部署指引。需要 Python、渲染依赖及视频磁盘，公式可能另需 TeX/字体，耗时随场景增长。不能混用 3b1b/manim 示例；动画更多不证明数学正确。",
          "try": "环境就绪后用 20–30 分钟按 https://docs.manim.community/ 低质量渲染 README 的 SquareToCircle，改一个颜色或时长再比较。依赖未就绪时可选官方所链试用环境或仅评估要求，不急装大型工具链。",
          "help": [
            "动画展示方形变成圆形，并说明变换。",
            "用少量明确步骤展示向量或几何构造。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-12T13:43:17Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "Quarto",
        "repo": "quarto-dev/quarto-cli",
        "stars": 6177,
        "approx": false,
        "evidence": "https://api.github.com/repos/quarto-dev/quarto-cli",
        "en": {
          "category": "Technical publishing · intermediate; star-threshold exception",
          "tagline": "Publish explanatory text with code outputs in a document project.",
          "use": "A Pandoc-based technical publishing system with Markdown authoring, code execution via supported engines, cross-references and project-level websites/books. It integrates with Jupyter, Knitr and other authoring tools.",
          "why": "Included below 10,000 stars because combining narrative, computation and multi-document publishing is a concrete use case distinct from a generic site theme. It is recently active; this is an explicit exception.",
          "fit": "README states MIT licensing for Quarto; dependencies and content have separate terms. CLI installers support Windows, macOS and Linux; Python/R/Julia engines are separate when used. PDF can need a TeX toolchain, fonts and extra disk. Not a guarantee of computational reproducibility: record environments and data. Executing documents runs embedded code.",
          "try": "20–30 minutes: follow https://quarto.org/docs/get-started/ and render a tiny Markdown document to HTML with headings and one cross-reference. Add a harmless code block only if its engine already exists. Check the output and execution settings; PDF dependencies can wait until a later trial.",
          "help": [
            "Prepare a small report that keeps a chart's code near its explanation.",
            "Render linked chapters with shared project settings instead of duplicating options."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-12T17:22:41Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "技术出版 · 中等门槛，星标例外",
          "tagline": "将解释文字与代码输出一起发布为文档项目。",
          "use": "基于 Pandoc 的技术出版系统，支持 Markdown、经支持引擎执行代码、交叉引用及项目级网站/书籍，集成 Jupyter、Knitr 等工具。",
          "why": "虽少于 1 万 stars，因文字、计算与多文档出版结合的明确场景纳入，区别于通用站点主题，近期仍活跃。这是明确例外。",
          "fit": "README 标明 Quarto 为 MIT，依赖及内容条款另算。CLI 提供 Windows、macOS、Linux 安装方式，所用 Python/R/Julia 引擎需另配。PDF 可能需要 TeX、字体及额外磁盘。不保证计算可复现，需记录环境和数据；执行文档会运行内嵌代码。",
          "try": "用 20–30 分钟按 https://quarto.org/docs/get-started/ 将含标题和交叉引用的小 Markdown 文档转成 HTML。已有执行引擎再加无害代码块，检查输出和执行设置。PDF 依赖留到后续。",
          "help": [
            "将图表代码与解释放在同一份小报告中。",
            "用共享项目设置渲染互相链接的章节，减少重复配置。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-12T17:22:41Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-14",
    "checkedAt": "2026-11-14 15:33–15:36",
    "pick": {
      "en": "Choose Glow for reading, just for a few known project commands, hyperfine for a controlled timing question, GitHub CLI for remote repository inspection, or Atuin for contextual history. Try one role first; none requires adopting all the others.",
      "zh": "阅读选 Glow，保存少量已有项目命令选 just，受控计时选 hyperfine，查看远程仓库选 GitHub CLI，检索上下文历史选 Atuin。先试一项，无需整套采用。"
    },
    "note": {
      "en": "Reviewed five final official READMEs and current repository metadata. All exceed 10,000 stars and do not repeat the previous seventeen editions. Stars are exact API snapshots, not a global ranking; no previous-day snapshot exists for these projects, so daily growth is unknown. Fit and scenarios are editorial judgments. No recommended executable or script was installed or run, and no speed benefit was measured. English and Chinese are prewritten without visitor GitHub or translation API calls.",
      "zh": "核对五个最终项目官方 README 与当前仓库元数据，全部超过 1 万 stars，与此前十七期不重复。数字为精确 API 快照，并非全站排名，缺少这些项目的前日快照，日增量未知。适用性与场景为编辑判断。本期未安装或执行推荐程序和脚本，未测量提速收益。中英文预先准备，不需要访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "GitHub CLI",
        "repo": "cli/cli",
        "stars": 47007,
        "approx": false,
        "evidence": "https://api.github.com/repos/cli/cli",
        "en": {
          "category": "GitHub workflow · intermediate terminal",
          "tagline": "Inspect repository work without leaving the terminal.",
          "use": "The official gh client brings issues, pull requests and other GitHub resources to command-line workflows. It supports GitHub.com and supported Enterprise services on Windows, macOS and Linux.",
          "why": "Useful when you already work in a terminal and need to inspect remote work alongside local Git state. It complements Git rather than replacing version control.",
          "fit": "MIT client; requires network access and appropriate authentication for many operations. Enterprise accounts and hosted services have separate terms. No GPU needed. Permissions and selected account still matter; write commands can change remote state. It does not bypass repository access or rate limits.",
          "try": "15–25 minutes after setup: follow https://cli.github.com/manual/ and check gh auth status privately. Use read-only commands on a public repository, such as viewing repository metadata and listing a few issues. Confirm the target before trying any write operation; this report does not execute gh.",
          "help": [
            "Read a public repository's pull-request status before reviewing local changes.",
            "Inspect an issue's details and open its canonical page when more context is needed."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-13T16:00:07Z at review. Recent activity is not an executed feature or compatibility test."
        },
        "zh": {
          "category": "GitHub 工作流 · 终端中等门槛",
          "tagline": "不用离开终端即可查看仓库工作。",
          "use": "官方 gh 客户端将议题、拉取请求等资源接入命令行，支持 Windows、macOS、Linux 上的 GitHub.com 与支持的企业服务。",
          "why": "已有终端工作习惯，需要同时查看远程任务和本地 Git 状态时有用。它补充 Git，不替代版本控制。",
          "fit": "MIT 客户端，需要网络，许多操作还需相应认证。企业账户与托管服务另有条款，无需 GPU。权限和选中账号仍重要，写命令会改变远程状态，不能绕过访问控制或限流。",
          "try": "配置后用 15–25 分钟按 https://cli.github.com/manual/ 私下检查 gh auth status。在公开仓库仅用只读命令查看元数据、列出少量议题。尝试写操作前确认目标；本期不执行 gh。",
          "help": [
            "审阅本地改动前查看公开仓库拉取请求状态。",
            "检查议题详情，需要更多上下文时打开原始页面。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-13T16:00:07Z。近期活动不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "hyperfine",
        "repo": "sharkdp/hyperfine",
        "stars": 29270,
        "approx": false,
        "evidence": "https://api.github.com/repos/sharkdp/hyperfine",
        "en": {
          "category": "Command timing · intermediate",
          "tagline": "Compare command runtimes through repeated measurements.",
          "use": "Provides repeated-run statistics, warmups, parameter scans and result export. Current README distinguishes directly executed commands from explicit shell interpretation via -S.",
          "why": "Recommended when a concrete performance claim needs a small reproducible timing comparison. It measures a chosen workload; it cannot establish which implementation is correct or generally fastest.",
          "fit": "Apache-2.0 tool with cross-platform binaries. Needs the measured executables, CPU/time and any output storage; no GPU unless measured code needs one. Repeated commands repeat side effects. Background load, caches and different output semantics can invalidate comparisons. Avoid applying privileged cache-clearing examples casually.",
          "try": "20–30 minutes: follow the official README, select two harmless commands with checked equivalent results, set a small explicit run count and export JSON. Record OS, command versions, input and warmup policy. Compare variation as well as averages; no benchmark was executed for this report.",
          "help": [
            "Compare two equivalent read-only transformations on the same tiny input.",
            "Inspect how warmup affects a command that repeatedly reads a test file."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-01T03:02:36Z at review. Recent activity is not an executed feature or compatibility test."
        },
        "zh": {
          "category": "命令计时 · 中等门槛",
          "tagline": "用重复测量比较命令运行时间。",
          "use": "提供多次运行统计、预热、参数扫描和结果导出。当前 README 区分默认直接执行与通过 -S 明确启用 Shell 解释。",
          "why": "当具体性能说法需要小型可复现比较时推荐。它测量选定负载，不证明实现正确，也不证明普遍最快。",
          "fit": "Apache-2.0 跨平台工具，需要被测程序、CPU/时间和输出存储，被测代码不需要时无需 GPU。重复命令也重复副作用；后台负载、缓存和输出语义差异会破坏比较。不要随意套用需提权的清缓存示例。",
          "try": "用 20–30 分钟按官方 README 选择结果已核对等价的无害命令，明确少量运行次数并导出 JSON。记录系统、版本、输入和预热策略，同时看波动与平均值；本期未执行性能测试。",
          "help": [
            "同一小输入上比较两个等价只读转换。",
            "查看预热如何影响反复读取测试文件的命令。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-01T03:02:36Z。近期活动不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "just",
        "repo": "casey/just",
        "stars": 36697,
        "approx": false,
        "evidence": "https://api.github.com/repos/casey/just",
        "en": {
          "category": "Project commands · beginner to intermediate",
          "tagline": "Save a small set of project tasks under readable recipe names.",
          "use": "Stores recipes in a justfile, with arguments, recipe listing, shell selection and optional imports/modules. It is a command runner rather than a dependency-tracking build system.",
          "why": "Useful when repeatable project commands are scattered through notes. A short recipe can make the intended invocation visible, without introducing a larger task framework.",
          "fit": "CC0-1.0 project, with binaries for Windows, macOS and Linux. Recipes need their own tools and a compatible shell. On Windows use an available sh or explicitly configure PowerShell. No GPU needed for the runner. It does not make shell scripts portable automatically, and a justfile can execute arbitrary commands.",
          "try": "15–25 minutes: read https://just.systems/man/en/ and create a disposable justfile with one harmless print recipe and one version-check recipe. List recipes, run each and inspect the file before execution. Add an existing project command only after verifying its working directory and arguments.",
          "help": [
            "Give the existing documentation-preview command one memorable name.",
            "List the project's validation commands for a collaborator before they run them."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-14T06:32:11Z at review. Recent activity is not an executed feature or compatibility test."
        },
        "zh": {
          "category": "项目命令 · 初中级门槛",
          "tagline": "把少量项目任务保存为易读配方名称。",
          "use": "在 justfile 存储命令配方，支持参数、列表、Shell 选择及可选导入/模块。它是命令运行器，不是依赖跟踪构建系统。",
          "why": "重复项目命令散落笔记时适用。短配方让实际调用方式可见，无需增加大型任务框架。",
          "fit": "CC0-1.0 项目，提供 Windows、macOS、Linux 二进制。配方另需对应工具及兼容 Shell，Windows 可用已有 sh 或明确配置 PowerShell，运行器本身无需 GPU。不会自动让脚本跨平台，justfile 可以执行任意命令。",
          "try": "用 15–25 分钟读 https://just.systems/man/en/ ，建测试 justfile，写无害打印与版本检查两个配方。先查看文件、列出配方再运行，核对工作目录和参数后才加入已有项目命令。",
          "help": [
            "为已有文档预览命令设置易记名称。",
            "在协作者运行前列出项目校验命令。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-14T06:32:11Z。近期活动不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "Glow",
        "repo": "charmbracelet/glow",
        "stars": 28033,
        "approx": false,
        "evidence": "https://api.github.com/repos/charmbracelet/glow",
        "en": {
          "category": "Markdown reading · beginner",
          "tagline": "Read local Markdown as a formatted document in the terminal.",
          "use": "Renders Markdown in a command-line interface and can discover files in subdirectories or a local Git repository. The project supplies terminal UI and platform-specific packages/binaries.",
          "why": "Recommended when a README or operational note should stay near your terminal session. It is a reader, so the source can remain in the existing editor and version-control workflow.",
          "fit": "MIT reader with Windows, macOS, Linux and several Unix packages. Needs a compatible terminal, fonts and local files; no database or GPU. Terminal rendering differs from the final web/PDF destination, especially for wide tables, images or embedded HTML. It is not a substitute for checking a published page.",
          "try": "15–20 minutes: follow the official README, open a harmless local Markdown file with headings, a list and code block, then try directory discovery. Compare with the raw text and check whether the terminal width hides information. Do not treat this as a final website preview.",
          "help": [
            "Browse a small repository's Markdown instructions without a browser.",
            "Review a local checklist while preparing a command sequence."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-04T12:06:23Z at review. Recent activity is not an executed feature or compatibility test."
        },
        "zh": {
          "category": "Markdown 阅读 · 初级门槛",
          "tagline": "在终端中按格式阅读本地 Markdown。",
          "use": "在命令行渲染 Markdown，并可发现子目录或本地 Git 仓库中的文件，提供终端界面和各平台包/二进制。",
          "why": "希望 README 或操作说明贴近终端会话时推荐。它负责阅读，源码仍可在已有编辑器及版本管理中维护。",
          "fit": "MIT 阅读器，提供 Windows、macOS、Linux 及部分 Unix 包。需要兼容终端、字体与文件，无需数据库或 GPU。终端与最终网页/PDF 渲染不同，宽表、图像及内嵌 HTML 尤其如此，不能替代发布页面检查。",
          "try": "用 15–20 分钟按官方 README 打开含标题、列表和代码块的无害本地文件，再试目录发现。与原文对照，检查终端宽度是否遮挡信息，不将其作为最终网站预览。",
          "help": [
            "不用浏览器即可查看小型仓库 Markdown 说明。",
            "准备命令步骤时对照本地清单。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-04T12:06:23Z。近期活动不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "Atuin",
        "repo": "atuinsh/atuin",
        "stars": 32350,
        "approx": false,
        "evidence": "https://api.github.com/repos/atuinsh/atuin",
        "en": {
          "category": "Shell history · intermediate setup",
          "tagline": "Search recorded commands together with the context in which they ran.",
          "use": "Stores terminal history in SQLite with fields such as working directory, exit status and duration. Current README also describes agent-session capture and optional end-to-end-encrypted synchronization.",
          "why": "Useful when recalling the correct earlier command depends on where it ran or whether it succeeded. Start with limited local history rather than enabling every capture and sync integration.",
          "fit": "MIT project with documented shell integrations including bash, zsh, fish and PowerShell; OS and shell setup must match current guidance. Local capture needs disk; optional sync/server services and hosting have separate requirements or terms. History may contain secrets or private paths despite filtering. Encryption is not a substitute for controlling capture and access.",
          "try": "20–30 minutes: follow https://docs.atuin.sh/ and inspect capture, exclusion and deletion settings first. In a disposable shell session, record only harmless test commands, search by context and edit a selected entry before reuse. Leave optional sync and agent capture disabled until their scope is understood.",
          "help": [
            "Find a successful prior test command within a project directory.",
            "Recover the structure of a harmless earlier query, edit it and recheck its target before reuse."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-14T05:56:57Z at review. Recent activity is not an executed feature or compatibility test."
        },
        "zh": {
          "category": "Shell 历史 · 配置中等门槛",
          "tagline": "结合执行上下文检索已记录命令。",
          "use": "用 SQLite 保存终端历史及工作目录、退出状态、耗时等字段。当前 README 还说明代理会话采集及可选端到端加密同步。",
          "why": "回想旧命令需要知道执行位置或是否成功时有用。先尝试少量本地历史，不直接开启全部采集与同步集成。",
          "fit": "MIT 项目，文档列出 bash、zsh、fish、PowerShell 等集成，系统及 Shell 配置需匹配当前指南。本地记录占磁盘，可选同步/服务器和托管另有要求或条款。过滤后历史仍可能含秘密或私人路径，加密不能代替采集范围和访问控制。",
          "try": "用 20–30 分钟按 https://docs.atuin.sh/ 先检查采集、排除和删除设置。在测试 Shell 会话仅记录无害命令，按上下文搜索，复用前先编辑。理解范围前保持可选同步及代理采集关闭。",
          "help": [
            "在项目目录中找回之前成功的测试命令。",
            "找回无害查询的结构，编辑并重新核对目标后复用。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-14T05:56:57Z。近期活动不代表已执行功能或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-15",
    "checkedAt": "2026-11-15 14:14–14:17",
    "pick": {
      "en": "Uptime Kuma checks availability, changedetection.io compares content, and ntfy carries notifications from a trustworthy event source. Homepage emphasizes service access and widgets; Glance emphasizes chosen information feeds. Choose the missing role rather than deploying all five.",
      "zh": "Uptime Kuma 检查可用性，changedetection.io 对比内容，ntfy 传递可靠事件源的通知。Homepage 侧重服务入口与组件，Glance 侧重选定信息源。只补需要的角色，不必部署全部。"
    },
    "note": {
      "en": "Reviewed five final official READMEs and current repository metadata. All exceed 10,000 stars and do not repeat the previous eighteen editions. Stars are exact API snapshots, not a global ranking; no previous-day snapshot exists for these projects, so daily growth is unknown. Fit and scenarios are editorial judgments. No recommended code was installed or run, no target monitoring was enabled and no test notifications were sent. English and Chinese are prewritten without visitor GitHub or translation API calls.",
      "zh": "核对五个最终官方 README 与仓库元数据，全部超过 1 万 stars，与此前十八期不重复。星标为精确 API 快照，并非全站排名，缺少这些项目的前日快照，日增量未知。适用性与场景为编辑判断。本期未安装或运行推荐代码、未开启目标监控、未发送测试通知。中英文预先准备，无需访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "Uptime Kuma",
        "repo": "louislam/uptime-kuma",
        "stars": 94314,
        "approx": false,
        "evidence": "https://api.github.com/repos/louislam/uptime-kuma",
        "en": {
          "category": "Availability monitoring · intermediate hosting",
          "tagline": "Check whether a service responds and inspect its recent availability.",
          "use": "Self-hosted monitoring for HTTP, TCP, DNS, ping and other targets, with status pages, response charts and notification integrations. A check reports what its configured probe observed, not a complete diagnosis.",
          "why": "Useful when you operate a small service and repeatedly check it manually. Start with one meaningful probe and decide what a failure should mean before adding alerts.",
          "fit": "MIT application with Docker deployment and documented non-Docker Linux/Windows options. Needs an always-running host, local persistent storage and backups; README excludes NFS storage. No GPU required. Hosting and notification providers can cost separately. The monitor can fail with the host it watches; a green probe does not prove every application function works.",
          "try": "20–30 minutes: read the official installation guide and inspect the temporary demo linked by the README. In an existing test instance add only a service you control, choose a modest interval and examine results without connecting notifications. Review retention and backup needs before normal use.",
          "help": [
            "Inspect a local demo service's HTTP response over time.",
            "Compare a DNS check with an HTTP check to narrow a test outage."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-15T00:04:55Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "可用性监控 · 托管中等门槛",
          "tagline": "检查服务是否响应，并查看近期可用性。",
          "use": "自托管监控工具，支持 HTTP、TCP、DNS、Ping 等目标，提供状态页、响应图和通知集成。检查仅代表配置的探针所见，不是完整诊断。",
          "why": "自己运营小服务、反复手动检查时有用。先选有意义的探针，明确失败含义后再增加提醒。",
          "fit": "MIT 应用，提供 Docker 及文档规定的 Linux/Windows 非容器方式。需要持续运行主机、本地持久存储和备份，README 不支持 NFS 存储。无需 GPU，托管和通知提供方另算。监控可能随同一主机一起失败，探针绿色不证明所有功能正常。",
          "try": "用 20–30 分钟读官方部署指南，查看 README 所链临时演示。已有测试实例时仅添加自己控制的服务，设适当间隔，不接通知先看结果。正常使用前评估保留期与备份。",
          "help": [
            "观察本地演示服务的 HTTP 响应变化。",
            "对照 DNS 与 HTTP 检查，缩小测试故障范围。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-15T00:04:55Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "changedetection.io",
        "repo": "dgtlmoon/changedetection.io",
        "stars": 35816,
        "approx": false,
        "evidence": "https://api.github.com/repos/dgtlmoon/changedetection.io",
        "en": {
          "category": "Page changes · intermediate hosting",
          "tagline": "Compare selected webpage content rather than repeatedly rereading it.",
          "use": "Tracks page changes with differences, filters and selectors; JavaScript/browser interaction needs the appropriate fetcher. Optional AI summaries and triggers connect a separately configured model service.",
          "why": "Recommended for a stable public page where a specific content change matters. Targeting one region can reduce navigation noise, but detected differences still need source verification.",
          "fit": "Apache-2.0 project; browser UI needs a persistent server/container deployment and storage. Browser fetchers consume more CPU/RAM; hosted plans, proxies and model APIs have separate costs. No LLM is necessary for basic diffs. Dynamic pages, access limits and layout changes can produce failures or noise. Follow target-site rules and keep sensitive content out of external summarizers.",
          "try": "20–30 minutes: read the official README and fetcher requirements. In a ready test instance watch a harmless page you control, choose one selector, edit the page and inspect the raw diff. Leave browser steps, AI calls and outbound notifications unconfigured during this first check.",
          "help": [
            "Track an allowed public project announcement section at a reasonable interval.",
            "Compare revisions of a small test page you control while ignoring a changing timestamp."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-14T15:52:55Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "网页变更 · 托管中等门槛",
          "tagline": "对比指定网页内容，减少反复重读。",
          "use": "提供差异、过滤与选择器；JavaScript/浏览器交互需要对应抓取器。可选 AI 摘要和触发规则连接另行配置的模型服务。",
          "why": "稳定公开页面中某项具体变化重要时可考虑。限定区域能减少导航噪声，差异仍需核查原始来源。",
          "fit": "Apache-2.0 项目，浏览器界面需要持久服务器/容器和存储，浏览器抓取器更占 CPU/内存。托管、代理与模型 API 另收费，基础差异不需要 LLM。动态页面、访问限制和版式变化会导致失败或噪声，应遵守目标规则，敏感内容不交外部摘要。",
          "try": "用 20–30 分钟读官方 README 与抓取器要求。已有测试实例时监测自己控制的无害网页，选一个区域，修改页面后查看原始差异。首次不配置浏览器动作、AI 调用或对外通知。",
          "help": [
            "按网站允许的合理间隔关注公开项目公告区域。",
            "修改自己控制的测试页，对比正文并排除变化时间戳。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-14T15:52:55Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "ntfy",
        "repo": "binwiederhier/ntfy",
        "stars": 35562,
        "approx": false,
        "evidence": "https://api.github.com/repos/binwiederhier/ntfy",
        "en": {
          "category": "Notification transport · intermediate setup",
          "tagline": "Deliver a short event from a script to a subscribed device.",
          "use": "An HTTP publish/subscribe notification service with phone and desktop clients, optional self-hosting and a hosted service with free and paid options. It transports an event generated elsewhere; it does not decide whether a task succeeded.",
          "why": "Useful when an existing job already has a trustworthy completion or failure signal. A concise, deduplicated notification can surface that signal without copying logs full of private data.",
          "fit": "Server metadata identifies Apache-2.0 licensing; client and provider terms should be checked separately. Needs network, a reachable server and a compatible web/mobile client. Self-hosting adds storage, authentication and updates. Provider limits, paid plans and platform delivery behavior vary. Topic names alone should not be treated as access control, and delivery is not guaranteed.",
          "try": "15–25 minutes: follow https://ntfy.sh/docs/ and first review authentication, access and retention. If you already have a private authorized test topic, send one fabricated message to your own device and inspect it. Do not use a public topic for secrets or assume the tutorial creates a private channel.",
          "help": [
            "Send a harmless completion event from a test script to your own subscribed client.",
            "Route one distinct failure type from a private test service instead of every routine log line."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-14T07:44:51Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "通知传递 · 配置中等门槛",
          "tagline": "将脚本中的简短事件传到订阅设备。",
          "use": "HTTP 发布订阅通知服务，提供手机与桌面客户端、可选自托管，以及有免费和付费选项的托管服务。它传递其他程序生成的事件，不判断任务是否成功。",
          "why": "已有任务能提供可靠完成/失败信号时有用。简短去重通知可突出信号，避免复制包含私人内容的大量日志。",
          "fit": "服务端元数据标为 Apache-2.0，客户端及提供方条款另查。需要网络、可达服务器和兼容网页/移动客户端，自托管另需存储、认证和更新。限额、付费套餐和平台送达行为各异，不能仅以主题名当访问控制，也不保证送达。",
          "try": "用 15–25 分钟按 https://ntfy.sh/docs/ 先看认证、权限和保留期。已有私人授权测试主题再向自己设备发送一条虚构消息并检查。不向公开主题发秘密，也不默认教程建立私人频道。",
          "help": [
            "将测试脚本无害完成事件传给自己的订阅客户端。",
            "将私人测试服务的一种特定失败送出，而非推送全部例行日志。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-14T07:44:51Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "Homepage",
        "repo": "gethomepage/homepage",
        "stars": 33679,
        "approx": false,
        "evidence": "https://api.github.com/repos/gethomepage/homepage",
        "en": {
          "category": "Service dashboard · intermediate hosting",
          "tagline": "Put known service links and selected status widgets on one page.",
          "use": "A configurable application dashboard with bookmarks, search, service widgets and optional Docker discovery. YAML configuration and backend-proxied integrations connect the page to existing services.",
          "why": "Recommended when the problem is locating and checking several services, rather than building a new monitoring engine. Keep the first page limited to links and one useful status signal.",
          "fit": "GPL-3.0 project; needs a compatible container/Node deployment, config storage and browser clients on common platforms. Server, backups and external widget APIs have separate costs. No GPU required. Proxying API keys does not make the dashboard safe to expose publicly: follow its authentication/TLS/host-header guidance. Docker integration is optional and grants additional access.",
          "try": "20–30 minutes: read https://gethomepage.dev/ and prepare a local-only test page with two harmless bookmarks. If already running, add one supported read-only widget and compare it with the original service. Avoid Docker socket discovery and public exposure until requirements and access controls are understood.",
          "help": [
            "Group your own test-service links by task.",
            "Inspect one supported service widget beside its canonical management link."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-15T01:01:20Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "服务仪表盘 · 托管中等门槛",
          "tagline": "把已知服务链接与选定状态组件集中到一页。",
          "use": "可配置应用仪表盘，提供书签、搜索、服务组件及可选 Docker 发现，通过 YAML 和服务端代理集成已有服务。",
          "why": "问题在于找到并查看多个服务、而非建立新监控引擎时推荐。首屏保持少量链接及一项有用状态即可。",
          "fit": "GPL-3.0 项目，需要兼容容器/Node 部署、配置存储及常见平台浏览器，服务器、备份和外部组件 API 另算。无需 GPU，代理 API 密钥不代表可安全公开，应遵守认证/TLS/Host 头指引。Docker 集成可选，赋予额外访问能力。",
          "try": "用 20–30 分钟读 https://gethomepage.dev/ ，准备仅本地访问、含两条无害书签的测试页。已有实例再加一个支持的只读组件并与原服务核对。理解要求和访问控制前不接 Docker socket、不公开页面。",
          "help": [
            "按任务分组自己的测试服务链接。",
            "在原管理链接旁查看一个支持的服务组件。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-15T01:01:20Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      },
      {
        "name": "Glance",
        "repo": "glanceapp/glance",
        "stars": 38198,
        "approx": false,
        "evidence": "https://api.github.com/repos/glanceapp/glance",
        "en": {
          "category": "Feed dashboard · intermediate configuration",
          "tagline": "Read a chosen set of feeds and information widgets in a compact page.",
          "use": "A configurable dashboard with RSS, video-channel and other information widgets, page layouts and themes. Distributed binaries and Docker options provide ways to run the server; YAML controls the content.",
          "why": "Recommended when you want a small information overview rather than an application launcher. Selecting a few sources deliberately can be more useful than filling every available panel.",
          "fit": "AGPL-3.0 project, with binaries for multiple OSs/architectures and a Docker image. Needs an always-running compatible host, network for feeds and config storage; common desktop/mobile browsers are clients. Hosting and third-party data APIs cost separately. Cached or unavailable sources can be stale; community widgets add their own dependencies. Not a reliable source of urgent alerts by itself.",
          "try": "15–25 minutes: inspect the official example YAML and documentation at https://github.com/glanceapp/glance . In a ready local instance use one calendar and two public RSS sources, limit visible entries and compare timestamps with originals. Skip private integrations and community widgets until the basic configuration is clear.",
          "help": [
            "Put two public RSS feeds beside a calendar for a focused reading start page.",
            "Compare the dashboard's cached feed item with its original source before acting on it."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-07T15:59:44Z at review. Recent activity is not a stable-release or executed compatibility test."
        },
        "zh": {
          "category": "信息源仪表盘 · 配置中等门槛",
          "tagline": "在紧凑页面阅读自己选择的信息源与组件。",
          "use": "可配置仪表盘，包含 RSS、视频频道等组件、页面布局及主题。提供多系统/架构二进制与 Docker，YAML 决定内容。",
          "why": "需要小型信息总览、而非应用启动入口时推荐。认真选少量来源，可能比填满全部面板更有用。",
          "fit": "AGPL-3.0 项目，提供多平台/架构二进制和 Docker。需要持续运行兼容主机、信息源网络及配置存储，常见桌面/移动浏览器作为客户端。托管与第三方数据 API 另算，缓存或失效来源可能过期，社区组件另有依赖。不能单独当紧急提醒可靠来源。",
          "try": "用 15–25 分钟查看 https://github.com/glanceapp/glance 的官方 YAML 与文档。已有本地实例时仅用日历和两份公开 RSS，限制条数并对照原始时间。基础配置清楚前跳过私人集成和社区组件。",
          "help": [
            "将两份公开 RSS 与日历放在专注阅读起始页。",
            "采取行动前，将缓存信息项与原始来源核对。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-07T15:59:44Z。近期活动不代表稳定版发布或已执行兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-16",
    "checkedAt": "2026-11-16 09:35–09:38",
    "pick": {
      "en": "Datasette suits browsing a small database; SQLFluff checks SQL conventions; Superset and Metabase offer shared exploration; Evidence keeps a narrative report in code. Choose the missing step. Evidence is today's explicit threshold exception, and Metabase features must be checked by edition.",
      "zh": "Datasette 适合浏览小库，SQLFluff 检查 SQL 规范，Superset 与 Metabase 提供共享探索，Evidence 将叙述报告保存在代码中。只补所需步骤。Evidence 为门槛例外，Metabase 功能需按版本核查。"
    },
    "note": {
      "en": "Reviewed five final official READMEs and current repository metadata. Four exceed 10,000 stars; Evidence is the explained exception. No repeats among the previous nineteen editions. Exact API snapshots do not establish global ranking or daily growth; no previous-day snapshot exists for these projects. Scenarios and fit are editorial judgments. No recommended code was installed or run, no databases were connected and no reports were published through the recommended tools. English/Chinese are prewritten without visitor GitHub or translation API calls.",
      "zh": "核对五个最终官方 README 与仓库元数据，四个超过 1 万 stars，Evidence 为已解释例外，与此前十九期不重复。精确 API 快照不能证明全站排名或日增量，这些项目没有前日快照。场景与适用性为编辑判断。本期未安装运行推荐代码、未连接数据库、未通过推荐工具发布报告。中英文预先准备，不需要访问者调用 GitHub 或翻译 API。"
    },
    "projects": [
      {
        "name": "Datasette",
        "repo": "simonw/datasette",
        "stars": 11575,
        "approx": false,
        "evidence": "https://api.github.com/repos/simonw/datasette",
        "en": {
          "category": "Data exploration · intermediate Python",
          "tagline": "Explore a small database through a browser and an accompanying API.",
          "use": "Publishes data as an interactive website/API. Basic use serves a SQLite database locally, and metadata can describe source and license. A separate browser-based Datasette Lite option is linked by the project.",
          "why": "Useful when someone needs to inspect records without installing a database GUI. A tiny public or fabricated database is a clearer starting point than publishing a real working dataset.",
          "fit": "Apache-2.0 library; README requires Python 3.11+, with compatible desktop/server environments and Docker options. Needs a database, CPU/RAM and storage; hosting costs separately, no GPU needed. Serving data is not automatically anonymization or permission management. Database contents and metadata need review before exposure.",
          "try": "15–25 minutes: follow https://docs.datasette.io/ using a tiny fabricated SQLite file in a local-only session. Browse two tables, inspect a JSON response and verify counts. Read deployment/access guidance before publishing; do not point the first test at private browser history or a production database.",
          "help": [
            "Browse a fabricated catalog and filter for one category.",
            "Attach source/license metadata to a public data snapshot before sharing it."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-16T00:10:20Z at review. Recent activity is not an executed compatibility or correctness test."
        },
        "zh": {
          "category": "数据浏览 · Python 中等门槛",
          "tagline": "通过浏览器和配套 API 查看小型数据库。",
          "use": "将数据提供为交互网站/API，基础方式在本地服务 SQLite，元数据可注明来源和许可。项目还链接独立的浏览器版 Datasette Lite。",
          "why": "他人需要看记录、又不想安装数据库界面时有用。公开或虚构微型数据库比直接发布工作数据更适合作为起点。",
          "fit": "Apache-2.0 库，README 要求 Python 3.11+，有兼容桌面/服务器环境和 Docker 方式。需数据库、CPU/内存与存储，托管另算，无需 GPU。提供数据不等于匿名化或权限管理，暴露前需检查内容和元数据。",
          "try": "用 15–25 分钟按 https://docs.datasette.io/ 在仅本地会话读取虚构小 SQLite，浏览两表、查看 JSON 响应并核对计数。发布前读部署/访问指南，首次不接私人浏览历史或生产库。",
          "help": [
            "浏览虚构目录并按类别筛选。",
            "分享公开数据快照前附来源与许可元数据。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-16T00:10:20Z。近期活动不代表已执行兼容性或正确性测试。"
        }
      },
      {
        "name": "SQLFluff",
        "repo": "sqlfluff/sqlfluff",
        "stars": 10026,
        "approx": false,
        "evidence": "https://api.github.com/repos/sqlfluff/sqlfluff",
        "en": {
          "category": "SQL review · beginner with SQL",
          "tagline": "Check SQL against an explicit dialect and a selected rule set.",
          "use": "A configurable SQL linter with dialect and templating support, including Jinja and optional dbt integration. It can report issues or apply supported fixes; dialect coverage is not necessarily complete.",
          "why": "Recommended when SQL style and small static issues repeatedly distract from review. It checks configured rules rather than validating query intent or result correctness.",
          "fit": "MIT Python tool for compatible Windows, macOS and Linux environments. Needs package dependencies, with extras for some templaters; ordinary linting needs no GPU. Templating plugins may access project context or services. Fixes change files, and a clean lint result does not establish schema validity, efficient execution or correct joins.",
          "try": "15–20 minutes: follow https://docs.sqlfluff.com/ on a disposable .sql file with known dialect. Run lint first, read one diagnostic, fix it manually and inspect the diff. Do not run bulk fixes over an existing project during the first trial.",
          "help": [
            "Report layout issues in a small query before code review.",
            "Compare lint output under the correct dialect with a deliberately mismatched one."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-15T18:42:15Z at review. Recent activity is not an executed compatibility or correctness test."
        },
        "zh": {
          "category": "SQL 审阅 · 有 SQL 基础即可",
          "tagline": "按明确方言和所选规则检查 SQL。",
          "use": "可配置 SQL linter，支持多种方言和模板，包括 Jinja 与可选 dbt 集成。可报告或应用支持修复，方言覆盖不一定完整。",
          "why": "格式与小型静态问题反复分散审阅精力时推荐。检查配置规则，不验证查询意图或结果正确性。",
          "fit": "MIT Python 工具，适用于兼容 Windows、macOS、Linux，部分模板器另需依赖，普通检查无需 GPU。模板插件可能访问项目上下文或服务，修复会改文件，检查通过不证明结构有效、执行高效或连接正确。",
          "try": "用 15–20 分钟按 https://docs.sqlfluff.com/ 在方言明确的测试 .sql 上先运行 lint，阅读一项提示，手工修改并看差异。首次不对已有项目批量自动修复。",
          "help": [
            "审阅前报告小查询的布局问题。",
            "对比正确方言与故意不匹配方言的提示。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-15T18:42:15Z。近期活动不代表已执行兼容性或正确性测试。"
        }
      },
      {
        "name": "Apache Superset",
        "repo": "apache/superset",
        "stars": 75528,
        "approx": false,
        "evidence": "https://api.github.com/repos/apache/superset",
        "en": {
          "category": "Data dashboards · intermediate to advanced hosting",
          "tagline": "Explore existing SQL data and assemble charts in a web application.",
          "use": "A business-intelligence platform with chart building, a SQL editor, dimensions/metrics, caching and role/authentication options. Data connections depend on supported drivers and dialects.",
          "why": "Useful when multiple readers need interactive exploration over an existing data source. It offers a shared UI, but consistent metric definitions and operational administration remain necessary.",
          "fit": "Apache-2.0 application; requires a supported server/container stack, metadata storage, database drivers and browser clients. Query/storage/hosting costs are separate; no GPU required. More demanding than a static chart file. Database permissions, authentication and updates need active management, and cached results can be stale.",
          "try": "20–30 minutes: read https://superset.apache.org/user-docs/ and administrator requirements. If a ready authorized demo instance exists, inspect sample charts and change a filter, checking the underlying definition. Otherwise plan a minimal test deployment rather than assuming a full installation fits this session.",
          "help": [
            "Compare a chart's grouped totals with a read-only SQL query.",
            "Build a sample dashboard from a small non-sensitive dataset and inspect its filters."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-15T23:21:21Z at review. Recent activity is not an executed compatibility or correctness test."
        },
        "zh": {
          "category": "数据仪表盘 · 中高托管门槛",
          "tagline": "在网页应用中探索已有 SQL 数据并组合图表。",
          "use": "商业智能平台，提供图表构建、SQL 编辑、维度/指标、缓存及角色认证选项，数据连接取决于支持驱动和方言。",
          "why": "多个读者需要交互探索已有数据源时有用。提供共享界面，指标定义一致性和运营管理仍需负责。",
          "fit": "Apache-2.0 应用，需支持服务器/容器、元数据存储、数据库驱动与浏览器客户端。查询、存储和托管另算，无需 GPU，比静态图文件更需维护。数据库权限、认证和更新需管理，缓存可能过期。",
          "try": "用 20–30 分钟读 https://superset.apache.org/user-docs/ 及管理员要求。已有授权演示实例时查看样图、改筛选并核对定义；否则先计划最小测试环境，不默认能在此时段完成全套部署。",
          "help": [
            "将图表分组总计与只读 SQL 对照。",
            "用小型非敏感数据建立示例仪表盘，检查筛选。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-15T23:21:21Z。近期活动不代表已执行兼容性或正确性测试。"
        }
      },
      {
        "name": "Metabase",
        "repo": "metabase/metabase",
        "stars": 50350,
        "approx": false,
        "evidence": "https://api.github.com/repos/metabase/metabase",
        "en": {
          "category": "Team data questions · intermediate hosting",
          "tagline": "Give readers a question-and-dashboard interface over connected data.",
          "use": "Offers visual questions, a SQL editor and interactive dashboards. The repository also describes advanced capabilities whose availability depends on edition; it contains both open-source and commercial source.",
          "why": "Recommended when non-SQL collaborators should inspect a defined dataset. Evaluate a few known questions before deciding whether a shared server and edition-specific features are justified.",
          "fit": "Open-source edition is AGPL; commercial editions have a separate Metabase license. Hosting/cloud, database resources and some features cost separately. Self-hosting needs the documented runtime/container, application storage, backups and browser clients. No GPU required for basic dashboards. A chart is not proof of data quality; broad database access and feature assumptions need review.",
          "try": "20–30 minutes: use the official tour at https://www.metabase.com/learn/metabase-basics/overview/tour-of-metabase . In an existing authorized test instance, use sample data for one question and filter. Check which edition provides each desired feature before connecting real data or starting a paid trial.",
          "help": [
            "Create a sample category-count question and compare it with known totals.",
            "Add a dashboard filter and check that every included chart responds as intended."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-16T01:28:04Z at review. Recent activity is not an executed compatibility or correctness test."
        },
        "zh": {
          "category": "团队数据提问 · 托管中等门槛",
          "tagline": "让读者通过问题与仪表盘界面查看已连接数据。",
          "use": "提供可视化提问、SQL 编辑和交互仪表盘，仓库也介绍随版本而异的高级能力，包含开源与商业源码。",
          "why": "非 SQL 协作者需要查看明确数据集时推荐。先评估少数结果已知问题，再决定共享服务器和特定版本功能是否值得。",
          "fit": "开源版为 AGPL，商业版另有 Metabase 许可；托管/云、数据库资源与部分功能另收费。自托管需指定运行时/容器、应用存储、备份及浏览器，基础仪表盘无需 GPU。图表不证明数据质量，应检查数据库访问范围及功能版本。",
          "try": "用 20–30 分钟查看官方 https://www.metabase.com/learn/metabase-basics/overview/tour-of-metabase 。已有授权测试实例时以样例数据建立一个问题和筛选，接真实数据或开付费试用前核实各功能所属版本。",
          "help": [
            "建立类别计数示例问题，与已知总计比较。",
            "加入仪表盘筛选，检查每张图是否按预期响应。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-16T01:28:04Z。近期活动不代表已执行兼容性或正确性测试。"
        }
      },
      {
        "name": "Evidence",
        "repo": "evidence-dev/evidence",
        "stars": 7119,
        "approx": false,
        "evidence": "https://api.github.com/repos/evidence-dev/evidence",
        "en": {
          "category": "Reports in code · intermediate; star-threshold exception",
          "tagline": "Combine SQL and Markdown into a reviewable report project.",
          "use": "A code-based reporting tool using SQL and Markdown, with local development and self-hosted static output or hosted publishing options. Current README supplies CLI installation guidance for major platforms.",
          "why": "Included below 10,000 stars because narrative reporting in source files is a distinct alternative to drag-and-drop dashboards. Recent activity supports this explicit exception, not a claim that stars prove quality.",
          "fit": "MIT project; current CLI documentation covers Windows, macOS and Linux. Needs the documented development environment and data connectors, plus disk for outputs. Hosted plans, database queries and optional AI/agent tools have separate terms/costs. Static output can embed data, so publishing is an intentional data-sharing decision. It does not make a query correct.",
          "try": "20–30 minutes: read https://docs.evidence.studio and create a disposable project only if the environment is ready. Use fabricated data and a single SQL/Markdown report, preview locally and inspect generated content. Otherwise compare CLI/connector requirements; do not publish or connect a production database for the first test.",
          "help": [
            "Put a small query's explanation beside its report output.",
            "Review a metric-definition change as a source diff before republishing."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-15T19:22:24Z at review. Recent activity is not an executed compatibility or correctness test."
        },
        "zh": {
          "category": "代码式报告 · 中等门槛，星标例外",
          "tagline": "把 SQL 与 Markdown 组合成可审阅报告项目。",
          "use": "用 SQL、Markdown 编写报告，支持本地开发、自托管静态输出或托管发布，当前 README 提供主要平台 CLI 安装指引。",
          "why": "虽少于 1 万 stars，因源码式叙述报告是拖拽仪表盘的不同选择而纳入。近期活动支持这一明确例外，星标不证明质量。",
          "fit": "MIT 项目，当前 CLI 文档覆盖 Windows、macOS、Linux，需要指定开发环境、连接器和输出磁盘。托管、数据库查询及可选 AI/代理工具另有条款费用。静态输出可能嵌入数据，发布是明确的数据分享决定，不证明查询正确。",
          "try": "用 20–30 分钟读 https://docs.evidence.studio ，环境就绪再建测试项目，用虚构数据制作单个 SQL/Markdown 报告、本地预览并检查输出。否则只评估 CLI/连接器要求，首次不发布、不接生产库。",
          "help": [
            "将小查询的解释放在报告输出旁。",
            "重新发布前，用源码差异审阅指标定义变化。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-15T19:22:24Z。近期活动不代表已执行兼容性或正确性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-17",
    "checkedAt": "2026-11-17 16:01–16:04",
    "pick": {
      "en": "Dust shows space use, eza improves listings, Krokiet finds duplicate candidates, ImHex inspects bytes and PeaZip manages archives. Start with an observational task on disposable files; large or similar files are not automatically safe to remove. PeaZip is today's explicit threshold exception.",
      "zh": "Dust 看占用，eza 看列表，Krokiet 找重复候选，ImHex 看字节，PeaZip 管归档。先在测试文件上观察，大文件或相似文件不自动等于可删除。PeaZip 为本期明确门槛例外。"
    },
    "note": {
      "en": "Reviewed five final official READMEs, Krokiet's frontend guide and current repository metadata. Four exceed 10,000 stars; PeaZip is the explained exception. No repeats among the previous twenty editions. Stars are exact API snapshots, not a ranking; no previous-day snapshot means daily growth is unknown. eza's last push is older than other selections and is stated explicitly. Scenarios and fit are editorial judgments. No recommended code was installed or run, and no user files were scanned, edited or deleted. English/Chinese are prewritten without visitor API or translation calls.",
      "zh": "核对五个最终官方 README、Krokiet 界面指南及仓库元数据，四个超过 1 万 stars，PeaZip 为已解释例外，与此前二十期不重复。星标为精确 API 快照，并非排名，缺少前日快照，日增量未知。eza 最近推送早于其他选项，已明确列出。场景与适用性为编辑判断。本期未安装运行推荐代码，未扫描、编辑或删除用户文件。中英文预先准备，无需访问者 API 或翻译调用。"
    },
    "projects": [
      {
        "name": "Dust",
        "repo": "bootandy/dust",
        "stars": 12642,
        "approx": false,
        "evidence": "https://api.github.com/repos/bootandy/dust",
        "en": {
          "category": "Disk overview · beginner terminal",
          "tagline": "See which directories account for a chosen folder's disk use.",
          "use": "A Rust disk-usage tool that presents large subdirectories and files with a hierarchical terminal view. Depth and item-count controls help focus the output without manually sorting a long listing.",
          "why": "Recommended for deciding where to investigate space use before touching any files. A size overview is evidence of occupancy, not evidence that a directory is unnecessary.",
          "fit": "Apache-2.0 tool with Windows, macOS and Linux installation options. Needs filesystem read access and time for scanning; some Windows builds need the documented runtime. No GPU required. Permissions, links and filesystem allocation can affect totals. It does not decide what can safely be deleted, and scans can cause substantial I/O.",
          "try": "15–20 minutes: read the official README and scan a small test directory with dust -n 10. Compare two entries with filesystem properties, then vary the depth. Keep the exercise observational; do not delete files based only on the largest bar.",
          "help": [
            "Inspect a disposable project folder to distinguish source files from generated output.",
            "Compare two known folders' reported sizes before planning an archive."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-01T20:33:00Z at review. This timestamp is activity evidence, not an executed feature or compatibility test."
        },
        "zh": {
          "category": "空间总览 · 终端初级",
          "tagline": "查看指定文件夹中哪些目录占用空间。",
          "use": "Rust 磁盘用量工具，以层次化终端视图呈现较大子目录和文件，可调深度与条数，无需手工排序长列表。",
          "why": "推荐先据此确定空间调查方向，再决定文件操作。占用量不证明目录没用。",
          "fit": "Apache-2.0，支持 Windows、macOS、Linux 安装方式。需要读取权限和扫描时间，部分 Windows 构建需文档指定运行时，无需 GPU。权限、链接、文件系统分配影响总计；不判断可安全删除内容，扫描可产生大量 I/O。",
          "try": "用 15–20 分钟读官方 README，在小测试目录运行 dust -n 10，将两项与文件属性对照，再调整深度。仅观察，不凭最大条形就删除文件。",
          "help": [
            "查看测试项目，区分源码与生成物占用。",
            "计划归档前比较两个已知文件夹的报告大小。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-01T20:33:00Z。时间仅为活动证据，不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "eza",
        "repo": "eza-community/eza",
        "stars": 23930,
        "approx": false,
        "evidence": "https://api.github.com/repos/eza-community/eza",
        "en": {
          "category": "File listings · beginner terminal",
          "tagline": "Read file types and metadata in a richer terminal listing.",
          "use": "An ls alternative using colors and optional metadata such as symlink information and Git status. A single binary supports platform-specific installation; it changes the listing interface, not the underlying files.",
          "why": "Useful when an ordinary directory listing hides the context needed to choose a file. Keep explicit commands while learning because its options are not identical to ls.",
          "fit": "EUPL-1.2 project with Windows, macOS and Linux options. Requires a suitable terminal; fonts and platform metadata affect display. No GPU or service needed. Not a content searcher or disk-cleaning tool. Flags differ from ls, and recent repository activity is less frequent than other selections; the actual timestamp is recorded below.",
          "try": "15–20 minutes: follow the README/INSTALL.md, list a harmless test folder, then inspect a long listing and a repository listing using documented flags. Compare the output with file properties. Do not replace an existing ls alias until familiar with option differences.",
          "help": [
            "Inspect a small repository's file types and Git-related listing information.",
            "Compare a symlink entry with its target information before opening the file."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-08-06T19:53:22Z at review. This timestamp is activity evidence, not an executed feature or compatibility test."
        },
        "zh": {
          "category": "文件列表 · 终端初级",
          "tagline": "在更丰富的终端列表中查看文件类型与元数据。",
          "use": "ls 替代工具，通过颜色及可选元数据展示链接、Git 状态等，提供各平台单一二进制安装方式。它改变列表界面，不改变底层文件。",
          "why": "普通列表缺乏选择文件所需上下文时有用。选项不完全等同 ls，学习时保留明确命令。",
          "fit": "EUPL-1.2 项目，支持 Windows、macOS、Linux，需要合适终端，字体与平台元数据影响显示，无需 GPU 或服务。不是正文搜索器或清理工具，选项不同于 ls；近期仓库活动频率较本期其他项目低，下方记录实际时间。",
          "try": "用 15–20 分钟按 README/INSTALL.md 列出无害测试目录，再按文档试长列表及仓库列表，对照文件属性。熟悉选项差异前不替换已有 ls 别名。",
          "help": [
            "查看小仓库的文件类型及 Git 列表信息。",
            "打开文件前比较符号链接条目和目标信息。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-08-06T19:53:22Z。时间仅为活动证据，不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "Krokiet / Czkawka Core",
        "repo": "qarmin/czkawka",
        "stars": 35255,
        "approx": false,
        "evidence": "https://api.github.com/repos/qarmin/czkawka",
        "en": {
          "category": "Duplicate inspection · beginner GUI, careful review",
          "tagline": "Find candidate duplicate or unnecessary files for manual inspection.",
          "use": "The repository now recommends the Krokiet GUI over its legacy Czkawka GTK GUI. It includes duplicate searches by name/size/hash, similar-image tools and other file checks; similarity and exact duplication are different tests.",
          "why": "Recommended as an inspection aid for a known collection. It can identify candidates, while the decision about which copy matters still depends on content and context.",
          "fit": "Free multi-platform tools; licensing and requirements differ by component/frontend, so inspect the chosen package's terms. Krokiet binaries cover Windows 10/11, macOS and supported Linux; similar-video tools require ffmpeg. Scans/cache use disk, CPU and RAM. Deletion/metadata-removal features change files, and similar results are not necessarily redundant. Legacy GTK version 12.0 is its last release.",
          "try": "20–30 minutes: follow the repository's Krokiet README and use only disposable copied files. Scan exact duplicates, open candidate paths and compare contents without deleting. Try one similar-image case separately. Review export/cache behavior before scanning a real collection.",
          "help": [
            "Scan a fabricated folder containing deliberately duplicated test files.",
            "Compare a resized image with its original to learn the difference between similarity and a matching hash."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-16T11:40:07Z at review. This timestamp is activity evidence, not an executed feature or compatibility test."
        },
        "zh": {
          "category": "重复文件查看 · 图形初级，需复核",
          "tagline": "寻找重复或多余文件候选，供人工检查。",
          "use": "仓库当前推荐 Krokiet GUI 替代旧 Czkawka GTK 界面，包含按名称/大小/哈希找重复、相似图片等检查。相似与完全重复是不同测试。",
          "why": "适合检查熟悉的文件集合。工具找候选，哪份有价值仍取决于内容和上下文。",
          "fit": "免费跨平台工具，许可与要求因组件/界面而异，应查所选包条款。Krokiet 提供 Windows 10/11、macOS 和支持 Linux 二进制，相似视频需 ffmpeg。扫描/缓存占磁盘、CPU、内存。删除和去元数据功能会改文件，相似不代表多余。旧 GTK 的 12.0 为最后发行版。",
          "try": "用 20–30 分钟按仓库 Krokiet README，仅在可丢弃副本中扫描精确重复，查看路径和内容，不删除。单独试相似图片，扫描真实集合前检查导出与缓存行为。",
          "help": [
            "扫描故意放入重复测试文件的虚构文件夹。",
            "将缩放图片与原图比较，理解相似与哈希相同的区别。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-16T11:40:07Z。时间仅为活动证据，不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "ImHex",
        "repo": "WerWolv/ImHex",
        "stars": 55901,
        "approx": false,
        "evidence": "https://api.github.com/repos/WerWolv/ImHex",
        "en": {
          "category": "Byte-level inspection · intermediate to advanced",
          "tagline": "Inspect a file's bytes and structured views rather than guessing from its extension.",
          "use": "A hex editor with byte search, typed interpretations, bookmarks, patch management and a pattern language for describing file structures. It also links a web version and detailed documentation.",
          "why": "Useful for learning a small known binary format or checking a header. It is a specialized inspection/editor tool; ordinary documents rarely need this level of detail.",
          "fit": "GPL-2.0 metadata; check package/component terms. Desktop builds and the linked browser version have different runtime/platform requirements; desktop graphics support and plugins may matter. No model needed. Editing bytes can corrupt files, and a pattern's interpretation is only as good as its definition. Not a tool that automatically proves a file is safe.",
          "try": "20–30 minutes: follow https://docs.werwolv.net/ with a tiny non-sensitive sample copied for the exercise. Search a known byte sequence, inspect an integer in both byte orders and add a bookmark. Avoid patch/save actions on the original; this report performs no artifact analysis.",
          "help": [
            "Inspect a fabricated file's first bytes and compare ASCII with hexadecimal.",
            "View a harmless sample through different integer interpretations to understand endianness."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-16T00:37:45Z at review. This timestamp is activity evidence, not an executed feature or compatibility test."
        },
        "zh": {
          "category": "字节检查 · 中高门槛",
          "tagline": "查看实际字节与结构视图，而非仅凭扩展名猜测。",
          "use": "十六进制编辑器，支持字节搜索、类型解释、书签、补丁管理及描述结构的模式语言，也链接网页版与详细文档。",
          "why": "学习已知小型二进制格式、核对文件头时有用。属于专业查看/编辑工具，普通文档通常不需这层细节。",
          "fit": "元数据标 GPL-2.0，组件/包条款另查。桌面构建与所链浏览器版运行要求不同，桌面图形支持和插件可能影响使用，无需模型。改字节可损坏文件，模式解释取决于定义，不会自动证明文件安全。",
          "try": "用 20–30 分钟按 https://docs.werwolv.net/ 查看非敏感微型副本，搜索已知字节，比较两种字节序并加书签，不对原件补丁/保存。本期不执行文件逆向分析。",
          "help": [
            "查看虚构文件起始字节，对照 ASCII 和十六进制。",
            "用不同整数解释查看无害样例，理解字节序。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-16T00:37:45Z。时间仅为活动证据，不代表已执行功能或兼容性测试。"
        }
      },
      {
        "name": "PeaZip",
        "repo": "PeaZip/PeaZip",
        "stars": 8158,
        "approx": false,
        "evidence": "https://api.github.com/repos/PeaZip/PeaZip",
        "en": {
          "category": "Archive management · beginner; star-threshold exception",
          "tagline": "Inspect and create archives through a cross-platform visual interface.",
          "use": "An archive manager supporting many formats, split/join operations, archive browsing and hashing tools. Some formats can be read but not necessarily created by the same backend.",
          "why": "Included below 10,000 stars because a cross-platform GUI and portable packages offer a concrete alternative to command-line archive workflows. This is an explicit exception, supported by recent repository activity.",
          "fit": "LGPLv3 application with Windows, macOS, Linux and BSD packages; bundled backends have their own licenses and format capabilities. CPU/time and extra disk are needed for compression/extraction; no GPU. Not a guarantee that archive contents are harmless. Extraction paths, overwrites and unexpectedly large expanded sizes require review; encryption is not recovery without the password.",
          "try": "15–25 minutes: follow https://peazip.github.io and choose the official package for your OS. With three fabricated files, create a ZIP, inspect it, extract into a new disposable folder and compare content/counts. Do not overwrite original files or use unknown archives for the first exercise.",
          "help": [
            "Create a small ZIP from disposable files and inspect its entries.",
            "Check a downloaded public archive's file list before choosing a separate extraction folder."
          ],
          "maintenance": "Not archived; repository pushed_at=2026-11-13T20:33:46Z at review. This timestamp is activity evidence, not an executed feature or compatibility test."
        },
        "zh": {
          "category": "归档管理 · 初级，星标例外",
          "tagline": "用跨平台图形界面查看和创建归档。",
          "use": "支持多种格式、拆分合并、归档浏览与哈希工具。某些格式可读取，不代表同一后端也可创建。",
          "why": "虽少于 1 万 stars，因跨平台 GUI 和便携包为命令行归档提供明确替代而纳入，近期仓库活动支持这一例外。",
          "fit": "LGPLv3 应用，提供 Windows、macOS、Linux、BSD 包，捆绑后端许可与格式能力各异。压缩/解压需 CPU、时间与额外磁盘，无需 GPU。不保证内容无害；需检查路径、覆盖及异常膨胀体积，丢密码不能靠加密恢复。",
          "try": "用 15–25 分钟按 https://peazip.github.io 选系统官方包，用三个虚构文件建 ZIP，查看后解压到新测试目录，对照内容与数量。首次不覆盖原件、不用未知归档。",
          "help": [
            "用测试文件创建小 ZIP 并检查条目。",
            "先查看公开下载归档的文件列表，再选择独立解压目录。"
          ],
          "maintenance": "核查时未归档，仓库 pushed_at=2026-11-13T20:33:46Z。时间仅为活动证据，不代表已执行功能或兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-18",
    "checkedAt": "2026-11-18 11:15–11:18",
    "pick": {
      "en": "Today follows a local media workflow: record a demonstration with OBS Studio, edit speech with Audacity, extract useful video segments with LosslessCut, inspect or convert files with FFmpeg, and review playback with mpv. Start with the one task you already have; these are alternatives for different stages, not a required five-tool installation.",
      "zh": "今天围绕本地音视频流程：用 OBS Studio 录制演示，用 Audacity 整理语音，用 LosslessCut 提取有用片段，用 FFmpeg 检查或转换文件，再用 mpv 回看。先选择眼前已有的一项任务；五款工具对应不同环节，无需全部安装。"
    },
    "note": {
      "en": "Checked five selected public repositories, their official READMEs, repository metadata and linked official guidance during the stated Asia/Shanghai window. All exceed 10,000 stars and none appeared in the previous 30 days of this archive. Counts are exact API snapshots at this check, not a GitHub-wide ranking. No previous-day snapshots exist for these five, so daily star gains cannot be calculated. Recent pushes and archived=false indicate repository activity, not verified release quality. Features and licensing descriptions follow official sources; priorities, scenarios and suitability are editorial judgments. No recommended software was installed, executed or benchmarked. Suggested trials are for readers, not completed tests. Both language versions are stored locally in the report data.",
      "zh": "在所列北京时间范围内核对了五个公开仓库、官方 README、仓库元数据及所链接的官方指南。全部超过一万 stars，且未在本档案前 30 天出现。星标为本次 API 精确快照，并非 GitHub 全站排名；缺少这五款项目前一日快照，不能计算日增量。近期推送与未归档只能说明仓库有活动，不能证明发布版本质量。功能与许可说明来自官方资料，优先级、场景和适用性属于编辑判断。本期没有安装、运行或性能测试推荐软件；入门步骤供读者尝试，并非已完成的测试。两种语言内容均预先存入报告数据。"
    },
    "projects": [
      {
        "name": "OBS Studio",
        "repo": "obsproject/obs-studio",
        "stars": 79806,
        "approx": false,
        "evidence": "https://api.github.com/repos/obsproject/obs-studio",
        "en": {
          "category": "Screen recording and presentations · Visual setup",
          "tagline": "Compose a screen, camera and microphone into a reusable recording scene.",
          "use": "OBS captures sources, combines them in scenes, encodes video and records locally or streams. A scene can include a window capture, webcam and text, with audio devices selected separately. The official quick-start guide covers the configuration wizard, sources, meters and test recordings: https://obsproject.com/kb/quick-start-guide .",
          "why": "Recommend it when a repeatable demonstration needs more control than a single screen-record button. Saving a scene makes the composition explicit; recording quality still depends on device setup and encoder choices.",
          "help": [
            "Record a software walkthrough with one application window and spoken explanation, then check that menus and pointer actions remain readable.",
            "Prepare a practice presentation with slides and a small camera view, and review microphone balance before making the final recording."
          ],
          "fit": "Fits Windows, macOS and Linux users who can configure sources and permissions; less suitable for someone wanting only a one-click clip or a video editor. OBS itself is free under GPL-2.0-or-later; third-party plugins and streaming services have separate terms. Encoding consumes CPU/GPU and storage; streaming also needs upload bandwidth. Capture methods differ by platform, and a powerful computer does not guarantee a suitable recording configuration.",
          "try": "Allow 25 minutes: use the auto-configuration wizard for recording, add one window and microphone, make a one-minute local sample, then watch it for legibility, silence and missing audio. Change one setting and compare. Keep this trial local; streaming is unnecessary.",
          "maintenance": "GitHub metadata showed archived=false and pushed_at=2026-11-18T01:09:58Z. The README documents GPL-2.0-or-later and links official setup and developer guides; the push timestamp is repository activity, not a release date."
        },
        "zh": {
          "category": "录屏与演示 · 图形界面配置",
          "tagline": "把屏幕、摄像头和麦克风组合成可复用的录制场景。",
          "use": "OBS 可捕获素材源、组合场景、编码视频，并本地录制或推流。一个场景可以包含窗口、摄像头与文字，音频设备另行选择。官方入门指南介绍配置向导、素材源、音量表和试录：https://obsproject.com/kb/quick-start-guide 。",
          "why": "适合需要反复录制演示、希望控制画面组成的人。保存场景可以明确录制布局；实际质量仍取决于设备与编码设置。",
          "help": [
            "录制某个软件窗口并加上语音讲解，随后检查菜单文字和鼠标操作是否看得清。",
            "将幻灯片和小摄像头画面组合成练习演讲录像，正式录制前回听麦克风音量。"
          ],
          "fit": "适合愿意设置素材源和权限的 Windows、macOS、Linux 用户；只想一键录一小段或需要视频剪辑器的人未必需要它。OBS 本身免费，采用 GPL-2.0-or-later；第三方插件与推流服务另有条款。编码消耗 CPU/GPU 和磁盘空间，直播还需上行带宽。不同系统的捕获方式不同，高配置电脑也不代表录制设置必然合适。",
          "try": "用 25 分钟运行面向录制的自动配置向导，添加一个窗口和麦克风，录一分钟本地样片，检查可读性、静音段及漏录音频。只调整一项设置后比较；试用无需直播。",
          "maintenance": "GitHub 元数据显示未归档，最近推送为 2026-11-18T01:09:58Z。README 说明 GPL-2.0-or-later 许可并链接官方配置和开发文档；推送时间不等于发布日期。"
        }
      },
      {
        "name": "Audacity",
        "repo": "audacity/audacity",
        "stars": 19097,
        "approx": false,
        "evidence": "https://api.github.com/repos/audacity/audacity",
        "en": {
          "category": "Audio recording and editing · Beginner-friendly desktop workflow",
          "tagline": "Record speech and arrange audio on a visible multitrack timeline.",
          "use": "Audacity is a desktop multitrack audio editor and recorder. It can capture a microphone and let you edit recorded material in tracks. The official microphone guide explains device selection, mono recording and checking clipping by listening and watching levels: https://support.audacityteam.org/basics/recording-your-voice-and-microphone .",
          "why": "Recommend it for deliberate work on speech recordings when you want to see and review edits. It separates audio preparation from video capture; it cannot repair every problem caused by a poor microphone or distorted input.",
          "help": [
            "Record a short spoken explanation, remove an unwanted opening section and listen to the transition before exporting a copy.",
            "Place two practice narration takes in separate tracks, compare delivery and keep the clearer take for a presentation."
          ],
          "fit": "Fits Windows, macOS and GNU/Linux users editing local audio; not a substitute for video editing or automatic transcription. The application is free and GPLv3, with per-file and third-party exceptions described in LICENSE.txt. A microphone is needed for new recordings, and long multitrack sessions require disk space. The README says master is undergoing major Audacity 4 UI and structural changes, while 3.x work uses audacity3; choose a published release rather than assuming master instructions match it. External plugins or services may have separate prices and terms.",
          "try": "Spend 20–25 minutes with a published release: choose the correct microphone, make a 30-second mono sample, listen for clipping, trim a copy and export it to a new file. Reopen the exported file and compare with the original. Menu names can differ by release.",
          "maintenance": "Metadata showed archived=false and pushed_at=2026-11-17T14:41:12Z. The current README explicitly documents the Audacity 4 transition and the audacity3 branch; activity does not establish that development builds are stable."
        },
        "zh": {
          "category": "音频录制与编辑 · 易入门桌面流程",
          "tagline": "在可视化多轨时间线上录制语音、整理音频。",
          "use": "Audacity 是桌面多轨音频编辑和录制软件，可以录入麦克风并在轨道中编辑素材。官方麦克风指南说明如何选择设备、使用单声道，并结合回听和音量表检查削波：https://support.audacityteam.org/basics/recording-your-voice-and-microphone 。",
          "why": "适合想看清并逐步回听语音剪辑的人。它将音频整理与视频录制分开，但不能修复所有劣质麦克风或输入失真造成的问题。",
          "help": [
            "录一段口头说明，移除不需要的开场部分，导出副本前回听剪接处。",
            "把两次旁白练习放在不同轨道，比较表达，选择更清晰的一次用于演示。"
          ],
          "fit": "适合 Windows、macOS、GNU/Linux 本地音频编辑；不能替代视频剪辑或自动转写。应用免费，采用 GPLv3，逐文件与第三方例外见 LICENSE.txt。新录音需要麦克风，长时间多轨项目需要磁盘空间。README 表示 master 正进行 Audacity 4 界面及结构改版，3.x 工作使用 audacity3；应选正式发布版本，不应假定主分支说明完全对应已安装版本。外部插件和服务可能另有价格与条款。",
          "try": "用 20–25 分钟在正式发布版本中选好麦克风，录 30 秒单声道样片，回听削波，在副本上裁剪并导出新文件。重新打开导出结果，与原件比较；不同版本的菜单名可能不同。",
          "maintenance": "元数据显示未归档，最近推送为 2026-11-17T14:41:12Z。当前 README 明确说明 Audacity 4 迁移与 audacity3 分支；开发活跃不代表开发构建已经稳定。"
        }
      },
      {
        "name": "LosslessCut",
        "repo": "mifi/lossless-cut",
        "stars": 46143,
        "approx": false,
        "evidence": "https://api.github.com/repos/mifi/lossless-cut",
        "en": {
          "category": "Media trimming · Visual tools with codec constraints",
          "tagline": "Extract useful sections and rearrange tracks without routinely re-encoding everything.",
          "use": "This FFmpeg-powered desktop app trims media, merges compatible segments, extracts or replaces tracks, edits metadata and remuxes containers. Its README distinguishes preview playback from exporting the original streams. Official limitations: https://losslesscut.app/docs/troubleshooting .",
          "why": "Recommend it for rough selection from existing recordings when preserving encoded media matters more than adding effects. Copying streams avoids an additional encode in supported operations, but does not imply frame-accurate cuts or universal compatibility.",
          "help": [
            "Keep the useful demonstration section from a long screen recording and inspect both ends of the exported segment.",
            "Extract an audio track from a recording, or remove an unwanted track from a copy before sharing the result."
          ],
          "fit": "Fits desktop Windows, macOS and Linux users doing rough cuts and track operations; not ideal for transitions, titles or guaranteed arbitrary-frame cuts. Manual official downloads are free; paid store versions support development and offer store installation/updates. The repository is GPL-2.0; bundled components have their own licensing. Expect space for input and exported media. Preview codec support varies, keyframes constrain cuts, and merging needs compatible streams. Test exported playback and audio sync; do not delete originals based solely on a successful export message.",
          "try": "In 20 minutes, open a short disposable copy, mark one 15-second segment and export to a new file. Play its start and end in a separate player and compare the requested boundaries and audio sync. If the boundary shifts, read the keyframe-cut section rather than assuming data corruption.",
          "maintenance": "Metadata showed archived=false and pushed_at=2026-11-14T02:45:16Z. The README links maintained feature, download and troubleshooting guides and identifies a solo maintainer; this is activity evidence, not a guarantee of support capacity."
        },
        "zh": {
          "category": "音视频裁剪 · 图形工具，有编解码限制",
          "tagline": "提取有用片段和整理轨道，避免每次都重新编码整段素材。",
          "use": "这款基于 FFmpeg 的桌面应用可裁剪媒体、合并兼容片段、提取或替换轨道、编辑元数据并转换封装。README 区分了预览播放与从原始媒体流导出。官方限制说明：https://losslesscut.app/docs/troubleshooting 。",
          "why": "适合已有录像的粗选，尤其在保留已编码素材比添加特效更重要时。受支持的流复制操作无需再编码，但不代表可以任意帧精确切割，也不保证所有文件兼容。",
          "help": [
            "从很长的录屏中保留有用演示段，并检查导出片段两端是否符合预期。",
            "从录像中提取一条音轨，或在分享前从副本移除不需要的轨道。"
          ],
          "fit": "适合 Windows、macOS、Linux 桌面的粗剪和轨道处理；不适合做转场、字幕特效或要求任意帧精确切割的任务。官方手动下载免费，付费商店版支持开发并提供商店安装和更新。仓库采用 GPL-2.0，内含组件另有许可。需为输入和导出文件预留空间。预览受编解码支持影响，切点受关键帧约束，合并要求流兼容。检查导出播放及音画同步，不要仅因导出提示成功就删除原件。",
          "try": "用 20 分钟打开一个可丢弃的短视频副本，标记 15 秒片段并导出新文件。在另一播放器中检查开头、结尾、切点和音画同步。若切点偏移，先读关键帧切割说明，不要直接认定文件损坏。",
          "maintenance": "元数据显示未归档，最近推送为 2026-11-14T02:45:16Z。README 链接功能、下载及故障指南，并说明由个人维护；这些是活动证据，不保证支持响应能力。"
        }
      },
      {
        "name": "FFmpeg",
        "repo": "FFmpeg/FFmpeg",
        "stars": 67617,
        "approx": false,
        "evidence": "https://api.github.com/repos/FFmpeg/FFmpeg",
        "en": {
          "category": "Media inspection and conversion · Command-line familiarity",
          "tagline": "Inspect streams and perform repeatable audio/video transformations.",
          "use": "The toolkit includes ffmpeg for conversion and streaming, ffprobe for stream inspection and ffplay for simple playback, alongside codec, container and filtering libraries. The official site documents commands at https://ffmpeg.org/ffmpeg.html and identifies this GitHub repository as a mirror at https://ffmpeg.org/download.html .",
          "why": "Recommend it when a visible command and repeatable settings matter: first inspect the file, then decide whether remuxing, stream copying or re-encoding is actually needed. This control comes with a steeper learning curve than a visual editor.",
          "help": [
            "Inspect a recording's video and audio streams before investigating why it fails to play in another application.",
            "Apply the same conversion settings to a small set of presentation clips after validating one representative output."
          ],
          "fit": "Fits command-line users on Linux, Windows and macOS; unsuitable for someone expecting a timeline editor or one universally correct conversion preset. Upstream supplies source and links external binary providers; build features and codec availability differ. Most code is LGPL with optional GPL components; additional build options and dependencies can affect redistribution terms. Source is available without a purchase, but packaging, commercial integration and codec rights require separate consideration. Re-encoding consumes CPU/GPU, time and storage and can reduce quality; stream copy cannot perform arbitrary filtered edits.",
          "try": "Allow 20–30 minutes using a build linked from the official download page. Run ffprobe sample.mp4 on a non-sensitive copy, identify its streams, then try ffmpeg -i sample.mp4 -vn sample.wav to create a separate audio file. Check duration and playback. This example requires a usable input audio stream and is not a universal conversion recipe.",
          "maintenance": "The GitHub mirror was unarchived with pushed_at=2026-11-18T00:26:15Z. The README directs contributions to upstream Forgejo or the mailing list rather than GitHub pull requests. Mirror activity is not a binary-release or compatibility test."
        },
        "zh": {
          "category": "媒体检查与转换 · 需要命令行基础",
          "tagline": "检查媒体流，并以可重复的参数转换音视频。",
          "use": "工具集包括负责转换和推流的 ffmpeg、检查媒体流的 ffprobe、简易播放的 ffplay，以及编解码、封装与滤镜库。官方命令文档为 https://ffmpeg.org/ffmpeg.html ，下载页 https://ffmpeg.org/download.html 明确将该 GitHub 仓库列为镜像。",
          "why": "适合需要明确命令与重复设置的任务：先看文件里有什么流，再决定是否只换封装、复制流或重新编码。相比图形编辑器，这种控制能力也意味着更高学习门槛。",
          "help": [
            "先检查录像的视频和音频流，再调查它为什么不能在另一应用中播放。",
            "先验证一个代表性输出，再对少量演示短片使用一致的转换设置。"
          ],
          "fit": "适合 Linux、Windows、macOS 命令行用户；不适合期待时间线编辑器或万能转换预设的人。上游提供源码并链接外部二进制提供者，不同构建的功能和编解码器支持不同。主体为 LGPL，可选部分为 GPL；其他构建选项及依赖也可能影响再分发条款。源码无需购买，但打包、商业集成及编解码专利权需另行考虑。重新编码消耗 CPU/GPU、时间和存储，且可能损失质量；流复制不能完成任意滤镜编辑。",
          "try": "用 20–30 分钟从官方下载页所链接的渠道选择构建。对非敏感副本运行 ffprobe sample.mp4，识别媒体流，再尝试 ffmpeg -i sample.mp4 -vn sample.wav 生成独立音频文件，检查时长和播放。示例要求输入有可用音轨，不是万能转换方案。",
          "maintenance": "GitHub 镜像未归档，最近推送为 2026-11-18T00:26:15Z。README 指引向上游 Forgejo 或邮件列表贡献，而非 GitHub PR。镜像活动不等于二进制发布或兼容性测试。"
        }
      },
      {
        "name": "mpv",
        "repo": "mpv-player/mpv",
        "stars": 38173,
        "approx": false,
        "evidence": "https://api.github.com/repos/mpv-player/mpv",
        "en": {
          "category": "Media playback and review · Keyboard and optional configuration",
          "tagline": "Review local media with a minimal player and configurable playback behavior.",
          "use": "mpv is a command-line media player supporting many media containers, codecs and subtitle types. It provides a minimal playback interface rather than a full library manager. The README links the manual and installation options: https://mpv.io/manual/master/ and https://mpv.io/installation/ .",
          "why": "Recommend it as a separate playback check after recording or exporting, particularly if you prefer keyboard control and explicit configuration. Successful playback in mpv alone does not establish compatibility with every recipient's device.",
          "help": [
            "Review an exported presentation clip independently from the editor to spot missing audio or an unexpected start point.",
            "Open a local video with its subtitle file and assess legibility and timing before distributing study material."
          ],
          "fit": "Fits users comfortable with a minimal interface on current Linux, Windows 10 1607+ or macOS 10.15+ per README; not a rich media-library or editing suite. Software is free, GPLv2-or-later by default, with LGPLv2.1-or-later available through a restricted build configuration. The installation page lists semi-official and third-party packages, whose packaging varies. CPU/GPU capability matters for high-resolution media; hardware decoding is not enabled by default and is selected with --hwdec. Old hardware and unsupported OS versions are not guaranteed to work.",
          "try": "Spend 15–20 minutes with a package from the installation page: run mpv sample.mp4, practice pause and seek, then load a local subtitle and check its timing. Compare the same clip in its intended destination player. Leave scripts and extensive configuration for later.",
          "maintenance": "Metadata showed archived=false and pushed_at=2026-11-17T13:31:12Z. README states that older releases are unsupported and releases normally receive only security-related maintenance; package choice and version still matter despite active development."
        },
        "zh": {
          "category": "媒体播放与复核 · 键盘操作，可选配置",
          "tagline": "用简洁播放器回看本地素材，并按需配置播放行为。",
          "use": "mpv 是命令行媒体播放器，支持多种封装、编解码与字幕类型，提供简洁播放界面，并非完整媒体库管理器。README 链接手册与安装渠道：https://mpv.io/manual/master/ 、https://mpv.io/installation/ 。",
          "why": "适合作为录制或导出后的独立回看工具，尤其面向偏好键盘控制和明确配置的人。仅在 mpv 中播放成功，不能证明所有接收设备都兼容。",
          "help": [
            "离开编辑器单独播放导出的演示短片，检查是否漏掉音轨或起点不符。",
            "打开本地视频及字幕文件，分发学习资料前检查字幕可读性与时序。"
          ],
          "fit": "适合愿意使用简洁界面的人。README 列出较新 Linux、Windows 10 1607+、macOS 10.15+；它不是功能丰富的媒体库或剪辑套件。软件免费，默认 GPLv2-or-later；受限构建配置可采用 LGPLv2.1-or-later。安装页列有半官方及第三方包，打包方式不同。高分辨率播放取决于 CPU/GPU；硬件解码默认未启用，使用 --hwdec 选择。旧硬件与不受支持的系统不保证可用。",
          "try": "用 15–20 分钟从安装页选择包，运行 mpv sample.mp4，练习暂停和定位，再加载本地字幕检查时间。也在最终目标播放器里比较同一片段，脚本和大量配置留到以后。",
          "maintenance": "元数据显示未归档，最近推送为 2026-11-17T13:31:12Z。README 表示旧版本不再支持，正式版本通常仅处理安全问题；即使开发活跃，所选包和版本仍然重要。"
        }
      }
    ]
  },
  {
    "date": "2026-11-19",
    "checkedAt": "2026-11-19 17:05–17:08",
    "pick": {
      "en": "For handwritten PDF work, start with Xournal++. Choose SiYuan for block links, Trilium for a personal note tree, or Zettlr for a Markdown draft with citations. HedgeDoc is the shared-document alternative and the only star-threshold exception today.",
      "zh": "手写 PDF 批注先看 Xournal++；块引用笔记可看 SiYuan，个人层级知识库可看 Trilium，带引用的 Markdown 写作可看 Zettlr。HedgeDoc 对应共享协作文档，是今天唯一未达星标门槛的例外。"
    },
    "note": {
      "en": "Reviewed six note-oriented candidates plus Standard Notes, selecting five from official READMEs and current repository API metadata. Four exceed 10,000 stars; HedgeDoc's 7,518 is an explicit collaboration-focused exception. All counts are exact check-time snapshots. No prior-day snapshot exists for these projects, so daily growth cannot be calculated. None repeats the archive's previous 30 days. Feature statements follow official sources; scenarios and suitability are editorial judgments. No recommended software was installed or run, and trials are suggestions rather than completed tests. Paid services and optional dependencies are not assumed free. English and Chinese are prepared together without live translation.",
      "zh": "核对六个笔记方向候选及 Standard Notes 的官方 README 和实时仓库 API 元数据，最终选出五款。四款超过一万 stars，HedgeDoc 的 7,518 stars 是基于协作场景的明确例外。星标均为本次核查精确快照；没有这些项目前一日快照，无法计算日增量。与档案前 30 天不重复。功能依据官方资料，场景与适用性属于编辑判断。没有安装或运行推荐软件，入门尝试为建议而非已完成测试。不假定付费服务和可选依赖免费，中英文预先准备，无需实时翻译。"
    },
    "projects": [
      {
        "name": "SiYuan",
        "repo": "siyuan-note/siyuan",
        "stars": 47284,
        "approx": false,
        "evidence": "https://api.github.com/repos/siyuan-note/siyuan",
        "en": {
          "category": "Personal knowledge · Visual block editor",
          "tagline": "Link individual ideas rather than only whole documents.",
          "use": "SiYuan combines a Markdown WYSIWYG block editor, block references, backlinks, PDF annotation links, export and spaced-repetition flashcards. Its local workspace is the starting point; AI writing is optional.",
          "why": "Try it when reusable paragraphs and linked study notes matter. A small connected notebook is a better evaluation than importing an entire archive.",
          "fit": "Desktop Windows/macOS/Linux and mobile apps, plus Docker hosting. AGPLv3 source; most features are free, but some require paid membership (https://b3log.org/siyuan/en/pricing.html). AI API usage may cost extra. Allow storage for assets and backups. Fits personal linked notes, less suited to a requirement that every feature be free or every note remain a plain Markdown file. Export is not the same as native storage; test portability first.",
          "try": "Spend 20 minutes creating two notes with one block reference, one image and one flashcard. Export to Markdown with assets and inspect the result before deciding to migrate.",
          "help": [
            "Connect a definition in reading notes to a worked example without copying the definition.",
            "Create a few flashcards from a topic and check whether review fits your routine."
          ],
          "maintenance": "Official README and repository metadata checked; archived=false, pushed_at=2026-11-19T08:41:59Z. This is repository activity, not a tested release or a guarantee of support."
        },
        "zh": {
          "category": "个人知识管理 · 可视化块编辑器",
          "tagline": "不仅链接整篇文档，也链接具体想法。",
          "use": "SiYuan 将 Markdown 所见即所得块编辑、块引用、双向链接、PDF 批注链接、导出及间隔重复闪卡结合起来，以本地工作空间为起点，AI 写作属于可选功能。",
          "why": "适合需要复用段落和关联学习笔记的人。先评估一个小型关联笔记本，再考虑导入整个档案。",
          "fit": "提供 Windows/macOS/Linux 桌面端、移动应用和 Docker 部署。源码为 AGPLv3；大部分功能免费，部分需付费会员，见 https://b3log.org/siyuan/en/pricing.html 。AI API 可能另收费。需为附件和备份留空间。适合个人关联笔记，不适合要求所有功能免费或所有原生笔记均为纯 Markdown 的需求；导出不等于原生存储，迁移前先测试可移植性。",
          "try": "用 20 分钟建立两篇笔记，添加一个块引用、一张图片和一张闪卡；导出带附件的 Markdown，检查结果后再考虑迁移。",
          "help": [
            "把阅读笔记中的定义关联到解题示例，无需复制定义正文。",
            "从一个主题建立少量闪卡，观察复习方式是否符合习惯。"
          ],
          "maintenance": "已核对官方 README 与仓库元数据；未归档，最近推送为 2026-11-19T08:41:59Z。这表示仓库有活动，不代表已测试发布版本或保证支持。"
        }
      },
      {
        "name": "Trilium Notes",
        "repo": "TriliumNext/Trilium",
        "stars": 39001,
        "approx": false,
        "evidence": "https://api.github.com/repos/TriliumNext/Trilium",
        "en": {
          "category": "Hierarchical knowledge base · Desktop first trial",
          "tagline": "Organize a growing note tree with links, attributes and multiple placements.",
          "use": "Trilium offers rich-text and code notes, a deep hierarchy, full-text search, revisions and attributes. Cloning places the same note in multiple tree locations; a self-hosted server enables synchronization and browser access. Guide: https://docs.triliumnotes.org/ .",
          "why": "Consider it when folder-like organization is useful but duplicating the same material across folders is becoming confusing.",
          "fit": "Free AGPLv3-or-later software for Windows/macOS/Linux; server web access and mobile frontends are available. Hosting and third-party services may cost money. Fits a structured personal database, less suited to plain-file-only workflows or effortless team collaboration. Budget disk space for the database, attachments and backups. Sync versions must match, including third-party mobile clients; old zadam migrations have version constraints. Back up before upgrades.",
          "try": "Use a stable release for a 25-minute trial: create three branches, clone one note into two branches, edit it and verify both placements change. Export a small sample and inspect it; leave server deployment for later.",
          "help": [
            "Place one shared project glossary under both a project and a reference branch using a cloned note.",
            "Keep code snippets beside an explanation, then find the explanation using full-text search."
          ],
          "maintenance": "Official README and repository metadata checked; archived=false, pushed_at=2026-11-19T08:44:20Z. This is repository activity, not a tested release or a guarantee of support."
        },
        "zh": {
          "category": "层级知识库 · 先试桌面端",
          "tagline": "用树、链接、属性和多位置引用整理不断增长的笔记。",
          "use": "Trilium 提供富文本及代码笔记、深层树结构、全文搜索、版本记录和属性。克隆可让同一笔记出现在多个树位置，自托管服务器支持同步与浏览器访问。指南：https://docs.triliumnotes.org/ 。",
          "why": "适合仍喜欢文件夹式结构，但已被多处重复资料困扰的人。",
          "fit": "免费 AGPLv3-or-later 软件，支持 Windows/macOS/Linux，并有服务器网页及移动前端。托管和第三方服务可能收费。适合结构化个人数据库，不适合只接受普通文件或期待无配置团队协作的人。数据库、附件和备份需要磁盘空间。同步版本需匹配，第三方移动客户端也一样；旧 zadam 版本迁移存在限制，升级前先备份。",
          "try": "用正式稳定版做 25 分钟试用：建立三个分支，将一篇笔记克隆到两个位置，编辑并确认两处同步变化。导出少量样例并检查，服务器部署留到以后。",
          "help": [
            "把同一个项目术语表克隆到项目分支与参考资料分支。",
            "将代码片段和解释放在一起，再通过全文搜索找到解释。"
          ],
          "maintenance": "已核对官方 README 与仓库元数据；未归档，最近推送为 2026-11-19T08:44:20Z。这表示仓库有活动，不代表已测试发布版本或保证支持。"
        }
      },
      {
        "name": "Xournal++",
        "repo": "xournalpp/xournalpp",
        "stars": 15690,
        "approx": false,
        "evidence": "https://api.github.com/repos/xournalpp/xournalpp",
        "en": {
          "category": "Handwritten notes and PDF markup · Pen recommended",
          "tagline": "Write diagrams and annotations directly over a page.",
          "use": "Xournal++ supports pressure-sensitive pens, PDF backgrounds, highlighting, text, shapes, layers and export to PDF/PNG/SVG. Audio recording can accompany handwritten notes; optional LaTeX requires a working LaTeX installation.",
          "why": "Choose it when equations, sketches or spatial annotations communicate more clearly than typed paragraphs.",
          "fit": "Free GPL-2.0 software with desktop Linux, Windows and macOS packages. A stylus is useful but extra hardware costs money; large PDFs and audio need storage. Fits handwriting and annotation, not OCR search or a modern collaborative mobile notebook. The README says traditional .xopp files link PDF backgrounds rather than embedding them; retain the PDF with the notes and check your version's format. The separate mobile project has stalled, and macOS installation has caveats documented upstream.",
          "try": "Spend 20 minutes on a two-page PDF copy: add handwriting and a text label on separate layers, save the editable notes, export PDF, reopen both and check annotations. Keep the original PDF alongside the editable file.",
          "help": [
            "Annotate a lecture PDF with a diagram and questions on a separate layer.",
            "Work through a derivation on ruled paper, then export a readable PDF for review."
          ],
          "maintenance": "Official README and repository metadata checked; archived=false, pushed_at=2026-11-15T04:21:41Z. This is repository activity, not a tested release or a guarantee of support."
        },
        "zh": {
          "category": "手写笔记与 PDF 批注 · 推荐数位笔",
          "tagline": "在页面上直接写图解和批注。",
          "use": "Xournal++ 支持压感笔、PDF 背景、高亮、文字、图形、图层和 PDF/PNG/SVG 导出，也能配合手写笔记录音；可选 LaTeX 功能需要可用的 LaTeX 安装。",
          "why": "当公式、草图或空间批注比打字段落更清楚时，可以优先考虑。",
          "fit": "免费 GPL-2.0 软件，提供 Linux、Windows、macOS 桌面包。数位笔有帮助但硬件另收费，大 PDF 和录音需要存储。适合手写批注，不适合 OCR 检索或现代移动协作笔记需求。README 说明传统 .xopp 链接 PDF 背景而非内嵌；应保留背景 PDF，并核对所用版本格式。独立移动项目已停滞，macOS 安装也有上游说明的限制。",
          "try": "用 20 分钟对两页 PDF 副本分别添加手写和文字图层，保存可编辑笔记并导出 PDF，重新打开两种文件检查批注；背景 PDF 与可编辑文件一起保留。",
          "help": [
            "在课件 PDF 的独立图层上画示意图并标记疑问。",
            "在横线纸上推导公式，再导出清晰的 PDF 用于回顾。"
          ],
          "maintenance": "已核对官方 README 与仓库元数据；未归档，最近推送为 2026-11-15T04:21:41Z。这表示仓库有活动，不代表已测试发布版本或保证支持。"
        }
      },
      {
        "name": "Zettlr",
        "repo": "Zettlr/Zettlr",
        "stars": 13937,
        "approx": false,
        "evidence": "https://api.github.com/repos/Zettlr/Zettlr",
        "en": {
          "category": "Research writing · Markdown familiarity helps",
          "tagline": "Draft linked text with citations and publication-oriented exports.",
          "use": "Zettlr combines Markdown writing, full-text search, snippets, Zettelkasten links and reference-manager integration. Export workflows use Pandoc and, for some profiles, LaTeX; official documentation is https://docs.zettlr.com/ .",
          "why": "Recommend it when notes need to become a longer draft with citations and an export target, while keeping text-based authoring.",
          "fit": "Free GPLv3 application for macOS, Windows and Linux; brand assets have separate restrictions. Official builds target 64-bit/ARM combinations listed in README, not 32-bit. Fits Markdown-oriented writing, less suitable for simultaneous team editing or exact word-processor layout during drafting. LaTeX-based export requires additional installation and disk space; templates and export dependencies must be configured, and citation metadata still needs checking.",
          "try": "In 25 minutes, open a small test folder, write two linked Markdown notes, add one citation from your bibliography if available, and try one export profile. Inspect headings and bibliography in the output; if a dependency is missing, record it rather than assuming every profile is ready.",
          "help": [
            "Connect several reading notes to an outline and retrieve a passage using full-text search.",
            "Prepare a short cited draft and inspect whether the intended Word or PDF export preserves the structure."
          ],
          "maintenance": "Official README and repository metadata checked; archived=false, pushed_at=2026-11-18T11:30:17Z. This is repository activity, not a tested release or a guarantee of support."
        },
        "zh": {
          "category": "研究写作 · 熟悉 Markdown 更方便",
          "tagline": "将关联笔记写成带引用、可导出的长文。",
          "use": "Zettlr 集成 Markdown 写作、全文搜索、片段、卡片盒链接和文献管理器对接。导出使用 Pandoc，部分配置需要 LaTeX；官方文档：https://docs.zettlr.com/ 。",
          "why": "适合希望将笔记逐渐写成带引用长文，同时保留文本写作方式的人。",
          "fit": "免费 GPLv3 应用，支持 macOS、Windows、Linux，品牌素材另有限制。官方构建支持 README 列出的 64 位与 ARM 组合，不支持 32 位。适合 Markdown 写作，不适合实时团队协作或要求写作时完全呈现文字处理器版式的人。LaTeX 导出需额外安装和磁盘空间；模板及依赖需要配置，文献元数据仍需检查。",
          "try": "用 25 分钟打开小型测试文件夹，写两篇关联 Markdown 笔记，若已有文献库则加入一个引用，尝试一种导出配置。检查标题与参考文献；若缺少依赖则记录，不要假定所有配置开箱即用。",
          "help": [
            "把多篇阅读笔记连接到大纲，通过全文搜索找回某段内容。",
            "准备一份带引用的短稿，检查目标 Word 或 PDF 导出是否保留结构。"
          ],
          "maintenance": "已核对官方 README 与仓库元数据；未归档，最近推送为 2026-11-18T11:30:17Z。这表示仓库有活动，不代表已测试发布版本或保证支持。"
        }
      },
      {
        "name": "HedgeDoc",
        "repo": "hedgedoc/hedgedoc",
        "stars": 7518,
        "approx": false,
        "evidence": "https://api.github.com/repos/hedgedoc/hedgedoc",
        "en": {
          "category": "Collaborative Markdown · Server setup; star exception",
          "tagline": "Edit shared Markdown notes together in a browser.",
          "use": "HedgeDoc provides real-time collaborative Markdown notes. The official README links a demo and installation guide at https://docs.hedgedoc.org/setup/getting-started/ . The current development branch is the incomplete HedgeDoc 2 rewrite; stable 1.x is maintenance-only.",
          "why": "Included below 10,000 stars because shared live Markdown fills a distinct role beside personal notebooks. Evaluate stable behavior and deployment needs before choosing it for important records.",
          "fit": "Free AGPLv3 source; hosting, database operation, backups and administration still cost resources. Browser access works across desktop systems, subject to instance support. Fits shared Markdown documents, not an offline personal notebook or a feature-complete HedgeDoc 2 production promise. Instance permissions and retention matter. Do not put sensitive material into a public demo; use an instance you control or trust.",
          "try": "Spend 15–20 minutes on a permitted test instance with disposable text: create a note, open a second session, compare edits and access permissions, then preserve the Markdown independently. Server installation may take longer and is outside this short trial.",
          "help": [
            "Use an approved instance to outline meeting notes with headings and action items while participants edit together.",
            "Prepare a small shared workshop handout and export or copy the Markdown for an independent archive."
          ],
          "maintenance": "Official README and repository metadata checked; archived=false, pushed_at=2026-11-19T00:57:26Z. This is repository activity, not a tested release or a guarantee of support."
        },
        "zh": {
          "category": "协作 Markdown · 需服务器配置；星标例外",
          "tagline": "在浏览器中共同编辑 Markdown 笔记。",
          "use": "HedgeDoc 提供实时协作 Markdown 笔记。官方 README 链接演示与安装指南：https://docs.hedgedoc.org/setup/getting-started/ 。当前开发分支是尚未完整实现功能的 HedgeDoc 2 重写，稳定 1.x 仅做维护。",
          "why": "虽未达一万 stars，仍少量例外纳入，因为实时共享 Markdown 与个人笔记本承担不同角色。用于重要记录前需评估稳定版行为和部署需求。",
          "fit": "源码免费，采用 AGPLv3；托管、数据库、备份和管理仍需资源。桌面系统可通过浏览器访问，具体依实例支持。适合共享 Markdown 文档，不适合离线个人笔记或期待 HedgeDoc 2 已全面可用于生产的人。实例权限与保留策略很重要，公开演示不要放敏感材料，应使用可控或可信实例。",
          "try": "用 15–20 分钟在获准的测试实例中输入可丢弃文字，建立笔记，用第二会话比较编辑和访问权限，再独立保存 Markdown。服务器安装可能更久，不属于此短试用。",
          "help": [
            "在获准使用的实例中，参与者共同编辑带标题与行动项的会议提纲。",
            "准备小型共享工作坊讲义，并导出或复制 Markdown 形成独立档案。"
          ],
          "maintenance": "已核对官方 README 与仓库元数据；未归档，最近推送为 2026-11-19T00:57:26Z。这表示仓库有活动，不代表已测试发布版本或保证支持。"
        }
      }
    ]
  },
  {
    "date": "2026-11-20",
    "checkedAt": "2026-11-20 14:13–14:17",
    "pick": {
      "en": "Try Flow Launcher for keyboard navigation or QuickLook for file triage. Files offers a different organization interface; UniGetUI is for reviewing software maintenance. TranslucentTB is an optional appearance tool rather than an essential installation.",
      "zh": "键盘导航可先试 Flow Launcher，筛选文件可试 QuickLook。Files 提供另一种整理界面，UniGetUI 面向软件维护检查；TranslucentTB 是可选外观工具，无需全装。"
    },
    "note": {
      "en": "Selected five of seven researched Windows-oriented repositories using official READMEs and current GitHub metadata; UniGetUI also lists macOS/Linux builds. All five exceed 10,000 stars and do not repeat the archive's previous 30 days. Counts are exact API snapshots at check time, not a ranking or growth trend. No prior-day snapshots exist for these projects, so daily star gains cannot be calculated. Features follow official sources; fit, priorities and scenarios are editorial judgments. No recommended software was installed, run or benchmarked. Trial steps are reader suggestions. Packaging, plugins and managed software can have separate costs and terms. Both languages are prepared offline.",
      "zh": "基于官方 README 和实时 GitHub 元数据，从七个 Windows 方向候选中选出五款；UniGetUI 当前也提供 macOS/Linux 构建。全部超过一万 stars，与档案前 30 天不重复。星标为核查时 API 精确快照，并非排名或增长趋势。缺少这些项目前一日快照，不能计算日增量。功能来自官方资料，适用性、优先级和场景属于编辑判断。没有安装、运行或性能测试推荐软件；入门步骤供读者尝试。分发渠道、插件和所管理软件可能另有费用与条款，两种语言均预先准备。"
    },
    "projects": [
      {
        "name": "UniGetUI",
        "repo": "Devolutions/UniGetUI",
        "stars": 27138,
        "approx": false,
        "evidence": "https://api.github.com/repos/Devolutions/UniGetUI",
        "en": {
          "category": "Software maintenance · Package-source awareness",
          "tagline": "Review several package managers in one interface.",
          "use": "A GUI to discover, install, update and remove packages across managers such as WinGet, Scoop and Chocolatey. It also exports package lists and exposes per-package update controls. Official home: https://devolutions.net/unigetui/ .",
          "why": "Useful when installed software comes from several managers and you want to inspect update sources together.",
          "fit": "Windows-first for Windows 10/11, with macOS and Linux builds now listed in README. Free MIT software; managed packages and third-party repositories retain their own licenses and costs. Needs network access, storage for caches and functioning package managers; installation can need elevation. Not a package trust guarantee or full machine backup. Exported lists do not preserve every application's data. Avoid bulk changes until individual package identity is clear.",
          "try": "Spend 20 minutes reviewing installed-package metadata and one available update, then export a small list without installing it elsewhere. Compare publisher and manager fields. Leave automatic updating disabled during evaluation.",
          "help": [
            "Review which source supplies an installed application before choosing its update.",
            "Export a selected package list as a starting inventory for another machine."
          ],
          "maintenance": "Official README and API checked: archived=false; pushed_at=2026-11-19T21:17:02Z. This is repository activity, not a verified release or a successful compatibility test."
        },
        "zh": {
          "category": "软件维护 · 需要理解包来源",
          "tagline": "在同一界面检查多个包管理器。",
          "use": "提供发现、安装、更新和移除软件包的图形界面，整合 WinGet、Scoop、Chocolatey 等，也可导出包列表及逐包控制更新。官网：https://devolutions.net/unigetui/ 。",
          "why": "适合已使用多个包管理器，希望统一查看更新来源的人。",
          "fit": "以 Windows 10/11 为主，当前 README 也列出 macOS 和 Linux 构建。软件免费、MIT 许可；所管理的软件包和第三方源另有许可及费用。需联网、缓存空间和可用包管理器，安装可能需要提权。不能保证包可信，也不等于整机备份；包清单不保留所有应用数据。身份未核清前不要批量改动。",
          "try": "用 20 分钟查看已安装包元数据及一项可用更新，导出小清单但不在其他机器执行。比较发布者与管理器字段，评估阶段先不启用自动更新。",
          "help": [
            "更新前检查已装应用究竟来自哪个来源。",
            "导出选定包列表，作为另一台电脑的软件清单起点。"
          ],
          "maintenance": "已核对官方 README 与 API：未归档，最近推送为 2026-11-19T21:17:02Z。这是仓库活动证据，不代表已验证发布版本或通过兼容性测试。"
        }
      },
      {
        "name": "Flow Launcher",
        "repo": "Flow-Launcher/Flow.Launcher",
        "stars": 16054,
        "approx": false,
        "evidence": "https://api.github.com/repos/Flow-Launcher/Flow.Launcher",
        "en": {
          "category": "Keyboard navigation · Easy start",
          "tagline": "Launch applications and find files from a keyboard search box.",
          "use": "Flow searches apps, files and settings, performs calculations, opens bookmarks and supports plugins. File search integrates Everything and Windows Index. Official docs: https://flowlauncher.com/docs .",
          "why": "A practical option for repeated navigation when you prefer naming a destination to browsing menus.",
          "fit": "Free MIT software for Windows 10+. Fits keyboard-oriented navigation, not a replacement for a file manager or a guarantee that unindexed content is searchable. Runs in the background and indexing backends use resources. Plugins may require runtimes, external services or paid accounts and can execute code. Configure hotkeys to avoid conflicts; README says no official Microsoft Store release yet.",
          "try": "Use 20 minutes to set a conflict-free hotkey, launch three known apps, locate one indexed file and try a calculation. Stay with built-in functions; record missing search locations before adding plugins.",
          "help": [
            "Open a regularly used application using a short query.",
            "Find a project folder and open its containing location without navigating the whole tree."
          ],
          "maintenance": "Official README and API checked: archived=false; pushed_at=2026-11-15T12:06:06Z. This is repository activity, not a verified release or a successful compatibility test."
        },
        "zh": {
          "category": "键盘导航 · 容易上手",
          "tagline": "从键盘搜索框启动应用、查找文件。",
          "use": "Flow 可搜索应用、文件和设置、计算、打开书签并通过插件扩展。文件搜索对接 Everything 和 Windows Index。官方文档：https://flowlauncher.com/docs 。",
          "why": "适合更喜欢输入目标名称、经常重复导航的人。",
          "fit": "免费 MIT 软件，支持 Windows 10+。适合键盘导航，不替代文件管理器，也不保证未索引内容可搜到。后台运行与索引后端需要资源。插件可能需要运行时、外部服务或付费账户，也能执行代码。应避免快捷键冲突；README 表示尚无官方 Microsoft Store 版本。",
          "try": "用 20 分钟设置无冲突热键，启动三个已知应用，找到一个已索引文件并做一次计算。先用内置功能，记录遗漏搜索位置后再决定是否加插件。",
          "help": [
            "输入短查询打开常用应用。",
            "找到项目文件夹并打开所在位置，无需逐层浏览。"
          ],
          "maintenance": "已核对官方 README 与 API：未归档，最近推送为 2026-11-15T12:06:06Z。这是仓库活动证据，不代表已验证发布版本或通过兼容性测试。"
        }
      },
      {
        "name": "Files",
        "repo": "files-community/Files",
        "stars": 46717,
        "approx": false,
        "evidence": "https://api.github.com/repos/files-community/Files",
        "en": {
          "category": "File organization · Desktop GUI",
          "tagline": "Organize folders with a multitasking-oriented Windows file manager.",
          "use": "Files provides a modern Windows file-management interface with multitasking, file tags and integrations. Its official README is https://github.com/files-community/Files/blob/main/.github/README.md and download page is https://files.community/download .",
          "why": "Consider it if folder organization needs a different visual workflow. Evaluate basic copy and navigation behavior before adopting it for important files.",
          "fit": "MIT-licensed Windows source; the README offers a paid Microsoft Store purchase and a classic installer channel, so open source does not mean every distribution is free. Check current OS requirements on the official download page. Needs desktop memory and storage for copied data. Fits visual file organization, not backup or a promise of compatibility with every Explorer extension. Preview builds may behave differently from stable releases.",
          "try": "Spend 20–25 minutes on a test folder: create two topic folders, copy five sample files, tag a few and reopen them. Compare file counts and contents with the originals. Keep original data until the workflow is understood.",
          "help": [
            "Organize disposable copies of downloaded study materials into topic folders.",
            "Use tags to distinguish draft and reviewed files in a small working collection."
          ],
          "maintenance": "Official README and API checked: archived=false; pushed_at=2026-11-19T22:49:33Z. This is repository activity, not a verified release or a successful compatibility test."
        },
        "zh": {
          "category": "文件整理 · 桌面图形界面",
          "tagline": "用面向多任务的 Windows 文件管理器整理文件夹。",
          "use": "Files 提供现代 Windows 文件管理界面，包含多任务、文件标签和集成。官方 README：https://github.com/files-community/Files/blob/main/.github/README.md ，下载页：https://files.community/download 。",
          "why": "适合希望改变文件夹整理方式的人，重要数据迁移前先验证基础复制与导航行为。",
          "fit": "Windows 源码采用 MIT；README 提供付费 Microsoft Store 购买和经典安装渠道，开源不代表所有分发方式免费。当前系统要求应看官方下载页。需桌面内存和复制文件的空间。适合图形化文件整理，不等于备份，也不保证兼容所有 Explorer 扩展。预览版与稳定版行为可能不同。",
          "try": "用 20–25 分钟在测试文件夹建立两个主题目录，复制五个样例文件、添加少量标签并重新打开。与原件比较数量和内容，掌握流程前保留原始数据。",
          "help": [
            "把下载的学习资料副本按主题整理到文件夹。",
            "对小型工作资料集加标签，区分草稿与已审阅文件。"
          ],
          "maintenance": "已核对官方 README 与 API：未归档，最近推送为 2026-11-19T22:49:33Z。这是仓库活动证据，不代表已验证发布版本或通过兼容性测试。"
        }
      },
      {
        "name": "QuickLook",
        "repo": "QL-Win/QuickLook",
        "stars": 25836,
        "approx": false,
        "evidence": "https://api.github.com/repos/QL-Win/QuickLook",
        "en": {
          "category": "File preview · Easy keyboard workflow",
          "tagline": "Peek at a selected file before opening its full editor.",
          "use": "QuickLook runs in the tray and toggles previews with Space in File Explorer. It supports text, images and other formats, with plugins for additional viewers. Official plugin and distribution guidance: https://github.com/QL-Win/QuickLook/wiki .",
          "why": "Useful for triaging a folder when filenames alone do not identify the right item. Preview is an aid to selection, not proof that an entire document rendered correctly.",
          "fit": "Free GPL-3.0 Windows software. Formats vary by viewer/plugin; Office support may need an additional viewer. Store and installer distributions differ, including Open/Save dialog integration. Needs a background process and resources for large files; third-party plugins have separate dependencies and terms. Not a document editor, a universal-format guarantee or a measured speed improvement.",
          "try": "Spend 15–20 minutes with five non-sensitive sample files: select each and press Space, close with Esc, and compare one preview with its original application. Note unsupported formats before considering any plugin.",
          "help": [
            "Inspect several image candidates before choosing one for a presentation.",
            "Preview text or a supported document while sorting downloaded reference material."
          ],
          "maintenance": "Official README and API checked: archived=false; pushed_at=2026-11-16T18:29:31Z. This is repository activity, not a verified release or a successful compatibility test."
        },
        "zh": {
          "category": "文件预览 · 简单键盘流程",
          "tagline": "打开完整编辑器前先看一眼选中的文件。",
          "use": "QuickLook 在托盘运行，在文件资源管理器按 Space 切换预览，支持文字、图片等，并能通过插件增加查看器。官方插件与分发说明：https://github.com/QL-Win/QuickLook/wiki 。",
          "why": "适合文件名不足以判断内容时快速筛选。预览帮助选择，但不证明整份文档都被正确呈现。",
          "fit": "免费 GPL-3.0 Windows 软件。格式支持取决于查看器与插件，Office 可能需额外查看器。商店版与安装版有区别，包括打开/保存对话框集成。后台进程和大文件需要资源；第三方插件另有依赖与条款。它不是编辑器，不保证任意格式，也未在本期测量速度收益。",
          "try": "用 15–20 分钟选择五个非敏感样例，按 Space 预览、Esc 关闭，将一个预览与原应用比较。先记录不支持格式，再决定是否需要插件。",
          "help": [
            "演示选图前先查看多个候选图片。",
            "整理下载资料时预览文字或受支持文档。"
          ],
          "maintenance": "已核对官方 README 与 API：未归档，最近推送为 2026-11-16T18:29:31Z。这是仓库活动证据，不代表已验证发布版本或通过兼容性测试。"
        }
      },
      {
        "name": "TranslucentTB",
        "repo": "TranslucentTB/TranslucentTB",
        "stars": 20866,
        "approx": false,
        "evidence": "https://api.github.com/repos/TranslucentTB/TranslucentTB",
        "en": {
          "category": "Desktop appearance · Optional customization",
          "tagline": "Change taskbar appearance according to window state.",
          "use": "TranslucentTB changes Windows taskbar color and transparency, with dynamic states for visible/maximized windows, Start and search. Blur support is restricted to Windows 10 and Windows 11 build 22000 in the README.",
          "why": "An optional comfort choice if taskbar appearance distracts you. This is visual customization; no productivity or performance gain is claimed.",
          "fit": "Free GPLv3 utility for Windows 10/11. Microsoft Store distribution is free; the portable ZIP is Windows 11 only. Runs in the background and consumes resources, although the README describes a small footprint; no measurement was made here. Fits appearance preferences, not application launching or file organization. OS/taskbar changes can affect compatibility and transparency can reduce contrast.",
          "try": "Spend 15 minutes trying one static color and one maximized-window mode. Check icon readability over two backgrounds, then exit and confirm the normal taskbar returns. Enable startup only if the appearance remains comfortable.",
          "help": [
            "Use different taskbar appearances with a maximized window and an otherwise empty desktop.",
            "Compare a higher-contrast taskbar color against a busy wallpaper."
          ],
          "maintenance": "Official README and API checked: archived=false; pushed_at=2026-11-05T03:14:58Z. This is repository activity, not a verified release or a successful compatibility test."
        },
        "zh": {
          "category": "桌面外观 · 可选定制",
          "tagline": "根据窗口状态改变任务栏外观。",
          "use": "TranslucentTB 可调任务栏颜色和透明度，并按可见窗口、最大化窗口、开始菜单和搜索等状态变化。README 说明模糊效果仅支持 Windows 10 和 Windows 11 build 22000。",
          "why": "仅作为任务栏外观影响使用舒适度时的可选工具，不宣称提高生产力或性能。",
          "fit": "免费 GPLv3 工具，支持 Windows 10/11。Microsoft Store 分发免费，便携 ZIP 仅限 Windows 11。后台运行会消耗资源，README 虽描述占用较小，本期未测量。适合外观偏好，不负责启动应用或整理文件。系统任务栏变化可能影响兼容性，透明度也可能降低对比度。",
          "try": "用 15 分钟试一种静态颜色与一种最大化窗口模式，在两张背景上检查图标可读性，再退出确认恢复普通任务栏。感觉舒适后再决定是否开机启动。",
          "help": [
            "给最大化窗口与空桌面设置不同任务栏外观。",
            "在复杂壁纸上比较高对比度任务栏颜色。"
          ],
          "maintenance": "已核对官方 README 与 API：未归档，最近推送为 2026-11-05T03:14:58Z。这是仓库活动证据，不代表已验证发布版本或通过兼容性测试。"
        }
      }
    ]
  },
  {
    "date": "2026-11-21",
    "checkedAt": "2026-11-21 18:18–18:21",
    "pick": {
      "en": "Choose Jellyfin for a general media library, Navidrome for music, or Audiobookshelf for long-form audio progress. HandBrake prepares compatible video copies; yt-dlp is an optional command-line tool for permitted archiving. Start with one small collection rather than deploying all three servers.",
      "zh": "综合媒体库选 Jellyfin，音乐库看 Navidrome，长音频进度管理看 Audiobookshelf。HandBrake 用于准备兼容视频副本，yt-dlp 用于获准的命令行归档。先试小型资料集，无需同时部署三套服务器。"
    },
    "note": {
      "en": "Five selected repositories were checked using current official READMEs and GitHub metadata; spotDL was also reviewed, while two other candidate paths were unavailable or redirected. All five exceed 10,000 stars and do not repeat the archive's previous 30 days. Counts are exact check-time API snapshots, not a ranking. No previous-day snapshots exist for these projects, so daily gains cannot be calculated. Features follow official sources; scenarios and suitability are editorial judgments. No recommended code was installed, run or benchmarked. Suggested trials are not completed tests. Hosting, clients, dependencies and media rights have separate requirements. Both language versions are prepared offline.",
      "zh": "依据实时官方 README 与 GitHub 元数据核对五个入选仓库，也查看了 spotDL，另有两个候选路径不可用或重定向。五款均超过一万 stars，与档案前 30 天不重复。星标为核查时 API 精确快照，并非排名；没有这些项目前一日快照，不能计算日增量。功能来自官方资料，场景和适用性属于编辑判断。未安装、运行或测试推荐代码，入门步骤不代表已完成测试。托管、客户端、依赖和媒体使用权各有要求，中英文均预先准备。"
    },
    "projects": [
      {
        "name": "Jellyfin",
        "repo": "jellyfin/jellyfin",
        "stars": 59599,
        "approx": false,
        "evidence": "https://api.github.com/repos/jellyfin/jellyfin",
        "en": {
          "category": "Personal media server · Hosting setup",
          "tagline": "Serve your own media to several devices.",
          "use": "Jellyfin manages and streams media from a dedicated server to browser and app clients. This repository is the backend; the web interface is a separate project. Official installation and quick-start links are in https://jellyfin.org/docs/ .",
          "why": "Consider it when your existing video collection needs a shared library interface instead of separate folders on each device.",
          "fit": "Free GPL-2.0 software without premium feature licenses according to README. Server packages cover major platforms; client support differs. Hardware, disks, electricity and hosting are separate costs. Transcoding can require substantial CPU/GPU resources; direct playback depends on codecs and client compatibility. Fits owned media libraries, not a service that supplies a subscription catalog. Administration and backups remain your responsibility.",
          "try": "In 25–30 minutes, follow the stable-package quick start on a local test server, add a folder with two personal clips and compare browser playback. Inspect whether playback is direct or transcoded. Remote access and a large import can wait.",
          "help": [
            "Browse home-video copies from a second device on your local network.",
            "Give household users separate access to selected media libraries."
          ],
          "maintenance": "Official README and metadata checked: archived=false, pushed_at=2026-11-21T01:33:54Z. This shows repository activity, not a tested release or compatibility result."
        },
        "zh": {
          "category": "个人媒体服务器 · 需部署",
          "tagline": "把自己的媒体提供给多种设备。",
          "use": "Jellyfin 从专用服务器管理和播放媒体，客户端包括浏览器与应用。本仓库是后端，网页界面属于独立项目。官方安装及入门说明见 https://jellyfin.org/docs/ 。",
          "why": "适合已有视频收藏，希望多个设备使用同一媒体库界面的人。",
          "fit": "免费 GPL-2.0 软件，README 表示无付费高级功能许可。服务器包覆盖主要平台，客户端支持不同；硬件、磁盘、电费和托管另算。转码可能需要较多 CPU/GPU，直接播放取决于编码和客户端兼容性。适合自有媒体库，不提供订阅内容目录；管理和备份仍需自己负责。",
          "try": "用 25–30 分钟按稳定包入门指南建立本地测试服务器，只添加两段个人录像并比较网页播放。检查是直接播放还是转码，远程访问和大批量导入留到以后。",
          "help": [
            "在局域网第二台设备浏览家庭录像副本。",
            "给家庭用户分别开放选定媒体库。"
          ],
          "maintenance": "已核对官方 README 和元数据：未归档，最近推送为 2026-11-21T01:33:54Z。这是仓库活动证据，不代表已测试发布版本或兼容性。"
        }
      },
      {
        "name": "Navidrome",
        "repo": "navidrome/navidrome",
        "stars": 24876,
        "approx": false,
        "evidence": "https://api.github.com/repos/navidrome/navidrome",
        "en": {
          "category": "Music library · Self-hosting familiarity",
          "tagline": "Stream a tagged music collection through a browser or compatible client.",
          "use": "Navidrome scans music and metadata, provides a browser player, per-user playlists and play counts, and supports Subsonic-compatible clients and on-the-fly transcoding. Installation: https://www.navidrome.org/docs/installation/ .",
          "why": "Useful when you already have music files and want a focused audio library rather than a broader video server.",
          "fit": "Free GPL-3.0 software on Linux, macOS, Windows and Docker, including Raspberry Pi binaries. Server storage, bandwidth and optional managed hosting cost resources; client apps may have separate pricing. Metadata quality determines organization, and transcoding adds processing load. Not a source of music rights or a streaming subscription catalog. README warns master can be unstable; use a release.",
          "try": "Spend 20–30 minutes with a release and a test folder containing one album you may use. Check album grouping, play one track and create a playlist. If setup exceeds the window, stop after validating the installation configuration rather than importing everything.",
          "help": [
            "Check an album's metadata and artwork while browsing it on a second device.",
            "Keep separate playlists and favourites for two household listeners."
          ],
          "maintenance": "Official README and metadata checked: archived=false, pushed_at=2026-11-21T10:09:13Z. This shows repository activity, not a tested release or compatibility result."
        },
        "zh": {
          "category": "音乐库 · 需自托管基础",
          "tagline": "通过浏览器或兼容客户端播放带标签的音乐收藏。",
          "use": "Navidrome 扫描音乐及元数据，提供网页播放器、逐用户播放列表和播放次数，并支持 Subsonic 兼容客户端及实时转码。安装说明：https://www.navidrome.org/docs/installation/ 。",
          "why": "适合已有音乐文件，希望使用专门音频库而非综合视频服务器的人。",
          "fit": "免费 GPL-3.0 软件，支持 Linux、macOS、Windows、Docker，并有 Raspberry Pi 包。服务器存储、带宽和可选托管需要成本，客户端可能另收费。标签质量影响整理，转码增加处理负载。它不提供音乐授权或订阅曲库；README 警告 master 可能不稳定，应选正式版本。",
          "try": "用 20–30 分钟选择正式版本和一个有权使用的专辑测试目录，检查分组、播放一曲并建列表。若部署超过时间，先验证安装配置，不要直接导入全部收藏。",
          "help": [
            "在第二台设备浏览专辑，检查分组、标签和封面。",
            "为两位家庭听众保留各自播放列表和收藏。"
          ],
          "maintenance": "已核对官方 README 和元数据：未归档，最近推送为 2026-11-21T10:09:13Z。这是仓库活动证据，不代表已测试发布版本或兼容性。"
        }
      },
      {
        "name": "Audiobookshelf",
        "repo": "advplyr/audiobookshelf",
        "stars": 15083,
        "approx": false,
        "evidence": "https://api.github.com/repos/advplyr/audiobookshelf",
        "en": {
          "category": "Audiobooks and podcasts · Server setup",
          "tagline": "Keep listening progress with a self-hosted audio library.",
          "use": "Audiobookshelf serves audiobooks and podcasts, keeps progress per user across devices, fetches metadata, edits chapters and supports podcast episode downloads. It also offers basic ebook support and metadata backups. Docs: https://audiobookshelf.org/docs .",
          "why": "Consider it for long-form listening where resume position and chapter structure matter more than a general music player.",
          "fit": "Free GPL-3.0 server software; hosting, media storage and network use are separate. Use supported server packages/containers and browser/PWA access. Mobile apps are beta; README says the iOS beta is full, so do not rely on immediate iOS enrollment. Directory naming matters, metadata backup is not a complete media backup, and reverse proxies need WebSockets. The Vue frontend is being rewritten to React; development activity does not guarantee UI stability.",
          "try": "Spend 25 minutes on an existing or local test instance: add one authorized book folder, check chapters, play a minute and reopen to verify progress. Inspect backup scope and keep a separate copy of media. Full server deployment may require longer.",
          "help": [
            "Resume a personally recorded course audiobook after switching browser devices.",
            "Organize an authorized podcast subscription and compare episode metadata and progress."
          ],
          "maintenance": "Official README and metadata checked: archived=false, pushed_at=2026-11-19T23:39:43Z. This shows repository activity, not a tested release or compatibility result."
        },
        "zh": {
          "category": "有声书与播客 · 需部署",
          "tagline": "通过自托管音频库保留收听进度。",
          "use": "Audiobookshelf 管理有声书和播客，按用户跨设备保存进度，可获取元数据、编辑章节及下载播客单集，也有基础电子书支持和元数据备份。文档：https://audiobookshelf.org/docs 。",
          "why": "适合重视长音频续播位置和章节结构的人。",
          "fit": "免费 GPL-3.0 服务器软件，托管、媒体空间和网络另需资源。使用受支持服务器包/容器及浏览器/PWA。移动应用仍为 beta，README 表示 iOS beta 已满，不能依赖立即加入。目录命名重要，元数据备份不等于完整媒体备份，反向代理需要 WebSocket。Vue 前端正重写为 React；开发活动不保证界面稳定。",
          "try": "用 25 分钟在已有或本地测试实例添加一本有权使用的书，检查章节、播放一分钟，再重开验证进度。检查备份范围并单独保留媒体副本；完整部署可能需要更久。",
          "help": [
            "切换浏览器设备后继续收听自己录制的课程音频书。",
            "整理获准使用的播客订阅，核对单集元数据及进度。"
          ],
          "maintenance": "已核对官方 README 和元数据：未归档，最近推送为 2026-11-19T23:39:43Z。这是仓库活动证据，不代表已测试发布版本或兼容性。"
        }
      },
      {
        "name": "HandBrake",
        "repo": "HandBrake/HandBrake",
        "stars": 25079,
        "approx": false,
        "evidence": "https://api.github.com/repos/HandBrake/HandBrake",
        "en": {
          "category": "Video conversion · Visual encoding choices",
          "tagline": "Create a compatible video copy from an existing source.",
          "use": "HandBrake transcodes common camera, phone and screen recordings into MP4, MKV or WebM using libraries such as FFmpeg and video encoders. Official documentation: https://handbrake.fr/docs .",
          "why": "A visual alternative when you need to choose conversion settings without writing an FFmpeg command. Evaluate a small output before committing to a long encode.",
          "fit": "Free desktop application for Linux, macOS and Windows. Compiled builds are GPLv2; component and graphic licenses differ, as LICENSE explains. Requires processing time, CPU/GPU capability and space for output. Fits conversion, not a full timeline editor or lossless trimming tool. Re-encoding can reduce quality, hardware support varies and protected inputs are not assumed supported. No size or speed improvement is promised.",
          "try": "Use 20–30 minutes on a short non-sensitive source copy: select a target-oriented preset and new output path, encode a small sample, then inspect text, audio sync and playback on the intended device. Keep the original regardless of the test result.",
          "help": [
            "Make a playback-compatible copy of a personal recording for a target device.",
            "Compare a smaller presentation-video copy against the original for text readability."
          ],
          "maintenance": "Official README and metadata checked: archived=false, pushed_at=2026-11-21T09:14:43Z. This shows repository activity, not a tested release or compatibility result."
        },
        "zh": {
          "category": "视频转换 · 需选择编码参数",
          "tagline": "从已有素材生成兼容的视频副本。",
          "use": "HandBrake 使用 FFmpeg 等库和视频编码器，将相机、手机和录屏等常见素材转为 MP4、MKV 或 WebM。官方文档：https://handbrake.fr/docs 。",
          "why": "适合希望通过图形界面选择转换设置、不想编写 FFmpeg 命令的人，长时间编码前先验证小样。",
          "fit": "Linux、macOS、Windows 免费桌面应用，编译版本采用 GPLv2，组件和图形另有许可，见 LICENSE。需要处理时间、CPU/GPU 和输出空间。适合转换，不是完整时间线编辑器或无损裁剪器。重编码可能损失质量，硬件支持不同，不假定受保护输入可处理；不承诺体积或速度收益。",
          "try": "用 20–30 分钟对一段非敏感素材副本选择面向目标设备的预设和新输出位置，编码短样片，检查文字、音画同步及目标设备播放。无论试用结果如何都保留原件。",
          "help": [
            "给个人录像生成目标设备可播放的副本。",
            "将较小的演示视频副本与原件比较，检查文字清晰度。"
          ],
          "maintenance": "已核对官方 README 和元数据：未归档，最近推送为 2026-11-21T09:14:43Z。这是仓库活动证据，不代表已测试发布版本或兼容性。"
        }
      },
      {
        "name": "yt-dlp",
        "repo": "yt-dlp/yt-dlp",
        "stars": 209514,
        "approx": false,
        "evidence": "https://api.github.com/repos/yt-dlp/yt-dlp",
        "en": {
          "category": "Media archiving · Command-line setup",
          "tagline": "Inspect available media formats and download permitted material reproducibly.",
          "use": "yt-dlp is a command-line downloader with site extractors, format selection, subtitles, output naming and post-processing options. Its official README and wiki document installation and dependencies: https://github.com/yt-dlp/yt-dlp/wiki/Installation .",
          "why": "Useful for authorized archiving when explicit format and naming choices matter. Site support changes frequently, so one successful download does not establish continuing compatibility.",
          "fit": "Available on Windows, macOS and Linux/BSD; Python use currently requires 3.11+. Source is Unlicense, while bundled executables and dependencies have additional licenses, including GPLv3+ in PyInstaller builds. FFmpeg/ffprobe, yt-dlp-ejs and a supported JavaScript runtime are strongly recommended for full functionality. Needs bandwidth and storage; site changes can break extractors. It does not grant download rights or guarantee DRM-protected content access.",
          "try": "Spend 15–25 minutes on one permitted URL: inspect yt-dlp --help and run yt-dlp --list-formats URL before selecting a small download. Verify filename, duration and audio. Stop if the site or account does not permit access; avoid cookies and account setup during this first trial.",
          "help": [
            "List formats for a video you own before choosing an archival copy.",
            "Save an authorized educational recording with a consistent filename and available subtitles."
          ],
          "maintenance": "Official README and metadata checked: archived=false, pushed_at=2026-11-21T00:05:22Z. This shows repository activity, not a tested release or compatibility result."
        },
        "zh": {
          "category": "媒体归档 · 需命令行配置",
          "tagline": "先检查可用格式，再可重复地下载获准资料。",
          "use": "yt-dlp 是命令行下载器，提供站点提取、格式选择、字幕、文件命名和后处理选项。官方 README 与 wiki 说明安装及依赖：https://github.com/yt-dlp/yt-dlp/wiki/Installation 。",
          "why": "适合需要明确格式和命名规则的获准归档。站点支持经常变化，一次成功不代表持续兼容。",
          "fit": "支持 Windows、macOS、Linux/BSD，Python 用法当前要求 3.11+。源码为 Unlicense，打包程序及依赖另有许可，例如 PyInstaller 构建包含 GPLv3+。完整功能强烈建议准备 FFmpeg/ffprobe、yt-dlp-ejs 和受支持 JavaScript 运行时。需要带宽和空间，站点变化可能破坏提取器；工具不授予下载权，也不保证能访问 DRM 内容。",
          "try": "用 15–25 分钟对一个获准 URL 查看 yt-dlp --help，先运行 yt-dlp --list-formats URL，再选择小文件下载，检查文件名、时长及音频。若站点或账户不允许访问则停止，初次试用先不涉及 cookies 和账户配置。",
          "help": [
            "下载自己的视频前，先列出格式并选择归档副本。",
            "将获准保存的教学录像按一致名称归档，并获取可用字幕。"
          ],
          "maintenance": "已核对官方 README 和元数据：未归档，最近推送为 2026-11-21T00:05:22Z。这是仓库活动证据，不代表已测试发布版本或兼容性。"
        }
      }
    ]
  },
  {
    "date": "2026-11-22",
    "checkedAt": "2026-11-22 04:59",
    "pick": {
      "en": "For a camera RAW file, start in darktable to set exposure and color. For repeated exports, choose ImageMagick in a shell, Pillow in Python or sharp in a Node.js build. Try OxiPNG when the PNG artwork is already approved and only the download size is open to change.",
      "zh": "相机 RAW 原片先用 darktable 调曝光和色彩。需要反复导出时，命令行可用 ImageMagick，Python 脚本可用 Pillow，Node.js 构建可用 sharp。如果 PNG 图稿已定，只想减少下载体积，可试 OxiPNG。"
    },
    "note": {
      "en": "Star counts are exact GitHub API snapshots for the five selected repositories. Four exceed 10,000 stars. The archive has no previous-day counts for these projects, so daily gains are unavailable. Features and maintenance details come from official documentation and commits. Scenarios and suggested trials are editorial judgments. No project code was installed or run.",
      "zh": "星标为核查时 GitHub API 返回的五个入选仓库的精确数值，其中四个超过一万星。档案缺少这五个仓库的前一日星标快照，无法计算日增量。功能和维护信息来自官方文档及提交，场景和试用建议属于编辑判断。本次未安装或运行推荐项目。"
    },
    "projects": [
      {
        "name": "ImageMagick",
        "repo": "ImageMagick/ImageMagick",
        "stars": 17909,
        "approx": false,
        "evidence": "https://github.com/ImageMagick/ImageMagick/commit/d31fb69eb28e581ca14ca347c5735b76f143abb5",
        "en": {
          "category": "Command line · Basic shell skills",
          "tagline": "Turn a repeatable image edit into a shell command.",
          "use": "Resize, convert and composite images. A single command can apply several operations in order and write a separate output file.",
          "why": "A saved command lets a second person reproduce the same export dimensions next week.",
          "help": [
            "Scale a folder of screenshots to a common width for a manual.",
            "Arrange test images into a contact sheet to spot cropping errors."
          ],
          "fit": "Free desktop binaries for Windows, macOS and Linux. Suitable for recurring exports. A visual editor is easier for hand retouching. Supported formats depend on the installed delegates, and large images can use temporary disk space.",
          "try": "Allow 15 minutes. On a sample copy, run `magick input.png -resize 800x800 preview.png`. Check the preview dimensions with `magick identify preview.png` and confirm that the aspect ratio is preserved.",
          "maintenance": "Default branch commit d31fb69e has author date 2026-11-21 UTC. The repository is active and unarchived."
        },
        "zh": {
          "category": "命令行 · 需基础终端操作",
          "tagline": "把反复执行的图片处理步骤写成一条命令。",
          "use": "可缩放、转格式及合成图片。一条命令可以按顺序完成多项操作，并另存结果。",
          "why": "保存命令后，同事下周也能按同一尺寸导出。",
          "help": [
            "把说明书截图缩放到统一宽度。",
            "把测试图排成索引图，逐张检查裁切是否偏移。"
          ],
          "fit": "Windows、macOS 和 Linux 均有免费版本，适合反复导出。手工修图用可视化编辑器更方便。可读写的格式取决于安装的外部组件，大图可能占用临时磁盘空间。",
          "try": "预留 15 分钟。对样图副本运行 `magick input.png -resize 800x800 preview.png`，再用 `magick identify preview.png` 核对预览图尺寸，确认长宽比保持一致。",
          "maintenance": "已核对默认分支提交 d31fb69e，作者日期为 2026-11-21（UTC）。仓库处于未归档状态。"
        }
      },
      {
        "name": "Pillow",
        "repo": "python-pillow/Pillow",
        "stars": 14004,
        "approx": false,
        "evidence": "https://github.com/python-pillow/Pillow/commit/5cdbe88ccc3db2067235f6c22d553abb61654997",
        "en": {
          "category": "Python library · Basic Python",
          "tagline": "Make image layout decisions inside a Python script.",
          "use": "Open an image, inspect its dimensions and mode, crop a region, draw labels and save a new file. The Pillow handbook illustrates these operations with small examples.",
          "why": "Choose it when the crop or label depends on a value already computed in Python, such as the page number of a scan.",
          "help": [
            "Crop the same margin from a batch of scanned worksheets.",
            "Add the sample ID below each experiment thumbnail."
          ],
          "fit": "Free open-source library for supported Python environments on major desktop platforms. It requires scripting and memory for decoded pixels. Check image mode before saving, especially when converting transparent images to JPEG.",
          "try": "Allow 20 minutes. Follow the handbook tutorial to open two images in different orientations, print their sizes, call `thumbnail((320, 320))` on each and save as new PNGs. Compare their longest edges.",
          "maintenance": "Default branch commit 5cdbe88c has author date 2026-11-21 UTC. The repository is active and unarchived."
        },
        "zh": {
          "category": "Python 库 · 需 Python 基础",
          "tagline": "在 Python 脚本中按条件决定图片布局。",
          "use": "可以打开图片、读取尺寸和颜色模式、裁切区域、绘制标签并另存。Pillow 手册提供了小型示例。",
          "why": "如果裁切或标签取决于 Python 已算出的值，例如扫描件页码，可以直接在同一脚本中完成。",
          "help": [
            "从一组扫描练习册中裁掉相同宽度的页边。",
            "在每张实验缩略图下方标出样本编号。"
          ],
          "fit": "主要桌面系统上受支持的 Python 环境均可使用这个免费开源库。需要编写脚本，并为解码后的像素预留内存。保存前检查颜色模式，尤其是将透明图转换为 JPEG 时。",
          "try": "预留 20 分钟。按手册教程打开一张横图和一张竖图，打印尺寸，分别调用 `thumbnail((320, 320))` 并另存为 PNG，对比两张图的最长边。",
          "maintenance": "已核对默认分支提交 5cdbe88c，作者日期为 2026-11-21（UTC）。仓库处于未归档状态。"
        }
      },
      {
        "name": "sharp",
        "repo": "lovell/sharp",
        "stars": 32867,
        "approx": false,
        "evidence": "https://github.com/lovell/sharp/commit/9a34cfeda175bb30538157a24a0c681d7180496c",
        "en": {
          "category": "Node.js library · Basic JavaScript",
          "tagline": "Generate several web image sizes during a site build.",
          "use": "The libvips-based module accepts paths, buffers or streams and can resize, crop and encode common web formats within a Node.js application.",
          "why": "An existing JavaScript build can regenerate thumbnails whenever the source photography changes.",
          "help": [
            "Export a small card thumbnail and a wider article image from one photo.",
            "Normalize portrait orientation before generating an image gallery."
          ],
          "fit": "Apache-2.0 module with prebuilt packages for common Windows, macOS and Linux targets. Check the supported runtime and architecture before deployment. Concurrent builds share CPU and memory. A desktop editor suits occasional manual crops.",
          "try": "Allow 20 minutes. Adapt the official resize example to write 320- and 960-pixel-wide WebP files from one large JPEG. Compare both at their intended display sizes and record their byte sizes.",
          "maintenance": "Default branch commit 9a34cfed has author date 2026-11-16 UTC. The repository is active and unarchived."
        },
        "zh": {
          "category": "Node.js 库 · 需 JavaScript 基础",
          "tagline": "在网站构建时生成多种尺寸的配图。",
          "use": "这个基于 libvips 的模块接受路径、缓冲区或数据流，可在 Node.js 应用中缩放、裁切并编码常见网页图片格式。",
          "why": "源照片变动时，现有 JavaScript 构建流程就能重新生成缩略图。",
          "help": [
            "从同一张照片导出列表卡片缩略图和正文大图。",
            "生成图库前，先按方向信息将竖拍照片转正。"
          ],
          "fit": "模块采用 Apache-2.0 许可，为常见 Windows、macOS 和 Linux 平台提供预构建包。部署前应核对运行时和处理器架构。并发构建会共用 CPU 和内存；偶尔手工裁图用桌面编辑器更方便。",
          "try": "预留 20 分钟。修改官方缩放示例，从一张大 JPEG 生成宽 320 和 960 像素的 WebP。在各自预定的显示尺寸下观察，并记录文件字节数。",
          "maintenance": "已核对默认分支提交 9a34cfed，作者日期为 2026-11-16（UTC）。仓库处于未归档状态。"
        }
      },
      {
        "name": "darktable",
        "repo": "darktable-org/darktable",
        "stars": 13486,
        "approx": false,
        "evidence": "https://github.com/darktable-org/darktable/commit/6052ce7dbfadb6c98ad5b9e02a58075cbe8508fe",
        "en": {
          "category": "Desktop photography · Graphical interface",
          "tagline": "Develop a camera RAW file and keep its original for later edits.",
          "use": "Organize photos in the lighttable, edit exposure and color in the darkroom, then export rendered copies. The editing history lets you revisit earlier decisions.",
          "why": "A photographer can compare treatments of one exposure before committing to a finished JPEG.",
          "help": [
            "Recover detail in a dim foreground and compare it with the original rendering.",
            "Apply consistent adjustments to a sequence shot under the same lighting."
          ],
          "fit": "Free GPL desktop software with Windows, macOS and Linux packages. Check camera support before importing a collection. Large RAW files need memory and preview storage. The workflow takes more learning than a one-click photo filter.",
          "try": "Allow 25 minutes. Import one supported RAW sample, adjust exposure, compare before and after, then export a small JPEG. Reopen the RAW in darktable and locate the exposure adjustment in its history.",
          "maintenance": "Default branch commit 6052ce7d has author date 2026-10-21 UTC. The repository is active and unarchived."
        },
        "zh": {
          "category": "桌面摄影 · 图形界面",
          "tagline": "冲洗相机 RAW 文件，保留原片供以后重新调整。",
          "use": "在光台中整理照片，在暗房中调整曝光和色彩，再导出成片。编辑历史方便回看之前的调整。",
          "why": "摄影者可以用同一张原片比较不同处理效果，再决定如何导出 JPEG。",
          "help": [
            "调亮偏暗的前景，对照初始效果检查细节。",
            "给同一光线下连拍的一组照片应用一致的调整。"
          ],
          "fit": "免费 GPL 桌面软件，提供 Windows、macOS 和 Linux 版本。导入整个图库前先确认相机型号受支持。大型 RAW 文件需要内存与预览缓存空间；其工作流比一键滤镜需要更多学习时间。",
          "try": "预留 25 分钟。导入一张受支持的 RAW 样片，调整曝光并对比前后效果，导出一张小尺寸 JPEG。重新打开 RAW，在历史记录中找到刚才的曝光调整。",
          "maintenance": "已核对默认分支提交 6052ce7d，作者日期为 2026-10-21（UTC）。仓库处于未归档状态。"
        }
      },
      {
        "name": "OxiPNG",
        "repo": "oxipng/oxipng",
        "stars": 4330,
        "approx": false,
        "evidence": "https://github.com/oxipng/oxipng/commit/7f95b1ab3c42b3078d9e09934f02f4e8d9a3b934",
        "en": {
          "category": "PNG optimization · Basic shell skills",
          "tagline": "Recompress a finished PNG while preserving its pixel content.",
          "use": "This multithreaded optimizer searches PNG compression settings. Keeping the original and writing a new output makes it easy to measure the savings for each asset.",
          "why": "Included below the 10,000-star preference because it answers a narrower question than resizing or format conversion. Can an already approved PNG ship in fewer bytes?",
          "help": [
            "Reduce the transfer size of a documentation screenshot with fine text.",
            "Check whether a set of UI icons benefits from recompression before release."
          ],
          "fit": "MIT-licensed local CLI for Windows, macOS and Linux. Higher effort consumes additional CPU time and an optimized file may barely shrink. Metadata stripping is optional and can affect downstream use. JPEG photographs need a different tool.",
          "try": "Allow 15 minutes. Run `oxipng -o 2 --out smaller.png input.png` on a sample PNG. Compare dimensions and byte sizes. Repeat on a different screenshot before deciding whether to add the step to a build.",
          "maintenance": "Default branch commit 7f95b1ab has author date 2026-11-13 UTC. The repository is active and unarchived."
        },
        "zh": {
          "category": "PNG 优化 · 需基础终端操作",
          "tagline": "保留像素内容，重新压缩已定稿的 PNG。",
          "use": "这个多线程工具会尝试不同的 PNG 压缩设置。保留原件、另存输出，便于逐张衡量文件体积变化。",
          "why": "本期破例收录这款不足一万星的工具，因为它解决一个更具体的问题：已经定稿的 PNG 在保持像素内容的前提下还能缩小多少？",
          "help": [
            "减小含细小文字的文档截图的传输体积。",
            "发布前检查一组界面图标是否值得重新压缩。"
          ],
          "fit": "MIT 许可的本地命令行工具，支持 Windows、macOS 和 Linux。更高压缩强度消耗更多 CPU 时间，已优化的文件可能几乎不再缩小。删除元数据是可选操作，可能影响后续使用；JPEG 照片需用其他工具。",
          "try": "预留 15 分钟。对样图运行 `oxipng -o 2 --out smaller.png input.png`，比较尺寸和字节数。换一张截图再试，以决定是否值得加入构建流程。",
          "maintenance": "已核对默认分支提交 7f95b1ab，作者日期为 2026-11-13（UTC）。仓库处于未归档状态。"
        }
      }
    ]
  },
  {
    "date": "2026-11-23",
    "checkedAt": "2026-11-23 12:49",
    "pick": {
      "en": "For a checkout form, start with the question you need answered. Vitest can check the total. React Testing Library can check the validation message. MSW can supply a failed payment response. Storybook can isolate the error panel for review. Playwright can follow the shopper from the cart to the confirmation screen.",
      "zh": "以结算表单为例：计算总价的规则可以用 Vitest 检查，表单校验提示用 React Testing Library 验证。MSW 可以模拟支付失败响应，Storybook 可单独展示错误面板供审阅。如果需要验证从购物车到确认页的完整流程，再用 Playwright。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots for these five repositories. Each exceeds 10,000 stars and is new to the previous 30 days of this archive. No previous-day snapshots exist for these projects, so daily gains are unavailable. Features follow official documentation. Scenarios and time estimates are editorial suggestions for a prepared environment. No recommended software was installed or tested.",
      "zh": "星标数取自核查时 GitHub API 对这五个仓库的精确快照。五款均超过一万星，过去 30 天的日报中均未收录。缺少这些项目前一日快照，无法计算日增量。功能依据官方资料；场景和试用时间为编辑建议，假设已有相应开发环境。本次未安装或测试推荐软件。"
    },
    "projects": [
      {
        "name": "Playwright",
        "repo": "microsoft/playwright",
        "stars": 100836,
        "approx": false,
        "evidence": "https://github.com/microsoft/playwright/commit/049226728d2da8054db18b04782a9848b755855e",
        "en": {
          "category": "Browser testing · JavaScript basics",
          "tagline": "Check whether a whole task works in a real browser.",
          "use": "Playwright Test opens pages in Chromium, Firefox or WebKit. Locators select controls by role and name, and assertions can wait for the expected page state.",
          "why": "Choose it when a failure can occur between screens, such as a filter disappearing after navigation.",
          "help": [
            "Check that a selected filter survives opening a detail page and going back.",
            "Verify that a keyboard user can open a dialog and return focus to its trigger."
          ],
          "fit": "Apache-2.0. The Node.js runner supports specified Windows, macOS and Linux versions. Budget disk space for browser binaries and time to start the app. Small arithmetic checks are cheaper to exercise directly.",
          "try": "Allow 25–30 minutes on a supported machine. Point the starter test at a local demo, click a named link and assert the destination heading. Run once in Chromium, then run the same assertion in Firefox.",
          "maintenance": "Default branch commit 04922672 was committed on 2026-11-21 UTC. The repository was unarchived at the time of review."
        },
        "zh": {
          "category": "浏览器测试 · 需 JavaScript 基础",
          "tagline": "在真实浏览器中验证用户能否完成一项任务。",
          "use": "Playwright Test 可在 Chromium、Firefox 或 WebKit 中打开页面。可以按角色和名称定位控件，并用断言等待页面达到预期状态。",
          "why": "如果故障可能发生在页面切换之间，例如返回列表后筛选项消失，可以选它。",
          "help": [
            "打开详情再返回，检查列表是否保留筛选项。",
            "用键盘打开对话框，再关闭它，检查焦点是否回到触发按钮。"
          ],
          "fit": "采用 Apache-2.0 许可。Node.js 运行器支持指定版本的 Windows、macOS 和 Linux。需为浏览器二进制文件预留空间，并启动被测应用。简单计算规则直接做单元测试更省事。",
          "try": "在受支持的机器上预留 25–30 分钟。将示例测试指向本地演示页，点击一个有名称的链接，断言目标页标题。先在 Chromium 中运行，再在 Firefox 中运行同一断言。",
          "maintenance": "默认分支提交 04922672 的提交日期为 2026-11-21（UTC），核查时仓库未归档。"
        }
      },
      {
        "name": "Storybook",
        "repo": "storybookjs/storybook",
        "stars": 91687,
        "approx": false,
        "evidence": "https://github.com/storybookjs/storybook/commit/20075e60242c908616d9ce8783a0686fc0ba896d",
        "en": {
          "category": "Component workshop · Framework setup",
          "tagline": "Give a hard-to-reach interface state its own preview.",
          "use": "A story renders a component with named inputs. Save several stories for one component and switch between them in the browser.",
          "why": "It gives designers and developers a repeatable way to discuss a single state without navigating an entire application.",
          "help": [
            "Compare a short button label with a long translation in a narrow container.",
            "Review the empty state of a list before its data service is ready."
          ],
          "fit": "MIT-licensed core runs locally with a supported framework integration, Node.js and a browser. Hosted visual testing may cost extra. Stories need the same theme or providers as the real component to give a faithful preview.",
          "try": "Allow 20 minutes in a configured project. Add two stories for the same button, changing only the label. Narrow the preview and record the first width at which either label clips.",
          "maintenance": "Default branch commit 20075e60 was committed on 2026-11-20 UTC. The repository was unarchived at the time of review."
        },
        "zh": {
          "category": "组件开发环境 · 需配置框架",
          "tagline": "给难以触发的界面状态建立独立预览。",
          "use": "每个 story 都可用指定输入渲染一个组件。可以为同一组件保存多个具名示例，在浏览器中切换查看。",
          "why": "设计和开发人员可以反复打开同一状态讨论细节，省去每次走完整个应用流程的步骤。",
          "help": [
            "在窄容器内比较按钮短标签和较长译文。",
            "在数据服务就绪前审阅列表的空状态。"
          ],
          "fit": "MIT 许可的核心工具可以本地运行，需要受支持的框架集成、Node.js 和浏览器。托管视觉测试可能另收费。若组件依赖主题或上下文，示例也要配好，预览才有代表性。",
          "try": "在已配置的项目中预留 20 分钟。为同一按钮添加两个示例，只改标签。逐渐缩窄预览，记录首次发生文字截断的宽度。",
          "maintenance": "默认分支提交 20075e60 的提交日期为 2026-11-20（UTC），核查时仓库未归档。"
        }
      },
      {
        "name": "Vitest",
        "repo": "vitest-dev/vitest",
        "stars": 17426,
        "approx": false,
        "evidence": "https://github.com/vitest-dev/vitest/commit/8b0ca603a8342aff1851a37ce0c0ae8cf4fa6b56",
        "en": {
          "category": "Unit testing · JavaScript or TypeScript",
          "tagline": "Check a rule with small inputs and explicit expected results.",
          "use": "Vitest runs test files, supports watch mode and can share Vite configuration with an application. Its assertions suit functions with deterministic outputs.",
          "why": "A small failing case can tell you exactly which boundary input broke after an edit.",
          "help": [
            "Check whether a zero-item cart displays the correct total.",
            "Pin down how a slug formatter handles repeated spaces."
          ],
          "fit": "MIT-licensed Node.js tool. Match the runner to the supported Vite and Node versions. The default Node environment is enough for pure functions. Layout and browser-specific behavior require a suitable browser environment.",
          "try": "Allow 15 minutes. Pick one formatter, write cases for an ordinary string and an empty string, then run Vitest in watch mode. Change one expected value and check that the failure identifies that case.",
          "maintenance": "Default branch commit 8b0ca603 was committed on 2026-11-20 UTC. The repository was unarchived at the time of review."
        },
        "zh": {
          "category": "单元测试 · 需 JavaScript 或 TypeScript 基础",
          "tagline": "用少量输入和明确的预期结果验证规则。",
          "use": "Vitest 执行测试文件，支持监听修改，也可复用应用的 Vite 配置。它的断言适用于输出确定的函数。",
          "why": "修改逻辑后，一个小型失败用例就能指出哪个边界输入出了问题。",
          "help": [
            "检查空购物车的总价。",
            "用用例固定网址短名格式化函数对连续空格的处理。"
          ],
          "fit": "MIT 许可的 Node.js 工具。运行器需与受支持的 Vite 和 Node 版本匹配。纯函数可在默认 Node 环境下测试；页面布局与浏览器特有行为需要相应浏览器环境。",
          "try": "预留 15 分钟。选一个格式化函数，分别测试普通字符串和空字符串，开启监听模式。改动一个预期值，观察失败信息能否指出对应的用例。",
          "maintenance": "默认分支提交 8b0ca603 的提交日期为 2026-11-20（UTC），核查时仓库未归档。"
        }
      },
      {
        "name": "React Testing Library",
        "repo": "testing-library/react-testing-library",
        "stars": 19684,
        "approx": false,
        "evidence": "https://github.com/testing-library/react-testing-library/commit/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800",
        "en": {
          "category": "React component testing · Basic React",
          "tagline": "Test the controls and messages a user can find on screen.",
          "use": "Render a React component into a DOM and query the output by accessible role, name or label. After an interaction, assert that the visible result has changed.",
          "why": "A test written against a named control can survive a refactor that changes internal component state but preserves behavior.",
          "help": [
            "Submit an empty form and find the validation message.",
            "Toggle a disclosure button and check that its details become available."
          ],
          "fit": "MIT-licensed helpers require React, a separate test runner and a DOM environment such as jsdom or a browser. They suit behavior checks. A simulated DOM cannot confirm that text fits on screen.",
          "try": "Allow 20 minutes in a React test project. Render a collapsed disclosure, query its button by role and name, click it and look for the details. Rename an internal state variable and rerun the test.",
          "maintenance": "Default branch commit 20ce75f2 was committed on 2026-08-27 UTC. The repository was unarchived at the time of review."
        },
        "zh": {
          "category": "React 组件测试 · 需 React 基础",
          "tagline": "检查用户能找到的控件和提示。",
          "use": "将 React 组件渲染到 DOM，按无障碍角色、名称或标签查询元素。执行交互后，断言可见结果是否发生预期变化。",
          "why": "如果重构只改内部状态而保留交互行为，按控件名称编写的测试仍可继续使用。",
          "help": [
            "提交空表单并查找校验提示。",
            "点击展开按钮并检查能否找到详细内容。"
          ],
          "fit": "MIT 许可的辅助库需要 React、独立测试运行器，以及 jsdom 或浏览器等 DOM 环境。适合验证行为。模拟 DOM 无法证实文字在屏幕上是否显示得下。",
          "try": "在 React 测试项目中预留 20 分钟。渲染收起的详情组件，按角色和名称找到按钮，点击后查找详细内容。重命名一个内部状态变量，再运行同一测试。",
          "maintenance": "默认分支提交 20ce75f2 的提交日期为 2026-08-27（UTC），核查时仓库未归档。"
        }
      },
      {
        "name": "Mock Service Worker (MSW)",
        "repo": "mswjs/msw",
        "stars": 18359,
        "approx": false,
        "evidence": "https://github.com/mswjs/msw/commit/b3df8504adc30538e9634a46b7303a850a817928",
        "en": {
          "category": "API simulation · JavaScript basics",
          "tagline": "Give the same screen predictable success and error responses.",
          "use": "Request handlers describe responses at the network boundary. Browser development uses a service worker, while Node.js tests can reuse handlers through the Node integration.",
          "why": "Use it when an unusual response is difficult to produce reliably against a shared development server.",
          "help": [
            "Show an empty search result without modifying shared records.",
            "Return a temporary server error and check that the retry control appears."
          ],
          "fit": "MIT-licensed library for supported browsers and Node.js. Local examples need no paid backend. The browser worker must be registered within the correct scope. Simulated responses can drift from the real API contract.",
          "try": "Allow 20–30 minutes with a local demo. Give its list request a handler returning an empty array, then switch that handler to a 503 response. Verify that the page shows different empty and error states.",
          "maintenance": "Default branch commit b3df8504 was committed on 2026-11-18 UTC. The repository was unarchived at the time of review."
        },
        "zh": {
          "category": "API 模拟 · 需 JavaScript 基础",
          "tagline": "为同一界面提供可重复的成功和错误响应。",
          "use": "请求处理器在网络请求层描述响应。浏览器开发环境使用 service worker，Node.js 测试可以通过对应集成复用处理器。",
          "why": "如果共用开发服务器难以稳定返回某种少见的响应，可用它重现该状态。",
          "help": [
            "不改动共享记录就能展示空搜索结果。",
            "模拟临时服务器错误，并检查是否出现重试控件。"
          ],
          "fit": "MIT 许可的库，支持浏览器与 Node.js。本地示例无需付费后端。浏览器端必须在正确的作用域注册 worker。模拟响应可能与真实 API 的约定逐渐偏离。",
          "try": "在本地演示应用中预留 20–30 分钟。让列表请求的处理器先返回空数组，再改为返回 503。检查页面是否分别显示无结果提示和错误提示。",
          "maintenance": "默认分支提交 b3df8504 的提交日期为 2026-11-18（UTC），核查时仓库未归档。"
        }
      }
    ]
  },
  {
    "date": "2026-11-24",
    "checkedAt": "2026-11-24 16:29–16:30",
    "pick": {
      "en": "Start with a library’s monthly loans. Chart.js can show the trend on a plain page. Choose ECharts if readers need to zoom or toggle branches, or Recharts if a React page already owns those controls. Vega-Lite makes the aggregation easy to review. D3 gives you control over every endpoint when comparing two months.",
      "zh": "以图书馆逐月借阅量为例：普通网页用 Chart.js 展示趋势；需要缩放或切换分馆时可用 ECharts；如果控件已在 React 页面中，可用 Recharts。需要审阅聚合方式时选 Vega-Lite；要单独控制两个月份之间每条连线的端点时选 D3。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots for five selected repositories. Four exceed 10,000 stars. Vega-Lite is included for its reviewable chart grammar. None appeared in the preceding 30 days of this archive. Previous-day snapshots for these projects were unavailable, so daily gains cannot be calculated. Features follow official sources. The loan data examples and trial times are editorial suggestions. No recommended project was installed or run.",
      "zh": "星标取自核查时 GitHub API 对五个仓库的精确快照。四个超过一万星，Vega-Lite 因便于审阅的图表语法入选。五款在过去 30 天的日报中均未出现。缺少这些项目前一天的星标快照，无法计算日增量。功能依据官方资料；借阅量示例和试用时长为编辑建议。本次未安装或运行推荐项目。"
    },
    "projects": [
      {
        "name": "Chart.js",
        "repo": "chartjs/Chart.js",
        "stars": 67822,
        "approx": false,
        "evidence": "https://github.com/chartjs/Chart.js/commit/cdfab70bf6466645c252183aeeadcfecd1498d0d",
        "en": {
          "category": "Browser charts · Basic JavaScript",
          "tagline": "Add a monthly trend to a plain HTML page.",
          "use": "Supply month labels and a dataset to a line chart. Chart.js draws into a canvas and can show the value of a point in a tooltip.",
          "why": "A single trend and a few labels fit its built-in chart types with little setup.",
          "help": [
            "Show a library’s monthly loan count beside its annual total.",
            "Add a second series for the prior year and compare the same month across years."
          ],
          "fit": "MIT-licensed browser library. A local HTML page and the library are sufficient for a small chart. Canvas pixels alone do not give screen readers the underlying values, so include a text summary or data table.",
          "try": "Allow 15 minutes. Adapt the official line example to six months of sample loans. Change one count to zero, then to null. Inspect the difference and label missing observations explicitly.",
          "maintenance": "The repository was unarchived at review time. Default branch commit cdfab70b has a commit date of 2026-11-24 UTC."
        },
        "zh": {
          "category": "网页图表 · 需 JavaScript 基础",
          "tagline": "在普通 HTML 页面上展示逐月趋势。",
          "use": "给折线图传入月份标签和一组数值。Chart.js 在画布中绘图，读者可通过提示框查看数据点的值。",
          "why": "只有一条趋势线和几个标签时，内置图表类型就够用，配置也少。",
          "help": [
            "在图书馆全年借阅总量旁展示逐月借阅量。",
            "添加上年序列，比较两年同月借阅量。"
          ],
          "fit": "MIT 许可的浏览器库。小图只需本地 HTML 页面和库文件。单靠画布像素无法让读屏软件读出数值，应附文字摘要或数据表。",
          "try": "预留 15 分钟。把官方折线图示例改成六个月的借阅量，将其中一个值先改为零，再改为 null。观察两次显示的区别，给缺失值加上说明。",
          "maintenance": "核查时仓库未归档。默认分支提交 cdfab70b 的提交日期为 2026-11-24（UTC）。"
        }
      },
      {
        "name": "Apache ECharts",
        "repo": "apache/echarts",
        "stars": 67789,
        "approx": false,
        "evidence": "https://github.com/apache/echarts/commit/34f4d927eafe251f26f63afd3aeefa30f2feba30",
        "en": {
          "category": "Interactive dashboards · JavaScript configuration",
          "tagline": "Let readers explore a time range inside a chart.",
          "use": "Configure axes and series in an option object. A dataZoom control narrows the displayed range, while a legend lets readers choose which series remain visible.",
          "why": "It suits a dashboard where someone needs to move between a long history and a few months without losing the other branches for comparison.",
          "help": [
            "Zoom to the months around a branch renovation to inspect a temporary drop.",
            "Hide the largest branch so changes at two smaller branches are easier to see."
          ],
          "fit": "Apache-2.0 library for web pages, available as a download or npm package. It needs a chart container with a defined size. Dense data and many series warrant testing on the intended device.",
          "try": "Allow 20 minutes. Adapt a line-chart example to two branches and twelve months, add a slider dataZoom, then narrow it to one quarter. Check the month labels and tooltips at both ends.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 34f4d927 has a commit date of 2026-10-04 UTC."
        },
        "zh": {
          "category": "交互式仪表板 · 需编写 JavaScript 配置",
          "tagline": "让读者在图上选取一段时间查看。",
          "use": "在配置对象中定义坐标轴和数据序列，用 dataZoom 控件缩小显示范围，用图例选择要显示的序列。",
          "why": "适合既要回看长期趋势，又要放大几个月并对照多家分馆的仪表板。",
          "help": [
            "放大分馆装修前后的月份，查看借阅量何时下降。",
            "暂时隐藏规模最大的分馆，观察两家小分馆的波动。"
          ],
          "fit": "适用于网页，采用 Apache-2.0 许可，可下载或通过 npm 安装。图表容器需要明确尺寸；数据点和序列很多时，应在目标设备上验证交互表现。",
          "try": "预留 20 分钟。把折线图示例改成两家分馆十二个月的数据，加入滑块式 dataZoom，缩小到一个季度，核对首尾月份的标签和提示数值。",
          "maintenance": "核查时仓库未归档。默认分支提交 34f4d927 的提交日期为 2026-10-04（UTC）。"
        }
      },
      {
        "name": "Vega-Lite",
        "repo": "vega/vega-lite",
        "stars": 5562,
        "approx": false,
        "evidence": "https://github.com/vega/vega-lite/commit/9d3a9a2e87ebbae0a525f1169b85b82fed986a21",
        "en": {
          "category": "Declarative visualization · JSON basics",
          "tagline": "Describe a chart in a text specification that a colleague can review.",
          "use": "Map fields to position and color, choose a mark and specify aggregations. Vega-Lite compiles the description into a Vega specification. The official browser editor can render a small inline dataset.",
          "why": "Included below the usual star threshold because its compact specification makes an analytical choice, such as summing by branch, visible in a review.",
          "help": [
            "Review whether a branch comparison uses total or average monthly loans.",
            "Reuse one specification with next quarter’s records and inspect the changes in version control."
          ],
          "fit": "BSD-3-Clause software. The web editor is enough for a first exercise. Embedding a chart requires the Vega runtime and a compatible embedding setup. Highly bespoke layouts can exceed the grammar’s convenient defaults.",
          "try": "Allow 20 minutes. Open the official bar example in Vega Editor, enter six sample rows with branch and count fields, and encode the sum by branch. Switch sum to mean and explain the changed axis units.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 9d3a9a2e has a commit date of 2026-11-13 UTC."
        },
        "zh": {
          "category": "声明式可视化 · 需 JSON 基础",
          "tagline": "把图表写成同事可以逐行审阅的文本规范。",
          "use": "将字段映射到位置和颜色，选择图形标记并指定聚合方式。Vega-Lite 会将描述编译成 Vega 规范；官方网页编辑器可渲染内嵌的小数据集。",
          "why": "虽然低于通常的一万星门槛，仍收录它，因为按分馆求和等分析选择能直接体现在简短的图表规范中，便于审核。",
          "help": [
            "核对分馆比较采用借阅总数还是月均借阅量。",
            "下季度沿用同一份规范，并在版本控制中核对改动。"
          ],
          "fit": "采用 BSD-3-Clause 许可，首次练习只需网页编辑器。嵌入网页需要 Vega 运行时和兼容的嵌入配置；高度定制的布局可能超出这套语法便于表达的范围。",
          "try": "预留 20 分钟。在 Vega Editor 打开官方柱状图示例，输入六行含分馆和借阅量的数据，按分馆求和绘图。将求和改为均值，再说明纵轴单位如何变化。",
          "maintenance": "核查时仓库未归档。默认分支提交 9d3a9a2e 的提交日期为 2026-11-13（UTC）。"
        }
      },
      {
        "name": "Recharts",
        "repo": "recharts/recharts",
        "stars": 27741,
        "approx": false,
        "evidence": "https://github.com/recharts/recharts/commit/7e99e6fcea9c1bb6b81deab20da7aa60ab6aebee",
        "en": {
          "category": "React components · Basic React",
          "tagline": "Keep a chart and its surrounding React controls on the same data.",
          "use": "Compose an SVG chart from React components for axes, lines, grids and tooltips. Pass records to the chart and bind a series to a field with dataKey.",
          "why": "It is a natural fit when the page already has a branch selector and the same selection should update the chart and a table.",
          "help": [
            "Drive a detail chart from the selected branch in a dashboard.",
            "Reuse one chart component for loans and returns by passing different series keys."
          ],
          "fit": "MIT-licensed React library. Match react-is to the installed React version. Check the dimensions of the parent when using a responsive container. Adding React solely for one chart entails extra setup.",
          "try": "Allow 20 minutes in a React project. Feed six monthly records to a LineChart. Add a selector for loans or returns and have a small table show the same field. After switching, compare the last value in each view.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 7e99e6fc has a commit date of 2026-11-24 UTC."
        },
        "zh": {
          "category": "React 组件 · 需 React 基础",
          "tagline": "让图表与旁边的 React 控件使用同一组数据。",
          "use": "用坐标轴、折线、网格和提示框等 React 组件组合出 SVG 图表。将记录传入图表，再用 dataKey 绑定序列字段。",
          "why": "如果页面已有分馆选择器，且切换后图表和表格都要更新，这种做法便于保持二者一致。",
          "help": [
            "让仪表板的明细图跟随选中的分馆更新。",
            "传入不同的序列字段，让借阅量和归还量共用一个图表组件。"
          ],
          "fit": "采用 MIT 许可，react-is 版本要与已安装的 React 匹配。使用响应式容器时应检查父容器尺寸。若只为一张图引入 React，需要额外配置。",
          "try": "在 React 项目中预留 20 分钟。将六个月的数据传入 LineChart，添加借阅量和归还量选择器，让小表格同步显示同一字段。切换后比对图表与表格中的最后一个值。",
          "maintenance": "核查时仓库未归档。默认分支提交 7e99e6fc 的提交日期为 2026-11-24（UTC）。"
        }
      },
      {
        "name": "D3",
        "repo": "d3/d3",
        "stars": 113998,
        "approx": false,
        "evidence": "https://github.com/d3/d3/commit/7b634fc81455388e8ac4c2f7fbf79b20e16b94a8",
        "en": {
          "category": "Custom graphics · JavaScript and SVG",
          "tagline": "Build a chart whose geometry or labels need individual control.",
          "use": "Scales map values to positions, and a data join associates records with elements. You can use these pieces to draw and update marks in an SVG without adopting a preset chart layout.",
          "why": "Consider D3 when the placement of a label or the way two values are connected carries part of the story.",
          "help": [
            "Connect January and June counts for each branch with a slope line.",
            "Label branch names next to the endpoints and highlight one branch with a distinct stroke."
          ],
          "fit": "Free ISC-licensed JavaScript library for the web. A browser and basic SVG knowledge are enough for the exercise. Layout, label collisions and keyboard interaction need explicit design, which adds work for a routine chart.",
          "try": "Allow 30 minutes if you know SVG. Use three branches and two months. Map counts to a common vertical scale, draw one line per branch and label its June endpoint. Try two equal June counts and inspect the overlap.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 7b634fc8 has a commit date of 2026-11-23 UTC."
        },
        "zh": {
          "category": "定制图形 · 需 JavaScript 和 SVG 基础",
          "tagline": "逐项控制图形位置和标签，绘制定制图表。",
          "use": "比例尺把数值映射为位置，数据绑定把记录关联到图形元素。可以利用这些工具绘制并更新 SVG 标记，自行决定布局。",
          "why": "如果标签放在哪里、两个数值怎样连起来本身就是叙述的一部分，D3 值得考虑。",
          "help": [
            "用斜线连接每家分馆一月和六月的借阅量。",
            "在端点旁标注分馆名称，用不同线型突出其中一家。"
          ],
          "fit": "适用于网页的免费 JavaScript 库，采用 ISC 许可。练习只需浏览器和基本 SVG 知识。布局、标签重叠和键盘交互需自行设计，绘制常规图表时工作量较大。",
          "try": "熟悉 SVG 的读者可预留 30 分钟。选三家分馆和两个月，将借阅量映射到同一纵轴，每家画一条线并标注六月端点。令两家六月数值相同，检查标签重叠情况。",
          "maintenance": "核查时仓库未归档。默认分支提交 7b634fc8 的提交日期为 2026-11-23（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-11-25",
    "checkedAt": "2026-11-25 17:45–17:46",
    "pick": {
      "en": "Pick the task that matters for your next book. Use calibre to clean up a collection or Calibre-Web to make an existing library browsable on another device. KOReader gives you control over a difficult page on an e-ink screen. Koodo Reader can turn highlights into a reading log, while Readest puts two editions side by side.",
      "zh": "可以按下一本书的阅读任务选工具。书目杂乱用 calibre 整理，有了书库再用 Calibre-Web 供其他设备浏览。墨水屏遇到难读的版面可试 KOReader；想把高亮整理成读书记录可试 Koodo Reader；对照两个版本可用 Readest。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots for the five selected repositories. All exceed 10,000 stars and are new to the preceding 30 days of this archive. There is no previous-day snapshot for these projects, so daily star gains are unavailable. Features and activity were checked against official project sources. The scenarios and trial times are editorial suggestions. No recommended software was installed or run.",
      "zh": "星标为本次核查时 GitHub API 返回的五个入选仓库的精确数值，均超过一万星，过去 30 天的日报中均未收录。缺少这些项目前一日的星标快照，无法计算日增量。功能与维护记录依据官方资料核对，场景和试用时长为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "calibre",
        "repo": "kovidgoyal/calibre",
        "stars": 26521,
        "approx": false,
        "evidence": "https://github.com/kovidgoyal/calibre/commit/3ff561d7e9d884f99c824f728703fe299d463e2d",
        "en": {
          "category": "Desktop library · Graphical interface",
          "tagline": "Give a folder of ebooks a searchable catalog.",
          "use": "Import books, edit title and author metadata, view them locally, and convert supported formats for a reading device. The catalog keeps multiple formats of a title together.",
          "why": "Start here when inconsistent author names or filenames make a collection hard to search.",
          "help": [
            "Give the volumes of a series a common series name and a reading order.",
            "Keep an EPUB original alongside a converted copy for a second device."
          ],
          "fit": "Free GPL desktop application for Windows, macOS and Linux. Allow disk space for the library and converted copies. Conversion of a fixed-layout PDF may scramble columns or footnotes. A single book that already opens well needs little catalog work.",
          "try": "Set aside 20 minutes. Import two public-domain EPUBs into a small library, standardize the author spelling and add a tag. Search by that tag, then open each result to check that its title matches the cover.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 3ff561d7 has a commit date of 2026-11-25 UTC."
        },
        "zh": {
          "category": "桌面书库 · 图形界面",
          "tagline": "把散放在文件夹里的电子书整理成可检索的书库。",
          "use": "可导入书籍、编辑书名与作者、在本地阅读，并为阅读设备转换受支持的格式。同一本书的多种格式可归在一条书目下。",
          "why": "如果同一作者有多种写法，或文件名很难辨认，先从整理书目入手。",
          "help": [
            "给同一套书填写统一的丛书名和卷号，按顺序阅读。",
            "为另一台设备转换一份副本，并与 EPUB 原件放在同一条书目下。"
          ],
          "fit": "免费的 GPL 桌面应用，支持 Windows、macOS 和 Linux。书库和转换副本都需要磁盘空间。固定版式 PDF 转换后可能出现分栏或脚注错位；如果只读一本且已能正常打开，建库的收益有限。",
          "try": "预留 20 分钟。在小型书库中导入两本公版 EPUB，统一作者名的写法并加标签。按标签检索，打开两条结果，核对书名与封面是否一致。",
          "maintenance": "核查时仓库未归档，默认分支提交 3ff561d7 的提交日期为 2026-11-25（UTC）。"
        }
      },
      {
        "name": "KOReader",
        "repo": "koreader/koreader",
        "stars": 31317,
        "approx": false,
        "evidence": "https://github.com/koreader/koreader/commit/25183e27bcb3f14f1bd7e36c23196894da2cdc2c",
        "en": {
          "category": "E-ink reading · Device-specific setup",
          "tagline": "Make a dense page easier to read on a small screen.",
          "use": "KOReader adjusts margins, line spacing and contrast. It also offers zoom for fixed pages and reflow for PDF or DjVu scans. Its paginated menus are designed for e-ink screens.",
          "why": "It is worth trying when wide margins or small fixed text make you pan across every line.",
          "help": [
            "Adjust spacing in an EPUB until a paragraph is comfortable to follow on your device.",
            "Compare zoom and reflow on a two-column public-domain scan and check the reading order."
          ],
          "fit": "Free AGPL software with builds for Android, Linux and selected e-readers. Installation depends on the exact model and firmware. Tables, illustrations and columns can lose context during reflow. Android is a convenient trial platform if the e-reader needs extra setup.",
          "try": "Allow 15–20 minutes on a supported device with the reader ready. Open one scanned page, fit its content to the width, then turn reflow on. Read a paragraph across a column break and choose the mode that preserves the intended order.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 25183e27 has a commit date of 2026-11-24 UTC."
        },
        "zh": {
          "category": "墨水屏阅读 · 需按设备配置",
          "tagline": "让排版密集的页面在小屏幕上更易读。",
          "use": "可调整页边距、行距和对比度。固定页面可以缩放，PDF 或 DjVu 扫描件可尝试重排；分页菜单针对墨水屏设计。",
          "why": "如果页面留白太多，或字号固定导致每行都要横向移动，可以用它试读。",
          "help": [
            "在自己的设备上调整 EPUB 行距，直到能舒适地逐段阅读。",
            "对双栏公版扫描件分别试用缩放和重排，检查阅读顺序。"
          ],
          "fit": "免费的 AGPL 软件，支持 Android、Linux 与部分电子阅读器。安装方式取决于具体型号和固件。重排时表格、插图和分栏可能失去上下文；若阅读器配置繁琐，可先在 Android 上试用。",
          "try": "在已装好软件的受支持设备上预留 15–20 分钟。打开一页扫描件，先让内容适应屏宽，再开启重排。读一段跨栏文字，选择能保持原文顺序的模式。",
          "maintenance": "核查时仓库未归档，默认分支提交 25183e27 的提交日期为 2026-11-24（UTC）。"
        }
      },
      {
        "name": "Koodo Reader",
        "repo": "koodo-reader/koodo-reader",
        "stars": 28972,
        "approx": false,
        "evidence": "https://github.com/koodo-reader/koodo-reader/commit/3f8726f874c7f34779b66f5eca7b53f6f1feafcc",
        "en": {
          "category": "Reading notes · Graphical interface",
          "tagline": "Take highlighted passages and your own comments out of the reader.",
          "use": "Koodo imports EPUB, PDF and other formats, and supports bookmarks, highlighting and notes. Export options include Markdown and CSV, which let you work with excerpts in a text editor or spreadsheet.",
          "why": "Choose it when the deliverable is a reading log you can keep working on after closing the book.",
          "help": [
            "Collect passages from one chapter in Markdown for a discussion outline.",
            "Open exported notes in a spreadsheet and group comments by theme."
          ],
          "fit": "Windows, macOS, Linux, Android, iOS and web versions are available. Basic reading has a free tier. The official plan comparison lists a 20-book free mobile limit and cross-device library sync under Pro. Keep space for imports and exports. Check the plan if you intend to carry a large mobile library. See https://www.koodoreader.com/en/pricing .",
          "try": "Allow 15 minutes. Import a sample EPUB, highlight two passages and add your own question to one. Export the notes as Markdown and check whether you can distinguish each excerpt from your comment without reopening the book.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 3f8726f8 has a commit date of 2026-11-25 UTC."
        },
        "zh": {
          "category": "阅读笔记 · 图形界面",
          "tagline": "把书中的高亮段落和自己的评论一起导出。",
          "use": "可导入 EPUB、PDF 等格式，添加书签、高亮和笔记。导出格式包括 Markdown 和 CSV，可在文本编辑器或表格中继续处理摘录。",
          "why": "如果读完还要整理一份读书记录，可优先试它的导出功能。",
          "help": [
            "将一章的摘录汇集成 Markdown，用于整理讨论提纲。",
            "用表格打开导出的笔记，再按主题归类评论。"
          ],
          "fit": "提供 Windows、macOS、Linux、Android、iOS 和网页版本。基础阅读有免费档。官方方案表列出免费移动端最多 20 本，跨设备书库同步属于 Pro。导入与导出需要存储空间；打算在手机上保存大量书籍时，应先核对方案。见 https://www.koodoreader.com/en/pricing 。",
          "try": "预留 15 分钟。导入一本示例 EPUB，高亮两段文字，给其中一段写下自己的问题。将笔记导出为 Markdown，检查能否在不重新翻书的情况下区分摘录和评论。",
          "maintenance": "核查时仓库未归档，默认分支提交 3f8726f8 的提交日期为 2026-11-25（UTC）。"
        }
      },
      {
        "name": "Readest",
        "repo": "readest/readest",
        "stars": 26665,
        "approx": false,
        "evidence": "https://github.com/readest/readest/commit/f30a6d91a96d4305564fbe0dcf7596256c3b9564",
        "en": {
          "category": "Parallel reading · Graphical interface",
          "tagline": "Read a passage beside its translation or commentary.",
          "use": "Parallel Read displays two documents in separate panes. Search, bookmarks and highlights help locate corresponding passages even when editions use different pagination.",
          "why": "It suits a comparison in which you frequently return to the exact wording of a second text.",
          "help": [
            "Compare two public-domain translations of the same paragraph.",
            "Keep a commentary open beside the primary text and mark a point of disagreement."
          ],
          "fit": "The AGPL reader runs on desktop, mobile and the web. Two panes benefit from a wide screen. Local reading is free. The free plan lists 500 MB of cloud sync storage, with larger quotas on paid plans. See https://readest.com/pricing .",
          "try": "Allow 20 minutes on a laptop. Open two editions side by side, find the same paragraph by its opening words and highlight one difference in each. Check whether both texts remain readable at your preferred font size.",
          "maintenance": "The repository was unarchived at review time. Default branch commit f30a6d91 has a commit date of 2026-11-25 UTC."
        },
        "zh": {
          "category": "对照阅读 · 图形界面",
          "tagline": "把原文与译文或评注并排阅读。",
          "use": "并排阅读功能可在两个窗格中显示两份文档。即使版本页码不同，也可以用搜索、书签和高亮找到对应段落。",
          "why": "如果阅读时频繁切换到另一份文本核对措辞，双栏能让两段原文同时可见。",
          "help": [
            "比较两份公版译文对同一段落的译法。",
            "将评注与原文并列，标出两者观点不同之处。"
          ],
          "fit": "这款 AGPL 阅读器可在桌面、移动设备和网页上使用，宽屏更适合并排显示。可免费本地阅读；免费方案列有 500 MB 云同步空间，付费方案提供更高配额。见 https://readest.com/pricing 。",
          "try": "在笔记本电脑上预留 20 分钟。并排打开两个版本，根据段首文字定位同一段落，分别标出一处差异。调到平常使用的字号，检查两个窗格能否舒适阅读。",
          "maintenance": "核查时仓库未归档，默认分支提交 f30a6d91 的提交日期为 2026-11-25（UTC）。"
        }
      },
      {
        "name": "Calibre-Web",
        "repo": "janeczku/calibre-web",
        "stars": 18618,
        "approx": false,
        "evidence": "https://github.com/janeczku/calibre-web/commit/79d35711d73491881ecd2b13ded02c277543dbcb",
        "en": {
          "category": "Self-hosted catalog · Server setup",
          "tagline": "Browse an existing calibre library from a second device.",
          "use": "Calibre-Web reads a valid calibre database and exposes a searchable catalog, browser reader and OPDS feed. Per-user permissions control actions such as downloading a book.",
          "why": "Consider it when several readers need access to the same collection and someone can maintain the host.",
          "help": [
            "Browse a household library on a tablet while its files stay on the home server.",
            "Let an OPDS-compatible reading app find a title from a shared catalog."
          ],
          "fit": "GPL-licensed web application. It needs a running host with access to the book files and metadata.db, plus a browser or compatible client. Budget for storage, backups and uptime. Optional format conversion needs calibre binaries. A single offline reader usually has little use for this setup.",
          "try": "Allow 25–30 minutes with an available host and a two-book test library. Follow the local quick start, point it at the test library and change the initial administrator password. Create a reader account and verify which of the two titles it can browse and download.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 79d35711 has a commit date of 2026-11-22 UTC."
        },
        "zh": {
          "category": "自托管书目 · 需配置服务器",
          "tagline": "在另一台设备上浏览已有的 calibre 书库。",
          "use": "Calibre-Web 读取有效的 calibre 数据库，提供可搜索的书目、网页阅读器和 OPDS 馈送。可以按用户设置下载等操作权限。",
          "why": "当多人要访问同一收藏，且有人能维护主机时，值得考虑。",
          "help": [
            "文件留在家庭服务器上，用平板浏览家里的书目。",
            "让支持 OPDS 的阅读应用直接在共享目录里找到书籍。"
          ],
          "fit": "GPL 许可的网页应用。需要可读取书籍文件和 metadata.db 的常开主机，以及浏览器或兼容客户端。需考虑存储、备份和主机在线时间。可选的格式转换需要 calibre 程序。仅在一台离线设备上阅读时，这种部署的用途有限。",
          "try": "在已有主机和含两本书的测试书库上预留 25–30 分钟。按本地快速入门配置测试书库，更改初始管理员密码。创建读者账号，实际查看它能浏览和下载哪几本书。",
          "maintenance": "核查时仓库未归档，默认分支提交 79d35711 的提交日期为 2026-11-22（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-11-26",
    "checkedAt": "2026-11-26 10:27–10:29",
    "pick": {
      "en": "For a workshop with optional explanations, try a vertical slide stack in reveal.js. Choose Slidev when the code example changes with the lesson. A terminal talk can use presenterm for the slides and asciinema for a rehearsed command sequence. Choose impress.js when moving between locations on an overview helps explain their relationship.",
      "zh": "有备用讲解页的课程可用 reveal.js 的纵向页组；代码示例经常随课程更新时可用 Slidev。终端课程可用 presenterm 放映讲稿，用 asciinema 回放排练好的命令序列。若要通过全景和局部之间的移动解释位置关系，可选 impress.js。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots for these five repositories. Four exceed 10,000 stars. The archive has no previous-day counts for them, so daily gains are unavailable. All five are new to the preceding 30 days of this archive. Features and commit dates come from official sources. The use cases and trial times are editorial suggestions. No recommended project was installed or run.",
      "zh": "星标为本次核查时 GitHub API 对五个入选仓库的精确快照，其中四款超过一万星。缺少这些项目前一天的快照，无法计算日增量。五款在过去 30 天的日报中均未收录。功能和提交日期依据官方资料；场景和试用时长为编辑建议。本次未安装或运行推荐项目。"
    },
    "projects": [
      {
        "name": "reveal.js",
        "repo": "hakimel/reveal.js",
        "stars": 72635,
        "approx": false,
        "evidence": "https://github.com/hakimel/reveal.js/commit/e240e175232fa2de660a02bc0d7bf5f655b159bb",
        "en": {
          "category": "Browser slides · Basic HTML",
          "tagline": "Keep an optional explanation one keystroke away.",
          "use": "Nested HTML sections form vertical slide stacks. Left and right move through the main topics, while up and down open supporting slides. Speaker notes can hold cues for each topic.",
          "why": "A speaker can prepare a short route through a talk and still answer a detailed question without hunting through an appendix.",
          "help": [
            "Place a worked example directly below the formula it explains.",
            "Keep a measurement method under a results slide for questions about how the number was obtained."
          ],
          "fit": "MIT-licensed HTML framework for modern browsers. Local slides can use bundled assets. Budget time for HTML edits and rehearsal of keyboard navigation. PDF handouts flatten the interactive route into pages.",
          "try": "Allow 20 minutes. Make three top-level slides and put one detail slide below the second. Rehearse once using only the right arrow, then repeat and visit the detail. Check which slide appears when you continue right.",
          "maintenance": "The repository was unarchived at review time. Default branch commit e240e175 has a commit date of 2026-09-30 UTC."
        },
        "zh": {
          "category": "浏览器幻灯片 · 需 HTML 基础",
          "tagline": "让备用讲解页离主线只差一次按键。",
          "use": "嵌套的 HTML section 可以组成纵向页组。左右键切换主题，上下键查看补充页；每个主题的讲解提示可以写入演讲者备注。",
          "why": "讲者可以先按短路线讲完，也能在被追问时就地展示细节，省去翻找附录。",
          "help": [
            "将完整算例放在对应公式正下方。",
            "在结果页下方放测量方法，方便回答数字从何而来。"
          ],
          "fit": "采用 MIT 许可，运行于现代浏览器，本地放映可以使用随稿保存的资源。需预留时间修改 HTML 并排练按键操作。导出 PDF 后，交互路线会变成逐页阅读。",
          "try": "预留 20 分钟。建三个主线页，在第二页下方加一页细节。先只用右键讲一遍，再排练一次并进入补充页，核对按右键后会到哪一页。",
          "maintenance": "核查时仓库未归档，默认分支提交 e240e175 的提交日期为 2026-09-30（UTC）。"
        }
      },
      {
        "name": "Slidev",
        "repo": "slidevjs/slidev",
        "stars": 49639,
        "approx": false,
        "evidence": "https://github.com/slidevjs/slidev/commit/437f139ccd4c8482a193b217922e7800a5b3baec",
        "en": {
          "category": "Technical talks · Markdown and Node.js",
          "tagline": "Explain a code change in slides you can review alongside the code.",
          "use": "Write slides in Markdown with highlighted code blocks. The Vite preview updates as you edit, and Vue components can add interaction where an example needs it.",
          "why": "A small change to a code example is easy to locate in a text diff before a workshop.",
          "help": [
            "Step through two versions of a function while highlighting the changed lines.",
            "Let learners vary an input in a Vue component and inspect the result on the slide."
          ],
          "fit": "MIT-licensed. Use the online starter or a local Node.js environment meeting the README requirements. Themes and components add dependencies. Interactive controls need the browser version during a talk, so inspect static exports separately.",
          "try": "Allow 20 minutes. Open the official starter, make a two-slide explanation of a small function and highlight the line that changes its result. Edit that line and check both the browser preview and the exported page for readability.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 437f139c has a commit date of 2026-11-05 UTC."
        },
        "zh": {
          "category": "技术演讲 · 需 Markdown 和 Node.js 基础",
          "tagline": "把代码改动写成可以随源码一起审阅的讲稿。",
          "use": "用 Markdown 和高亮代码块编写幻灯片。编辑时 Vite 预览随之更新；示例需要交互时，可嵌入 Vue 组件。",
          "why": "开课前若改动了某个代码示例，同事可以在文本差异中直接找到它。",
          "help": [
            "逐步展示函数的两个版本，并突出改动的行。",
            "让学员在幻灯片内的 Vue 组件中改动输入并观察结果。"
          ],
          "fit": "采用 MIT 许可，可用在线起步项目，或使用符合 README 要求的本地 Node.js 环境。主题和组件会引入依赖。现场使用交互控件需要浏览器版本，静态导出稿需单独核对。",
          "try": "预留 20 分钟。打开官方起步项目，用两页解释一个小函数，标出影响结果的那行代码。修改这一行，在浏览器预览和导出页中分别检查字体与换行。",
          "maintenance": "核查时仓库未归档，默认分支提交 437f139c 的提交日期为 2026-11-05（UTC）。"
        }
      },
      {
        "name": "asciinema",
        "repo": "asciinema/asciinema",
        "stars": 17989,
        "approx": false,
        "evidence": "https://github.com/asciinema/asciinema/commit/e2c66002a208bfb33f218461967b4cce79cbacbc",
        "en": {
          "category": "Terminal recording · Basic shell skills",
          "tagline": "Replay a command-line demonstration at the audience’s pace.",
          "use": "The CLI records terminal output and timing into an asciicast file. The player supports pausing, changing speed and limiting idle time. A separate web player can embed the recording in a page.",
          "why": "A rehearsal becomes a reusable teaching example when rebuilding the same terminal state during a talk would take too long.",
          "help": [
            "Pause a recorded test run at the first failing assertion and ask the audience to interpret it.",
            "Replay a short text-processing pipeline and skip the idle time between commands."
          ],
          "fit": "GPL-3.0 CLI for GNU/Linux, macOS and FreeBSD. Local recording and playback need a terminal and storage for the cast file. Graphical application windows require another capture method. Anything printed to the terminal becomes part of the recording.",
          "try": "Allow 15 minutes in a sample directory. Run `asciinema rec demo.cast`, display a short sample text file and count its lines, then exit the recording shell. Replay with `asciinema play demo.cast` and pause where the count appears.",
          "maintenance": "The repository was unarchived at review time. Default branch commit e2c66002 has a commit date of 2026-11-17 UTC."
        },
        "zh": {
          "category": "终端录制 · 需基础命令行操作",
          "tagline": "按听众能跟上的速度重放命令行演示。",
          "use": "命令行工具把终端输出和时间信息记入 asciicast 文件，可暂停、变速和缩短空闲等待。也可借助独立的网页播放器嵌入页面。",
          "why": "如果现场重新准备终端状态很耗时，可将排练录成可重复使用的教学示例。",
          "help": [
            "在首个失败断言处暂停录好的测试过程，让听众解释输出。",
            "重放一段文本处理流程，跳过输入命令之间的等待。"
          ],
          "fit": "GPL-3.0 命令行工具，支持 GNU/Linux、macOS 和 FreeBSD。本地录制和回放需要终端及保存文件的空间。图形窗口需另选录制方式；终端显示的文字会进入录制文件。",
          "try": "在示例目录中预留 15 分钟。运行 `asciinema rec demo.cast`，显示一个示例文本并统计行数，然后退出录制用的 shell。用 `asciinema play demo.cast` 回放，在行数出现处暂停。",
          "maintenance": "核查时仓库未归档，默认分支提交 e2c66002 的提交日期为 2026-11-17（UTC）。"
        }
      },
      {
        "name": "presenterm",
        "repo": "mfontanini/presenterm",
        "stars": 9003,
        "approx": false,
        "evidence": "https://github.com/mfontanini/presenterm/commit/aa667f91352e22e3376e1ed601f9be8559e0e1af",
        "en": {
          "category": "Terminal slides · Markdown and a terminal",
          "tagline": "Present a Markdown deck directly in a terminal window.",
          "use": "The presenter reads Markdown, highlights code and can reveal selected lines in stages. Changes to the source can reload the presentation during rehearsal.",
          "why": "Included below the usual star threshold because it lets a terminal workshop use the same window dimensions and typography for both slides and shell examples.",
          "help": [
            "Walk through a configuration file a few lines at a time.",
            "Rehearse a workshop at the terminal width available on the classroom projector."
          ],
          "fit": "BSD-2-Clause software with packages for multiple desktop platforms, including Windows. Text and code need a terminal. Images, font sizing and animations depend on terminal capabilities, so a graphics-heavy talk needs a rehearsal on the actual display.",
          "try": "Allow 15–20 minutes. Adapt the project’s demo Markdown into two short slides with one code block. Open the deck at projector width, increase the terminal font and shorten any line that wraps away from its explanation.",
          "maintenance": "The repository was unarchived at review time. Default branch commit aa667f91 has a commit date of 2026-11-24 UTC."
        },
        "zh": {
          "category": "终端幻灯片 · 需 Markdown 和终端基础",
          "tagline": "直接在终端窗口中放映 Markdown 讲稿。",
          "use": "读取 Markdown 后可为代码着色，分步强调选中的行。排练时改动源文件，可自动重新载入讲稿。",
          "why": "虽然低于通常的一万星门槛，仍收录它，因为终端课程可以给讲稿和命令行示例使用相同的窗口尺寸及字体。",
          "help": [
            "讲配置文件时，每次只突出几行。",
            "按教室投影能显示的终端宽度排练，提前发现过长的行。"
          ],
          "fit": "采用 BSD-2-Clause 许可，为包括 Windows 在内的多个桌面平台提供安装包。展示文本和代码需要终端。图片、字号调整和动画取决于终端能力，图片较多的讲稿应在实际显示环境中排练。",
          "try": "预留 15–20 分钟。将项目示例 Markdown 改成含一个代码块的两页讲稿。按投影宽度打开，放大终端字体，缩短那些换行后脱离说明的代码行。",
          "maintenance": "核查时仓库未归档，默认分支提交 aa667f91 的提交日期为 2026-11-24（UTC）。"
        }
      },
      {
        "name": "impress.js",
        "repo": "impress/impress.js",
        "stars": 38154,
        "approx": false,
        "evidence": "https://github.com/impress/impress.js/commit/b44b9694b41fd2c076c3d1ad7a0c3e0cea9eb262",
        "en": {
          "category": "Spatial presentations · HTML and CSS",
          "tagline": "Move from a map of an idea into one of its details.",
          "use": "Place HTML steps at chosen coordinates and scales. CSS transforms move the viewport between those steps, so the same layout can show a close-up and an overview.",
          "why": "It suits explanations in which relative position carries meaning, such as a floor plan with three stations.",
          "help": [
            "Follow a visitor’s route through a small exhibition, zooming in on each stop.",
            "Return to an overview after exploring one subsystem so the audience can locate it again."
          ],
          "fit": "MIT-licensed framework for modern browsers. You supply HTML, CSS and the layout coordinates. Long transitions or frequent rotation can make text harder to follow. A linear talk with little spatial information gains less from the setup.",
          "try": "Allow 25 minutes. Adapt the official example into an overview and two close-ups of adjacent stations. Remove rotation, set the destination labels clearly, and check whether a viewer can point to both stops when you return to the overview.",
          "maintenance": "The repository was unarchived at review time. Default branch commit b44b9694 has a commit date of 2026-07-23 UTC."
        },
        "zh": {
          "category": "空间布局演示 · 需 HTML 和 CSS 基础",
          "tagline": "从全局示意图进入某个局部细节。",
          "use": "为 HTML 演示步骤指定坐标与缩放比例，通过 CSS 变换移动视口，同一布局即可展示局部与全景。",
          "why": "当位置关系本身有意义时更适合，例如讲解平面图中的三个站点。",
          "help": [
            "沿小型展览的参观路线逐站放大讲解。",
            "讲完一个子系统后回到全景，让听众确认它在整体中的位置。"
          ],
          "fit": "采用 MIT 许可，运行于现代浏览器。需自行编写 HTML、CSS 并设置坐标。过长的转场或频繁旋转会增加阅读负担；空间关系较少的线性讲稿从这套布局中获益有限。",
          "try": "预留 25 分钟。把官方示例改成一张全景和两个相邻站点的特写。先移除旋转，标清站名，回到全景时请观众指出两个站点，检验位置关系是否清楚。",
          "maintenance": "核查时仓库未归档，默认分支提交 b44b9694 的提交日期为 2026-07-23（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-11-27",
    "checkedAt": "2026-11-27 20:09–20:10",
    "pick": {
      "en": "Start with the output you need. OCRmyPDF keeps a scanned document searchable in a PDF reader. Tesseract extracts text from a page image, and Tesseract.js brings that engine into a browser. EasyOCR returns locations for labels in a photo. For a table, try PaddleOCR and verify that values land under the correct headings.",
      "zh": "先看需要交付什么。想在 PDF 阅读器中搜索原扫描件，可用 OCRmyPDF；只需从单页图片提取文字，可用 Tesseract，网页内识别可用 Tesseract.js。照片里有多块标签时，EasyOCR 可返回各自的位置。表格可试 PaddleOCR，重点核对数值是否落在正确表头下。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots for the five selected repositories. All exceed 10,000 stars and are new to the preceding 30 days of this archive. No previous-day counts were recorded for them, so daily gains are unavailable. Features and maintenance dates follow official project sources. Use cases and trial times are editorial suggestions for a prepared environment. This review involved no installation or accuracy benchmarking.",
      "zh": "星标为核查时 GitHub API 对五个入选仓库的精确快照。五款均超过一万星，过去 30 天的日报中均未收录。缺少这些仓库前一天的快照，无法计算日增量。功能和维护日期依据官方资料，应用场景及试用时长为针对已配置环境的编辑建议。本次未安装推荐软件或实测识别准确率。"
    },
    "projects": [
      {
        "name": "Tesseract",
        "repo": "tesseract-ocr/tesseract",
        "stars": 77681,
        "approx": false,
        "evidence": "https://github.com/tesseract-ocr/tesseract/commit/4292f6890aa86ef64eba32090358f40f69dd6d28",
        "en": {
          "category": "Local OCR engine · Basic shell skills",
          "tagline": "Extract the printed words from a page image.",
          "use": "The command-line engine reads images such as PNG, JPEG and TIFF using language-specific data. It can write plain text for editing or TSV containing word positions and confidence values.",
          "why": "It gives you a simple baseline when you know the page language and can check the transcription against the original.",
          "help": [
            "Recover a quotation from a clear scan and check its punctuation before citing it.",
            "Compare word positions against a catalog card to locate a misread shelf number."
          ],
          "fit": "Apache-2.0 engine available for Linux, macOS and Windows. Local CPU processing needs the matching language data. Small print, skew and multi-column layouts can change the result. A PDF input requires a separate page-rendering step.",
          "try": "Allow 15 minutes with English language data installed. Run `tesseract page.png stdout -l eng` on a printed sample. Compare three lines with the scan, then crop one troublesome line and check whether the same characters are still wrong.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 4292f689 has a commit date of 2026-11-26 UTC."
        },
        "zh": {
          "category": "本地文字识别引擎 · 需基础命令行操作",
          "tagline": "从单页图片中提取印刷文字。",
          "use": "命令行引擎使用相应语言的数据文件读取 PNG、JPEG、TIFF 等图像。可输出便于编辑的纯文本，也可输出含词语位置和置信度的 TSV。",
          "why": "如果已知页面语言，又能对照原件校读，它适合作为第一次识别的基准。",
          "help": [
            "从清晰扫描页中提取引文，引用前对照原件核对标点。",
            "对照目录卡上的文字位置，找到误读的索书号。"
          ],
          "fit": "采用 Apache-2.0 许可，可在 Linux、macOS 和 Windows 上运行。本地 CPU 识别需要对应语言数据。小字号、倾斜和分栏会影响结果；输入为 PDF 时需先将页面渲染成图像。",
          "try": "安装好英文语言数据后预留 15 分钟。对印刷样图运行 `tesseract page.png stdout -l eng`，逐字核对三行。再裁出一行识别不佳的文字，检查错误是否仍出现在相同字符上。",
          "maintenance": "核查时仓库未归档。默认分支提交 4292f689 的提交日期为 2026-11-26（UTC）。"
        }
      },
      {
        "name": "PaddleOCR",
        "repo": "PaddlePaddle/PaddleOCR",
        "stars": 93363,
        "approx": false,
        "evidence": "https://github.com/PaddlePaddle/PaddleOCR/commit/dab3fe35379033fdcb2d0e9572fac0b36c9a9ebf",
        "en": {
          "category": "Document parsing · Python environment",
          "tagline": "Keep track of where text and tables belong on a complex page.",
          "use": "The PP-StructureV3 pipeline analyzes layout and exports structured results such as Markdown or JSON. Its coordinates can help trace a recognized table cell or text region back to the page.",
          "why": "Use it when a correct number would still be misleading if assigned to the wrong row or column.",
          "help": [
            "Extract a timetable and verify that each departure is paired with its destination.",
            "Convert a two-column report into reading order and check where a caption appears."
          ],
          "fit": "Apache-2.0 toolkit. Choose a supported Python environment, inference backend and model for your hardware. Downloads, memory and processing time depend on the pipeline. A full layout model adds setup for a page containing only one paragraph.",
          "try": "Allow 25–30 minutes once the runtime and weights are ready. Process a single public timetable with PP-StructureV3, inspect its exported table, and trace three cells including one beside a merged heading back to the scan.",
          "maintenance": "The repository was unarchived at review time. Default branch commit dab3fe35 has a commit date of 2026-09-16 UTC."
        },
        "zh": {
          "category": "文档解析 · 需 Python 环境",
          "tagline": "识别复杂页面时保留文字与表格的位置关系。",
          "use": "PP-StructureV3 流程分析页面布局，可导出 Markdown 或 JSON 等结构化结果。利用坐标可以在原页中定位识别出的单元格或文本区域。",
          "why": "如果数字本身识别正确、放错行列却会改变含义，就值得试用版面解析。",
          "help": [
            "提取时刻表，核对每个发车时间与目的地是否一一对应。",
            "整理双栏报告的阅读顺序，并检查图注被放在了哪段文字附近。"
          ],
          "fit": "工具包采用 Apache-2.0 许可，需选择与设备兼容的 Python 环境、推理后端和模型。下载量、内存及耗时取决于所选流程。只有一段文字的页面使用完整版面模型会增加配置工作。",
          "try": "准备好运行环境和模型后预留 25–30 分钟。用 PP-StructureV3 处理一页公开时刻表，检查导出表格，再回到原图核对三个单元格，其中一个选在合并表头旁边。",
          "maintenance": "核查时仓库未归档。默认分支提交 dab3fe35 的提交日期为 2026-09-16（UTC）。"
        }
      },
      {
        "name": "EasyOCR",
        "repo": "JaidedAI/EasyOCR",
        "stars": 30176,
        "approx": false,
        "evidence": "https://github.com/JaidedAI/EasyOCR/commit/2f77e2e8125d666af859a57d49014731ecbf40c6",
        "en": {
          "category": "Image text detection · Basic Python",
          "tagline": "Find text on a photo and keep the box around each result.",
          "use": "The Python reader returns a bounding box, recognized string and confidence score for each detection. A reader can load compatible languages together, including Simplified Chinese and English.",
          "why": "The boxes help a reviewer see which sign or printed label produced a questionable result.",
          "help": [
            "Transcribe bilingual exhibit labels while keeping each label tied to its position.",
            "Find a misread digit on a shelf label by comparing its box with the photograph."
          ],
          "fit": "Apache-2.0 Python package using PyTorch. A CPU-only reader is available. Model weights need local storage and may download on first use. Language combinations are constrained, and a high score still calls for checking consequential digits.",
          "try": "Allow 20 minutes in a prepared environment. Create `easyocr.Reader(['ch_sim','en'], gpu=False)` and call `readtext` on a photo with three printed labels. Match each returned box to a label and compare all digits, including those in high-scoring results.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 2f77e2e8 has a commit date of 2026-11-13 UTC."
        },
        "zh": {
          "category": "图片文字检测 · 需 Python 基础",
          "tagline": "从照片中找出文字，并保留每条结果所在的位置。",
          "use": "Python 阅读器为每条检测结果返回边界框、识别文字与置信分数。可同时加载兼容的语言，例如简体中文和英文。",
          "why": "复核时可以借助边界框找到产生可疑结果的标牌或标签。",
          "help": [
            "转录双语展签，并保留每块展签对应的图像位置。",
            "对照货架照片与检测框，定位标签上误读的一位数字。"
          ],
          "fit": "采用 Apache-2.0 许可的 Python 包，依赖 PyTorch，可仅用 CPU 运行。模型权重占用本地空间，首次使用可能需要下载。语言组合有兼容性要求，重要数字即使得分高也应核对。",
          "try": "在已配置环境中预留 20 分钟。创建 `easyocr.Reader(['ch_sim','en'], gpu=False)`，对含三块印刷标签的照片调用 `readtext`。逐个匹配边界框和标签，核对全部数字，包括得分高的结果。",
          "maintenance": "核查时仓库未归档。默认分支提交 2f77e2e8 的提交日期为 2026-11-13（UTC）。"
        }
      },
      {
        "name": "OCRmyPDF",
        "repo": "ocrmypdf/OCRmyPDF",
        "stars": 35415,
        "approx": false,
        "evidence": "https://github.com/ocrmypdf/OCRmyPDF/commit/2a34c21ee233fde8d5efef845f9afc34ef3aa3c1",
        "en": {
          "category": "Searchable PDF · Basic shell skills",
          "tagline": "Search a scan while keeping its page image available for inspection.",
          "use": "The CLI adds recognized text underneath scanned pages. Options include page rotation and deskewing. The output can be opened in a PDF reader for searching and copying.",
          "why": "Choose it when the reader needs to jump from a search result directly to the original page.",
          "help": [
            "Find a surname across a scanned index and verify its spelling on the page.",
            "Make a scanned meeting packet searchable while retaining its figures and page sequence."
          ],
          "fit": "MPL-2.0 software for a local command-line environment with the required OCR and PDF dependencies. Large documents need CPU time and temporary disk space. Search quality depends on recognition, and image cleanup can affect the visible page.",
          "try": "Allow 15–20 minutes with dependencies ready. Run `ocrmypdf -l eng scan.pdf searchable.pdf` on a two-page English image-only sample. Search for a distinctive word on each page, copy one line, and compare its spelling with the scan.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 2a34c21e has a commit date of 2026-11-27 UTC."
        },
        "zh": {
          "category": "可搜索 PDF · 需基础命令行操作",
          "tagline": "让扫描件可以全文检索，同时保留可供核对的页面图像。",
          "use": "命令行工具在扫描页下方加入识别文字，可选择自动旋转或纠偏。输出文件能在 PDF 阅读器中搜索和复制文字。",
          "why": "如果希望从搜索结果直接跳到原始页面，这种交付形式很合适。",
          "help": [
            "在扫描索引中检索姓氏，再看原页核实拼写。",
            "给扫描版会议资料增加检索功能，同时保留图表和页序。"
          ],
          "fit": "本地命令行软件采用 MPL-2.0 许可，需配齐文字识别与 PDF 处理依赖。大文件需要 CPU 时间和临时磁盘空间。检索效果取决于识别质量，图像清理也可能改变可见页面。",
          "try": "依赖就绪后预留 15–20 分钟。对两页纯图片英文样本运行 `ocrmypdf -l eng scan.pdf searchable.pdf`。在每页各查一个有辨识度的词，复制一行并与原图核对拼写。",
          "maintenance": "核查时仓库未归档。默认分支提交 2a34c21e 的提交日期为 2026-11-27（UTC）。"
        }
      },
      {
        "name": "Tesseract.js",
        "repo": "naptha/tesseract.js",
        "stars": 38856,
        "approx": false,
        "evidence": "https://github.com/naptha/tesseract.js/commit/a1ca80d9e31c34512d0ded75ff8821ddcf3f2f91",
        "en": {
          "category": "Browser OCR · Basic JavaScript",
          "tagline": "Let someone read text from an image inside a web page.",
          "use": "The library wraps Tesseract through WebAssembly for browsers and Node.js. Create a worker for a language, recognize multiple images with it, and terminate it after the last one.",
          "why": "It fits a small web tool where the user should be able to correct the transcription immediately after choosing an image.",
          "help": [
            "Put an editable transcription beside an uploaded page image for proofreading.",
            "Read several cropped labels in sequence and keep the same language worker warm."
          ],
          "fit": "Apache-2.0 library. The browser needs memory for the worker and access to the engine and language assets. Offline use requires making those assets available locally. PDF pages must first be rendered as images. Recognition uses the underlying Tesseract model.",
          "try": "Allow 20–25 minutes. Adapt the official `createWorker('eng')` example to recognize two sample PNGs in sequence. Display both strings with their filenames, verify which output belongs to which image, then terminate the worker.",
          "maintenance": "The repository was unarchived at review time. Default branch commit a1ca80d9 has a commit date of 2026-05-17 UTC."
        },
        "zh": {
          "category": "浏览器文字识别 · 需 JavaScript 基础",
          "tagline": "让读者直接在网页里识别图片文字。",
          "use": "通过 WebAssembly 封装 Tesseract，可在浏览器和 Node.js 中使用。先按语言创建 worker，复用它识别多张图片，完成后释放。",
          "why": "适合做成小型网页工具，让用户选图后可以当场修正识别结果。",
          "help": [
            "在选入网页的页面图片旁放可编辑的转录文字，方便校读。",
            "连续识别多张标签裁图，并复用已经加载好语言数据的 worker。"
          ],
          "fit": "采用 Apache-2.0 许可。浏览器需为 worker 预留内存，并能读取引擎和语言资源；离线使用需先在本地备齐资源。PDF 页面须先渲染为图像。识别使用底层 Tesseract 模型。",
          "try": "预留 20–25 分钟。修改官方 `createWorker('eng')` 示例，让同一 worker 依次识别两张样例 PNG。将文字与文件名一并显示，检查结果对应关系后释放 worker。",
          "maintenance": "核查时仓库未归档。默认分支提交 a1ca80d9 的提交日期为 2026-05-17（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-11-28",
    "checkedAt": "2026-11-28 13:44–13:45",
    "pick": {
      "en": "A library directory can start as a CSV in kepler.gl. Use Turf.js to count branches inside each district, or Leaflet to publish a simple locator with opening hours. MapLibre GL JS gives you control over how a basemap changes with zoom. Choose deck.gl when selecting a point should update a custom view in your application.",
      "zh": "一份图书馆名录可以先作为 CSV 导入 kepler.gl。要统计各区分馆数，可用 Turf.js；要发布能查开放时间的地点图，可用 Leaflet。MapLibre GL JS 适合控制底图在缩放时显示的细节；如果选中地点还要更新应用中的自定义视图，可选 deck.gl。"
    },
    "note": {
      "en": "Star counts are exact GitHub API snapshots for the five selected repositories. All exceed 10,000 stars and are new to the preceding 30 days of this archive. Previous-day counts for these repositories were unavailable, so daily gains cannot be calculated. Official sources support the feature descriptions and activity dates. The library examples and trial times are editorial suggestions, with no installation or performance testing.",
      "zh": "星标为核查时 GitHub API 对五个入选仓库的精确快照，均超过一万星，过去 30 天的日报中均未出现。缺少这些仓库前一天的星标快照，无法计算日增量。功能说明和活动日期来自官方资料；图书馆示例和试用时长为编辑建议，本次未安装或实测性能。"
    },
    "projects": [
      {
        "name": "Leaflet",
        "repo": "Leaflet/Leaflet",
        "stars": 46004,
        "approx": false,
        "evidence": "https://github.com/Leaflet/Leaflet/commit/3701e81adcc1aedf18970c662dda0d14780c040b",
        "en": {
          "category": "Web maps · Basic HTML and JavaScript",
          "tagline": "Put a short list of places on a map people can click.",
          "use": "Add a tile layer to a web page, place markers at known coordinates and attach a popup to each marker. A visitor can pan, zoom and open the details on a phone or desktop.",
          "why": "Choose it when a reader needs to find one place among a handful and read a few facts about it.",
          "help": [
            "Mark three public libraries and show opening hours on click.",
            "Mark two park entrances and explain which one has a step-free path."
          ],
          "fit": "BSD-2-Clause browser library. A static page is enough for a small map. Tile services have separate terms, attribution and possible fees. A table is easier to scan if readers only need opening hours.",
          "try": "Allow 15 minutes. Adapt the official quick start to three libraries. Set each marker using latitude then longitude, add its name and hours, and check every popup at phone width.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 3701e81a has a commit date of 2026-11-27 UTC."
        },
        "zh": {
          "category": "网页地图 · 需 HTML 和 JavaScript 基础",
          "tagline": "把地点清单做成可点击的地图。",
          "use": "在网页中加入瓦片底图，按已知坐标放置标记，为每个标记添加弹窗。访客可用手机或电脑平移、缩放并查看详情。",
          "why": "如果读者只需从几个地点中找到一个并查看详情，用它就能做出简洁的地图。",
          "help": [
            "标出三家公共图书馆，点击后显示开放时间。",
            "标出公园两个入口，说明哪个入口设有无台阶步道。"
          ],
          "fit": "采用 BSD-2-Clause 许可。小地图可放在静态网页上。瓦片服务的使用条款、署名要求和费用另计；若读者只需比较开放时间，表格更方便。",
          "try": "预留 15 分钟。将官方快速入门示例改为三家图书馆，按纬度、经度的顺序设置标记，添加馆名和开放时间，再以手机屏宽逐个检查弹窗。",
          "maintenance": "核查时仓库未归档，默认分支提交 3701e81a 的提交日期为 2026-11-27（UTC）。"
        }
      },
      {
        "name": "MapLibre GL JS",
        "repo": "maplibre/maplibre-gl-js",
        "stars": 12195,
        "approx": false,
        "evidence": "https://github.com/maplibre/maplibre-gl-js/commit/97126afc028b372172a36bd2006e334c927aadea",
        "en": {
          "category": "Vector maps · JavaScript and map styles",
          "tagline": "Choose what readers see as they zoom from a city to a street.",
          "use": "The browser renders vector tiles with GPU acceleration. A style defines the data sources and drawing layers, including how colors and symbols change with zoom.",
          "why": "It fits a map with a deliberate visual hierarchy, where adding every label to the citywide view would obscure the main subject.",
          "help": [
            "Keep park outlines visible across the city and reveal entrance labels at street scale.",
            "Use a muted base style so a cycle-route overlay remains legible."
          ],
          "fit": "Open-source browser library. Budget separately for licensed tiles, fonts, hosting and traffic. The device needs compatible graphics support. A small set of fixed markers seldom needs a custom vector style.",
          "try": "Allow 25 minutes. Start from the official display-a-map example. Add three park entrances as a GeoJSON source, give them a circle layer and set a minimum zoom. Zoom across the threshold twice to verify when the circles appear.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 97126afc has a commit date of 2026-11-27 UTC."
        },
        "zh": {
          "category": "矢量地图 · 需 JavaScript 和地图样式基础",
          "tagline": "决定读者从全城放大到街道时能看到哪些细节。",
          "use": "浏览器借助 GPU 加速绘制矢量瓦片。样式文件定义数据源和绘制图层，可随缩放级别改变颜色与符号。",
          "why": "如果地图需要明确的信息层级，且全城视图中显示所有标签会遮住主题，可选它。",
          "help": [
            "全城范围显示公园轮廓，放大到街道时再显示入口名称。",
            "调淡底图，让叠加的自行车路线更清晰。"
          ],
          "fit": "开源浏览器库。瓦片与字体授权、托管和流量需单独核算，设备需支持相应图形功能。只展示少数固定标记时，通常无需专门制作矢量样式。",
          "try": "预留 25 分钟。从官方基础地图示例开始，用 GeoJSON 加入三个公园入口，设置圆点图层及最低显示级别。在该级别上下缩放两次，确认圆点何时出现。",
          "maintenance": "核查时仓库未归档，默认分支提交 97126afc 的提交日期为 2026-11-27（UTC）。"
        }
      },
      {
        "name": "Turf.js",
        "repo": "Turfjs/turf",
        "stars": 10558,
        "approx": false,
        "evidence": "https://github.com/Turfjs/turf/commit/938a6c6318b444636e086985c0d29cec19f5329b",
        "en": {
          "category": "Spatial analysis · JavaScript and GeoJSON",
          "tagline": "Answer a geographic question before deciding how to draw the result.",
          "use": "Turf provides modular operations on GeoJSON, including distance, area and point-in-polygon tests. Results can feed a table, a map layer or another calculation.",
          "why": "Use it when a map suggests an answer but the report needs a count that someone else can reproduce.",
          "help": [
            "Count public libraries inside a district boundary.",
            "Calculate the straight-line distance between park entrances as a first comparison."
          ],
          "fit": "MIT-licensed library for browsers and Node.js. Small local GeoJSON inputs need no map service. Coordinates use longitude then latitude. Straight-line distance cannot establish walking time, and a boundary point needs a counting rule.",
          "try": "Allow 20 minutes. Draw a rectangular district, then place one point inside, one outside and one on an edge. Run booleanPointInPolygon twice with ignoreBoundary set to false and true. Record which count matches your report’s definition.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 938a6c63 has a commit date of 2026-11-17 UTC."
        },
        "zh": {
          "category": "空间分析 · 需 JavaScript 和 GeoJSON 基础",
          "tagline": "先算清地点之间的关系，再决定如何展示。",
          "use": "Turf 对 GeoJSON 提供模块化运算，包括距离、面积及点是否落在多边形中的判断。结果可以用于表格、地图图层或后续计算。",
          "why": "当地图上大致能看出答案，而报告需要可复算的数量时，它能把判断写成明确规则。",
          "help": [
            "统计行政区边界内的公共图书馆数量。",
            "计算公园入口之间的直线距离，作为初步比较。"
          ],
          "fit": "采用 MIT 许可，支持浏览器和 Node.js。小型本地 GeoJSON 无需地图服务。坐标顺序为经度、纬度。直线距离无法推算实际步行时间；边界上的点也需要明确统计规则。",
          "try": "预留 20 分钟。画一个矩形区域，在内部、外部和边线上各放一个点。分别将 ignoreBoundary 设为 false 和 true，运行 booleanPointInPolygon，记录哪种计数符合报告口径。",
          "maintenance": "核查时仓库未归档，默认分支提交 938a6c63 的提交日期为 2026-11-17（UTC）。"
        }
      },
      {
        "name": "kepler.gl",
        "repo": "keplergl/kepler.gl",
        "stars": 12116,
        "approx": false,
        "evidence": "https://github.com/keplergl/kepler.gl/commit/3012621955e6e14a46cf88d796c62bc328ccd5d7",
        "en": {
          "category": "Map exploration · Browser interface",
          "tagline": "Explore a table of locations before writing an application.",
          "use": "Load location data into the web app, choose layers and fields, and apply filters. Its interface uses MapLibre GL and deck.gl for rendering and spatial aggregation.",
          "why": "A good starting point for someone with a CSV who needs to inspect a pattern and discuss it with a colleague.",
          "help": [
            "Filter library branches by weekend opening and inspect which areas still have a branch.",
            "Inspect a citywide point cloud for a stray coordinate before publishing the dataset."
          ],
          "fit": "MIT-licensed application accessible in a browser. Large imports consume memory and graphics resources. Hosting and basemap services may add costs. A visual cluster alone cannot explain why facilities are distributed that way.",
          "try": "Allow 15–20 minutes. Load a sample CSV with name, latitude, longitude and a weekend flag. Create a point layer, filter the flag, and check three displayed records against their source rows.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 30126219 has a commit date of 2026-11-28 UTC."
        },
        "zh": {
          "category": "地图探索 · 图形界面",
          "tagline": "在开发应用之前，先用地图查看一张地点表。",
          "use": "在网页应用中加载地点数据，选择图层和字段并添加筛选条件。其界面使用 MapLibre GL 和 deck.gl 绘制地图并进行空间聚合。",
          "why": "如果手头已有 CSV，想先看数据分布并和同事讨论，适合从这里入手。",
          "help": [
            "筛选周末开放的分馆，查看哪些区域仍有服务点。",
            "发布地点数据前，先在全城点位图上查找偏离城区的异常坐标。"
          ],
          "fit": "采用 MIT 许可，可通过浏览器使用。大文件导入会占用内存和图形资源，托管与底图服务可能另收费。视觉上的聚集无法单独解释设施分布的原因。",
          "try": "预留 15–20 分钟。导入含名称、纬度、经度和周末开放标记的示例 CSV。建立点图层，按周末标记筛选，再抽取三个显示点与源表逐行核对。",
          "maintenance": "核查时仓库未归档，默认分支提交 30126219 的提交日期为 2026-11-28（UTC）。"
        }
      },
      {
        "name": "deck.gl",
        "repo": "visgl/deck.gl",
        "stars": 14833,
        "approx": false,
        "evidence": "https://github.com/visgl/deck.gl/commit/0f9cff09b26d274d7a4e14f9482bcfe76f851b41",
        "en": {
          "category": "GPU visualization · JavaScript",
          "tagline": "Give a web application direct control over dense map layers.",
          "use": "Bind data records to layers such as points or polygons. Accessor functions determine position, color and size. Picking identifies the record under the pointer for a detail panel or tooltip.",
          "why": "Choose it when a custom interaction must connect a map mark back to the application’s own data.",
          "help": [
            "Size library markers by annual visits and display the exact count on hover.",
            "Overlay district polygons with branch points and show the selected branch in a side panel."
          ],
          "fit": "MIT-licensed JavaScript framework. It needs a supported browser and graphics backend. Test memory use and responsiveness on the intended device as data grows. For a small static locator its layer configuration adds work.",
          "try": "Allow 25–30 minutes in a prepared JavaScript project. Adapt a ScatterplotLayer example to five branches. Enable picking and display the branch name and visits, then check the two closest points against their records.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 0f9cff09 has a commit date of 2026-11-28 UTC."
        },
        "zh": {
          "category": "GPU 可视化 · 需 JavaScript 基础",
          "tagline": "在网页应用中用代码控制密集的地图图层。",
          "use": "将记录绑定到点或多边形等图层，通过函数指定位置、颜色和大小。拾取功能能识别指针所在的记录，供详情面板或提示框使用。",
          "why": "如果需要把地图上选中的标记与应用内部的数据记录联动，可选择它。",
          "help": [
            "按年到访量设置图书馆标记大小，悬停时显示准确数值。",
            "叠加行政区多边形和分馆点，在侧栏显示选中分馆的信息。"
          ],
          "fit": "采用 MIT 许可，需要受支持的浏览器和图形后端。数据量增加时，应在目标设备上检查内存占用和响应速度。只制作小型静态地点图时，配置图层会增加工作量。",
          "try": "在已配置的 JavaScript 项目中预留 25–30 分钟。把 ScatterplotLayer 示例改成五个分馆，启用拾取并显示馆名与到访量。选择相距最近的两个点，分别与原始记录核对。",
          "maintenance": "核查时仓库未归档，默认分支提交 0f9cff09 的提交日期为 2026-11-28（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-11-29",
    "checkedAt": "2026-11-29 10:29",
    "pick": {
      "en": "Where does your searchable content live? For a menu already in browser memory, start with Fuse.js. Use FlexSearch when the app maintains an index of its own records. For a published HTML handbook, Pagefind can generate the index during the build. For a shared service, consider Meilisearch for typo-tolerant document lookup or Typesense when readers need counts and filters by category.",
      "zh": "先看要搜索的内容放在哪里。已经载入浏览器的菜单可用 Fuse.js；应用自行维护记录索引可用 FlexSearch。发布成 HTML 的手册可让 Pagefind 在构建时生成索引。需要共享搜索服务时，容错查文档可选 Meilisearch；读者还要按分类统计、筛选时可选 Typesense。"
    },
    "note": {
      "en": "Counts are exact GitHub API snapshots of the five selected repositories. Four exceed 10,000 stars. All five are new to the preceding 30 days of this archive. No previous-day counts were recorded for these projects, so daily gains are unavailable. Features and commit dates follow official project sources. Scenarios and trial times are editorial suggestions. No recommended project was installed or benchmarked.",
      "zh": "星标为核查时 GitHub API 对五个入选仓库的精确快照，四个超过一万星。五款在过去 30 天的日报中均未收录。缺少这些仓库前一天的快照，无法计算日增量。功能和提交日期依据官方资料；场景和试用时间属于编辑建议。本次未安装推荐项目或测试性能。"
    },
    "projects": [
      {
        "name": "Meilisearch",
        "repo": "meilisearch/meilisearch",
        "stars": 60035,
        "approx": false,
        "evidence": "https://github.com/meilisearch/meilisearch/commit/9fb6a904009c42a950c911592d96b0689e6f0c0e",
        "en": {
          "category": "Search service · HTTP API basics",
          "tagline": "Find a guide even when its title is misspelled.",
          "use": "Send documents with stable IDs to an index, wait for the indexing task, then query the search API. Typo tolerance and configurable ranking help determine which hits appear first.",
          "why": "Choose it when multiple clients need the same results from an independently updated catalog.",
          "help": [
            "Let a reader who types “instalation” find an installation guide.",
            "Update a renamed article once and have two applications find it by its new name."
          ],
          "fit": "The MIT-licensed Community Edition can run on your own server. Provision disk space for the index and memory for indexing. Managed Cloud has separate pricing. A service adds upkeep for a site that only changes on publication.",
          "try": "Allow 20 minutes with a local instance ready. Index five guide titles and wait for the task to succeed. Try the correct spelling and a one-letter omission. Rename one guide under the same ID, wait for completion and check the returned title.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 9fb6a904 has a commit date of 2026-11-26 UTC."
        },
        "zh": {
          "category": "搜索服务 · 需 HTTP API 基础",
          "tagline": "即使标题拼错，也能找到对应指南。",
          "use": "将带固定 ID 的文档写入索引，等待索引任务完成，再查询搜索 API。容错匹配和可配置的排序规则决定哪些结果排在前面。",
          "why": "多个客户端需要查询同一份目录，而目录又要独立更新时，适合用它。",
          "help": [
            "让输入“instalation”的读者找到 installation 安装指南。",
            "文章改名后更新一次索引，让两个应用都能按新标题找到它。"
          ],
          "fit": "MIT 许可的社区版可自托管。需为索引预留磁盘和内存，托管云服务另行计费。若网站只在发布时更新，常驻服务会增加维护工作。",
          "try": "在本地实例就绪后预留 20 分钟。索引五个指南标题，等待任务成功。分别搜索正确拼写和少一个字母的拼写。保留 ID 修改一个标题，待更新完成后核对返回的标题。",
          "maintenance": "核查时仓库未归档，默认分支提交 9fb6a904 的提交日期为 2026-11-26（UTC）。"
        }
      },
      {
        "name": "Typesense",
        "repo": "typesense/typesense",
        "stars": 27186,
        "approx": false,
        "evidence": "https://github.com/typesense/typesense/commit/dd7c62bbf5c8e8af678cf189f248d987a2764544",
        "en": {
          "category": "Faceted catalog search · Schema and API basics",
          "tagline": "Narrow matching guides by version or platform.",
          "use": "Define a collection with typed fields, mark categorical fields for faceting and import records. Query text fields, apply filters and request counts for available categories.",
          "why": "It suits a catalog where a matching title alone is ambiguous, such as instructions that differ between software versions.",
          "help": [
            "Find export guides for Linux and count the matching versions.",
            "Show which languages have documentation for a selected product."
          ],
          "fit": "GPL-3.0 server with self-hosted and paid managed options. Searchable data needs RAM and stored documents need disk. Field types matter for numeric filters. A short list without categories gains little from schema setup.",
          "try": "Allow 25 minutes with a local server. Create six records with title, platform and version, including the same title on two platforms. Search by title, filter to one platform and check its facet count against the source rows.",
          "maintenance": "The repository was unarchived at review time. Default branch commit dd7c62bb has a commit date of 2026-11-27 UTC."
        },
        "zh": {
          "category": "分类筛选搜索 · 需字段设计与 API 基础",
          "tagline": "在搜索结果中按版本或平台缩小范围。",
          "use": "给集合定义字段类型，将分类字段设为可分面统计，再导入记录。可以查询文本、应用筛选条件，并获得各类别的结果数量。",
          "why": "当同一标题可能对应多个软件版本、仅看标题无法选择时，适合这类目录。",
          "help": [
            "找出 Linux 导出指南，并统计各版本的匹配条数。",
            "选择一个产品后，展示哪些语言有对应文档。"
          ],
          "fit": "GPL-3.0 服务端，可自托管或使用付费托管。可搜索数据需要内存，保存文档需要磁盘。数值筛选依赖正确的字段类型；无分类的短列表通常不值得专门设计模式。",
          "try": "在本地服务就绪后预留 25 分钟。创建六条含标题、平台和版本的记录，让两个平台有一条同名指南。先搜标题，再按一个平台筛选，对照原记录核对分类计数。",
          "maintenance": "核查时仓库未归档，默认分支提交 dd7c62bb 的提交日期为 2026-11-27（UTC）。"
        }
      },
      {
        "name": "Fuse.js",
        "repo": "krisk/Fuse",
        "stars": 20540,
        "approx": false,
        "evidence": "https://github.com/krisk/Fuse/commit/b7590957d868fcd68634b3546b893ae1633a49b1",
        "en": {
          "category": "In-page fuzzy matching · Basic JavaScript",
          "tagline": "Find an item in a list that the page already holds.",
          "use": "Give Fuse an array of objects and the keys to search. It returns matches for approximate strings and can include scores for inspecting the ordering.",
          "why": "A small command palette or help menu can use the same records it already displays and respond without a server round trip.",
          "help": [
            "Find “Preferences” in a menu after typing an incomplete name.",
            "Search both a guide title and its familiar alias from one input."
          ],
          "fit": "Apache-2.0 library for browsers and server-side JavaScript. Client-side use loads the records into browser memory and sends that searchable content to the visitor. Large or private shared collections need a different delivery design.",
          "try": "Allow 15 minutes. Put ten menu labels and aliases in an array, search both keys, and try three realistic typos. Adjust the matching threshold and check whether an unrelated item starts ranking above the intended one.",
          "maintenance": "The repository was unarchived at review time. Default branch commit b7590957 has a commit date of 2026-11-24 UTC."
        },
        "zh": {
          "category": "页面内模糊匹配 · 需 JavaScript 基础",
          "tagline": "在页面已经加载的列表中按近似拼写查找条目。",
          "use": "向 Fuse 传入对象数组和要搜索的字段，就能得到近似字符串的匹配结果，也可返回分数以检查排序。",
          "why": "小型命令面板和帮助菜单可以直接使用已展示的数据，输入后无需往返服务器。",
          "help": [
            "在菜单中输入不完整名称时找到 Preferences。",
            "用同一个输入框按正式标题或常用别名查找指南。"
          ],
          "fit": "Apache-2.0 许可，支持浏览器及服务端 JavaScript。客户端模式需把可搜索记录发给访客并载入浏览器内存；大型或受限共享目录需要另行设计数据交付方式。",
          "try": "预留 15 分钟。将十个菜单项的名称和别名放入数组，搜索这两个字段，尝试三种常见错拼。调整匹配阈值，观察无关条目是否排在目标项之前。",
          "maintenance": "核查时仓库未归档，默认分支提交 b7590957 的提交日期为 2026-11-24（UTC）。"
        }
      },
      {
        "name": "FlexSearch",
        "repo": "nextapps-de/flexsearch",
        "stars": 13822,
        "approx": false,
        "evidence": "https://github.com/nextapps-de/flexsearch/commit/f7ed963096a0792da7b2fd63bb7114b3fbac55ed",
        "en": {
          "category": "Embedded full-text index · JavaScript basics",
          "tagline": "Build a searchable index for text records your app manages.",
          "use": "Add text under unique IDs, query the index and use matching IDs to retrieve the original records. Document indexes support multiple fields. Tokenization choices affect partial-word matching and index size.",
          "why": "It fits an application that owns the record lifecycle and can update its index whenever the underlying text changes.",
          "help": [
            "Find a phrase in the body of a locally loaded handbook.",
            "Refresh one edited entry in a glossary and keep links tied to its stable ID."
          ],
          "fit": "Apache-2.0 library for browsers and Node.js. The default in-memory index uses device memory. Persistent storage and workers are optional integrations. Relevance depends on the selected tokenizer and the language of the text.",
          "try": "Allow 20 minutes. Index ten short handbook entries by ID. Try a whole word and a prefix. Update one entry to replace a distinctive term, then query both terms to verify that the same ID now follows the edit.",
          "maintenance": "The repository was unarchived at review time. Default branch commit f7ed9630 has a commit date of 2026-05-29 UTC."
        },
        "zh": {
          "category": "嵌入式全文索引 · 需 JavaScript 基础",
          "tagline": "为应用自己管理的文本记录建立索引。",
          "use": "按唯一 ID 添加文本，查询后用返回的 ID 取回原记录。文档索引支持多字段；分词方式会影响部分词匹配及索引大小。",
          "why": "适合能管理记录增删改、并能在正文变更时同步更新索引的应用。",
          "help": [
            "在本地加载的手册正文中查找相关词语。",
            "更新术语表中一个条目的索引，用固定 ID 保持结果链接有效。"
          ],
          "fit": "Apache-2.0 许可，支持浏览器和 Node.js。默认内存索引占用设备内存；持久化存储与 worker 属于可选集成。搜索效果取决于分词器和文本语言。",
          "try": "预留 20 分钟。按 ID 索引十条简短手册内容，分别搜索完整词和前缀。把一个条目中的特有词换掉，再搜新旧两个词，检查该 ID 的检索结果是否随编辑更新。",
          "maintenance": "核查时仓库未归档，默认分支提交 f7ed9630 的提交日期为 2026-05-29（UTC）。"
        }
      },
      {
        "name": "Pagefind",
        "repo": "Pagefind/pagefind",
        "stars": 5588,
        "approx": false,
        "evidence": "https://github.com/Pagefind/pagefind/commit/189c45f2c8544937d685aad71b0a5f3020f34f97",
        "en": {
          "category": "Static-site search · Build-step access",
          "tagline": "Add full-text search after a documentation site has been built.",
          "use": "Pagefind reads built HTML and writes a search bundle alongside the site. A prebuilt search interface or its JavaScript API loads index data in the visitor’s browser.",
          "why": "Included below the usual star threshold because it serves a specific publishing constraint: the site can ship search using only static files.",
          "help": [
            "Add article-body search to a handbook deployed to static hosting.",
            "Build an index of release notes so a reader can find which page mentions a particular feature."
          ],
          "fit": "MIT-licensed indexing tool and browser library. You need access to generated HTML and a build step, plus storage and bandwidth for the output files. Content added only after JavaScript runs may be absent from the HTML index. Rebuild after edits.",
          "try": "Allow 20–25 minutes. Use two built HTML pages with distinct phrases, follow the official quick start to add the search interface and run the indexer on the output directory. Serve it locally, search both phrases and open each result to check the destination.",
          "maintenance": "The repository was unarchived at review time. Default branch commit 189c45f2 has a commit date of 2026-11-26 UTC."
        },
        "zh": {
          "category": "静态站点搜索 · 需能配置构建步骤",
          "tagline": "在文档站生成后，为最终页面加入全文搜索。",
          "use": "Pagefind 读取构建后的 HTML，在网站文件旁生成搜索资源。预制搜索界面或 JavaScript API 在访客浏览器中加载索引数据。",
          "why": "本期破例收录这款不足一万星的工具，因为它满足一个具体的发布条件：站点仅能托管静态文件，也要提供全文搜索。",
          "help": [
            "为托管在静态空间的手册增加正文搜索。",
            "给版本说明建立索引，方便读者找出提到某个功能的页面。"
          ],
          "fit": "索引工具和浏览器库采用 MIT 许可。需要能访问生成的 HTML 并执行构建步骤，输出文件也占用存储与带宽。仅在 JavaScript 运行后出现的内容可能未进入 HTML 索引。编辑页面后需重建。",
          "try": "预留 20–25 分钟。准备两页含不同特有短语的 HTML，按官方入门指南添加搜索界面，对输出目录运行索引器。在本地通过 HTTP 打开站点，搜索两个短语并点击结果，核对目标页。",
          "maintenance": "核查时仓库未归档，默认分支提交 189c45f2 的提交日期为 2026-11-26（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-01",
    "checkedAt": "2026-12-01 18:18",
    "pick": {
      "en": "Choose by the problem you need to solve. For an SSH job that must survive a dropped connection, start with tmux on the remote host. For a repeatable pane layout with visible key hints, try Zellij. On a desktop, WezTerm includes splits while Alacritty pairs well with an existing multiplexer. If you just lose track of your Git branch, Starship can help in the terminal you already use.",
      "zh": "按手头的问题选一个就够了。SSH 断线后还要回到正在运行的任务，可先在远程主机上试 tmux。想复用窗格布局、边用边看快捷键提示，可试 Zellij。桌面上，WezTerm 自带分屏，Alacritty 则适合配合已有的终端复用器。如果只是容易忘记当前 Git 分支，在现有终端里试 Starship 就行。"
    },
    "note": {
      "en": "Exact GitHub API star counts were collected on December 1 between 18:17 and 18:18 Shanghai time. All five exceed 10,000 stars and are new to the archive. No previous-day snapshots are available for these repositories, so daily gains cannot be calculated. Features and maintenance were checked against official project material. Scenarios and exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "Star 数为北京时间 12 月 1 日 18:17 至 18:18 读取的 GitHub API 精确快照。五个项目均超过一万 star，且均为本日报首次推荐。这些仓库缺少前一天的快照，无法计算日增量。功能与维护情况依据官方项目资料核查，使用场景和练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "tmux",
        "repo": "tmux/tmux",
        "stars": 50721,
        "approx": false,
        "evidence": "https://github.com/tmux/tmux/commit/d9c6b615d6e739bc34ee39d0fe22d091a198a261",
        "en": {
          "category": "Persistent sessions · basic shell skills",
          "tagline": "Reconnect to the same running terminal work after an SSH connection drops.",
          "use": "A tmux server owns named sessions. Each session has windows, and each window can split into panes with independent shells.",
          "why": "Start here if losing your connection means losing sight of a long job. The session lives on the machine that runs tmux.",
          "help": [
            "Start a data import inside tmux on a remote host, detach and return later to inspect its progress.",
            "Keep a test command in one pane and its application log in another while reproducing a failed test."
          ],
          "fit": "ISC-licensed and free to run on Linux, macOS and other supported Unix-like hosts. It needs a running host and shell. A host reboot ends live processes. Occasional single-command users may find the prefix keys unnecessary.",
          "try": "In 15 minutes, run `tmux new -s practice`, print a recognizable message, then press Ctrl-b followed by d. Run `tmux attach -t practice` and find the message before exiting the shell.",
          "maintenance": "The repository was active and unarchived. Its latest default-branch commit at review time was d9c6b615, dated 2026-12-01 UTC."
        },
        "zh": {
          "category": "持久会话 · 需要基本命令行经验",
          "tagline": "SSH 连接断开后，可以回到原先仍在运行的终端任务。",
          "use": "tmux 服务进程管理命名会话。每个会话可开多个窗口，窗口还能分成多个各自运行 shell 的窗格。",
          "why": "如果断线后很难找回长任务的输出，可以先试它。会话留在运行 tmux 的主机上。",
          "help": [
            "在远程主机的 tmux 中启动数据导入，分离会话，稍后重新连接查看进度。",
            "复查失败的测试时，在一格运行测试命令，另一格查看应用日志。"
          ],
          "fit": "采用 ISC 许可证，可在 Linux、macOS 等受支持的类 Unix 主机上免费运行。主机和 shell 需要持续运行，主机重启会结束进程。偶尔只执行一条命令的人可能用不上前缀快捷键。",
          "try": "花 15 分钟运行 `tmux new -s practice`，输出一条容易辨认的消息。按 Ctrl-b，松开后按 d，再运行 `tmux attach -t practice`，找回那条消息后退出 shell。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 d9c6b615 的日期为 2026-12-01（UTC）。"
        }
      },
      {
        "name": "Zellij",
        "repo": "zellij-org/zellij",
        "stars": 36384,
        "approx": false,
        "evidence": "https://github.com/zellij-org/zellij/commit/793aa6145de71ea46a4ce2b5344a065ae29cb1b0",
        "en": {
          "category": "Terminal layouts · beginner with a shell",
          "tagline": "Keep the editor, tests and logs in a layout you can reuse tomorrow.",
          "use": "Zellij groups panes into tabs, shows key hints in its default layout and reads pane arrangements from KDL layout files.",
          "why": "On-screen hints make a first split easier to discover. A saved layout becomes worthwhile when you repeatedly assemble the same workspace.",
          "help": [
            "Give a workshop group the same three-pane arrangement so that everyone can find the test output.",
            "Keep a documentation preview running in one pane while editing its source in a second."
          ],
          "fit": "Free MIT-licensed releases for Linux, macOS and Windows. A prebuilt binary avoids a Rust build. The bottom hints use a few rows on small screens, and mode shortcuts can overlap with editor bindings.",
          "try": "In 20 minutes, open a practice session, use the visible hints to create two panes and a tab, then open a bundled layout and compare how much space each command gets.",
          "maintenance": "The repository was active and unarchived. Its latest default-branch commit at review time was 793aa614, dated 2026-11-30 UTC."
        },
        "zh": {
          "category": "终端布局 · 会用 shell 即可入门",
          "tagline": "把编辑器、测试和日志放进下次还能复用的布局。",
          "use": "Zellij 用标签页组织窗格，在默认布局显示按键提示，还能从 KDL 文件读取窗格布局。",
          "why": "屏幕上的提示方便初次分屏。如果经常手动拼出同一套工作区，把布局保存下来就值得。",
          "help": [
            "为工作坊准备统一的三窗格布局，让参与者知道去哪里看测试结果。",
            "在一个窗格运行文档预览，在另一格编辑源文件。"
          ],
          "fit": "提供 Linux、macOS 和 Windows 的免费 MIT 许可版本。使用预编译包可省去 Rust 编译过程。小屏幕上底部提示会占几行，模式快捷键也可能与编辑器冲突。",
          "try": "花 20 分钟打开练习会话，按屏幕提示创建两个窗格和一个标签页，再打开一套内置布局，比较每个命令能分到多少显示空间。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 793aa614 的日期为 2026-11-30（UTC）。"
        }
      },
      {
        "name": "WezTerm",
        "repo": "wezterm/wezterm",
        "stars": 29761,
        "approx": false,
        "evidence": "https://github.com/wezterm/wezterm/commit/b65608c35ff43c8cc746945b48f1f6d96472e116",
        "en": {
          "category": "Desktop terminal · optional Lua configuration",
          "tagline": "Put several shells in one desktop window and tune it with Lua.",
          "use": "WezTerm provides a GPU-accelerated terminal, tabs, split panes and a Lua configuration file for fonts, colors and key assignments.",
          "why": "A useful choice when you want integrated panes and a configuration you can carry between desktop systems.",
          "help": [
            "Read test failures alongside the shell that edits the project, keeping the two views in one window.",
            "Reuse a font-size setting across two laptops, checking that the selected font exists on both."
          ],
          "fit": "Free local desktop application for Windows, macOS and Linux among other platforms. Check graphics support on your machine. The defaults work without Lua, but scripted key bindings require some Lua. Headless servers alone gain little from its desktop window.",
          "try": "In 20 minutes, open two panes, run a different shell command in each and use the official Lua configuration example to change the font size. Check whether logs remain legible in both panes.",
          "maintenance": "The repository was active and unarchived. Its latest default-branch commit at review time was b65608c3, dated 2026-11-29 UTC."
        },
        "zh": {
          "category": "桌面终端 · 可选 Lua 配置",
          "tagline": "在一个桌面窗口中使用多个 shell，通过 Lua 调整显示和按键。",
          "use": "WezTerm 提供 GPU 加速终端、标签页与分屏，可以通过 Lua 配置文件设定字体、颜色和快捷键。",
          "why": "适合既想用内置分屏，又想在不同桌面系统间复用配置的人。",
          "help": [
            "把失败的测试输出和用于编辑项目的 shell 并排放在同一窗口。",
            "在两台笔记本间复用字号设置，并检查两台电脑是否都安装了所选字体。"
          ],
          "fit": "这是可免费在本地使用的桌面应用，支持 Windows、macOS、Linux 等平台。需确认本机图形环境兼容。默认设置无需 Lua，编写快捷键配置则需要一点 Lua 知识。只使用无图形界面服务器时，桌面窗口的价值有限。",
          "try": "花 20 分钟打开两个窗格，各运行一条不同的命令，再参照官方 Lua 配置示例调整字号，检查两格的日志是否都容易阅读。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 b65608c3 的日期为 2026-11-29（UTC）。"
        }
      },
      {
        "name": "Alacritty",
        "repo": "alacritty/alacritty",
        "stars": 66410,
        "approx": false,
        "evidence": "https://github.com/alacritty/alacritty/commit/791efff6d74c66bee390c259e322626ca93aadb6",
        "en": {
          "category": "Desktop terminal · basic configuration",
          "tagline": "A focused OpenGL terminal for people who already arrange their own windows.",
          "use": "Alacritty renders terminal output with OpenGL and offers scrollback search and text configuration. A window manager or separate multiplexer handles tabs and splits.",
          "why": "It makes sense to evaluate rendering on your own logs, especially if tmux already supplies your session layout.",
          "help": [
            "Search a long build transcript for the first error while keeping the shell on the final output.",
            "Try an existing tmux layout in a second terminal and compare how dense text looks at the same font size."
          ],
          "fit": "Free Apache-2.0 terminal for Windows, macOS, Linux and BSD. A compatible graphics environment is needed. If you depend on a graphical settings editor or built-in splits, factor in the extra configuration or tools.",
          "try": "In 15 minutes, display the same saved build log in Alacritty and your current terminal. Match font size and window dimensions, then search for a known warning and compare readability.",
          "maintenance": "The repository was active and unarchived. Its latest default-branch commit at review time was 791efff6, dated 2026-11-18 UTC."
        },
        "zh": {
          "category": "桌面终端 · 需要基本配置能力",
          "tagline": "适合已经有窗口管理习惯、只想换一个 OpenGL 终端的人。",
          "use": "Alacritty 使用 OpenGL 绘制终端输出，支持搜索回滚缓冲区和文本配置。标签页与分屏交给窗口管理器或单独的终端复用器。",
          "why": "如果已经用 tmux 管理会话布局，可以保留这套习惯，用自己的日志判断显示体验。",
          "help": [
            "在较长的构建输出里向上搜索第一个错误，同时保留 shell 结束时的输出。",
            "在另一款终端打开现有 tmux 布局，以相同字号比较密集文本的显示效果。"
          ],
          "fit": "采用 Apache-2.0 许可证，可免费用于 Windows、macOS、Linux 和 BSD。需要兼容的图形环境。依赖图形设置界面或内置分屏的人，要考虑额外的配置或工具。",
          "try": "花 15 分钟在 Alacritty 和当前终端中显示同一份构建日志，统一字号和窗口大小，搜索一条已知警告，比较辨读体验。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 791efff6 的日期为 2026-11-18（UTC）。"
        }
      },
      {
        "name": "Starship",
        "repo": "starship/starship",
        "stars": 61050,
        "approx": false,
        "evidence": "https://github.com/starship/starship/commit/64e9fea1d5423ba3fb4e3c043411a1a03b17cb28",
        "en": {
          "category": "Shell prompt · basic shell setup",
          "tagline": "See the current directory and Git branch before typing your next command.",
          "use": "Starship builds a prompt from modules for directory, Git and language environments. Supported shells load it through their own initialization settings and share a TOML configuration.",
          "why": "A small change for people who repeatedly run status checks just to remember where they are working.",
          "help": [
            "Distinguish two project checkouts by glancing at the directory and branch before starting a build.",
            "Show a familiar prompt in PowerShell and Bash while retaining the native commands of each shell."
          ],
          "fit": "Free ISC-licensed executable for Windows, macOS and Linux. Each shell needs its own initialization line. Some symbols need a compatible font, and large repositories can make Git status checks noticeable.",
          "try": "In 15 minutes, follow the official setup for one shell. Visit an ordinary folder and a Git checkout, compare the displayed modules, then disable one you do not use in `starship.toml`.",
          "maintenance": "The repository was active and unarchived. Its latest default-branch commit at review time was 64e9fea1, dated 2026-11-30 UTC."
        },
        "zh": {
          "category": "命令提示符 · 需要基本 shell 配置经验",
          "tagline": "输入下一条命令前，就能看到当前目录和 Git 分支。",
          "use": "Starship 用目录、Git、语言环境等模块组成提示符。各受支持的 shell 通过自己的初始化设置加载它，并可共用一份 TOML 配置。",
          "why": "如果经常为了确认自己在哪个目录或分支而执行查询命令，可以先从提示符这个小改动入手。",
          "help": [
            "开始构建前看一眼目录和分支，分清两个项目检出目录。",
            "在 PowerShell 和 Bash 中显示熟悉的提示信息，同时继续使用各自的命令。"
          ],
          "fit": "采用 ISC 许可证，可在 Windows、macOS 和 Linux 免费运行。每种 shell 都要单独配置初始化语句。部分符号需要兼容字体，大型仓库的 Git 状态查询可能有明显耗时。",
          "try": "花 15 分钟按官方说明配置一种 shell。分别进入普通文件夹和 Git 仓库，比较出现的模块，然后在 `starship.toml` 里关闭一个用不到的模块。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 64e9fea1 的日期为 2026-11-30（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-02",
    "checkedAt": "2026-12-02 19:57",
    "pick": {
      "en": "What should your 3D model do? Choose Blender to light a still image or FreeCAD to resize a part by editing a dimension. If the input is a scan, try Open3D to see how much detail survives simplification. For the finished model, three.js lets a reader rotate it in a browser, while Godot lets a player move and collide with it.",
      "zh": "你希望这个三维模型用来做什么？为静帧布光可用 Blender，想改一个尺寸就生成另一规格的零件可用 FreeCAD。如果手头是扫描数据，用 Open3D 看简化后还保留了多少细节。成品需要读者在网页里转动查看时可用 three.js，需要玩家在场景里移动和碰撞时可用 Godot。"
    },
    "note": {
      "en": "Exact GitHub API star counts for the five listed repositories were checked at 19:57 Shanghai time on December 2. All five exceed 10,000 stars and appear here for the first time. Previous-day snapshots for these repositories are unavailable, so daily gains cannot be calculated. Features come from official project material. Scenarios and exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 2 日北京时间 19:57 核查的 GitHub API 精确值。五项均超过一万 star，且均为本日报首次推荐。缺少这些仓库前一天的快照，无法计算日增量。功能依据官方项目资料核查，使用场景与练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "Blender",
        "repo": "blender/blender",
        "stars": 22926,
        "approx": false,
        "evidence": "https://github.com/blender/blender/commit/9f1b533cf6acaa0120fa84a91abe1281559af89c",
        "en": {
          "category": "3D art · beginner with a desktop editor",
          "tagline": "Frame and light a model to make a still image.",
          "use": "Edit a mesh, assign materials and frame it with a camera. Keyframes can animate the same scene once a still looks right.",
          "why": "A single scene lets you compare how shape, light and camera angle affect what a reader can see.",
          "help": [
            "Make two illustrations of the same object for a lesson, one from the front and one from above.",
            "Move a lamp across a beveled edge and compare which image reveals its profile more clearly."
          ],
          "fit": "Free GPL desktop suite for Windows, macOS and Linux. A supported graphics device is needed. Complex scenes and high-resolution renders use more memory and time. For a dimensioned manufacturing drawing, FreeCAD is a closer fit.",
          "try": "Allow 20 minutes. Scale the default cube into a low block, render it with the default camera, then move only the light and render again. Compare the shadow that tells you how tall the block is.",
          "maintenance": "The repository was unarchived at review time. Its latest default-branch commit was 9f1b533c, dated 2026-12-02 UTC."
        },
        "zh": {
          "category": "三维美术 · 图形界面入门",
          "tagline": "给模型布光、取景，渲染一张静帧。",
          "use": "可以编辑网格、赋予材质，再用相机取景。静帧效果满意后，可给同一场景添加关键帧制作动画。",
          "why": "保留同一场景，逐项改动形状、灯光或机位，就能判断哪个因素影响了读者看到的细节。",
          "help": [
            "为课程制作同一物体的正视和俯视插图。",
            "在带倒角的边缘附近移动灯光，比较哪张图更容易看清轮廓。"
          ],
          "fit": "免费的 GPL 桌面套件，支持 Windows、macOS 和 Linux，需要兼容的图形设备。复杂场景与高分辨率渲染需要更多内存和时间。要出带尺寸的制造图，FreeCAD 更合适。",
          "try": "留出 20 分钟。把默认立方体缩放成矮方块，用默认相机渲染，再只移动灯光，重新渲染。对比两张图中帮助判断方块高度的阴影。",
          "maintenance": "核查时仓库未归档，默认分支最近提交 9f1b533c 的日期为 2026-12-02（UTC）。"
        }
      },
      {
        "name": "FreeCAD",
        "repo": "FreeCAD/FreeCAD",
        "stars": 35972,
        "approx": false,
        "evidence": "https://github.com/FreeCAD/FreeCAD/commit/b2f7b0e94bddcfd6d9ed7d835ea6482bf7881532",
        "en": {
          "category": "Parametric CAD · sketching basics",
          "tagline": "Change a dimension and rebuild the part that depends on it.",
          "use": "Sketcher applies geometric and dimensional constraints to a profile. Part Design can turn a closed profile into a solid with Pad, and a drawing can reference the resulting model.",
          "why": "If a design will come in several sizes, its editable dimensions can save you from redrawing each outline.",
          "help": [
            "Adjust the width of a drawer divider after measuring the actual drawer and inspect the updated solid.",
            "Generate two thickness variants of a spacer by changing the pad length in copies of the part."
          ],
          "fit": "Free local desktop application for Windows, macOS and Linux. A simple part is a manageable start on a normal CAD-capable desktop. Large assemblies need more memory. Expect to learn constraints, especially if you mainly use freehand drawing tools.",
          "try": "In 25 minutes, create a Body and a rectangular sketch. Dimension its horizontal edge to 40 mm and pad it 5 mm. Change the sketch width to 50 mm and check the solid still measures 5 mm thick.",
          "maintenance": "The repository was unarchived at review time. Its latest default-branch commit was b2f7b0e9, dated 2026-12-01 UTC."
        },
        "zh": {
          "category": "参数化 CAD · 从草图入门",
          "tagline": "修改一个尺寸，让依赖它的零件随之重建。",
          "use": "Sketcher 给轮廓添加几何和尺寸约束。Part Design 的 Pad（凸台）可将闭合轮廓拉伸成实体，工程图可引用生成的模型。",
          "why": "同一设计要做成多种规格时，保留可编辑尺寸，就能复用轮廓。",
          "help": [
            "实测抽屉后修改分隔板宽度，检查实体是否随尺寸更新。",
            "复制垫片设计，分别修改拉伸长度，得到两种厚度规格。"
          ],
          "fit": "提供免费的 Windows、macOS 和 Linux 本地桌面版。普通能运行 CAD 的电脑可从简单零件入手，大型装配需要更多内存。习惯自由绘图的人需要花时间学习约束。",
          "try": "用 25 分钟创建实体容器 Body 和矩形草图，将水平边标为 40 毫米，拉伸 5 毫米。把草图宽度改成 50 毫米，再检查实体厚度是否仍为 5 毫米。",
          "maintenance": "核查时仓库未归档，默认分支最近提交 b2f7b0e9 的日期为 2026-12-01（UTC）。"
        }
      },
      {
        "name": "Open3D",
        "repo": "isl-org/Open3D",
        "stars": 14274,
        "approx": false,
        "evidence": "https://github.com/isl-org/Open3D/commit/2ce4f7e0270a53694e2be651496313256e453c89",
        "en": {
          "category": "Point-cloud processing · basic Python or C++",
          "tagline": "Turn a dense set of measured 3D points into a smaller sample you can inspect.",
          "use": "Open3D reads point clouds and triangle meshes. Voxel downsampling groups nearby points in grid cells. Its visualization and registration tools help inspect geometry and align overlapping scans.",
          "why": "A point count and a side-by-side inspection give you two ways to see what detail a smaller dataset gives up.",
          "help": [
            "Choose a preview resolution for a room scan by checking whether thin chair legs survive downsampling.",
            "Inspect two overlapping scans from different angles before deciding whether alignment needs refinement."
          ],
          "fit": "Free open-source library for supported Python or C++ environments on Linux, Windows and macOS. Small samples work on CPU. Large clouds can exhaust RAM, and an oversized voxel erases fine features. People who want to draw objects by hand will find a model editor simpler.",
          "try": "Spend 20 minutes with the official point-cloud tutorial and its sample. Record the original point count, run voxel downsampling at two cell sizes, then compare the counts and inspect the same edge in all three views.",
          "maintenance": "The repository was unarchived at review time. Its latest default-branch commit was 2ce4f7e0, dated 2026-11-14 UTC."
        },
        "zh": {
          "category": "点云处理 · 需要 Python 或 C++ 基础",
          "tagline": "把密集的三维测量点精简为便于检查的样本。",
          "use": "Open3D 可读取点云和三角网格。体素降采样将相邻点按网格单元归组。可视化和配准工具可用于检查几何形状、对齐有重叠区域的扫描。",
          "why": "对比点数，再并排观察轮廓，可以判断缩小数据集牺牲了哪些细节。",
          "help": [
            "检查降采样后细椅腿是否仍可辨认，据此选择室内扫描的预览分辨率。",
            "从不同角度检查两份有重叠区域的扫描，判断是否需要进一步细化配准。"
          ],
          "fit": "免费的开源库，适用于 Linux、Windows 和 macOS 上受支持的 Python 或 C++ 环境。小样本可用 CPU 处理，大点云可能耗尽内存，体素过大会抹去细节。想手工绘制物体时，建模编辑器更直接。",
          "try": "花 20 分钟使用官方点云教程及样本。记下原始点数，分别用两种单元大小做体素降采样，比较点数，再在三种视图中检查同一条边缘。",
          "maintenance": "核查时仓库未归档，默认分支最近提交 2ce4f7e0 的日期为 2026-11-14（UTC）。"
        }
      },
      {
        "name": "three.js",
        "repo": "mrdoob/three.js",
        "stars": 120053,
        "approx": false,
        "evidence": "https://github.com/mrdoob/three.js/commit/66a2604bdbe0ba766392c8a77a785a2169022398",
        "en": {
          "category": "Browser 3D · JavaScript basics",
          "tagline": "Put a model on a web page so a reader can inspect its shape.",
          "use": "JavaScript defines the scene, camera and renderer. Geometry and materials describe the visible objects. Add-ons include OrbitControls for rotating the view and GLTFLoader for loading a model.",
          "why": "A web page is convenient when viewers need to turn an object themselves using a familiar browser.",
          "help": [
            "Embed a rotatable model of a ceramic cup so readers can inspect the handle attachment.",
            "Use a rectangular box and a perspective camera to demonstrate how apparent depth changes with the viewpoint."
          ],
          "fit": "MIT-licensed JavaScript library with no library fee. A compatible browser and graphics support are needed. Large textures cost bandwidth and GPU memory. For a single fixed illustration, a rendered image needs less setup.",
          "try": "In 15 minutes, open the live rotating-cube example linked from the README. Double one box dimension, then move the camera farther away. Check which edit changes the object's proportions and which changes only its apparent size.",
          "maintenance": "The repository was unarchived at review time. Its latest default-branch commit was 66a2604b, dated 2026-12-02 UTC."
        },
        "zh": {
          "category": "网页三维展示 · 需要 JavaScript 基础",
          "tagline": "把模型放进网页，方便读者观察形状。",
          "use": "用 JavaScript 定义场景、相机和渲染器，用几何体和材质描述可见物体。扩展组件包括旋转视角的 OrbitControls 和加载模型的 GLTFLoader。",
          "why": "读者想自己转动物体时，网页可以直接在熟悉的浏览器中提供这种交互。",
          "help": [
            "在网页上嵌入可旋转的陶杯模型，让读者看清杯柄连接处。",
            "用长方体和透视相机演示改变视角怎样影响纵深感。"
          ],
          "fit": "采用 MIT 许可证，库本身免费。需要兼容的浏览器和图形支持。大纹理会占用带宽和显存。若只需一个固定视角，使用渲染好的图片准备工作更少。",
          "try": "花 15 分钟打开 README 链接的旋转立方体在线示例。把方块某一边长度加倍，再把相机移远，观察哪次改动改变了物体比例，哪次只改变了画面中的大小。",
          "maintenance": "核查时仓库未归档，默认分支最近提交 66a2604b 的日期为 2026-12-02（UTC）。"
        }
      },
      {
        "name": "Godot Engine",
        "repo": "godotengine/godot",
        "stars": 121316,
        "approx": false,
        "evidence": "https://github.com/godotengine/godot/commit/40be60ed71f431c4907e4e3f82607fd2d62f4387",
        "en": {
          "category": "Interactive 3D · editor and scripting basics",
          "tagline": "Give a model input, movement and collision in a playable scene.",
          "use": "Godot organizes cameras, meshes, physics bodies and scripts into reusable scenes. Its introductory 3D tutorial builds an arena and maps input actions to character movement.",
          "why": "Use it when the question depends on what someone does inside a space, such as whether a passage is easy to navigate.",
          "help": [
            "Walk a character through a rough room layout before spending time on detailed art.",
            "Test two camera angles on the same obstacle course and see which keeps the next obstacle visible."
          ],
          "fit": "Free MIT-licensed engine with desktop editors for Windows, macOS and Linux. Graphics requirements depend on the renderer. Interaction takes scripting, and newcomers may find the official 2D introduction easier. A static model viewer needs less machinery.",
          "try": "Set aside 30 minutes for the game-area section of the official first 3D game tutorial. Build the floor and add the camera, run the scene, then change its angle and check whether the whole floor stays in view.",
          "maintenance": "The repository was unarchived at review time. Its latest default-branch commit was 40be60ed, dated 2026-12-02 UTC."
        },
        "zh": {
          "category": "三维交互 · 需要编辑器和脚本基础",
          "tagline": "为模型加入输入、移动与碰撞，在场景中实际操作。",
          "use": "Godot 将相机、网格、物理体和脚本组织成可复用的场景。官方三维入门教程从搭建场地开始，再把输入动作映射为角色移动。",
          "why": "当问题取决于人在空间中怎样行动时可以试它，例如一条通道是否容易通过。",
          "help": [
            "在给场景绘制精细美术素材前，让角色先走一遍房间草模。",
            "在同一段障碍路线上试两个机位，检查哪一个能让下一个障碍保持可见。"
          ],
          "fit": "免费 MIT 许可引擎，Windows、macOS 和 Linux 均有桌面编辑器。图形要求取决于渲染器。交互需要脚本，新手可能更容易从官方二维教程入手。只需静态查看模型时，可选更简单的工具。",
          "try": "为官方首个三维游戏教程的场地搭建部分留出 30 分钟。搭建地面并添加相机，运行场景，再改变相机角度，检查整块地面是否都在画面内。",
          "maintenance": "核查时仓库未归档，默认分支最近提交 40be60ed 的日期为 2026-12-02（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-03",
    "checkedAt": "2026-12-03 17:05",
    "pick": {
      "en": "Choose by what you want to have at the end of a study session. For a first page with feedback, try freeCodeCamp. To build a website in your own files, use The Odin Project. OSSU helps plan a longer computer science education, while roadmap.sh helps choose a single topic for a current project. If you already write code and want to understand Rust ownership, start with one example from The Rust Programming Language.",
      "zh": "按这次学习结束时想拿到的成果来选。想写出第一页并收到反馈，可以从 freeCodeCamp 开始。想在自己的文件夹里搭网站，可试 The Odin Project。OSSU 适合安排长期的计算机科学学习，roadmap.sh 适合为手头项目挑一个知识点。已有编程基础、想弄懂 Rust 所有权的人，可以先读《The Rust Programming Language》里的一个例子。"
    },
    "note": {
      "en": "Exact GitHub API star counts were checked between 17:04 and 17:05 Shanghai time on December 3. All five repositories exceed 10,000 stars and appear here for the first time. Previous-day counts are unavailable for these projects, so daily gains cannot be calculated. Course descriptions and maintenance checks use official sources. The suggested exercises are editorial. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 3 日北京时间 17:04 至 17:05 读取的 GitHub API 精确值。五项均超过一万 star，且均为本日报首次推荐。缺少这些项目的前日快照，无法计算日增量。课程内容与维护情况依据官方资料核查，练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "freeCodeCamp",
        "repo": "freeCodeCamp/freeCodeCamp",
        "stars": 459885,
        "approx": false,
        "evidence": "https://github.com/freeCodeCamp/freeCodeCamp/commit/7e61c589ed90d9f5d9bc67782c50cc4d044f5011",
        "en": {
          "category": "Guided coding exercises · beginner",
          "tagline": "Write a few lines, run the checks and use the feedback to revise them.",
          "use": "The curriculum combines interactive lessons with workshops, labs and projects. Responsive Web Design starts with HTML and CSS. Other tracks cover topics including JavaScript, Python and relational databases.",
          "why": "Start here if you have one short study session and want a concrete result. A failing check gives you a specific piece of markup to revisit.",
          "help": [
            "Practise the difference between a page heading and a paragraph by marking up the opening of a recipe.",
            "After completing a workshop, recreate one small component in an empty file to see which steps you remember."
          ],
          "fit": "Free, self-paced online curriculum. A browser, internet connection and keyboard are sufficient for the introductory HTML exercises. Learners looking for practice choosing their own requirements will need independent projects too.",
          "try": "Spend 20 minutes on an introductory HTML lesson in Responsive Web Design. Complete one checked task, then rewrite the example with your own heading and paragraph and explain why each tag belongs there.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was 7e61c589, dated 2026-12-03 UTC."
        },
        "zh": {
          "category": "引导式编程练习 · 零基础可尝试",
          "tagline": "写几行代码，运行检查，再根据反馈修改。",
          "use": "课程把交互课、工作坊、实验和项目结合起来。响应式网页设计从 HTML 和 CSS 开始，其他方向涵盖 JavaScript、Python 和关系型数据库等主题。",
          "why": "如果今天只学一小会儿，又想看到具体成果，可以从这里开始。检查未通过时，可以带着具体问题回看写过的标记。",
          "help": [
            "给食谱开头加上标记，练习区分标题和段落。",
            "做完工作坊后，在空文件里重做其中一个小组件，看看哪些步骤已经记住。"
          ],
          "fit": "免费的在线自定进度课程。入门 HTML 练习有浏览器、网络和键盘即可。想练习自己定义需求的人，还需要独立项目。",
          "try": "用 20 分钟做响应式网页设计中的一节 HTML 入门课。完成一项有检查反馈的任务，再用自己的标题和段落改写示例，解释为什么要选这两个标签。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 7e61c589 的日期为 2026-12-03（UTC）。"
        }
      },
      {
        "name": "The Odin Project",
        "repo": "TheOdinProject/curriculum",
        "stars": 13309,
        "approx": false,
        "evidence": "https://github.com/TheOdinProject/curriculum/commit/dd2f314af03491849dec93aa4d8f44c7f7aa1d12",
        "en": {
          "category": "Project-based web development · beginner with a computer",
          "tagline": "Build a small website in your own editor from a written brief.",
          "use": "Foundations introduces the command line, Git, HTML, CSS and JavaScript through lessons and projects. The Recipes assignment asks you to connect an index page to individual recipe pages.",
          "why": "This is a practical next step when guided exercises feel comfortable but an empty project folder still feels unfamiliar.",
          "help": [
            "Use the recipe assignment to practise choosing file names and fixing a relative link after moving a page.",
            "Rebuild a reference layout using CSS and compare it with the reference at two window widths."
          ],
          "fit": "Free online curriculum. The projects assume a desktop or laptop with a browser, editor, terminal and Git. Allow time for the course's environment setup. A phone alone is a poor fit for the project work.",
          "try": "With the editor ready, spend 25 minutes on the first slice of Recipes. Create an index and one recipe with an ingredients list. Open the index locally and follow the link in both directions after adding a return link.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was dd2f314a, dated 2026-12-02 UTC."
        },
        "zh": {
          "category": "项目式网页开发 · 有电脑即可起步",
          "tagline": "读项目要求，在自己的编辑器里搭一个小网站。",
          "use": "Foundations 通过课程与项目介绍命令行、Git、HTML、CSS 和 JavaScript。Recipes 作业要求用首页链接到各个食谱页面。",
          "why": "如果能跟着练习写代码，却不知道拿到空文件夹后从何下手，这套课程提供了合适的下一步。",
          "help": [
            "借食谱作业练习给文件命名，以及在移动页面后修复相对链接。",
            "参照样图用 CSS 搭页面，在两种窗口宽度下比较结果。"
          ],
          "fit": "免费的在线课程。做项目需要有浏览器、编辑器、终端和 Git 的台式机或笔记本。按课程说明配置环境需要时间，仅靠手机很难完成项目。",
          "try": "准备好编辑器后，用 25 分钟做 Recipes 的第一小步。创建首页和一张附有食材清单的食谱页，加上返回链接，再在本地打开首页，检查能否往返。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 dd2f314a 的日期为 2026-12-02（UTC）。"
        }
      },
      {
        "name": "OSSU Computer Science",
        "repo": "ossu/computer-science",
        "stars": 212062,
        "approx": false,
        "evidence": "https://github.com/ossu/computer-science/commit/8f8272b1d378d31494240aa1d667aa6b045c6552",
        "en": {
          "category": "Computer science curriculum · self-directed study",
          "tagline": "Use prerequisites and workload estimates to choose a course you can finish.",
          "use": "OSSU organizes courses and books into introductory, core and advanced study, with topics such as programming, mathematics, theory and systems. Entries link to the actual course providers.",
          "why": "Useful when one tutorial has ended and you want to understand which foundations a later course will assume.",
          "help": [
            "Check the mathematics expected by an algorithms course before committing several evenings to it.",
            "Compare the weekly workload of two core courses and reserve a realistic slot for one of them."
          ],
          "fit": "The curriculum is freely readable in a browser. External providers set their own access and certificate terms, and some assignments require local tools. It suits sustained independent study. Completing the list does not award a university degree.",
          "try": "Spend 20 minutes opening one core course and its prerequisites. Check access with the provider, read the first assignment and put the first study block on your calendar. If a prerequisite is missing, schedule that instead.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was 8f8272b1, dated 2026-11-09 UTC."
        },
        "zh": {
          "category": "计算机科学课程体系 · 需要自主规划",
          "tagline": "根据先修要求和预计学习量，选出一门能学完的课。",
          "use": "OSSU 把课程与书籍编排为入门、核心和进阶阶段，覆盖编程、数学、理论和系统等方向。条目链接到实际提供课程的机构。",
          "why": "学完一份教程后，如果想知道后续课程默认你已经掌握什么，可以顺着这里的先修关系往回看。",
          "help": [
            "在为算法课预留多个晚上的时间前，查清它要求哪些数学基础。",
            "比较两门核心课每周的学习量，只为其中一门预留切实可行的时段。"
          ],
          "fit": "课程清单可在浏览器中免费阅读。外部平台自行决定访问和证书条件，部分作业需要本地工具。适合长期自主学习，完成清单不会获得大学学位。",
          "try": "用 20 分钟打开一门核心课和它的先修说明。到课程平台核对访问条件，读第一份作业，把第一段学习时间排进日历；如果还缺先修知识，就先为它留出时间。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 8f8272b1 的日期为 2026-11-09（UTC）。"
        }
      },
      {
        "name": "roadmap.sh",
        "repo": "nilbuild/developer-roadmap",
        "stars": 373243,
        "approx": false,
        "evidence": "https://github.com/nilbuild/developer-roadmap/commit/e8beaffbb1874a2a7342d5cc4f20eafbfa6b0fc6",
        "en": {
          "category": "Learning roadmaps · beginner and returning learners",
          "tagline": "Find the next topic your project needs on an interactive map.",
          "use": "Role maps such as Frontend and skill maps such as Git and GitHub break broad topics into clickable nodes with explanations and resources.",
          "why": "It helps turn an open-ended question like what to learn next into one action you can try on an existing project.",
          "help": [
            "Choose the HTML forms topic before adding a label and input to a contact page.",
            "Use the Git map to find branching material before practising a branch and merge in a disposable local repository."
          ],
          "fit": "Public roadmaps can be browsed free on the web. Following external resources may require separate tools or accounts. The map works best with a specific goal. Checking off a topic gives little evidence that you can use it independently.",
          "try": "Spend 15 minutes on the beginner Frontend map. Open one unfamiliar topic, read a linked resource and write a one-sentence task that would demonstrate the skill. Stop when you have a task small enough to attempt today.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was e8beaffb, dated 2026-12-02 UTC."
        },
        "zh": {
          "category": "学习路线图 · 适合入门或重新开始学习的人",
          "tagline": "在交互式路线图中找到手头项目接下来要用的知识点。",
          "use": "Frontend 等岗位路线图，以及 Git and GitHub 等技能路线图，把大主题拆为可以点击查看说明和资料的知识点。",
          "why": "面对“接下来学什么”这样范围很大的问题，可以借它选定一个能在现有项目上试用的动作。",
          "help": [
            "准备给联系页面添加标签和输入框时，先定位到 HTML 表单主题。",
            "先在 Git 路线图里找到分支资料，再用一次性本地仓库练习建分支和合并。"
          ],
          "fit": "公开路线图可在网页上免费浏览，外链资料可能需要其他工具或账号。带着具体目标使用效果更好。勾选一个主题不足以判断自己能否独立应用。",
          "try": "花 15 分钟查看前端入门路线图。打开一个陌生主题，阅读一份关联资料，用一句话写下能验证这项技能的小任务。把范围缩到今天能动手就够了。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 e8beaffb 的日期为 2026-12-02（UTC）。"
        }
      },
      {
        "name": "The Rust Programming Language",
        "repo": "rust-lang/book",
        "stars": 18665,
        "approx": false,
        "evidence": "https://github.com/rust-lang/book/commit/c976903459e37407cfa6964530ea3469957b3549",
        "en": {
          "category": "Language textbook · some programming experience",
          "tagline": "Learn ownership by predicting which uses of a value the compiler will accept.",
          "use": "The official book develops concepts through code examples. Its ownership chapter connects moves, references and borrowing. The stable edition is available online.",
          "why": "A compiler diagnostic is easier to interpret when you can point to the line where ownership changed. The short examples make that reasoning manageable.",
          "help": [
            "Explain why assigning a String to a second variable can make a later use of the first variable fail to compile.",
            "Change a function that only reads text to take a reference and check whether the caller can still use its string."
          ],
          "fit": "The online book is free to read in a browser. Running examples locally requires the Rust toolchain on a supported system. It assumes familiarity with basic programming. A first-time programmer may find a guided introductory course easier.",
          "try": "Take 20 minutes with the ownership chapter. Trace a String through a move, predict the compiler's response to using it again, and compare your prediction with the book. Repeat with a shared reference and explain the difference.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was c9769034, dated 2026-11-25 UTC."
        },
        "zh": {
          "category": "编程语言教材 · 适合已有编程经验的人",
          "tagline": "先预测哪些用法会被编译器接受，再理解 Rust 的所有权。",
          "use": "官方教材用代码示例逐步讲解概念。所有权一章把移动、引用和借用联系起来，稳定版可在线阅读。",
          "why": "如果能指出所有权在哪一行发生变化，编译器的诊断就更好理解。书中的短示例适合逐行推理。",
          "help": [
            "解释为什么把 String 赋给第二个变量后，再使用第一个变量可能无法通过编译。",
            "让只读取文本的函数接收引用，检查调用方随后能否继续使用原字符串。"
          ],
          "fit": "在线教材可在浏览器中免费阅读，本地运行示例需要在受支持的系统上配置 Rust 工具链。教材默认读者了解基本编程概念，初次编程的人可能更容易从引导式入门课开始。",
          "try": "用 20 分钟阅读所有权一章。追踪一个 String 被移动的过程，预测再次使用它时编译器会怎样响应，然后对照书中说明。把移动改为共享引用，再解释两者的差异。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 c9769034 的日期为 2026-11-25（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-04",
    "checkedAt": "2026-12-04 09:10",
    "pick": {
      "en": "If you have six notes and want to search them today, start with Chroma. Choose Sentence Transformers to test whether different wording retrieves the right passage. Faiss is useful once you already have vectors, Qdrant when the query must respect fields such as edition or language, and Haystack when you want to compare retrieval methods on the same questions.",
      "zh": "手头有六条笔记，今天就想搜起来，可先用 Chroma。想验证换个说法还能否找到原文，可试 Sentence Transformers。已经有向量、要找最近的几条时用 Faiss。结果必须符合版次或语言条件时看 Qdrant。想用同一组问题比较多种检索方法时看 Haystack。"
    },
    "note": {
      "en": "Exact GitHub API star counts for the five repositories were checked at 09:10 Shanghai time on December 4. All five exceed 10,000 stars and are new to this archive. No previous-day snapshots are available for these projects, so daily gains cannot be calculated. Features and maintenance were checked against official sources. Scenarios and exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 4 日北京时间 09:10 核查的 GitHub API 精确值，均超过一万 star，且均为本日报首次推荐。缺少这些项目的前日快照，无法计算日增量。功能和维护情况依据官方资料核查，场景与练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "Sentence Transformers",
        "repo": "huggingface/sentence-transformers",
        "stars": 19333,
        "approx": false,
        "evidence": "https://github.com/huggingface/sentence-transformers/commit/8dd46a1d98917739e4ef9503483ded1b5ae46d2a",
        "en": {
          "category": "Text embeddings · basic Python",
          "tagline": "Find a relevant passage even when the question uses different words.",
          "use": "Encode queries and passages with a retrieval model and compare their vectors. A cross-encoder can then score each query alongside a shortlisted passage.",
          "why": "Start here to test whether a model understands the vocabulary in your own collection.",
          "help": [
            "Try finding a paragraph headed “returns” with the question “How do I send this back?”",
            "Check whether an English query retrieves the intended Chinese FAQ with a model that supports both languages."
          ],
          "fit": "The Apache-2.0 Python library runs locally. A small model can run on CPU and needs disk space for its weights. Each model has its own language coverage and license. Exact identifiers are better tested separately.",
          "try": "In 20 minutes with a model ready, label the expected answer for three paraphrased questions. Rank six FAQ passages and record where each expected answer appears.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was 8dd46a1d, dated 2026-12-03 UTC."
        },
        "zh": {
          "category": "文本向量 · 需要 Python 基础",
          "tagline": "即使提问和原文用词不同，也能按语义寻找相关段落。",
          "use": "用检索模型把问题和段落编码为向量并比较。还可用交叉编码器将问题与每条候选段落配对，重新评分。",
          "why": "如果想知道模型能否理解自己资料里的用语，可先从这里验证。",
          "help": [
            "试着用“怎么把商品寄回去”找到标题为“退货”的段落。",
            "选支持中英文的模型，检查英文问题能否找到预期的中文问答。"
          ],
          "fit": "Python 库采用 Apache-2.0 许可，可本地运行。小模型可用 CPU，权重需要磁盘空间。各模型的适用语言与许可证不同，精确编号应单独测试。",
          "try": "模型就绪后，用 20 分钟为三道换过措辞的问题标出预期答案。对六条问答做检索，记下每条预期答案的排名。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 8dd46a1d 的日期为 2026-12-03（UTC）。"
        }
      },
      {
        "name": "Faiss",
        "repo": "facebookresearch/faiss",
        "stars": 42027,
        "approx": false,
        "evidence": "https://github.com/facebookresearch/faiss/commit/f4ce4d72da4d18485d70426c00b9ba6916f13a1c",
        "en": {
          "category": "Vector indexing · NumPy or C++",
          "tagline": "Find the closest stored vectors and check their distances.",
          "use": "Faiss accepts dense numeric vectors. A flat index checks every vector, while other index types trade memory, search time or accuracy. Keep a mapping from each result ID to its source passage.",
          "why": "An exact index gives you a reference ranking when you want to measure what a faster index misses.",
          "help": [
            "Find the three closest passages to a question using embeddings you have already generated.",
            "Compare the top ten IDs from an approximate index with an exact result before adopting it for a larger collection."
          ],
          "fit": "MIT-licensed C++ library with Python bindings. A CPU build works for small arrays. Flat indexes hold the vectors in memory. If you need a ready-made document store, you would have to supply that layer.",
          "try": "Spend 15 minutes adding the points (0,0), (1,0) and (3,0) to IndexFlatL2. Query (0,0) for all three neighbors and compare the returned squared distances with 0, 1 and 9.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was f4ce4d72, dated 2026-12-04 UTC."
        },
        "zh": {
          "category": "向量索引 · 需要 NumPy 或 C++ 基础",
          "tagline": "找出距离查询向量最近的记录，并查看距离。",
          "use": "Faiss 接收稠密数值向量。平面索引逐个比较向量，其他索引可在内存、查询耗时与精度间取舍。需要保存结果 ID 与原始段落的对应关系。",
          "why": "需要判断加速索引漏掉了哪些近邻时，精确索引可以提供对照排名。",
          "help": [
            "用已生成的向量，找出离问题最近的三段原文。",
            "把近似索引的前十个 ID 与精确结果对照，再决定是否用于更大的资料库。"
          ],
          "fit": "采用 MIT 许可的 C++ 库，提供 Python 接口。小数组可用 CPU 版本，平面索引需要将向量放入内存。若需要成套的文档存储，还要自行补上这一层。",
          "try": "用 15 分钟把 (0,0)、(1,0)、(3,0) 加入 IndexFlatL2。用 (0,0) 查询三个近邻，将返回的平方距离与手算的 0、1、9 对照。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 f4ce4d72 的日期为 2026-12-04（UTC）。"
        }
      },
      {
        "name": "Qdrant",
        "repo": "qdrant/qdrant",
        "stars": 35877,
        "approx": false,
        "evidence": "https://github.com/qdrant/qdrant/commit/0e7061a7ad2e0660ca7507ad154eb2e95e6f51c6",
        "en": {
          "category": "Filtered vector search · service or API basics",
          "tagline": "Limit a similarity search to records that meet an explicit condition.",
          "use": "Each point carries a vector and can carry a payload with fields such as language or edition. A query can filter on those fields while selecting neighbors.",
          "why": "Two editions of a manual can have nearly identical wording. An edition filter makes the requested version a condition of retrieval.",
          "help": [
            "Restrict a support query to the release installed by the person asking.",
            "Search a bilingual catalog for similar descriptions among entries available in the selected language."
          ],
          "fit": "Apache-2.0 server, available locally via Docker or as a managed cloud service with separate terms. Hosting needs storage and memory. Records need consistent tags for filters to work reliably. A small one-off list rarely needs a server.",
          "try": "In a prepared local collection, spend 20 minutes adding four sample points tagged v1 or v2. Search once without a filter and once for v2. Inspect the returned version field on every hit.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was 0e7061a7, dated 2026-12-01 UTC."
        },
        "zh": {
          "category": "带条件的向量检索 · 需要服务或 API 基础",
          "tagline": "只在满足指定条件的记录里寻找相似内容。",
          "use": "每条记录包含向量，还可附带语言、版次等字段。查询可在选择近邻时按这些字段过滤。",
          "why": "两版手册可能措辞几乎相同。按版次过滤，可确保候选结果来自指定版本。",
          "help": [
            "回答支持问题时，将查询限定在提问者安装的版本。",
            "在双语目录里，只从所选语言的条目中查找相似描述。"
          ],
          "fit": "服务端采用 Apache-2.0 许可，可用 Docker 本地运行，也可选按单独条款提供的托管服务。自托管需要存储和内存。可靠过滤依赖一致的标签，一次性小清单通常用不上服务器。",
          "try": "在已准备的本地集合中，用 20 分钟添加四条标为 v1 或 v2 的样本。分别做无条件查询与限定 v2 的查询，逐条检查结果的版本字段。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 0e7061a7 的日期为 2026-12-01（UTC）。"
        }
      },
      {
        "name": "Chroma",
        "repo": "chroma-core/chroma",
        "stars": 29831,
        "approx": false,
        "evidence": "https://github.com/chroma-core/chroma/commit/de23e66316caa9edbc571427c9d9e617a8abf458",
        "en": {
          "category": "Local document search · basic Python",
          "tagline": "Build a searchable collection from a handful of text passages.",
          "use": "Add documents with unique IDs and metadata to a collection. Query it with text using an embedding function, or supply vectors yourself. Python supports an in-memory client for short experiments.",
          "why": "A small collection makes it easy to inspect the actual text returned when you change how a note is split.",
          "help": [
            "Compare a recipe indexed as one document with the same recipe split into ingredients and instructions.",
            "Attach a source label to each meeting note and retrieve only passages from planning meetings."
          ],
          "fit": "Apache-2.0 local software, also offered as a separately priced cloud service. An in-memory collection lasts for the running process. Local text embeddings may require a model download. Use persistent storage if you need to reopen the collection.",
          "try": "With the embedding model available, spend 20 minutes adding six short notes with unique IDs. Ask two questions, read the top two passages for each and record which note you would split differently.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was de23e663, dated 2026-11-28 UTC."
        },
        "zh": {
          "category": "本地文档检索 · 需要 Python 基础",
          "tagline": "用几条文本建一个可以直接提问检索的小资料库。",
          "use": "向集合添加文本、唯一 ID 和元数据。可借助嵌入函数直接用文本查询，也可提供自己的向量。Python 的内存客户端适合短期试验。",
          "why": "用一个小集合就能逐条核对返回的原文，观察笔记的分段方式怎样影响结果。",
          "help": [
            "比较整篇录入的食谱和按食材、步骤分段录入的同一份食谱。",
            "给会议笔记加来源标签，只检索规划会议中的段落。"
          ],
          "fit": "本地软件采用 Apache-2.0 许可，另有单独计费的云服务。内存集合只在进程运行期间保留。本地生成文本向量可能需要下载模型，要再次打开集合应选持久化存储。",
          "try": "嵌入模型就绪后，用 20 分钟添加六条带唯一 ID 的短笔记。问两个问题，分别阅读排名前二的原文，记下哪条笔记值得重新分段。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 de23e663 的日期为 2026-11-28（UTC）。"
        }
      },
      {
        "name": "Haystack",
        "repo": "deepset-ai/haystack",
        "stars": 27164,
        "approx": false,
        "evidence": "https://github.com/deepset-ai/haystack/commit/3cbe2dd9c0bdd4ed34320adfd5400f8e15de503e",
        "en": {
          "category": "Retrieval pipelines · intermediate Python",
          "tagline": "Compare ways to retrieve evidence before adding answer generation.",
          "use": "Haystack connects components into pipelines. The in-memory BM25 retriever scores documents by query terms. Embedding retrievers, rankers and generators can be added when the use case calls for them.",
          "why": "A keyword baseline shows which questions are already answered by matching the wording of the source.",
          "help": [
            "Compare results for an exact product code and for a paraphrased description of the same product.",
            "Inspect the retrieved passages behind a wrong answer to see whether the relevant passage reached the generator."
          ],
          "fit": "Apache-2.0 Python framework. A small in-memory BM25 example needs CPU and RAM but no model service. External generators may charge per request. For a single list lookup, assembling a pipeline adds setup time.",
          "try": "Spend 25 minutes following the InMemoryBM25Retriever example with five short passages. Set the result count to two, compare an exact-term query with a paraphrase and mark whether the expected passage appears in each pair.",
          "maintenance": "The repository was unarchived when checked. The latest default-branch commit was 3cbe2dd9, dated 2026-12-03 UTC."
        },
        "zh": {
          "category": "检索流程 · 需要一定 Python 经验",
          "tagline": "先比较怎样找到依据，再决定是否接入答案生成。",
          "use": "Haystack 可将组件连接成流程。内存 BM25 检索器按查询词给文档评分；还可按需接入向量检索器、重排器和生成器。",
          "why": "先做关键词检索，就能找出哪些问题仅凭原文用词便能准确定位。",
          "help": [
            "分别用精确产品编号和换过措辞的产品描述查询，对比结果。",
            "答案有误时先检查检索结果，看相关段落是否进入了生成器。"
          ],
          "fit": "采用 Apache-2.0 许可的 Python 框架。小型内存 BM25 示例只需 CPU 和内存，无需模型服务。外部生成服务可能按请求收费。只做一次列表查找时，搭建流程会额外耗时。",
          "try": "用 25 分钟参照 InMemoryBM25Retriever 示例录入五段短文，将返回数量设为二。分别用原文词汇和同义改写查询，检查两组结果是否包含预期段落。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 3cbe2dd9 的日期为 2026-12-03（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-05",
    "checkedAt": "2026-12-05 16:32",
    "pick": {
      "en": "Start with the question the drawing should answer. To show who handles a step, arrange swimlanes in draw.io Desktop. To show which message arrives first, use PlantUML. D2 suits a changing set of dependencies, Markmap turns an existing outline into a mind map, and Diagrams lets you reuse Python code across infrastructure drawings.",
      "zh": "先想清楚读者看图要解决的问题。要看每一步由谁处理，可用 draw.io Desktop 手工排泳道。要看消息先后，用 PlantUML。经常变化的依赖关系适合用 D2，已有层级提纲可交给 Markmap。多张基础设施图要复用同一套组件时，可用 Diagrams 写成 Python。"
    },
    "note": {
      "en": "Exact GitHub API star counts for these five repositories were checked between 16:30 and 16:32 Shanghai time on December 5. All five exceed 10,000 stars and are new to this archive. Previous-day snapshots are unavailable, so daily gains cannot be calculated. Features and maintenance were checked against official project sources. Scenarios and exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "12 月 5 日北京时间 16:30 至 16:32 核查了五个仓库的 GitHub API 精确 star 数。五个项目均超过一万 star，且均为本日报首次推荐。缺少这些项目的前日快照，无法计算日增量。功能与维护情况依据官方项目资料核查，场景与练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "draw.io Desktop",
        "repo": "jgraph/drawio-desktop",
        "stars": 64289,
        "approx": false,
        "evidence": "https://github.com/jgraph/drawio-desktop/commit/729a0ea81db9e5397c8aad95c6dd013fc758829a",
        "en": {
          "category": "Visual diagram editor · beginner",
          "tagline": "Place boxes, decisions and connectors by hand on a local canvas.",
          "use": "The desktop app packages the draw.io editor for offline work. Save the editable drawing locally and export an SVG or PNG for a document.",
          "why": "A manual layout is handy when the space between two steps conveys a handoff or when labels must fit a fixed page.",
          "help": [
            "Put the author and reviewer in separate lanes to show who handles each revision.",
            "Draw a troubleshooting flowchart and move the most common outcome close to the first decision."
          ],
          "fit": "Free GPL-3.0 desktop app for Windows, macOS and Linux. A computer and local disk space suffice for a small drawing. Frequent line-by-line reviews are awkward with a visually edited file.",
          "try": "In 15 minutes, draw a four-step review process with one decision and a return arrow. Save the editable file, export it and check whether the arrow labels remain legible at document width.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 729a0ea8, dated 2026-12-03 UTC."
        },
        "zh": {
          "category": "可视化绘图 · 入门",
          "tagline": "在本地画布上摆放步骤、判断框和连接线。",
          "use": "桌面版可离线使用 draw.io 编辑器。可在本地保存可编辑的图，再导出 SVG 或 PNG 插入文档。",
          "why": "如果要用位置表现部门交接，或需要让标签适应固定页面尺寸，手动布局更容易控制。",
          "help": [
            "把作者和审阅者分置两条泳道，画清每次修改由谁处理。",
            "绘制故障排查流程图，把最常见的结果放在第一个判断框附近。"
          ],
          "fit": "免费的 GPL-3.0 桌面应用，支持 Windows、macOS 和 Linux。小图只需电脑和本地存储空间。如果经常要逐行审查改动，可视化绘图文件不够方便。",
          "try": "用 15 分钟画一个四步审阅流程，加入一个判断框和一条退回箭头。保存可编辑文件并导出，按文档正文宽度查看箭头标签是否清晰。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 729a0ea8 的日期为 2026-12-03（UTC）。"
        }
      },
      {
        "name": "PlantUML",
        "repo": "plantuml/plantuml",
        "stars": 13468,
        "approx": false,
        "evidence": "https://github.com/plantuml/plantuml/commit/7b14a90cf89767dd776ef9b9826b7ce17ab447f6",
        "en": {
          "category": "Sequence diagrams · basic text editing",
          "tagline": "Describe who sends a message to whom and in what order.",
          "use": "In a sequence diagram, participant names and message lines determine the conversation. Alternatives and loops describe branches and repeated steps. The source can live beside the design notes.",
          "why": "It is particularly helpful when a disagreement concerns the order of events. Reviewers can point to the exact message line that should move.",
          "help": [
            "Show whether a booking system confirms a reservation before or after receiving payment confirmation.",
            "Add a missing-item response to a catalog lookup and check which participant reports the failure."
          ],
          "fit": "Free software. The Java distribution runs locally on systems with a compatible Java runtime. A small sequence diagram needs little setup once Java is ready. Precise hand placement of each element is a poor fit.",
          "try": "Spend 20 minutes drawing three participants for a booking. Add a request, a confirmation and a failure branch. Read the rendered arrows from top to bottom and identify who learns the outcome first.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 7b14a90c, dated 2026-12-04 UTC."
        },
        "zh": {
          "category": "时序图 · 会编辑文本即可",
          "tagline": "用文字描述谁向谁发送消息，以及消息的先后顺序。",
          "use": "在时序图中，参与者名称和消息行决定交互过程。可用分支与循环表示备选路径和重复步骤，源文件可与设计说明一起保存。",
          "why": "适合讨论事件顺序有分歧的情况。审阅者可以直接指出需要移动的是哪一行消息。",
          "help": [
            "画清预订系统是在收到支付确认前还是之后确认预订。",
            "给目录查询补上条目缺失的响应，检查由哪个参与者报告失败。"
          ],
          "fit": "软件可免费使用。Java 发行版可在具备兼容 Java 运行时的系统上本地运行。Java 就绪后，小型时序图的准备工作较少。需要逐项手动定位元素时不太适合。",
          "try": "花 20 分钟画出预订过程的三个参与者，添加请求、确认和失败分支。从上往下读图中箭头，确认谁最先知道结果。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 7b14a90c 的日期为 2026-12-04（UTC）。"
        }
      },
      {
        "name": "D2",
        "repo": "d2lang/d2",
        "stars": 26027,
        "approx": false,
        "evidence": "https://github.com/d2lang/d2/commit/cc402ad07af7eb7fc86e6aa0a4603ed132705dc9",
        "en": {
          "category": "Text-to-diagram · beginner with text files",
          "tagline": "Write down the connections and let a layout engine place the shapes.",
          "use": "D2 converts a text file into a diagram. Arrow expressions connect named objects, containers group related objects, and watch mode previews changes while editing.",
          "why": "The compact source makes a changed dependency easy to spot during documentation review.",
          "help": [
            "Sketch the route from a submitted form through validation to a stored record.",
            "Group a website and its API inside one boundary while showing an external payment service outside it."
          ],
          "fit": "MPL-2.0 command-line tool for Windows, macOS and Linux, with a browser playground. Small SVGs can be generated locally with the standard layout engines. Automatic placement can shift when a new edge is added.",
          "try": "In 15 minutes, enter `form -> validator -> database` in the playground. Add `validator -> errors`, render again and check that both outcomes can be traced without crossing a label.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was cc402ad0, dated 2026-12-04 UTC."
        },
        "zh": {
          "category": "文本生成图 · 会编辑文本文件即可",
          "tagline": "写下节点之间的连接，让布局引擎安排图形位置。",
          "use": "D2 把文本文件转换为图。用箭头表达式连接命名对象，用容器归组相关对象，编辑时可通过监视模式预览变化。",
          "why": "源文件简短，审阅文档时容易发现哪条依赖关系变了。",
          "help": [
            "画出表单从提交、校验到存储成记录的路径。",
            "把网站和 API 放在同一边界内，把外部支付服务放在边界外。"
          ],
          "fit": "命令行工具采用 MPL-2.0 许可，支持 Windows、macOS 和 Linux，也有浏览器练习环境。使用标准布局引擎即可本地生成小型 SVG。新增一条边时，自动布局可能调整已有节点的位置。",
          "try": "用 15 分钟在练习环境输入 `form -> validator -> database`，再加上 `validator -> errors`。重新生成后，检查两条路径是否都能一路读下去，且没有连线穿过标签。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 cc402ad0 的日期为 2026-12-04（UTC）。"
        }
      },
      {
        "name": "Markmap",
        "repo": "markmap/markmap",
        "stars": 13335,
        "approx": false,
        "evidence": "https://github.com/markmap/markmap/commit/f5c2f161f2ad1d02da48a5fedfe3a0fc0cf9e772",
        "en": {
          "category": "Mind maps · basic Markdown",
          "tagline": "Turn the headings and lists in an outline into a map with folding branches.",
          "use": "Markmap interprets Markdown hierarchy as a tree. Readers can pan, zoom and fold branches. The same outline can be edited in the web editor or previewed in VS Code.",
          "why": "It saves a second round of drawing when your notes already express a clear parent-child structure.",
          "help": [
            "Turn a lecture outline into a review map and collapse the sections already covered.",
            "Organize trip preparations by stage and expand just the departure checklist on the day of travel."
          ],
          "fit": "MIT-licensed tools. A browser is enough for the online editor. Local command-line use needs Node.js. Material with many cross-links is difficult to express as one hierarchy.",
          "try": "Spend 15 minutes pasting a short outline into the editor. Add two second-level headings and three bullets under each. Move one bullet to its correct heading, then fold the other branch to verify the grouping.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was f5c2f161, dated 2026-12-01 UTC."
        },
        "zh": {
          "category": "思维导图 · 需要基本 Markdown 经验",
          "tagline": "把大纲中的标题和列表变成可折叠分支的思维导图。",
          "use": "Markmap 将 Markdown 层级解析成树。读者可以平移、缩放、折叠分支，还可以用网页编辑器修改大纲或在 VS Code 中预览。",
          "why": "笔记已有清楚的上下级结构时，可以直接复用大纲，省去再画一遍的工作。",
          "help": [
            "把讲课提纲转成复习图，折叠已经复习过的章节。",
            "按阶段整理行程准备事项，出发当天只展开出发清单。"
          ],
          "fit": "工具采用 MIT 许可。在线编辑器只需浏览器，本地命令行使用需要 Node.js。存在大量交叉引用的内容很难用单一层级清楚表达。",
          "try": "花 15 分钟把一份短提纲粘入编辑器。添加两个二级标题，各放三条列表项，把其中一项移到合适的标题下，再折叠另一分支，检查归类是否正确。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 f5c2f161 的日期为 2026-12-01（UTC）。"
        }
      },
      {
        "name": "Diagrams",
        "repo": "mingrammer/diagrams",
        "stars": 42841,
        "approx": false,
        "evidence": "https://github.com/mingrammer/diagrams/commit/5a9e8af2d4e48ae2bbd002a4c0ca714d5b9219e1",
        "en": {
          "category": "Infrastructure diagrams · basic Python",
          "tagline": "Describe services and their connections in a small Python program.",
          "use": "Provider-specific nodes represent cloud and on-premises components. Python expressions link them, clusters group them and Graphviz renders the drawing.",
          "why": "If several environments share a design, a loop or function can keep the repeated part consistent across drawings.",
          "help": [
            "Draw a load balancer feeding two application instances and a shared database for an architecture review.",
            "Reuse one service group to illustrate what differs between a staging environment and production."
          ],
          "fit": "MIT-licensed Python library. Local rendering needs Python and Graphviz, and the free browser playground handles the setup for a trial. The picture reflects the script, so checking it against running infrastructure is a separate task.",
          "try": "In 20 minutes, adapt the playground example to show one application node and one database. Add a second application node and verify both paths reach the same database in the exported image.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 5a9e8af2, dated 2026-11-02 UTC."
        },
        "zh": {
          "category": "基础设施图 · 需要 Python 基础",
          "tagline": "用一小段 Python 程序描述服务及其连接。",
          "use": "可用各服务商的节点表示云端或本地组件，用 Python 表达式连线，用集群分组，再交给 Graphviz 绘图。",
          "why": "多个环境采用相同设计时，可用循环或函数让多张图中重复出现的部分保持一致。",
          "help": [
            "为架构审阅绘制一个负载均衡器、两个应用实例和共享数据库的连接关系。",
            "复用同一组服务，突出预发布与生产环境的差别。"
          ],
          "fit": "采用 MIT 许可的 Python 库。本地绘图需要 Python 和 Graphviz，初次体验可使用免费的浏览器练习环境。图中呈现的是脚本描述的结构，需要另行核对它与实际基础设施是否一致。",
          "try": "用 20 分钟修改在线示例，先画一个应用节点和一个数据库，再添加第二个应用节点，检查导出的图上两条路径是否都通往同一数据库。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 5a9e8af2 的日期为 2026-11-02（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-06",
    "checkedAt": "2026-12-06 10:52",
    "pick": {
      "en": "If a blog already publishes a feed, subscribe directly with NetNewsWire on an Apple device. For a browser reader on your own server, choose FreshRSS for organizing and tagging articles or Miniflux for a focused unread queue. If the source lacks a feed, look for an RSSHub route. To combine two existing feeds or filter one by keyword, try RSS-Bridge.",
      "zh": "博客本身提供订阅源时，在苹果设备上用 NetNewsWire 就能直接订阅。想把网页阅读器装在自己的服务器上，需要分类和标签可选 FreshRSS，重视未读队列与过滤可选 Miniflux。如果来源没有订阅源，可查 RSSHub 是否有对应路由。想把两个现成的源合起来，或按关键词筛选，可试 RSS-Bridge。"
    },
    "note": {
      "en": "Exact GitHub API star counts for these five repositories were checked at 10:52 Shanghai time on December 6. All five are new to this archive. Four exceeded 10,000 stars. RSS-Bridge had 9,397 and was included for its feed transformations. Previous-day snapshots are unavailable, so daily gains cannot be calculated. Features and maintenance were checked against official project sources. Exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 6 日北京时间 10:52 核查的 GitHub API 精确值，均为本日报首次推荐。四个超过一万 star，RSS-Bridge 为 9,397，因其订阅转换功能破例收录。缺少这些项目的前日快照，无法计算日增量。功能与维护情况依据官方资料核查，练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "FreshRSS",
        "repo": "FreshRSS/FreshRSS",
        "stars": 16727,
        "approx": false,
        "evidence": "https://github.com/FreshRSS/FreshRSS/commit/8d879a5cef4338b6aa99d2d8f8ec4ef2c222f5bd",
        "en": {
          "category": "Self-hosted reader · basic server administration",
          "tagline": "Collect updates from multiple publications and tag the articles worth keeping.",
          "use": "FreshRSS collects feeds into a browser interface. It supports multiple users, categories, custom article tags and mobile clients through an API.",
          "why": "Categories separate your sources by subject. Tags let you collect articles about one question across those categories.",
          "help": [
            "Collect university and library announcements in separate categories, then tag individual notices with deadlines.",
            "Give two readers on one server their own accounts so that each can keep a separate unread list."
          ],
          "fit": "AGPL-3.0 web app for a PHP-capable host and a supported database. Budget for storage, updates and backups. Someone who wants to read just two blogs on one device may prefer a local app.",
          "try": "On a ready instance, spend 20 minutes adding two public feeds to separate categories. Tag one entry from each with the same topic, then open the tag and check that both entries appear.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 8d879a5c, dated 2026-12-05 UTC."
        },
        "zh": {
          "category": "自托管阅读器 · 需要基本服务器管理经验",
          "tagline": "集中收取多家刊物的更新，给值得保留的文章加标签。",
          "use": "FreshRSS 将订阅源汇集到网页界面，支持多用户、订阅分类、文章自定义标签，也能通过 API 接入移动客户端。",
          "why": "可按主题给信息来源分类，再用标签把不同来源中回答同一问题的文章放到一起。",
          "help": [
            "分别归类学校和图书馆公告，再给有截止日期的通知统一加标签。",
            "让两人在同一台服务器上各用一个账号，分别维护自己的未读列表。"
          ],
          "fit": "采用 AGPL-3.0 许可，需要支持 PHP 的主机和兼容数据库。要为存储、更新和备份留出资源。如果只在一台设备上读两个博客，本地应用更省事。",
          "try": "在已就绪的实例上花 20 分钟，把两个公开订阅源放进不同分类，分别挑一篇文章加上相同的主题标签，再打开标签确认两篇都能找到。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 8d879a5c 的日期为 2026-12-05（UTC）。"
        }
      },
      {
        "name": "Miniflux",
        "repo": "miniflux/v2",
        "stars": 10010,
        "approx": false,
        "evidence": "https://github.com/miniflux/v2/commit/d41059cdb8f8ec6db0b4a6e0c4b482b51a644f8c",
        "en": {
          "category": "Minimal web reader · server and database basics",
          "tagline": "Work through an unread queue from a desktop or phone browser.",
          "use": "Miniflux reads RSS, Atom and JSON Feed, imports subscription lists in OPML format and supports keyboard navigation. Per-feed rules can include or exclude entries based on their text.",
          "why": "It suits a regular reading routine when a few busy feeds would otherwise drown out the rest.",
          "help": [
            "Import the subscription list from an old reader and check a sample of the imported feeds.",
            "Filter recurring digest posts from a busy publication while keeping its individual articles."
          ],
          "fit": "Apache-2.0 software. The self-hosted service uses a Go binary and PostgreSQL. Browsing works on mobile and desktop. Database upkeep is a real cost for a small personal installation, and an overly broad rule can hide wanted items.",
          "try": "Spend 20 minutes on a ready instance with a test feed. Identify a recurring title prefix, draft a filter and compare it against five sample titles, including one article you want to keep.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was d41059cd, dated 2026-12-05 UTC."
        },
        "zh": {
          "category": "轻量网页阅读器 · 需要服务器与数据库基础",
          "tagline": "在电脑或手机浏览器里逐篇处理未读文章。",
          "use": "Miniflux 支持 RSS、Atom 和 JSON Feed，可导入 OPML 格式的订阅清单，支持键盘导航，还能按单个订阅源的文本匹配规则保留或排除条目。",
          "why": "如果少数高频订阅源容易淹没其他更新，用它过滤内容，再集中阅读会更方便。",
          "help": [
            "导入旧阅读器的订阅清单，抽查几个来源是否正常更新。",
            "从高频刊物中过滤定期汇总帖，保留单篇文章。"
          ],
          "fit": "采用 Apache-2.0 许可，自托管服务使用 Go 可执行文件和 PostgreSQL。电脑和手机都可用浏览器阅读。个人部署也要维护数据库，过滤规则过宽还可能漏掉想看的内容。",
          "try": "在已就绪的实例上花 20 分钟选一个测试订阅源，找出重复出现的标题前缀，拟一条过滤规则，用五个样例标题核对，其中包含一篇必须保留的文章。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 d41059cd 的日期为 2026-12-05（UTC）。"
        }
      },
      {
        "name": "NetNewsWire",
        "repo": "Ranchero-Software/NetNewsWire",
        "stars": 10597,
        "approx": false,
        "evidence": "https://github.com/Ranchero-Software/NetNewsWire/commit/09437a9208bf2d9e12b59d83928bfc1a6bffea65",
        "en": {
          "category": "Apple-device reader · beginner",
          "tagline": "Follow blogs directly on a Mac, iPhone or iPad.",
          "use": "The app downloads feeds, tracks unread articles and offers folders and stars. Optional sync services include iCloud and FreshRSS.",
          "why": "Direct downloading makes this the simplest first trial in this edition for someone with a supported Apple device.",
          "help": [
            "Follow a low-volume personal blog and see its next post in the unread view.",
            "Star a long essay during a quick scan, then reopen it from the starred list later."
          ],
          "fit": "Free MIT-licensed app for supported Apple operating systems. Direct subscriptions need network access to refresh and space for local articles. Optional third-party sync services have their own terms. Windows and Android users need another client.",
          "try": "Spend 15 minutes subscribing to two blogs and placing them in one folder. Star an article, mark it read and find it again in Starred after it leaves the unread view.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 09437a92, dated 2026-12-06 UTC."
        },
        "zh": {
          "category": "苹果设备阅读器 · 入门",
          "tagline": "直接在 Mac、iPhone 或 iPad 上订阅博客。",
          "use": "应用可直接下载订阅源，跟踪已读状态，并用文件夹和星标整理文章。需要同步时，可选择 iCloud 或 FreshRSS 等服务。",
          "why": "已经有受支持的苹果设备时，直接下载订阅内容即可开始，是本期准备工作最少的选择。",
          "help": [
            "订阅更新不频繁的个人博客，下次发文时从未读视图找到它。",
            "快速浏览时给一篇长文加星，稍后从星标列表重新打开。"
          ],
          "fit": "采用 MIT 许可的免费应用，适用于受支持的苹果操作系统。直接订阅需要联网刷新，并在本机留出文章存储空间。第三方同步服务另有条款，Windows 和 Android 用户需选其他客户端。",
          "try": "用 15 分钟订阅两个博客并放入同一文件夹。给一篇文章加星、标为已读，等它移出未读视图后，再从星标列表找回。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 09437a92 的日期为 2026-12-06（UTC）。"
        }
      },
      {
        "name": "RSSHub",
        "repo": "DIYgod/RSSHub",
        "stars": 47547,
        "approx": false,
        "evidence": "https://github.com/DIYgod/RSSHub/commit/9eb89b934ca0d62da255cecb47cfca7b36ebd1ce",
        "en": {
          "category": "Feed generation · route parameters",
          "tagline": "Turn a supported source into a feed URL your current reader can follow.",
          "use": "RSSHub routes describe how to fetch entries from particular sources. Select a documented route, supply its parameters and subscribe to its URL on an instance that supports it.",
          "why": "Useful when you want updates from one particular page or section and already have a reader you like.",
          "help": [
            "Follow new entries in a public publication section covered by a documented route.",
            "Use two different section identifiers from the same route to keep their updates separate in your reader."
          ],
          "fit": "AGPL-3.0 service. A hosted instance needs only a browser and reader on your side. Self-hosting needs a running server and network access to the source. Availability varies by route and instance, and a source redesign can interrupt updates.",
          "try": "Spend 20 minutes finding a documented route for a public source you read. Preview it, compare the latest three titles and links against the source page, then save the feed if it matches your intended section.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 9eb89b93, dated 2026-12-05 UTC."
        },
        "zh": {
          "category": "生成订阅源 · 需要理解路由参数",
          "tagline": "把受支持的信息来源转换为现有阅读器可订阅的网址。",
          "use": "RSSHub 用路由定义怎样从特定来源读取条目。选择已有文档的路由，填入参数，在支持该路由的实例上取得网址并订阅。",
          "why": "如果只想追踪某个页面或栏目，而且已经有常用阅读器，可以用它补上订阅源。",
          "help": [
            "用文档中已有的栏目路由追踪某个公开刊物的新条目。",
            "给同一路由填入两个不同的栏目编号，在阅读器里分别查看两组更新。"
          ],
          "fit": "服务采用 AGPL-3.0 许可。使用现成实例只需浏览器和阅读器；自托管需要持续运行的服务器，并能访问内容来源。可用性因路由和实例而异，来源改版可能中断更新。",
          "try": "用 20 分钟为一个常读的公开来源查找已有路由。预览结果，拿最近三条标题和链接与原网页对照，确认对应所需栏目后再保存订阅。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 9eb89b93 的日期为 2026-12-05（UTC）。"
        }
      },
      {
        "name": "RSS-Bridge",
        "repo": "RSS-Bridge/rss-bridge",
        "stars": 9397,
        "approx": false,
        "evidence": "https://github.com/RSS-Bridge/rss-bridge/commit/f522d67d0ff12535587c163734181954c7aa62bc",
        "en": {
          "category": "Feed conversion and filtering · browser forms",
          "tagline": "Combine feeds or select entries by keyword before they reach your reader.",
          "use": "Each bridge performs a specific conversion. FeedMergeBridge combines feeds, FilterBridge selects entries by keyword, and site-specific bridges can produce feeds from supported pages.",
          "why": "Included below the usual 10,000-star threshold because it offers a form-based way to filter or merge feeds even when a reader lacks those features.",
          "help": [
            "Merge notices from two small community groups into one subscription for a shared noticeboard.",
            "Preview a keyword-filtered event feed to see whether it keeps only the workshops you want."
          ],
          "fit": "Public-domain software under the Unlicense. Use a hosted instance with the required bridge enabled, or run the PHP web app on your own host. Hosting and fetching use resources. Keyword filters miss entries that use different wording.",
          "try": "On an instance offering FilterBridge, spend 15 minutes entering a public events feed and one distinctive keyword. Compare the preview with the original list and look for one relevant item your filter missed.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was f522d67d, dated 2026-12-05 UTC."
        },
        "zh": {
          "category": "订阅转换与过滤 · 浏览器表单即可入门",
          "tagline": "在内容进入阅读器前合并订阅源，或按关键词筛选条目。",
          "use": "每个桥接器负责一种转换。FeedMergeBridge 合并订阅源，FilterBridge 按关键词筛选条目，针对特定网站的桥接器可从受支持的页面生成订阅源。",
          "why": "本期破例收录这个不足一万 star 的项目，因为即使阅读器缺少合并或过滤功能，也能通过表单完成这两项操作。",
          "help": [
            "把两个社区小组的公告合成一个订阅源，供共用公告栏使用。",
            "预览经过关键词筛选的活动订阅，检查是否留下了想看的工作坊。"
          ],
          "fit": "采用 Unlicense 的公有领域软件。可使用已启用相应桥接器的实例，也可在自己的主机上运行 PHP 网页应用。托管和抓取会消耗资源，关键词过滤可能漏掉使用不同措辞的条目。",
          "try": "在启用 FilterBridge 的实例上，用 15 分钟填入一个公开活动订阅源和一个有区分度的关键词。把预览与原清单对照，找找是否有相关条目被漏掉。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 f522d67d 的日期为 2026-12-05（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-07",
    "checkedAt": "2026-12-07 14:22",
    "pick": {
      "en": "If a batch seems silent, use tqdm to count completed items. Choose Rich when the results need a readable table and Loguru when you need a record after the terminal closes. To investigate slow code, start with py-spy to find a busy call path. Scalene can then help distinguish work in a Python loop from work inside a library on a particular source line.",
      "zh": "批处理一直没动静时，可用 tqdm 查看完成了多少项。要把结果排成易读表格，可选 Rich；要在终端关闭后还原运行经过，可选 Loguru。若问题是速度慢，先用 py-spy 找到繁忙的调用路径，再用 Scalene 查看具体源码行，区分 Python 循环和库内部的耗时。"
    },
    "note": {
      "en": "Exact GitHub API star counts were checked between 14:21 and 14:22 Shanghai time on December 7. All five repositories exceed 10,000 stars and are new to this archive. Previous-day snapshots are unavailable, so daily gains cannot be calculated. Features and maintenance were checked against official sources. Exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 7 日北京时间 14:21 至 14:22 核查的 GitHub API 精确值，均超过一万 star，且均为本日报首次推荐。缺少这些项目的前日快照，无法计算日增量。功能与维护情况依据官方资料核查，练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "tqdm",
        "repo": "tqdm/tqdm",
        "stars": 31404,
        "approx": false,
        "evidence": "https://github.com/tqdm/tqdm/commit/9cf5a12b1f955468a17f0ba3c59092b23e4258ac",
        "en": {
          "category": "Loop progress · introductory Python",
          "tagline": "Show how much of a batch has finished.",
          "use": "Wrap an iterable in tqdm to show completed iterations and processing rate. When a total is known, the display can also estimate remaining time.",
          "why": "A count gives someone waiting at the terminal a way to tell whether a batch is still advancing.",
          "help": [
            "Count files as a folder of photos is resized.",
            "Count records from a stream whose final length is unknown."
          ],
          "fit": "Free open-source Python package for terminals and notebooks. A CPU is sufficient. The time estimate is less useful when later files are much larger. People investigating a slow function need timing evidence beyond a progress bar.",
          "try": "Spend 15 minutes wrapping a loop over ten sample files. Set the unit to files, check that the final count matches the inputs and note how one large file changes the estimate.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 9cf5a12b, dated 2026-09-11 UTC."
        },
        "zh": {
          "category": "循环进度 · Python 入门",
          "tagline": "显示一批任务已经完成了多少。",
          "use": "用 tqdm 包装可迭代对象，即可显示已完成次数与处理速率。已知总量时，还能估算剩余时间。",
          "why": "等在终端前的人可以通过计数判断任务是否仍在推进。",
          "help": [
            "批量缩放照片时，显示已经处理的文件数。",
            "读取总长度未知的数据流时，显示已读记录数。"
          ],
          "fit": "免费的开源 Python 包，可用于终端和笔记本，普通 CPU 即可。后续文件明显偏大时，剩余时间估计的参考价值有限。若要定位慢函数，还需采集耗时数据。",
          "try": "花 15 分钟给遍历十个样本文件的循环加上进度条，以文件为单位。核对最终计数，并观察其中一个大文件怎样影响剩余时间估算。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 9cf5a12b 的日期为 2026-09-11（UTC）。"
        }
      },
      {
        "name": "Rich",
        "repo": "Textualize/rich",
        "stars": 58065,
        "approx": false,
        "evidence": "https://github.com/Textualize/rich/commit/3a109ccdffe5b2d0e30684a304fbd388e99ce57b",
        "en": {
          "category": "Terminal reports · basic Python",
          "tagline": "Put the results of a run in a table you can scan.",
          "use": "Rich renders tables, styled text, tracebacks and progress displays from Python. Table columns can align numbers and wrap long names to fit a terminal window.",
          "why": "Use it when a run already records the right numbers but comparing lines of output is tedious.",
          "help": [
            "Show a row per input file with accepted and skipped record counts.",
            "Put results from two validation runs side by side so the changed total is visible."
          ],
          "fit": "MIT-licensed library for Linux, macOS and Windows. A local Python environment and terminal suffice. Available colors depend on the terminal. For machine-readable results, keep a separate structured output.",
          "try": "In 20 minutes, turn three sample result dictionaries into a Rich table. Right-align the two count columns, narrow the terminal and check that each number can still be matched to its file.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 3a109ccd, dated 2026-11-07 UTC."
        },
        "zh": {
          "category": "终端报告 · Python 基础",
          "tagline": "把一次运行的结果整理成一眼能读懂的表格。",
          "use": "Rich 可将 Python 数据展示为表格、带样式的文本、异常回溯和进度条。表格列能对齐数字，较长名称可随终端宽度换行。",
          "why": "如果脚本已经算出了需要的数字，逐行比较却很费眼，适合用它改善展示。",
          "help": [
            "每个输入文件占一行，并列显示接受和跳过的记录数。",
            "把两次校验的结果并排列出，让变化的总数容易找到。"
          ],
          "fit": "MIT 许可库，支持 Linux、macOS 和 Windows，本地 Python 和终端即可。颜色取决于终端能力，需要让其他程序读取结果时，应另留结构化输出。",
          "try": "用 20 分钟将三条结果字典排成 Rich 表格。让两列计数右对齐，缩窄终端，检查每个数字是否仍能对应到正确文件。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 3a109ccd 的日期为 2026-11-07（UTC）。"
        }
      },
      {
        "name": "Loguru",
        "repo": "Delgan/loguru",
        "stars": 24181,
        "approx": false,
        "evidence": "https://github.com/Delgan/loguru/commit/24e0d718e2447fd704629c50f42e1f763131b259",
        "en": {
          "category": "Run history · basic Python",
          "tagline": "Leave a readable record of the steps a script reached.",
          "use": "A shared logger can write events to the console and files with different severity thresholds. File sinks support rotation, retention and compression.",
          "why": "A few named events can answer what happened during an unattended run after the terminal has closed.",
          "help": [
            "Record each import stage so a failed run shows which stage finished last.",
            "Keep warnings visible on screen while saving informational messages to a run log."
          ],
          "fit": "MIT-licensed Python library. Local file logging needs a writable directory and space for retained files. Logging every item in a tight loop can generate excessive output. It suits event history better than fine-grained timing.",
          "try": "Spend 20 minutes logging a start, one skipped item and a completion in a sample import. Send warnings to the console and all three events to a file. Reconstruct the run using just the file.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 24e0d718, dated 2026-12-06 UTC."
        },
        "zh": {
          "category": "运行日志 · Python 基础",
          "tagline": "记录脚本执行到了哪些步骤，方便事后回看。",
          "use": "同一日志器可以按不同级别向终端和文件写入事件。写入文件时支持轮换、保留期限和压缩。",
          "why": "无人值守的任务结束、终端关闭后，几条有明确含义的事件记录就能帮助还原经过。",
          "help": [
            "记录导入任务的每个阶段，失败后可查到最后完成的是哪一步。",
            "在屏幕上突出警告，同时把普通进度消息存进运行日志。"
          ],
          "fit": "采用 MIT 许可。本地写日志需要可写目录和存储空间。在紧密循环里逐项记录可能产生大量输出。它适合回看事件经过，精细计时要用其他方法。",
          "try": "花 20 分钟给示例导入任务记录开始、跳过一项、完成三条事件。让终端显示警告，文件保留全部三条，再仅凭日志文件还原经过。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 24e0d718 的日期为 2026-12-06（UTC）。"
        }
      },
      {
        "name": "py-spy",
        "repo": "benfred/py-spy",
        "stars": 15682,
        "approx": false,
        "evidence": "https://github.com/benfred/py-spy/commit/dd52a68d37ffc8eb7a2b6da02f3c9c21dec0a043",
        "en": {
          "category": "CPU sampling · command-line familiarity",
          "tagline": "See which call paths recur while a Python job runs.",
          "use": "py-spy samples a supported CPython process from outside it. The top view shows active functions and record produces a flame graph from sampled stacks.",
          "why": "It can narrow an investigation to one branch of the call tree before you edit any of the program's functions.",
          "help": [
            "Inspect your local batch conversion while it is busy to see which function appears repeatedly.",
            "Save a flame graph for a representative workload and identify a wide stack to investigate."
          ],
          "fit": "MIT-licensed tool for supported CPython versions on Linux, macOS, Windows and FreeBSD. Sampling needs permission to inspect the process. Very short jobs may yield too few samples to rank functions reliably.",
          "try": "Spend 20 minutes profiling a local script you own that works for several seconds. Launch it with `py-spy record -o profile.svg -- python myprogram.py`, open the SVG and trace a wide frame back to its caller.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was dd52a68d, dated 2026-11-19 UTC."
        },
        "zh": {
          "category": "CPU 采样 · 需要命令行经验",
          "tagline": "在 Python 任务运行时查看哪些调用路径反复出现。",
          "use": "py-spy 从外部对受支持的 CPython 进程采样。top 视图显示活跃函数，record 把采样到的调用栈汇成火焰图。",
          "why": "在改动函数之前，可以先把排查范围缩小到调用树上的某一条分支。",
          "help": [
            "在本地批量转换运行期间，观察哪个函数反复出现。",
            "用有代表性的输入保存火焰图，选出一条较宽的调用路径进一步排查。"
          ],
          "fit": "MIT 许可工具，适用于 Linux、macOS、Windows 和 FreeBSD 上受支持的 CPython 版本。采样需要读取进程的权限，过短的任务可能得不到足够样本来可靠排序。",
          "try": "花 20 分钟分析一个由自己控制、会持续工作数秒的本地脚本。通过 `py-spy record -o profile.svg -- python myprogram.py` 启动它，打开 SVG，沿着一个较宽的栈帧找到调用方。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 dd52a68d 的日期为 2026-11-19（UTC）。"
        }
      },
      {
        "name": "Scalene",
        "repo": "plasma-umass/scalene",
        "stars": 13575,
        "approx": false,
        "evidence": "https://github.com/plasma-umass/scalene/commit/df36d924c9284b9589cc21dd2bb0134d9d110f9d",
        "en": {
          "category": "Line-level profiling · intermediate Python",
          "tagline": "Find which source lines use CPU time or allocate memory.",
          "use": "Scalene attributes sampled work to source lines and distinguishes time in Python from time in native code. On supported platforms its memory profile can reveal allocations concentrated at a particular line.",
          "why": "Useful after you know which function is slow but need to decide whether to investigate a Python loop or a call into a library.",
          "help": [
            "Check whether parsing rows or converting the parsed rows consumes most of the CPU time.",
            "Inspect the allocation profile where a batch job builds an intermediate list."
          ],
          "fit": "Apache-2.0 Python profiler. A CPU-only local run suffices for the exercise. Profiling features vary by OS and hardware. Representative inputs matter, and external AI services for optional suggestions can have separate costs.",
          "try": "Spend 25 minutes on a representative script using `scalene run myprogram.py` and `scalene view`. Pick the busiest line, identify whether its time is in Python or native code, then repeat with the same input to check consistency.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was df36d924, dated 2026-11-26 UTC."
        },
        "zh": {
          "category": "逐行性能分析 · 需要一定 Python 经验",
          "tagline": "查找哪些源码行消耗 CPU 时间或分配内存。",
          "use": "Scalene 将采样到的工作归到源码行，并区分 Python 和原生代码的耗时。在支持内存分析的平台上，还能看到分配集中在哪一行。",
          "why": "已经知道哪个函数慢，却不清楚应检查 Python 循环还是库调用时，适合用它进一步定位。",
          "help": [
            "检查逐行解析和转换解析结果这两个步骤，哪一步占用了更多 CPU 时间。",
            "在批处理创建中间列表的位置，查看对应的内存分配记录。"
          ],
          "fit": "采用 Apache-2.0 许可。此处练习只需本地 CPU，分析能力因操作系统和硬件而异。输入需要有代表性，可选的外部 AI 建议服务可能另外收费。",
          "try": "用 25 分钟对代表性脚本执行 `scalene run myprogram.py`，再用 `scalene view` 查看结果。选最忙的一行，判断时间花在 Python 还是原生代码，再用同一输入复测。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 df36d924 的日期为 2026-11-26（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-08",
    "checkedAt": "2026-12-08 14:20",
    "pick": {
      "en": "Choose by how readers use the content. Hugo gives them topic pages across a growing archive. Jekyll suits a chronological journal. Build Awesome (Eleventy) can bring existing Markdown and HTML under one layout. Astro fits an article that needs an interactive calculator, while Docusaurus lets readers choose instructions for their installed release.",
      "zh": "按读者找内容的方式选工具。文章要按主题交叉归档，可用 Hugo；按日期读日志，可用 Jekyll。已有 Markdown 和 HTML 要统一版式，可选 Build Awesome（Eleventy）。文章里需要一个交互计算器，可选 Astro。读者要按已安装版本查操作说明，则适合 Docusaurus。"
    },
    "note": {
      "en": "Exact GitHub API star counts were checked between 14:19 and 14:20 Shanghai time on December 8. All five repositories exceed 10,000 stars and appear here for the first time. Previous-day snapshots are unavailable, so daily gains cannot be calculated. Features and maintenance were checked against official project sources. Exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 8 日北京时间 14:19 至 14:20 核查的 GitHub API 精确值，均超过一万 star，且均为本日报首次推荐。缺少前日快照，无法计算日增量。功能与维护情况依据官方项目资料核查，练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "Hugo",
        "repo": "gohugoio/hugo",
        "stars": 90663,
        "approx": false,
        "evidence": "https://github.com/gohugoio/hugo/commit/2cb80348b17ecc7341d4f7cf1f1fe32f38346f03",
        "en": {
          "category": "Article archives · Markdown and a terminal",
          "tagline": "Give an article several routes into the same archive.",
          "use": "Hugo renders content with templates. Taxonomies such as tags group related pages, and language-specific content can be built into the same site.",
          "why": "Choose it when the same item belongs in several reading lists. Editing its tags can update the lists without copying the article.",
          "help": [
            "Collect every field note tagged rainfall on one topic page.",
            "Keep Chinese and English editions of a guide under separate language paths."
          ],
          "fit": "Apache-2.0 generator with local builds for Windows, macOS and Linux. A basic site needs the Hugo executable and suitable templates. Check theme dependencies before choosing one. Editing custom layouts requires familiarity with Go template syntax.",
          "try": "In 20 minutes with a starter that displays tags, create two published posts sharing a tag. Preview its topic page, change one post's tag and check which article moves.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 2cb80348, dated 2026-12-07 UTC."
        },
        "zh": {
          "category": "文章归档 · 需要 Markdown 和终端基础",
          "tagline": "让读者能从不同入口找到同一篇文章。",
          "use": "Hugo 用模板渲染内容。标签等分类体系可汇集相关页面，不同语言的内容也能构建到同一站点。",
          "why": "如果一篇文章要进入多个专题，修改标签即可更新各专题列表，省去复制正文的工作。",
          "help": [
            "把所有标有“降雨”的观测笔记集中到一个专题页。",
            "在不同语言路径下组织同一指南的中英文版本。"
          ],
          "fit": "采用 Apache-2.0 许可，可在 Windows、macOS 和 Linux 本地构建。基础站点需要 Hugo 可执行文件和相应模板，选主题前要看其依赖。自定义布局需要了解 Go 模板语法。",
          "try": "用一个能显示标签的起始模板，花 20 分钟创建两篇共享同一标签的非草稿文章。预览专题页，再改其中一篇的标签，检查哪篇文章移出了列表。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 2cb80348 的日期为 2026-12-07（UTC）。"
        }
      },
      {
        "name": "Astro",
        "repo": "withastro/astro",
        "stars": 64605,
        "approx": false,
        "evidence": "https://github.com/withastro/astro/commit/5219908e0f09d31097b98c5952d5b341fe091709",
        "en": {
          "category": "Content sites with interactive components · web development basics",
          "tagline": "Add a working control to an otherwise static article.",
          "use": "Astro renders components into HTML. Client directives let a particular UI component load its browser-side code, for example when that component becomes visible.",
          "why": "Useful when the text should be readable immediately and only one part of the page needs interaction.",
          "help": [
            "Put a unit converter beside a worked example so readers can try another input.",
            "Add a filterable catalog to a site whose article pages consist mostly of text and images."
          ],
          "fit": "MIT-licensed framework. A supported Node.js environment builds the site, or a browser starter can be used for a trial. Interactive components add browser code and may need a framework integration. A plain journal has little need for that extra work.",
          "try": "In 25 minutes, open a starter with a UI framework already configured. Place a counter beside a paragraph and enable it with `client:visible`. Check that the paragraph remains readable with JavaScript off and the counter works with it on.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 5219908e, dated 2026-12-07 UTC."
        },
        "zh": {
          "category": "带交互组件的内容站 · 需要网页开发基础",
          "tagline": "给一篇静态文章加一个可操作的小控件。",
          "use": "Astro 把组件渲染成 HTML。通过客户端指令，可以让特定界面组件加载浏览器端代码，例如在该组件进入可视区域时加载。",
          "why": "适合正文可以直接阅读、仅局部需要交互的页面。",
          "help": [
            "在计算示例旁放一个单位换算器，让读者换个数值试算。",
            "给以图文为主的文章站添加一份可筛选的目录。"
          ],
          "fit": "采用 MIT 许可。构建需要受支持的 Node.js 环境，也可用在线模板试用。交互组件会增加浏览器端代码，可能还需配置框架集成。纯文字日记通常用不到这些额外步骤。",
          "try": "花 25 分钟打开一个已配置界面框架的起始项目。在段落旁放一个计数器，用 `client:visible` 启用。关闭 JavaScript 检查正文能否阅读，再打开它测试计数器。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 5219908e 的日期为 2026-12-07（UTC）。"
        }
      },
      {
        "name": "Build Awesome (Eleventy)",
        "repo": "11ty/buildawesome",
        "stars": 20074,
        "approx": false,
        "evidence": "https://github.com/11ty/buildawesome/commit/69a4a10ffa9a51b9477e51026567f753ee34ca05",
        "en": {
          "category": "Markdown and HTML migration · basic templates",
          "tagline": "Turn a folder of existing pages into a small, consistently formatted site.",
          "use": "The generator accepts several template languages, including Markdown, HTML, Liquid and Nunjucks. Shared layouts wrap pages, and collections let an index list related entries.",
          "why": "A good starting point when one folder already contains hand-written HTML and another contains Markdown notes.",
          "help": [
            "Reuse a navigation header on notes written by different contributors.",
            "Generate a reading list from all pages tagged as book notes."
          ],
          "fit": "MIT-licensed core with a Node.js build step. The generated HTML can be served from static hosting, whose costs depend on the provider. You supply the navigation and layout rules, so a ready-made documentation portal takes less design work for some teams.",
          "try": "Spend 20 minutes building a folder containing one Markdown page and one HTML page. Add a link between them, then change the Markdown heading and verify the rebuilt page and link in the local preview.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 69a4a10f, dated 2026-12-07 UTC."
        },
        "zh": {
          "category": "迁移 Markdown 与 HTML · 需要基本模板知识",
          "tagline": "把已有页面文件夹整理成版式一致的小站。",
          "use": "它能处理 Markdown、HTML、Liquid、Nunjucks 等多种输入。共享布局为页面提供统一外观，集合可用来在索引页列出相关条目。",
          "why": "如果一个目录里是手写 HTML，另一个目录里是 Markdown 笔记，可以逐步把它们整理到一起。",
          "help": [
            "给不同作者的笔记复用同一个导航栏。",
            "根据标为读书笔记的页面生成阅读清单。"
          ],
          "fit": "核心采用 MIT 许可，用 Node.js 构建。生成的 HTML 可放在静态主机上，费用取决于服务商。导航和布局规则需自行设置，已有成套文档模板的方案可能更省设计工作。",
          "try": "花 20 分钟构建一个含一页 Markdown 和一页 HTML 的目录。添加跨页链接，再修改 Markdown 标题，在本地预览里核对新标题和链接。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 69a4a10f 的日期为 2026-12-07（UTC）。"
        }
      },
      {
        "name": "Jekyll",
        "repo": "jekyll/jekyll",
        "stars": 51819,
        "approx": false,
        "evidence": "https://github.com/jekyll/jekyll/commit/97c3bdc822df9d5bea4c269b29a28de5a5e29d70",
        "en": {
          "category": "Dated blogs · Markdown and Ruby setup",
          "tagline": "Publish posts in date order using familiar text files.",
          "use": "Jekyll combines Markdown, front matter and Liquid layouts. Dated files in `_posts` become posts that a template can list on the home page.",
          "why": "A dated file convention is useful for a project diary where chronology is the main way readers browse.",
          "help": [
            "Keep one release diary entry per week and list the newest entry first.",
            "Reuse an existing Liquid post layout while revising the contents of an older blog."
          ],
          "fit": "MIT-licensed Ruby generator. Local development requires compatible Ruby and gems, commonly managed with Bundler. Static hosting is separate. A team that only maintains Node.js tooling would need to support an additional build environment.",
          "try": "In 20 minutes on a configured starter, add two posts with different past dates and a title in each file's front matter. Preview the home page, check the ordering and follow both links.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 97c3bdc8, dated 2026-10-13 UTC."
        },
        "zh": {
          "category": "按日期归档的博客 · 需要 Markdown 和 Ruby 环境",
          "tagline": "用熟悉的文本文件写文章，并按日期组织博客。",
          "use": "Jekyll 将 Markdown、文首元数据和 Liquid 布局组合起来。放在 `_posts` 下按日期命名的文件会成为文章，模板可在首页列出它们。",
          "why": "如果读者主要按时间浏览项目日志，用日期命名文件就能自然组织内容。",
          "help": [
            "每周写一篇发布日志，在首页优先列出最新一篇。",
            "整理旧博客内容时继续复用原有 Liquid 文章布局。"
          ],
          "fit": "采用 MIT 许可的 Ruby 生成器。本地开发需要兼容的 Ruby 和相关 gem，通常用 Bundler 管理。托管另计；只维护 Node.js 工具的团队需要多维护一套构建环境。",
          "try": "在已配置的起始项目中花 20 分钟添加两篇过去不同日期的文章，并在各自的文首元数据中填写标题。预览首页，核对排序，逐个打开链接。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 97c3bdc8 的日期为 2026-10-13（UTC）。"
        }
      },
      {
        "name": "Docusaurus",
        "repo": "meta/docusaurus",
        "stars": 66870,
        "approx": false,
        "evidence": "https://github.com/meta/docusaurus/commit/1223ca77b185b984d6e92a8caf9fa6794adba545",
        "en": {
          "category": "Versioned documentation · Markdown and Node.js",
          "tagline": "Keep instructions for an older release available while revising the next edition.",
          "use": "Docusaurus builds documentation with navigation sidebars. Its versioning command snapshots a documentation set, and configured version navigation lets readers select the relevant release.",
          "why": "Choose it when an accurate answer depends on which release the reader has installed.",
          "help": [
            "Keep an older configuration example accessible after an option changes name.",
            "Group installation, migration and reference material in the same navigable manual."
          ],
          "fit": "MIT-licensed generator with a Node.js build and React-based customization. More snapshots mean more pages to build and maintain. A short manual with one supported release may need only the current docs.",
          "try": "Spend 25 minutes in a starter with version navigation enabled. Snapshot a sample page as 1.0, rename an example option in the current docs and use the version selector to verify that both spellings remain available in the right versions.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 1223ca77, dated 2026-12-04 UTC."
        },
        "zh": {
          "category": "多版本文档 · 需要 Markdown 与 Node.js 基础",
          "tagline": "修订下一版说明时，仍让旧版本用户找到适用的步骤。",
          "use": "Docusaurus 生成带侧栏导航的文档站。版本命令可为一套文档保存快照，配置版本导航后，读者可以选择适用的发布版本。",
          "why": "如果同一问题的正确答案取决于读者安装的版本，可以优先选它。",
          "help": [
            "某个配置项改名后，让旧版用户仍能访问原先的配置示例。",
            "把安装、迁移和参考资料组织成一份可以通过侧栏浏览的手册。"
          ],
          "fit": "采用 MIT 许可，用 Node.js 构建，可用 React 定制。保存的版本越多，需要构建和维护的页面也越多。只支持一个版本的简短手册通常保留当前文档即可。",
          "try": "花 25 分钟在已启用版本导航的起始项目中，把示例页保存为 1.0 快照。在当前文档中修改示例配置项名称，用版本选择器核对新旧写法是否各自出现在正确版本。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 1223ca77 的日期为 2026-12-04（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-09",
    "checkedAt": "2026-12-09 09:53",
    "pick": {
      "en": "Choose by what you want to hand someone at the end. For a printed part, start with MuseScore Studio. For a beat with a bass line, try LMMS. Sonic Pi turns an editable loop into a live instrument. On a web page, Tone.js can play notes the visitor chooses, while wavesurfer.js helps the visitor find a phrase in a recording.",
      "zh": "按最后想交付的东西来选。给人演奏的印刷分谱用 MuseScore Studio，鼓点配低音线的编曲可试 LMMS。想一边演奏一边改循环，用 Sonic Pi。在网页里，Tone.js 可以播放读者选的音符，wavesurfer.js 则方便读者在已有录音中找到一个乐句。"
    },
    "note": {
      "en": "Exact GitHub API star counts were checked between 09:52 and 09:53 Shanghai time on December 9. All five repositories exceed 10,000 stars and appear here for the first time. Previous-day snapshots are unavailable, so daily gains cannot be calculated. Features and maintenance were checked against official sources. Exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "五个仓库的 star 数均为 12 月 9 日北京时间 09:52 至 09:53 核查的 GitHub API 精确值，均超过一万 star，且均为本日报首次推荐。缺少这些项目的前日快照，无法计算日增量。功能与维护情况依据官方资料核查，练习为编辑建议。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "MuseScore Studio",
        "repo": "musescore/MuseScore",
        "stars": 15566,
        "approx": false,
        "evidence": "https://github.com/musescore/MuseScore/commit/9d240ef7a0ccfc1ee2c18d506444921a33d60d2c",
        "en": {
          "category": "Music notation · basic staff reading",
          "tagline": "Write a part that another musician can read on paper.",
          "use": "Enter pitches, durations and rests on a staff, listen to the score, and print or export a PDF. MusicXML lets you exchange editable notation with other score editors.",
          "why": "A score makes it possible to check two different things before rehearsal: how the phrase sounds and how clearly it reads.",
          "help": [
            "Prepare a four-bar rhythm exercise with a rest the player must count.",
            "Give a collaborator both a printable part and an editable version for changing the melody."
          ],
          "fit": "Free GPL-3.0 desktop application for Windows, macOS and Linux. A keyboard and mouse suffice for entry, and audio output is useful for playback. Printed notation is its strength. Mixing a recorded performance calls for different tools.",
          "try": "In 20 minutes, enter four bars of your own melody, replace one note with a rest and play it back. Export a PDF and check the rest, bar lines and final note at print size.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 9d240ef7, dated 2026-12-08 UTC."
        },
        "zh": {
          "category": "乐谱编辑 · 需要基本读谱能力",
          "tagline": "给演奏者写一份拿到纸上就能读的谱子。",
          "use": "在五线谱上录入音高、时值和休止符，回放后可打印或导出 PDF。通过 MusicXML 可以和其他制谱软件交换可编辑乐谱。",
          "why": "排练前可以分别检查乐句听起来是否正确，以及谱面是否易读。",
          "help": [
            "编写四小节节奏练习，留一处需要演奏者数拍的休止符。",
            "给合作者一份可打印的声部谱，再给一份便于修改旋律的可编辑文件。"
          ],
          "fit": "免费的 GPL-3.0 桌面应用，支持 Windows、macOS 和 Linux。键盘和鼠标即可录入，回放时需要音频输出。擅长制作印刷乐谱，给实录演奏混音则需要其他工具。",
          "try": "用 20 分钟录入四小节自创旋律，把一个音换成休止符并回放。导出 PDF，按打印尺寸检查休止符、小节线和最后一个音。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 9d240ef7 的日期为 2026-12-08（UTC）。"
        }
      },
      {
        "name": "LMMS",
        "repo": "LMMS/lmms",
        "stars": 10802,
        "approx": false,
        "evidence": "https://github.com/LMMS/lmms/commit/dc2b71ed99efc3701fb1330cd3b5d709132a0466",
        "en": {
          "category": "Pattern-based production · beginner",
          "tagline": "Arrange a beat and a melody on the same timeline.",
          "use": "The beat editor builds repeating patterns, the piano roll edits note pitch and length, and the song editor arranges those parts. Mixer channels let you balance their levels.",
          "why": "A short loop is easy to revise by ear when drum hits and melody notes remain independently editable.",
          "help": [
            "Sketch two versions of a drum fill and place them at the ends of different phrases.",
            "Lower the accompaniment while leaving the lead melody at its original level."
          ],
          "fit": "Free desktop workstation for Windows, macOS and Linux. Built-in instruments and an audio output are enough for a first loop. Large arrangements and third-party instruments require more resources. Preparing a printed part is easier in a notation editor.",
          "try": "Spend 25 minutes making a one-bar drum pattern and a four-note bass line. Repeat them in the song editor, change the final drum hit and listen for the difference between the two passes.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was dc2b71ed, dated 2026-12-06 UTC."
        },
        "zh": {
          "category": "节奏与旋律编排 · 入门",
          "tagline": "把鼓点和旋律编排在同一条时间线上。",
          "use": "节奏编辑器用于制作重复节奏型，钢琴卷帘用于编辑音高和时值，歌曲编辑器负责安排段落。可用混音通道调整各部分音量。",
          "why": "鼓点和旋律音符能分别修改，适合边听边调整一段短循环。",
          "help": [
            "写两个鼓花，分别放到不同乐句的结尾。",
            "调低伴奏，同时保持主旋律音量。"
          ],
          "fit": "免费的桌面音乐工作站，支持 Windows、macOS 和 Linux。用内置乐器和音频输出即可制作第一个循环。大型编曲和第三方乐器需要更多资源，制作印刷分谱则用制谱软件更直接。",
          "try": "花 25 分钟做一小节鼓点和四个音的低音线，在歌曲编辑器中重复排列，再改最后一个鼓点，听两遍节奏的区别。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 dc2b71ed 的日期为 2026-12-06（UTC）。"
        }
      },
      {
        "name": "Sonic Pi",
        "repo": "sonic-pi-net/sonic-pi",
        "stars": 12316,
        "approx": false,
        "evidence": "https://github.com/sonic-pi-net/sonic-pi/commit/85db33cb29a6bff1c74e19c28e5dc1c5361fcc5d",
        "en": {
          "category": "Live coding · beginner",
          "tagline": "Change a rhythm by editing the code that plays it.",
          "use": "Sonic Pi sequences synth notes and samples with timed instructions. A named live loop can repeat a phrase while you revise its next iteration.",
          "why": "Timing becomes audible. Changing one delay lets a learner hear what a loop interval does while keeping the pitches fixed.",
          "help": [
            "Teach repetition by turning a single note into a steady pulse.",
            "Audition a different synth sound on the same short phrase during a rehearsal."
          ],
          "fit": "Free standalone instrument with a web edition and desktop options for Windows, macOS and Linux. Use headphones or speakers. The DAW plugin is a separate paid product. People who prefer drawing notes may find a piano roll more comfortable.",
          "try": "In 15 minutes, open a live-loop example, keep its pitch fixed and halve one sleep interval. Predict the change before running the revision, then listen and restore the original timing.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 85db33cb, dated 2026-12-09 UTC."
        },
        "zh": {
          "category": "实时音乐编程 · 入门",
          "tagline": "通过修改正在演奏的代码改变节奏。",
          "use": "Sonic Pi 用带时间间隔的指令编排合成器音符和采样。命名的实时循环会反复演奏乐句，方便在演奏中修改下一轮。",
          "why": "时间间隔的变化能直接听出来。保持音高不变，只改一处等待时间，就能听懂循环间隔的作用。",
          "help": [
            "把单个音改成稳定重复的脉冲，用来讲解循环。",
            "在排练时给同一乐句换一种合成音色，当场试听。"
          ],
          "fit": "独立乐器可免费使用，提供网页版及 Windows、macOS 和 Linux 桌面版。需要耳机或扬声器，DAW 插件是单独收费的产品。习惯用鼠标画音符的人可能更适应钢琴卷帘。",
          "try": "用 15 分钟打开一个实时循环示例，保持音高不变，把一处等待时间减半。先预测节奏变化，再运行修改后的版本试听，最后恢复原节奏。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 85db33cb 的日期为 2026-12-09（UTC）。"
        }
      },
      {
        "name": "Tone.js",
        "repo": "Tonejs/Tone.js",
        "stars": 15036,
        "approx": false,
        "evidence": "https://github.com/Tonejs/Tone.js/commit/8a5f0c8db4a3c3bda1f6f5a483dbbb450d51c126",
        "en": {
          "category": "Browser instruments · JavaScript basics",
          "tagline": "Make a web control produce a note when someone plays it.",
          "use": "Tone.js wraps Web Audio with synthesizers, effects and musical scheduling. A synth can trigger a named pitch for a duration such as an eighth note, while the transport coordinates repeated events.",
          "why": "It suits lessons where the reader should hear the consequence of a choice, such as selecting the second note of an interval.",
          "help": [
            "Build two buttons for comparing the sound of a major and a minor third.",
            "Keep a metronome and a short arpeggio synchronized as the tempo changes."
          ],
          "fit": "MIT-licensed JavaScript framework for a browser with Web Audio support. It needs a page, audio output and a user gesture to start the audio context in typical browsers. A musician seeking a ready-made desktop sequencer would face extra development work.",
          "try": "Spend 20 minutes adapting the README synth example to two buttons. After the user's first click starts audio, have one button play C4 and the other E4. Check both notes on a second browser if available.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 8a5f0c8d, dated 2026-12-05 UTC."
        },
        "zh": {
          "category": "网页乐器 · 需要 JavaScript 基础",
          "tagline": "让读者按下网页控件就能奏出一个音。",
          "use": "Tone.js 基于 Web Audio 提供合成器、效果器与音乐事件调度。合成器可以按指定音高和八分音符等时值发声，时间轴则协调重复事件。",
          "why": "适合把选择结果变成声音的教学页面，例如让读者选择音程中的第二个音并试听。",
          "help": [
            "制作两个按钮，让读者对比大三度与小三度。",
            "在调节速度时，让节拍器和短琶音保持同步。"
          ],
          "fit": "采用 MIT 许可，适用于支持 Web Audio 的浏览器。需要网页和音频输出，常见浏览器还要求用户先点击以启动音频上下文。只想直接使用桌面编曲器的人要额外承担开发工作。",
          "try": "花 20 分钟把 README 的合成器示例改成两个按钮。用户首次点击启动音频后，让两个按钮分别播放 C4 和 E4；条件允许时再换一个浏览器试听。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 8a5f0c8d 的日期为 2026-12-05（UTC）。"
        }
      },
      {
        "name": "wavesurfer.js",
        "repo": "katspaugh/wavesurfer.js",
        "stars": 10495,
        "approx": false,
        "evidence": "https://github.com/katspaugh/wavesurfer.js/commit/696609448e5a8a6da1371b4dcce01cf9e52147ce",
        "en": {
          "category": "Waveform playback · JavaScript basics",
          "tagline": "Give an existing recording a waveform that listeners can navigate.",
          "use": "The library pairs waveform rendering with playback in a web page. Its Regions plugin marks time ranges, so the listener can return to a particular phrase.",
          "why": "Useful for reviewing a take when a note like “listen to the second entrance” needs a precise location.",
          "help": [
            "Mark a difficult entrance in a rehearsal recording for repeated review.",
            "Give a language learner a visible range for one sentence in a short audio lesson."
          ],
          "fit": "BSD-3-Clause browser library. A page must be able to load the audio file. Decoding long recordings can consume substantial browser memory, so precomputed peaks are worth considering for large files. Composing new notes requires a separate tool.",
          "try": "In 20 minutes, open the official Regions example with a short practice clip. Mark one phrase, play the range and adjust its start until the first attack is audible without including the preceding phrase.",
          "maintenance": "The repository was unarchived when checked. Its latest default-branch commit was 69660944, dated 2026-12-07 UTC."
        },
        "zh": {
          "category": "波形回放 · 需要 JavaScript 基础",
          "tagline": "给已有录音加上可定位播放的波形。",
          "use": "该库在网页上绘制波形并回放音频。Regions 插件可以标记时间段，让听者回到某个指定乐句。",
          "why": "复听录音时，可以把“听第二次进拍”这样的意见对应到具体时间段。",
          "help": [
            "在排练录音里标记难把握的进拍位置，方便反复复听。",
            "在短音频课程里，为学习者标出一句话对应的波形区域。"
          ],
          "fit": "采用 BSD-3-Clause 许可的浏览器库。页面必须能加载音频文件。长录音的解码可能占用大量浏览器内存，大文件可考虑预先计算波形峰值。创作新音符需使用其他工具。",
          "try": "用 20 分钟在官方 Regions 示例中试一段短练习录音。标记一个乐句，播放选区，微调起点，直到既能听见第一个音的起音，又不会带入前一乐句。",
          "maintenance": "核查时仓库未归档。默认分支最近提交 69660944 的日期为 2026-12-07（UTC）。"
        }
      }
    ]
  },
  {
    "date": "2026-12-10",
    "checkedAt": "2026-12-10 15:07",
    "pick": {
      "en": "Imagine building an index of workshop dates. Check where the dates first appear. A JSON calendar feed points to Requests. Dates already in the HTML are easy to select with Cheerio. If choosing a city makes them appear, use Puppeteer to reproduce that interaction. For a whole archive, Scrapy can follow the next page in Python, while Crawlee lets a Node.js team choose between plain HTTP and a browser for each job.",
      "zh": "假设你要整理一份工作坊日程索引。先看日期最早出现在哪里。有 JSON 日历接口，可以用 Requests 读取。原始 HTML 已经写明日期，用 Cheerio 选取即可。要选完城市才出现日期，就用 Puppeteer 重现这一步。要整理整座档案库，Python 用户可以用 Scrapy 逐页跟进，Node.js 团队则可以用 Crawlee 按任务选用普通 HTTP 请求或浏览器。"
    },
    "note": {
      "en": "Checked on December 10 between 15:04 and 15:07 Shanghai time. Stars are exact counts returned by the GitHub API for these five repositories during the check. All exceed 10,000 and are new to this archive. We lack December 9 snapshots for these projects, so daily gains cannot be calculated. Features and maintenance reflect official documentation and commit records. The recommendations and exercises are editorial suggestions. We did not install or run the projects.",
      "zh": "12 月 10 日北京时间 15:04 至 15:07 核查。星标数为核查期间 GitHub API 返回的这五个仓库的精确值，均超过一万，且均为本日报首次推荐。缺少这些项目 12 月 9 日的快照，无法计算日增量。功能与维护记录依据官方文档和提交历史核查。选型和练习为编辑建议，本次未安装或运行这些项目。"
    },
    "projects": [
      {
        "name": "Requests",
        "repo": "psf/requests",
        "stars": 54892,
        "approx": false,
        "evidence": "https://github.com/psf/requests/commit/76dfda3dbbe33933fa68700320ad889a3b97aa6a",
        "en": {
          "category": "HTTP client · basic Python",
          "tagline": "Read a structured feed and check the response before saving a row.",
          "use": "Pass query parameters separately from the URL, inspect the HTTP status and headers, and decode JSON. A Session can reuse connections and retain cookies across requests.",
          "why": "An API can send an error description as perfectly valid JSON. Checking the HTTP status first keeps an error message out of your calendar.",
          "help": [
            "Request one month of events from a calendar API and save each event ID and start time.",
            "Check the content type of a scheduled CSV download before handing it to a spreadsheet importer."
          ],
          "fit": "Free Apache-2.0 library for Python 3.10+ on Windows, macOS and Linux. A small script needs network access and little else. Service quotas and charges depend on the provider. Calls block while waiting, and pages that require JavaScript need a browser.",
          "try": "In 15 minutes, fetch a JSON file from a local test server with a five-second timeout. Call raise_for_status() before json() and print one field. Change the path to a missing file and check that the 404 stops the import.",
          "maintenance": "The repository was active at review. Default branch commit 76dfda3d on 2026-12-03 (UTC) updated two GitHub Actions dependencies."
        },
        "zh": {
          "category": "HTTP 客户端 · 需要 Python 基础",
          "tagline": "读入结构化数据，写入每条记录前先检查响应。",
          "use": "查询参数可与网址分开传入。收到响应后能检查 HTTP 状态码和响应头，再解析 JSON。Session 可以在多次请求间复用连接并保留 Cookie。",
          "why": "接口出错时也可能返回格式完全正确的 JSON。先看 HTTP 状态码，可以避免把错误提示写进日历。",
          "help": [
            "向日历接口查询一个月的活动，保存活动编号和开始时间。",
            "每次定期下载 CSV 时，先检查响应的内容类型，再交给表格导入程序。"
          ],
          "fit": "采用 Apache-2.0 许可的免费库，支持 Windows、macOS 和 Linux 上的 Python 3.10 及以上版本。小脚本主要需要网络连接。接口额度和费用由服务商决定。等待响应时调用会阻塞，依赖 JavaScript 的页面还需要浏览器。",
          "try": "用 15 分钟从本地测试服务器读取一份 JSON 文件，超时设为 5 秒。先调用 raise_for_status()，再调用 json() 并打印一个字段。把路径改成不存在的文件，确认收到 404 后导入停止。",
          "maintenance": "核查时仓库未归档。2026-12-03（UTC）的默认分支提交 76dfda3d 更新了两项 GitHub Actions 依赖。"
        }
      },
      {
        "name": "Cheerio",
        "repo": "cheeriojs/cheerio",
        "stars": 30574,
        "approx": false,
        "evidence": "https://github.com/cheeriojs/cheerio/commit/14fcb2b609a36f3c7921a4eb5c70e0bcaac88b24",
        "en": {
          "category": "HTML and XML parsing · basic JavaScript and CSS selectors",
          "tagline": "Extract matching fields from a saved page without opening a browser.",
          "use": "Load markup, find repeating elements with CSS selectors and read text or attributes within each element. You can also edit the tree and serialize it back to HTML.",
          "why": "Selecting the date inside each event card keeps the right date with the right title even when one card has no date.",
          "help": [
            "Turn the headings and links from an exported course index into a reading list.",
            "Find images with missing alt attributes in a folder of generated HTML pages."
          ],
          "fit": "Free MIT-licensed library for Node.js on Windows, macOS and Linux. A saved file can be processed offline and the parsed tree uses memory. Cheerio skips script execution and visual layout, so it misses client-rendered values.",
          "try": "In 15 minutes, save three sample event cards in one HTML file. Leave the middle date blank. Use load() and loop over the cards, printing the heading and time attribute for each. Check that the last date stays on the last row.",
          "maintenance": "The repository was active at review. Default branch commit 14fcb2b6 on 2026-12-10 (UTC) fixed links between cloned nodes for sibling traversal and the :first-child selector."
        },
        "zh": {
          "category": "HTML 与 XML 解析 · 需要 JavaScript 和 CSS 选择器基础",
          "tagline": "直接从保存的网页中提取字段，省去启动浏览器的步骤。",
          "use": "载入标记文本，用 CSS 选择器找到重复的元素，再在各元素内部读取文字或属性。也可以修改文档树，重新输出 HTML。",
          "why": "在每张活动卡片内部找日期，即使有一张卡片缺日期，其他活动的标题和日期也能正确配对。",
          "help": [
            "从导出的课程索引中提取标题和链接，做一份阅读清单。",
            "在一批生成的 HTML 文件中找出缺少 alt 属性的图片。"
          ],
          "fit": "采用 MIT 许可的免费库，可在 Windows、macOS 和 Linux 的 Node.js 环境运行。已保存的文件可以离线处理，解析后的文档树会占用内存。Cheerio 不执行脚本或计算视觉布局，因此读不到客户端渲染后才出现的值。",
          "try": "用 15 分钟把三张活动卡片存进一个 HTML 文件，中间一张的日期留空。用 load() 载入，逐张输出标题及 time 元素的日期属性。确认最后一个日期仍在最后一行。",
          "maintenance": "核查时仓库未归档。2026-12-10（UTC）的默认分支提交 14fcb2b6 修复了克隆节点之间的连接，使相邻节点遍历和 :first-child 选择器正常工作。"
        }
      },
      {
        "name": "Puppeteer",
        "repo": "puppeteer/puppeteer",
        "stars": 95957,
        "approx": false,
        "evidence": "https://github.com/puppeteer/puppeteer/commit/b21c17e31228ec47bdfeeeb0add246b04dfcd763",
        "en": {
          "category": "Browser automation · asynchronous JavaScript",
          "tagline": "Capture the results that appear after a visitor uses a page control.",
          "use": "Drive Chrome or Firefox from JavaScript, fill a field, click a control and wait for an element. Read the resulting page or save a screenshot. The browser runs headless by default.",
          "why": "A screenshot taken at page load can show an empty list. Waiting for a result tied to the selected city gives the capture a meaningful stopping point.",
          "help": [
            "Check that selecting a city on a staging calendar updates the venue and date together.",
            "Save a screenshot of an expanded FAQ answer for a support guide."
          ],
          "fit": "Free Apache-2.0 library for Node.js on supported Windows, macOS and Linux systems. Allow disk space for a compatible browser and memory for each open tab. The full package normally downloads Chrome during setup. For a static file, launching a browser adds overhead.",
          "try": "In 25 minutes, open a local test page with a city selector. Choose a second city, wait for that city's name in the results and capture a screenshot. Compare the heading with the value you selected, then close the browser.",
          "maintenance": "The repository was active at review. Default branch commit b21c17e3 on 2026-12-09 (UTC) recorded a release on the main branch."
        },
        "zh": {
          "category": "浏览器自动化 · 需要异步 JavaScript 基础",
          "tagline": "记录访问者操作页面控件之后才出现的结果。",
          "use": "用 JavaScript 控制 Chrome 或 Firefox，填写字段、点击控件并等待元素出现。随后可以读取页面或保存截图。浏览器默认以无界面模式运行。",
          "why": "页面刚加载就截图，可能只拍到空列表。等到结果中出现所选城市的名字，就有了明确的截图时机。",
          "help": [
            "在测试环境的日历里切换城市，检查场地和日期是否同步更新。",
            "展开一条常见问题的答案，保存截图用于客服指南。"
          ],
          "fit": "采用 Apache-2.0 许可的免费库，在受支持的 Windows、macOS 和 Linux 系统上使用 Node.js 运行。要给兼容的浏览器预留磁盘空间，每个标签页也会消耗内存。完整版通常在安装时下载 Chrome。处理静态文件时，启动浏览器会增加开销。",
          "try": "用 25 分钟打开带城市选择框的本地测试页，换到第二座城市，等结果区出现该城市的名字后截图。核对结果标题与所选值，再关闭浏览器。",
          "maintenance": "核查时仓库未归档。2026-12-09（UTC）的默认分支提交 b21c17e3 记录了 main 分支的一次版本发布。"
        }
      },
      {
        "name": "Scrapy",
        "repo": "scrapy/scrapy",
        "stars": 65851,
        "approx": false,
        "evidence": "https://github.com/scrapy/scrapy/commit/d890731bd74d2da560df5d1e77e7004400fc1e82",
        "en": {
          "category": "Multi-page crawling · Python and CSS or XPath",
          "tagline": "Follow an archive page by page and write one record per line.",
          "use": "A spider selects fields, yields records and schedules follow-up requests from relative links. Feed exports can write JSON Lines or CSV while the crawl runs.",
          "why": "Keeping the rule for following links separate from the fields you extract makes it easier to spot a missing page when the final count looks wrong.",
          "help": [
            "Index titles and source URLs across the paginated proceedings of a conference you run.",
            "Follow links from a course list to detail pages and export the prerequisites for each course."
          ],
          "fit": "Free BSD-3-Clause Python framework for Linux, macOS and Windows. Budget disk space for exports and set a crawl rate appropriate for the site. A single API call rarely warrants a spider. The default downloader does not execute page scripts.",
          "try": "In 30 minutes, serve two local archive pages with three entries each and one next link. Write a spider that follows only that link and exports titles and URLs to a fresh JSON Lines file. Verify six distinct URLs and inspect the first record from page two.",
          "maintenance": "The repository was active at review. Default branch commit d890731b on 2026-12-03 (UTC) updated three GitHub Actions dependencies."
        },
        "zh": {
          "category": "多页采集 · 需要 Python 及 CSS 或 XPath 基础",
          "tagline": "逐页访问档案列表，把每条记录单独写成一行。",
          "use": "在爬虫里选择字段、输出记录，并根据相对链接安排后续请求。采集过程中可以把数据导出为 JSON Lines 或 CSV。",
          "why": "把跟进链接的规则和提取字段的规则分开写，最终总数对不上时，更容易排查是否漏掉了一页。",
          "help": [
            "为自己主办的会议整理分页论文目录，记录每篇论文的标题和来源网址。",
            "从课程列表进入详情页，导出各门课的先修要求。"
          ],
          "fit": "采用 BSD-3-Clause 许可的免费 Python 框架，支持 Linux、macOS 和 Windows。导出文件需要磁盘空间，采集速度要适合目标站点。只请求一次接口时，编写爬虫的成本较高。默认下载器不执行页面脚本。",
          "try": "用 30 分钟在本地服务器放两页档案，每页三条记录，第一页放一个下一页链接。编写只跟进该链接的爬虫，把标题和网址导出到新的 JSON Lines 文件。核对是否有六个不同的网址，再检查第二页的首条记录。",
          "maintenance": "核查时仓库未归档。2026-12-03（UTC）的默认分支提交 d890731b 更新了三项 GitHub Actions 依赖。"
        }
      },
      {
        "name": "Crawlee",
        "repo": "apify/crawlee",
        "stars": 26734,
        "approx": false,
        "evidence": "https://github.com/apify/crawlee/commit/9e4f0452658bb2da8e13958b5a7a718284c01bf9",
        "en": {
          "category": "Crawl management · Node.js with JavaScript or TypeScript",
          "tagline": "Use the same record format for static pages and browser-driven pages.",
          "use": "CheerioCrawler processes HTML over HTTP. PuppeteerCrawler and PlaywrightCrawler run browsers. Their handlers can enqueue links, set aside results in a dataset and work within a configured request budget.",
          "why": "For a mixed site, you can test whether a plain HTTP response contains the fields you need before allocating a browser to the pages that require it.",
          "help": [
            "Build a title and URL inventory of a documentation section using CheerioCrawler.",
            "Collect the same fields from a script-rendered event directory with a browser crawler and compare missing titles."
          ],
          "fit": "Free Apache-2.0 Node.js library for Windows, macOS and Linux. Local datasets need storage. Browser jobs require a separate browser integration and extra memory. Hosted execution may cost money. A request limit controls workload, while URL filters determine scope.",
          "try": "In 25 minutes, point CheerioCrawler at a local index linking to two articles. Queue only article links, set maxRequestsPerCrawl to three and save each title and URL with Dataset.pushData(). Inspect the three rows and check that no navigation links slipped in.",
          "maintenance": "The repository was active at review. Default branch commit 9e4f0452 on 2026-12-09 (UTC) refreshed dependencies within their declared version ranges."
        },
        "zh": {
          "category": "采集任务管理 · 需要 Node.js 和 JavaScript 或 TypeScript 基础",
          "tagline": "让静态页面和浏览器渲染的页面输出相同格式的记录。",
          "use": "CheerioCrawler 通过 HTTP 获取并解析 HTML。PuppeteerCrawler 和 PlaywrightCrawler 使用浏览器。它们的处理函数可以将链接加入队列、把结果存入数据集，并在设定的请求预算内运行。",
          "why": "面对混合站点，可以先看普通 HTTP 响应里有没有所需字段，再把浏览器资源留给依赖脚本的页面。",
          "help": [
            "用 CheerioCrawler 整理一个文档栏目的标题和网址清单。",
            "用浏览器爬虫从脚本渲染的活动目录中采集相同字段，比较哪些标题出现缺失。"
          ],
          "fit": "采用 Apache-2.0 许可的免费 Node.js 库，支持 Windows、macOS 和 Linux。本地数据集占用存储空间，浏览器任务要另装对应组件并预留更多内存。托管运行可能收费。请求上限控制工作量，网址过滤规则决定访问范围。",
          "try": "用 25 分钟让 CheerioCrawler 访问一个链接到两篇文章的本地索引页。只把文章链接加入队列，设置 maxRequestsPerCrawl 为 3，用 Dataset.pushData() 保存每页标题和网址。检查三条结果中是否混入导航链接。",
          "maintenance": "核查时仓库未归档。2026-12-09（UTC）的默认分支提交 9e4f0452 在已声明的版本范围内更新了依赖。"
        }
      }
    ]
  },
  {
    "date": "2026-12-11",
    "checkedAt": "2026-12-11 13:56",
    "pick": {
      "en": "A tax folder poses several different problems. KeePassXC can hold the login for the tax portal. Cryptomator protects the working folder in cloud storage. To give an accountant a single encrypted copy, use age if you have their verified public key, or use croc for a live handoff. To recover the spreadsheet as it looked before yesterday’s edits, you need an earlier snapshot from a backup tool such as Kopia.",
      "zh": "整理报税资料时，先看自己要解决哪件事。登录报税网站的密码可以交给 KeePassXC。放在云盘里反复编辑的资料夹可用 Cryptomator 加密。要给会计一份加密副本，拿到并核实对方的公钥后可用 age，双方同时在线则可用 croc 直接传送。想把表格恢复到昨天修改前的状态，就需要 Kopia 这类备份工具事先保留的快照。"
    },
    "note": {
      "en": "Checked December 11, 13:55–13:56 Shanghai time. Star counts are exact GitHub API readings for these five repositories. All were unarchived, above 10,000 stars and new to this archive. We have no December 10 snapshots for them, so daily gains cannot be calculated. Official documentation and commits support the feature and maintenance notes. The scenarios and exercises are editorial suggestions. No software was installed or tested, and this review includes no security audit.",
      "zh": "12 月 11 日北京时间 13:55 至 13:56 核查。星标数为 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档，均超过一万星，且都是本日报首次推荐。缺少这些项目 12 月 10 日的快照，无法计算日增量。功能和维护信息来自官方文档及提交记录，场景与练习为编辑建议。本次未安装或实测推荐软件，也未做安全审计。"
    },
    "projects": [
      {
        "name": "KeePassXC",
        "repo": "keepassxreboot/keepassxc",
        "stars": 30519,
        "approx": false,
        "evidence": "https://github.com/keepassxreboot/keepassxc/commit/2bc4c186808a877226d3ec5bc1ed247d0dccc70e",
        "en": {
          "category": "Password manager · beginner",
          "tagline": "Keep logins in a local encrypted database that you can back up as a file.",
          "use": "Create a KDBX database, organize entries in groups and generate a different password for each account. Search by title or site, then use Auto-Type or the optional browser extension to fill a login.",
          "why": "Several portals can share a similar name. Recording the exact website alongside each username gives you a way to check which account you are about to use.",
          "help": [
            "Keep personal and volunteer accounts for the same mail service in separate groups with distinct titles.",
            "Generate a new password for a test account and check that you can retrieve it after locking the database."
          ],
          "fit": "Free desktop app for Windows, macOS and Linux. A local KDBX file works offline. Keep a separate backup and retain the credentials that unlock it. People expecting automatic account recovery or managed device sync will need another arrangement.",
          "try": "Spend 15 minutes creating a practice database with two fictional logins. Save a copy, close the original and open the copy. Search for one entry by its website and confirm that its username matches.",
          "maintenance": "On 2026-12-02 (UTC), default branch commit 2bc4c186 added documentation about when AutoOpen skips a database."
        },
        "zh": {
          "category": "密码管理 · 新手可用",
          "tagline": "把登录信息保存在本地加密数据库中，备份时可以直接复制数据库文件。",
          "use": "创建 KDBX 数据库，按组整理条目，为每个账号生成不同的密码。按标题或网站搜索，再通过自动输入功能或可选的浏览器扩展填写登录信息。",
          "why": "有些网站的名称很相似。把准确网址和用户名记在同一条记录里，登录前就能核对自己用的是哪个账号。",
          "help": [
            "给同一邮箱服务的个人账号和志愿者账号分组，分别起一个容易辨认的标题。",
            "给测试账号生成一个新密码，锁定数据库后再解锁，检查能否找回该密码。"
          ],
          "fit": "免费桌面应用，支持 Windows、macOS 和 Linux。本地 KDBX 文件可离线使用，需要另存备份并妥善保管解锁凭据。希望由服务商代为恢复账号或自动管理多设备同步的用户需要另作安排。",
          "try": "用 15 分钟新建练习数据库，添加两个虚构账号。保存副本，关闭原库，再打开副本。按网址查找其中一个条目，核对用户名是否匹配。",
          "maintenance": "2026-12-02（UTC），默认分支的提交 2bc4c186 在文档中补充了 AutoOpen 会跳过数据库的情形。"
        }
      },
      {
        "name": "Cryptomator",
        "repo": "cryptomator/cryptomator",
        "stars": 16688,
        "approx": false,
        "evidence": "https://github.com/cryptomator/cryptomator/commit/03f8ef351423128b6f9e3a65b9386c83fff9a6f9",
        "en": {
          "category": "Cloud folder encryption · beginner with a synced folder",
          "tagline": "Edit familiar files on a virtual drive while your cloud client syncs their encrypted versions.",
          "use": "Create a vault inside a locally synced directory. Unlocking it exposes a virtual drive for everyday editing. Cryptomator encrypts file contents and names and obscures the folder structure in the vault directory.",
          "why": "It gives you a practical boundary for a mixed cloud folder. Put private scans in the unlocked drive and keep public forms outside it.",
          "help": [
            "Store receipts in a vault while leaving a blank expense template available through the usual cloud preview.",
            "Reopen a research folder on a second computer after the encrypted files have finished syncing."
          ],
          "fit": "The personal desktop app is free on Windows, macOS and Linux. You supply local space and a sync client. Cloud storage and full mobile access may cost extra. Cloud previews cannot read encrypted files, and simultaneous edits can cause sync conflicts.",
          "try": "In 20 minutes, create a test vault and add a dummy invoice through the virtual drive. Close the file, lock the vault and inspect the synced directory for the original filename. Unlock again and verify the invoice opens.",
          "maintenance": "On 2026-12-10 (UTC), default branch commit 03f8ef35 added validation of Hub configuration before loading keys."
        },
        "zh": {
          "category": "云盘文件夹加密 · 适合已有同步目录的新手",
          "tagline": "在虚拟盘里照常编辑文件，云盘客户端同步加密后的副本。",
          "use": "在本地同步目录内创建保险库，解锁后通过虚拟盘编辑文件。Cryptomator 加密文件内容和文件名，并在保险库目录中隐藏原有的文件夹层级。",
          "why": "同一个云盘可以放不同用途的资料。把私人扫描件放入解锁后的虚拟盘，公开表格留在外面，便于区分哪些文件要加密。",
          "help": [
            "将收据存进保险库，同时让空白报销模板仍可通过云盘预览。",
            "等加密文件同步完成后，在第二台电脑上重新打开研究资料夹。"
          ],
          "fit": "个人桌面版免费，支持 Windows、macOS 和 Linux。需要本地存储空间和同步客户端，云存储及移动端完整功能可能另收费。云盘无法直接预览加密文件，多端同时编辑可能产生同步冲突。",
          "try": "用 20 分钟创建测试保险库，从虚拟盘放入一张模拟发票。关闭文件并锁定保险库，查看同步目录里能否看到原文件名。再次解锁，确认发票能打开。",
          "maintenance": "2026-12-10（UTC），默认分支的提交 03f8ef35 在加载密钥前增加了对 Hub 配置的校验。"
        }
      },
      {
        "name": "age",
        "repo": "FiloSottile/age",
        "stars": 24912,
        "approx": false,
        "evidence": "https://github.com/FiloSottile/age/commit/27282b6f4feedd127d810e21e119d1ca61fcbadb",
        "en": {
          "category": "File encryption · basic command line",
          "tagline": "Make a file that a designated recipient can decrypt later with their private key.",
          "use": "Generate a key pair with age-keygen. Encrypt to one or more public recipients with age -r and decrypt with age -d -i using the matching private identity. A passphrase mode is also available.",
          "why": "The recipient can be offline when you prepare the file. After verifying their public key with them, you can encrypt future exports to the same key without agreeing on a new password each time.",
          "help": [
            "Send a monthly CSV to a bookkeeper who has supplied a verified public key.",
            "Encrypt a handover archive for two named colleagues so either can open it independently."
          ],
          "fit": "Free BSD-3-Clause command-line tool with Windows, macOS, Linux and FreeBSD binaries. Allow room for input and output. Both sides need compatible software. A mistaken recipient key can leave the intended reader unable to decrypt. For routine in-place editing, repeated exports add work.",
          "try": "In 20 minutes, generate a disposable key with age-keygen -o test.key. Encrypt a dummy text file to the displayed public key, then decrypt it with age -d -i test.key into a new file. Compare the contents and keep test.key private.",
          "maintenance": "On 2026-12-01 (UTC), default branch commit 27282b6f protected command-line test fixtures against automatic line-ending conversion."
        },
        "zh": {
          "category": "文件加密 · 需要基本命令行操作",
          "tagline": "把文件加密给指定收件人，对方稍后可用自己的私钥解密。",
          "use": "用 age-keygen 生成密钥对。通过 age -r 指定一个或多个收件人的公钥，解密时用 age -d -i 读取匹配的私钥文件。也可选择口令模式。",
          "why": "准备文件时收件人可以离线。向对方核实公钥后，后续导出文件时可以沿用这把公钥，省去每次重新约定密码的步骤。",
          "help": [
            "把每月的 CSV 报表加密后发给已提供并确认公钥的记账员。",
            "给两位指定同事加密一份交接档案，让其中任何一人都能独立打开。"
          ],
          "fit": "采用 BSD-3-Clause 许可的免费命令行工具，提供 Windows、macOS、Linux 和 FreeBSD 版本。要为输入和输出文件预留空间，双方都需要兼容软件。公钥选错可能导致预期收件人无法解密。频繁修改同一文件时，反复导出会增加操作。",
          "try": "用 20 分钟运行 age-keygen -o test.key 生成练习密钥。用显示的公钥加密一份模拟文本，再用 age -d -i test.key 解密到新文件。比对文件内容，并妥善保管私钥文件 test.key。",
          "maintenance": "2026-12-01（UTC），默认分支的提交 27282b6f 防止命令行测试样本被自动转换换行符。"
        }
      },
      {
        "name": "croc",
        "repo": "schollz/croc",
        "stars": 41148,
        "approx": false,
        "evidence": "https://github.com/schollz/croc/commit/2fcc2a37b00f321e3006236bfad26d8a8fd078bc",
        "en": {
          "category": "Live file transfer · basic terminal use",
          "tagline": "Move a file between two online computers using a temporary code phrase.",
          "use": "Run croc send with a file or folder. The receiving computer uses the generated phrase to establish an end-to-end encrypted transfer. croc can use a relay when a direct connection is unavailable and supports interrupted transfers.",
          "why": "A one-off handoff can start as soon as both people are ready. You can check the file together before ending the session.",
          "help": [
            "Move a large slide deck from a laptop to a presentation computer on another network.",
            "Send a folder of sample images to a collaborator and check the file count together."
          ],
          "fit": "Free MIT-licensed tool for Windows, macOS and Linux. A normal live transfer needs both machines online, adequate bandwidth and free space at the destination. Share the phrase privately. Sending a folder can include hidden Git history, so inspect its contents first. An unattended pickup needs a different workflow.",
          "try": "Allow 15 minutes on two computers. Put two harmless files in a new folder, run croc send on that folder and pass the phrase privately to the receiver. Confirm the destination and compare both filenames and sizes after transfer.",
          "maintenance": "On 2026-12-10 (UTC), default branch commit 2fcc2a37 added an overwrite confirmation for resumed downloads in the optional stored mode."
        },
        "zh": {
          "category": "实时文件传输 · 需要基本终端操作",
          "tagline": "用一组临时口令在两台在线电脑之间传送文件。",
          "use": "在发送端运行 croc send 并指定文件或目录。接收端用生成的口令建立端到端加密传输。无法直连时可借助中继，也支持中断续传。",
          "why": "一次性交接时，双方准备好就能开始传输，还可以在结束前一起核对文件。",
          "help": [
            "把笔记本上的大型演示文稿传到另一网络中的会场电脑。",
            "把样例图片文件夹发给合作者，当场核对文件数量。"
          ],
          "fit": "采用 MIT 许可的免费工具，支持 Windows、macOS 和 Linux。普通实时模式要求两台机器同时在线，有足够带宽且接收端空间充足。口令应私下传递。发送目录可能包含隐藏的 Git 历史，发送前要检查内容。需要对方稍后自行取件时要另选流程。",
          "try": "准备两台电脑，用 15 分钟把两个无敏感信息的文件放进新目录，对该目录运行 croc send，私下把口令交给接收方。确认接收位置，传完后比对两个文件的名称和大小。",
          "maintenance": "2026-12-10（UTC），默认分支的提交 2fcc2a37 为可选的暂存模式增加了续传下载时的覆盖确认。"
        }
      },
      {
        "name": "Kopia",
        "repo": "kopia/kopia",
        "stars": 15131,
        "approx": false,
        "evidence": "https://github.com/kopia/kopia/commit/b56a08170b2f8907f904c860d3121e0b914ee277",
        "en": {
          "category": "Versioned backups · basic storage setup",
          "tagline": "Recover a folder or a single file from an earlier point in time.",
          "use": "KopiaUI and the command line create encrypted snapshots in a local, network or cloud repository. Deduplication lets snapshots share repeated data. Policies control how often snapshots run and how long they stay available.",
          "why": "A spreadsheet with a deleted formula still opens normally. With a snapshot taken before the mistake, you can restore the earlier copy beside today’s file and compare the two.",
          "help": [
            "Retrieve a paragraph removed from a thesis draft while keeping later edits in the current document.",
            "Recover a project folder from an external drive after replacing a laptop, using the repository password."
          ],
          "fit": "Free Apache-2.0 software for Windows, macOS and Linux. Budget storage for changes and bandwidth for remote backups. Cloud providers may charge for storage and retrieval. Losing the repository password blocks recovery. A backup on the same drive shares its risk of failure.",
          "try": "In 30 minutes, create a test repository on an external drive in KopiaUI. Snapshot a folder with one note, change a sentence and snapshot again. Restore the first version to a separate folder and check that both sentences are still available.",
          "maintenance": "On 2026-12-09 (UTC), default branch commit b56a0817 adjusted repository synchronization to ignore timestamp differences below one second."
        },
        "zh": {
          "category": "版本备份 · 需要基本存储配置",
          "tagline": "按时间点找回整个目录或其中一份旧文件。",
          "use": "可用 KopiaUI 或命令行在本地、网络或云端仓库中创建加密快照。重复数据可由多份快照共享，备份策略决定快照创建频率和保留时长。",
          "why": "误删公式后，表格仍可能正常打开。只要误删前留有快照，就能把旧版本恢复到另一处，和今天的文件逐项比对。",
          "help": [
            "从论文旧稿中找回被删的段落，同时保留现稿后续的修改。",
            "更换笔记本后，用备份仓库密码从外置硬盘恢复项目文件夹。"
          ],
          "fit": "采用 Apache-2.0 许可的免费软件，支持 Windows、macOS 和 Linux。要为变化的数据预留存储空间，远程备份还需要带宽。云服务商可能收取存储和取回费用。遗失仓库密码会导致无法恢复。同一硬盘损坏时，盘内的原件和备份可能一起丢失。",
          "try": "用 30 分钟在 KopiaUI 里把外置硬盘上的目录设为测试仓库。给只放了一份笔记的文件夹创建快照，修改一句话后再做一次快照。将第一版恢复到单独的目录，核实新旧两句话都能找到。",
          "maintenance": "2026-12-09（UTC），默认分支的提交 b56a0817 调整了仓库同步逻辑，忽略不足一秒的时间戳差异。"
        }
      }
    ]
  },
  {
    "date": "2026-12-12",
    "checkedAt": "2026-12-12 15:43",
    "pick": {
      "en": "Which bus route usually gets you there within 30 minutes? Start with seaborn to read the share of trips meeting that threshold. Use SciPy to estimate uncertainty in a route mean, and statsmodels to explore whether longer journeys explain part of the difference. NetworkX compares paths when you know the stops and travel times between them. Matplotlib turns the findings into a figure you can print.",
      "zh": "哪条公交线路更常在半小时内到达？先用 seaborn 读出各线路在 30 分钟内完成的行程比例。用 SciPy 估计平均通勤时间的不确定性，用 statsmodels 探究距离能解释多少线路差异。若已知站点和站间耗时，用 NetworkX 比较路径。最后用 Matplotlib 把结果整理成适合打印的图。"
    },
    "note": {
      "en": "Star counts are exact readings from the GitHub API for these five repositories on December 12 between 15:42 and 15:43 Shanghai time. All exceed 10,000 stars, are unarchived and are new to this archive. No prior-day snapshots are available for them, so daily gains cannot be calculated. Features and maintenance were checked against official documentation and commits. The fictional survey and exercises are editorial suggestions. No recommended software was installed or run.",
      "zh": "12 月 12 日北京时间 15:42 至 15:43 核查。星标数为 GitHub API 当时返回的五个仓库的精确值。它们均超过一万星、未归档，且均为首次推荐。缺少这些项目的前日快照，无法计算日增量。功能和维护情况依据官方文档和提交记录核查。通勤调查为虚构案例，练习为编辑建议，本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "SciPy",
        "repo": "scipy/scipy",
        "stars": 15293,
        "approx": false,
        "evidence": "https://github.com/scipy/scipy/commit/82aaedb0dccb92a7e039b53be17bbb5fe14b58f1",
        "en": {
          "category": "Scientific computing · Python arrays and basic statistics",
          "tagline": "Put an uncertainty interval around a summary of sampled trips.",
          "use": "scipy.stats.bootstrap resamples observations, evaluates a statistic and returns a confidence interval and standard error. Paired resampling keeps corresponding observations together.",
          "why": "A mean of 29 minutes leaves open how precisely the survey measured it. An interval gives readers a way to judge that precision.",
          "help": [
            "Estimate a mean from a random sample of independent trips on one route.",
            "If each independently sampled rider tested two routes, keep the times paired when estimating their mean difference."
          ],
          "fit": "Free BSD-licensed Python library for Windows, macOS and Linux. Small arrays fit on a laptop. More resamples cost computation. Correlated trips require care in choosing what to resample. A biased sample can still yield a narrow interval.",
          "try": "In 20 minutes, create 20 varied fictional travel times. Pass the array in a one-element tuple to scipy.stats.bootstrap with numpy.mean, a fixed seed and 2,000 resamples. Record the mean and both interval endpoints in minutes.",
          "maintenance": "Default branch commit 82aaedb0 on 2026-12-12 (UTC) simplified parts of RotationSpline."
        },
        "zh": {
          "category": "科学计算 · 需要 Python 数组与统计基础",
          "tagline": "给抽样行程的汇总值配上反映不确定性的区间。",
          "use": "scipy.stats.bootstrap 反复重抽样并计算统计量，返回置信区间和标准误。配对重抽样可以保留对应观测之间的关系。",
          "why": "平均耗时即使算出是 29 分钟，也还需知道估计有多精确。把区间放在均值旁，读者就能一起判断。",
          "help": [
            "根据一条线路上独立随机抽取的行程估计平均通勤时间。",
            "若独立抽取的每位乘客都试乘两条线路，估计平均时间差时保留同一人的两次记录配对。"
          ],
          "fit": "采用 BSD 许可的免费 Python 库，支持 Windows、macOS 和 Linux。小数组用笔记本即可，增加重抽样次数会增加计算量。行程之间有关联时需谨慎选择重抽样单位。有偏的样本同样可能得出很窄的区间。",
          "try": "用 20 分钟准备 20 个有差异的模拟通勤时长。将数组放入单元素元组传给 scipy.stats.bootstrap，使用 numpy.mean、固定随机种子和 2,000 次重抽样。以分钟为单位记录均值和区间两端。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 82aaedb0 简化了 RotationSpline 的部分实现。"
        }
      },
      {
        "name": "statsmodels",
        "repo": "statsmodels/statsmodels",
        "stars": 11802,
        "approx": false,
        "evidence": "https://github.com/statsmodels/statsmodels/commit/9c301ef7e93badf7860ed1ecddc06fe9d3678b3d",
        "en": {
          "category": "Statistical models · Python tables and regression basics",
          "tagline": "Estimate how duration varies with distance and route in one model.",
          "use": "Fit ordinary least squares to a table using a formula such as minutes ~ km + C(route). The fitted result gives coefficients, confidence intervals and residuals.",
          "why": "If one route serves longer trips, comparing raw means mixes two differences. A model can estimate a route difference at a common distance under its assumptions.",
          "help": [
            "Estimate how many extra minutes are associated with another kilometre.",
            "Inspect large residuals to find trips that took much longer than predicted."
          ],
          "fit": "Free BSD-licensed Python package for Windows, macOS and Linux. A small table runs locally. Interpreting the comparison requires overlapping distances and attention to model assumptions. Observational coefficients alone cannot establish what switching routes would cause.",
          "try": "In 25 minutes, make a table with overlapping trip distances on two routes. Fit minutes ~ C(route), then add km. Compare the route coefficient in minutes and identify one trip with a large residual.",
          "maintenance": "Default branch commit 9c301ef7 on 2026-12-12 (UTC) adjusted Hessian step sizes to parameter scales in Markov switching models."
        },
        "zh": {
          "category": "统计建模 · 需要 Python 表格和回归基础",
          "tagline": "在同一个模型中估计时长与距离、线路的关系。",
          "use": "在表格上用 minutes ~ km + C(route) 等公式拟合普通最小二乘模型，查看系数、置信区间和残差。",
          "why": "如果某线路的乘客普遍坐得更远，直接比较平均耗时会混入距离差异。在模型假设成立时，可以估计相同距离下的线路差异。",
          "help": [
            "估计行程每增加一公里与多少分钟的耗时变化相关。",
            "根据较大的残差找出实际耗时远高于预测值的行程。"
          ],
          "fit": "采用 BSD 许可的免费 Python 包，支持 Windows、macOS 和 Linux。小表格可在本地运行。解读比较结果需要距离范围有重叠，并检查模型假设。仅凭观测数据的系数无法推断改乘另一条线路的因果效果。",
          "try": "用 25 分钟制作一张小表，让两条线路的行程距离有重叠。先拟合 minutes ~ C(route)，再加入 km。比较以分钟计的线路系数，并找出一趟残差较大的行程。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 9c301ef7 调整了马尔可夫状态转换模型的 Hessian 计算步长，以适应参数尺度。"
        }
      },
      {
        "name": "seaborn",
        "repo": "mwaskom/seaborn",
        "stars": 14146,
        "approx": false,
        "evidence": "https://github.com/mwaskom/seaborn/commit/c1cb287835852406691aed60ea0c62710f2c6b18",
        "en": {
          "category": "Statistical graphics · basic Python tables",
          "tagline": "Read the share of trips that finish within a chosen time limit.",
          "use": "ecdfplot draws cumulative fractions against measured values. Map route to hue to compare groups on the same axes without choosing histogram bins.",
          "why": "At 30 minutes the curve height gives the observed fraction of trips that made the deadline.",
          "help": [
            "Compare the shares arriving within half an hour on two routes.",
            "Read across from 0.9 to estimate the time covering nine out of ten trips."
          ],
          "fit": "Free BSD-licensed Python library built on Matplotlib for Windows, macOS and Linux. A laptop handles a small survey. Many groups clutter the chart. Curves alone do not convey sample sizes or uncertainty.",
          "try": "In 15 minutes, make a table with six travel times per route. Draw an ecdfplot with minutes on x and route for hue. Count the observations at or below 30 per group and compare each fraction with its curve.",
          "maintenance": "Default branch commit c1cb2878 on 2026-10-08 (UTC) added Python 3.15 support."
        },
        "zh": {
          "category": "统计图形 · 需要 Python 表格基础",
          "tagline": "读出指定时间内完成的行程占比。",
          "use": "ecdfplot 将累计观测比例画在纵轴、测量值画在横轴。把线路映射到 hue，就能在同一坐标系比较各组，无需设置直方图的分箱。",
          "why": "读横轴 30 分钟处的曲线高度，就能知道样本中有多大比例赶上了时限。",
          "help": [
            "比较两条线路半小时内到达的实测比例。",
            "从纵轴 0.9 水平向右读，估计覆盖十趟中九趟所需的时间。"
          ],
          "fit": "采用 BSD 许可的免费 Python 库，基于 Matplotlib，支持 Windows、macOS 和 Linux。小调查用笔记本即可。组别过多时曲线容易重叠，图本身也不显示样本量或估计的不确定性。",
          "try": "用 15 分钟给每条线路各写六个行程时长。用 ecdfplot 绘图，x 取分钟，hue 取线路。分别数出两组中不超过 30 分钟的行程，核对各自的比例与曲线高度。",
          "maintenance": "2026-10-08（UTC）的默认分支提交 c1cb2878 增加了 Python 3.15 支持。"
        }
      },
      {
        "name": "Matplotlib",
        "repo": "matplotlib/matplotlib",
        "stars": 23563,
        "approx": false,
        "evidence": "https://github.com/matplotlib/matplotlib/commit/5a61a78b8cdb783ce582ae9c87381d486e77e3ce",
        "en": {
          "category": "Figure layout · basic Python plotting",
          "tagline": "Make two charts that readers can compare at printed size.",
          "use": "Use subplots to place axes in one figure and share their scales. Set units, labels and legend placement, then export to PDF or PNG.",
          "why": "Different scales can make similar delays look very different. Sharing the time axis lets readers compare the heights directly.",
          "help": [
            "Compare weekday and weekend durations in adjacent panels with a shared scale.",
            "Export a vector PDF for a printed report and a PNG of the same figure for slides."
          ],
          "fit": "Free open-source Python library for Windows, macOS and Linux. Static exports run locally without a GPU. Fine control takes code, and full-screen labels can be hard to read when reduced for print.",
          "try": "In 20 minutes, create two panels with plt.subplots and a shared y-axis. Plot four daily travel times per route, label the vertical axis in minutes and export a PDF. View it at report-column width and check both route names.",
          "maintenance": "Default branch commit 5a61a78b on 2026-12-12 (UTC) updated a PGF rendering reference image for TeX Live 2025."
        },
        "zh": {
          "category": "图表排版 · 需要 Python 绘图基础",
          "tagline": "把两张图排在一起，让读者在印刷尺寸下也能比较。",
          "use": "用 subplots 在一张画布中安排多个坐标区并共享刻度，设置单位、轴标签和图例位置，再导出 PDF 或 PNG。",
          "why": "两张图若使用不同刻度，相近的延误也可能显得差别很大。共享时间轴后，读者就能直接比较高度。",
          "help": [
            "并排展示工作日和周末行程的时长，共用同一套刻度。",
            "同一张图导出矢量 PDF 放进印刷报告，再导出 PNG 用于幻灯片。"
          ],
          "fit": "免费开源 Python 库，支持 Windows、macOS 和 Linux。在本地导出静态图无需 GPU。细致排版需要写代码，按全屏设计的标签缩印后也可能难以阅读。",
          "try": "用 20 分钟通过 plt.subplots 建立两个共享纵轴的子图。给每条线路画四天的通勤时长，纵轴标明分钟，导出 PDF。按报告栏宽查看，两条线路的名称都要能读清。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 5a61a78b 更新了针对 TeX Live 2025 的 PGF 渲染参考图。"
        }
      },
      {
        "name": "NetworkX",
        "repo": "networkx/networkx",
        "stars": 17453,
        "approx": false,
        "evidence": "https://github.com/networkx/networkx/commit/c53aed5e4a7c574112b957a0eb6b49d98cddb3dd",
        "en": {
          "category": "Graph analysis · Python and basic graph concepts",
          "tagline": "Compare the fewest-stop path with the least-time path on a route map.",
          "use": "Represent stops as nodes and links as edges. Store minutes as an edge attribute and ask shortest_path for a path weighted by minutes. Leaving out the weight minimizes the number of links.",
          "why": "A path with one extra stop can arrive earlier. Writing down both paths exposes which cost the calculation actually minimizes.",
          "help": [
            "Compare two ways to reach a station using fixed travel times.",
            "Remove a closed link from a copy of the graph and find whether a detour still connects the endpoints."
          ],
          "fit": "Free open-source Python package for Windows, macOS and Linux. A small network runs in memory. Large graphs can exhaust memory. Fixed edge times omit timetables and transfer waits unless you model them explicitly.",
          "try": "In 20 minutes, connect A to C directly in 12 minutes and via B in two four-minute legs. Compare the unweighted path with the path weighted by minutes. Remove B–C in a copy and recalculate the travel time.",
          "maintenance": "Default branch commit c53aed5e on 2026-12-11 (UTC) clarified how minimum_cut documents the partition based on reachability to the sink."
        },
        "zh": {
          "category": "图分析 · 需要 Python 和基本图论概念",
          "tagline": "在站点图上比较经过站间区段最少和总耗时最短的路径。",
          "use": "用节点表示站点、边表示连接。给每条边添加分钟数，让 shortest_path 按分钟加权求路径。省略权重时，它会最小化经过的边数。",
          "why": "多经一站的路线也可能更快。写下两条路径，便于核对计算究竟在最小化哪种成本。",
          "help": [
            "按固定站间耗时比较去同一车站的两条走法。",
            "在图的副本中移除一段封闭路段，查看起点和终点之间还有没有绕行路径。"
          ],
          "fit": "免费开源 Python 包，支持 Windows、macOS 和 Linux。小网络可在内存中运行，大图可能耗尽内存。固定边耗时无法直接体现班次和换乘等待，这些因素需另外建模。",
          "try": "用 20 分钟建立三站示例图。A 直达 C 需 12 分钟，经 B 的两段各需 4 分钟。比较无权路径和按分钟加权的路径。再在副本中移除 B–C，重新计算耗时。",
          "maintenance": "2026-12-11（UTC）的默认分支提交 c53aed5e 补充了 minimum_cut 文档中根据汇点可达性划分节点的说明。"
        }
      }
    ]
  },
  {
    "date": "2026-12-13",
    "checkedAt": "2026-12-13 09:04",
    "pick": {
      "en": "If you have one recorded interview, start with Buzz and export an SRT draft. Open it in Subtitle Edit to check when each line appears. For a folder of recordings, faster-whisper lets you repeat the same settings in Python. Try WhisperX when you need to find a particular word or distinguish turns in a conversation. For Mandarin or Cantonese clips, FunASR offers a CPU-friendly model you can evaluate on your own vocabulary.",
      "zh": "手头只有一段访谈录音，可以先用 Buzz 转写并导出 SRT 草稿，再用 Subtitle Edit 核对每行字幕出现的时机。要用同一套参数处理一批录音，可以用 Python 调用 faster-whisper。需要定位某个词或区分对话轮次时，可试 WhisperX。普通话或粤语片段可用 FunASR 的 CPU 方案，拿自己常用的词汇检验识别效果。"
    },
    "note": {
      "en": "The GitHub API returned these exact star counts between 09:03 and 09:04 Shanghai time on December 13. All five repositories were unarchived, exceeded 10,000 stars and are new to this archive. We lack December 12 snapshots for them, so daily gains cannot be calculated. We checked official documentation and commits. The exercises are suggestions for use after setup and model downloads. We did not install the projects or benchmark speech recognition.",
      "zh": "12 月 13 日北京时间 09:03 至 09:04 期间，GitHub API 返回了本期列出的精确星标数。五个仓库均未归档、超过一万星，且均为本日报首次推荐。缺少这些项目 12 月 12 日的快照，无法计算日增量。功能和维护记录依据官方文档与提交核查。练习时长从环境配置和模型下载完成后算起。本次未安装推荐项目或实测语音识别效果。"
    },
    "projects": [
      {
        "name": "Buzz",
        "repo": "chidiwilliams/buzz",
        "stars": 23447,
        "approx": false,
        "evidence": "https://github.com/chidiwilliams/buzz/commit/558a85fafc223615add2575bf630ff599abfc7e4",
        "en": {
          "category": "Desktop transcription · beginner",
          "tagline": "Turn a recording into searchable text and a timed subtitle draft on your computer.",
          "use": "Import audio or video, choose a local model and review the transcript with search and adjustable playback speed. Export plain text, SRT or WebVTT.",
          "why": "A transcript can serve two readers. An editor can search a text file for a quote, while a viewer needs the words to appear alongside the recording.",
          "help": [
            "Find the moment a guest mentions a book and replay the title slowly to check its spelling.",
            "Export one lecture as a TXT study note and as VTT captions for a web player."
          ],
          "fit": "The MIT-licensed desktop app offers free local transcription on Windows, Linux and Apple silicon Macs. Intel Macs are limited to version 1.4.5. Allow disk space for models and time for processing. A graphical review session is a poor fit for an unattended server job.",
          "try": "In 15 minutes, import one minute of your own speech with a name and a date. Use a local model, replay both details, then export TXT and SRT. Open the SRT and locate the cue containing the date.",
          "maintenance": "Default branch commit 558a85fa on 2026-12-12 (UTC) updated plugins and added a GigaAM transcriber."
        },
        "zh": {
          "category": "桌面转写 · 新手可用",
          "tagline": "在电脑上把录音转成可搜索的文字和带时间码的字幕草稿。",
          "use": "导入音频或视频，选择本地模型，再用搜索和变速回放校对文字。可导出纯文本、SRT 或 WebVTT。",
          "why": "同一份访谈可以给两类读者使用。编辑用文本搜索引语，观众则需要字幕跟着录音出现。",
          "help": [
            "找到嘉宾提到一本书的位置，放慢速度回听，核对书名。",
            "把同一节课导出为 TXT 复习笔记和网页播放器使用的 VTT 字幕。"
          ],
          "fit": "采用 MIT 许可的桌面应用，在 Windows、Linux 和 Apple 芯片 Mac 上可免费本地转写。Intel Mac 最后支持的版本为 1.4.5。需预留模型空间和处理时间。图形界面校对不适合无人值守的服务器任务。",
          "try": "用 15 分钟导入一分钟自己录制的语音，内容包含人名和日期。选本地模型，回听这两处，再导出 TXT 和 SRT。打开 SRT，找到日期所在的字幕条目。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 558a85fa 改进了插件并加入 GigaAM 转写器。"
        }
      },
      {
        "name": "faster-whisper",
        "repo": "SYSTRAN/faster-whisper",
        "stars": 27464,
        "approx": false,
        "evidence": "https://github.com/SYSTRAN/faster-whisper/commit/6cb639e70786aea42b9233006ae60eaf07190bdb",
        "en": {
          "category": "Scripted transcription · basic Python",
          "tagline": "Apply the same transcription settings to a collection of recordings.",
          "use": "Load a Whisper model with CTranslate2, iterate over the returned segments and save start times, end times and text. Optional word timestamps and voice activity detection help inspect cuts and pauses.",
          "why": "A repeatable script lets you change one setting at a time and check whether it removes silence at the cost of a quiet opening word.",
          "help": [
            "Create a time-coded index of several short tutorial recordings, keeping the filename on each row.",
            "Compare the words just after a long pause with speech filtering on and off."
          ],
          "fit": "Free MIT-licensed Python library for Python 3.9+ on supported CPU platforms. CPU INT8 is available. NVIDIA acceleration needs compatible CUDA and cuDNN libraries. Model size affects memory use. The segment generator must be consumed, and a visual caption editor requires another tool.",
          "try": "In 20 minutes, load a small model once in CPU INT8 mode. Transcribe two short files, looping over segments to print the filename, start time and text. Repeat one file with vad_filter=True and check the first word after a pause.",
          "maintenance": "Default branch commit 6cb639e7 on 2026-11-12 (UTC) allowed a full audio window in batched transcription with voice activity detection disabled."
        },
        "zh": {
          "category": "脚本批量转写 · 需要 Python 基础",
          "tagline": "用相同的转写参数处理一批录音。",
          "use": "通过 CTranslate2 加载 Whisper 模型，遍历返回的片段并保存起止时间和文字。可选逐词时间戳和语音活动检测，便于核对剪辑点与停顿。",
          "why": "可重复运行的脚本方便每次只改一个参数，检查过滤静音时有没有漏掉轻声说出的第一个词。",
          "help": [
            "给几段教程录音建立带时间码的索引，每行保留来源文件名。",
            "分别开关语音过滤，对比长停顿后紧接着说出的几个词。"
          ],
          "fit": "采用 MIT 许可的免费 Python 库，可在支持的 CPU 平台使用 Python 3.9 及以上版本，支持 CPU INT8。用英伟达显卡加速需要兼容的 CUDA 和 cuDNN。模型大小影响内存需求。必须遍历片段生成器才会执行转写，可视化校字幕还需另配工具。",
          "try": "用 20 分钟以 CPU INT8 模式加载一次小模型，转写两个短文件。遍历片段，打印文件名、起始时间和文字。再对其中一份开启 vad_filter=True，检查停顿后的第一个词。",
          "maintenance": "2026-11-12（UTC）的默认分支提交 6cb639e7 允许在关闭语音活动检测的批量转写中处理恰好占满一个窗口的音频。"
        }
      },
      {
        "name": "WhisperX",
        "repo": "m-bain/whisperX",
        "stars": 26731,
        "approx": false,
        "evidence": "https://github.com/m-bain/whisperX/commit/8d8e43bf3698dd1df4b011c0f1a8dd1d468ae365",
        "en": {
          "category": "Word alignment and speaker turns · Python or command line",
          "tagline": "Locate a word in the recording and estimate where speakers take turns.",
          "use": "WhisperX aligns transcript words to audio with a language-specific model. Its optional pyannote step groups speech by speaker and assigns anonymous labels to the transcript.",
          "why": "A sentence timestamp may leave you searching through a long answer. A word timestamp gives you a narrower place to start listening before cutting a quote.",
          "help": [
            "Find the first word of a quoted phrase and listen for a clean edit point.",
            "Mark interviewer and guest turns in a rough transcript, checking each label against the recording."
          ],
          "fit": "Free BSD-licensed code runs in a Python environment with CPU INT8 or compatible NVIDIA hardware. Extra models need disk space and memory. The documented diarization setup requires accepting model terms and a Hugging Face read token. Overlapping speech can confuse labels, and some numeric expressions lack word times.",
          "try": "In 25 minutes, align a one-minute clip in a supported language. Pick three words and a spoken number, then compare the timestamps with playback. Mark any missing times for manual review.",
          "maintenance": "Default branch commit 8d8e43bf on 2026-11-21 (UTC) updated the project README."
        },
        "zh": {
          "category": "逐词对齐与说话人分段 · 需要 Python 或命令行基础",
          "tagline": "定位录音中的某个词，并估计不同说话人交替发言的位置。",
          "use": "WhisperX 用对应语言的模型将转写词语对齐到音频。可选的 pyannote 步骤按说话人对语音分组，并在转写稿上标记匿名编号。",
          "why": "一段很长的回答如果只有句子时间码，找引语还得反复听。逐词时间码能缩小回听范围，便于选剪辑点。",
          "help": [
            "找到引语开头的词，回听附近音频，挑一个自然的切入点。",
            "在初稿中标出采访者和嘉宾的发言轮次，再对照录音核实标签。"
          ],
          "fit": "采用 BSD 许可的免费代码，在 Python 环境下可用 CPU INT8 或兼容的英伟达显卡。额外模型需要存储空间和内存。按官方方案区分说话人需接受模型条款并使用 Hugging Face 读取令牌。多人同时说话可能造成标签混淆，部分数字表达也可能缺少词级时间码。",
          "try": "用 25 分钟对齐一段模型支持语言的一分钟录音，挑三个词和一个口述数字，逐个对照回放检查时间戳，把缺少时间码的地方标出来供人工复核。",
          "maintenance": "2026-11-21（UTC）的默认分支提交 8d8e43bf 更新了项目自述文件。"
        }
      },
      {
        "name": "FunASR",
        "repo": "modelscope/FunASR",
        "stars": 21289,
        "approx": false,
        "evidence": "https://github.com/modelscope/FunASR/commit/a88f2d15366327d88924db50326fba7f29e9881a",
        "en": {
          "category": "Multilingual speech recognition · Python and model setup",
          "tagline": "Try Mandarin and Cantonese recordings with a documented CPU workflow.",
          "use": "The SenseVoiceSmall example recognizes Mandarin, Cantonese, English, Japanese and Korean. FunASR can combine it with FSMN-VAD for speech boundaries and CAM++ for grouping segments by speaker.",
          "why": "A short reference transcript with local place names lets you see exactly which words will need correction before committing to a longer recording.",
          "help": [
            "Check how consistently a Cantonese interview preserves the names of neighbourhoods.",
            "Compare the start and end of each spoken segment with the pauses in a Mandarin lesson."
          ],
          "fit": "The MIT-licensed toolkit is free to run locally in Python with PyTorch. Model weights have separate terms. The CPU example needs space for several downloads. Speaker numbers apply within a recording and cannot establish a person’s identity.",
          "try": "In 25 minutes, use the SenseVoiceSmall CPU example on two short clips with a written reference. Circle missing names and repeated words. Listen to the segment boundaries and record one example where a phrase was split awkwardly, if any.",
          "maintenance": "Default branch commit a88f2d15 on 2026-12-08 (UTC) fixed an infinite scaling value during normalization of nearly constant features."
        },
        "zh": {
          "category": "多语言语音识别 · 需要 Python 和模型配置基础",
          "tagline": "按官方 CPU 示例试转写普通话与粤语录音。",
          "use": "SenseVoiceSmall 示例支持普通话、粤语、英语、日语和韩语。FunASR 可以配合 FSMN-VAD 划分语音边界，再用 CAM++ 将片段按说话人分组。",
          "why": "先准备一段包含本地地名的人工对照稿，可以在处理长录音前看清哪些词最需要校对。",
          "help": [
            "检查一段粤语采访中反复出现的街区名称能否被一致识别。",
            "对照普通话课程录音里的停顿，检查每段语音的起止位置。"
          ],
          "fit": "工具包采用 MIT 许可，可用 Python 和 PyTorch 免费在本地运行。模型权重另有条款。CPU 示例需要为多个模型下载预留空间。说话人编号只在本段录音中有效，不能用来确认真实身份。",
          "try": "用 25 分钟按 SenseVoiceSmall 的 CPU 示例处理两段有人工对照稿的短录音，圈出遗漏的人名或地名及重复的词。回听片段边界，若有断句不自然的地方，记录一例。",
          "maintenance": "2026-12-08（UTC）的默认分支提交 a88f2d15 修复了近乎恒定的特征在归一化过程中出现无穷大缩放值的问题。"
        }
      },
      {
        "name": "Subtitle Edit",
        "repo": "SubtitleEdit/subtitleedit",
        "stars": 15308,
        "approx": false,
        "evidence": "https://github.com/SubtitleEdit/subtitleedit/commit/86f6e7a8f23b317bf19828d97c85da89033b0bd8",
        "en": {
          "category": "Subtitle editing · beginner",
          "tagline": "Check the text and timing of a subtitle file against the video.",
          "use": "Open a video and its subtitles, edit line text in the grid and move cue boundaries against the waveform or spectrogram. Save a corrected file or convert it to another caption format.",
          "why": "A transcript can contain the right words while a caption still flashes past too quickly. Playback lets you judge reading time and sync together.",
          "help": [
            "Split a dense answer into two cues at a natural pause.",
            "Find a subtitle that lingers over the next speaker and shorten its end time."
          ],
          "fit": "Free open-source desktop editor for Windows, macOS and Linux. Video and waveform features use mpv and FFmpeg, which some packages download separately. Allow space for the media. Detailed review takes human time and scales poorly to a large unattended queue.",
          "try": "In 20 minutes, open a one-minute video with its SRT draft. Check the first, middle and final cues, adjust two boundaries using the waveform and save a copy. Reopen it with the video and listen through the edits.",
          "maintenance": "Default branch commit 86f6e7a8 on 2026-12-12 (UTC) merged work on extracting Matroska cues."
        },
        "zh": {
          "category": "字幕编辑 · 新手可用",
          "tagline": "对照视频逐行核对字幕文字和显示时机。",
          "use": "打开视频与字幕，在表格中编辑文字，对照波形或频谱图移动字幕起止点。校对后可另存文件或转换字幕格式。",
          "why": "文字即使全对，字幕也可能一闪而过。配合播放，才能同时判断是否跟得上声音、是否留够阅读时间。",
          "help": [
            "在自然停顿处将一段过密的回答拆成两条字幕。",
            "找到下一位说话人开口后仍停留的字幕，提前结束显示。"
          ],
          "fit": "免费开源桌面编辑器，支持 Windows、macOS 和 Linux。视频播放和波形功能用到 mpv 与 FFmpeg，有些安装包需要另行下载组件。要为媒体文件预留空间。逐条校对需要人手，不适合大批量无人值守任务。",
          "try": "用 20 分钟打开一分钟视频及配套 SRT 草稿，检查开头、中间和结尾的字幕。对照波形调整两个边界，另存副本。重新加载副本，完整回听修改处。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 86f6e7a8 合并了与提取 Matroska 索引点有关的改动。"
        }
      }
    ]
  },
  {
    "date": "2026-12-14",
    "checkedAt": "2026-12-14 19:21",
    "pick": {
      "en": "Imagine organizing an online talk. Super Productivity helps you find time to rehearse. PLANKA keeps the latest poster and review comments on one card. WeKan gives each team its own row on a shared board. Plane groups work by both topic and week. If a late approval could move the rehearsal, use OpenProject to see which dates depend on it.",
      "zh": "假设要筹办一场线上讲座。想给自己挤出彩排时间，可以用 Super Productivity。要把最新版海报和审稿意见放在同一张卡片上，可以用 PLANKA。希望各组在同一块看板上各占一行，可以用 WeKan。想按工作主题和周次分别查看任务，可以用 Plane。若审批推迟可能影响彩排，用 OpenProject 查看哪些日期会跟着变。"
    },
    "note": {
      "en": "These are exact GitHub API star counts for five repositories checked on December 14 between 19:20 and 19:21 Shanghai time. All were unarchived, exceeded 10,000 stars and are new to this archive. We have no December 13 snapshots for these projects, so daily gains cannot be calculated. Features and maintenance come from official documentation and commit records. The event and exercises are illustrative. Trial times assume an available app or workspace. We did not install or run the projects.",
      "zh": "12 月 14 日北京时间 19:20 至 19:21 核查。星标数为当时 GitHub API 返回的五个仓库的精确值。它们均未归档、超过一万星，且都是本日报首次推荐。缺少这些项目 12 月 13 日的快照，无法计算日增量。功能和维护信息来自官方文档与提交记录。讲座和练习均为示例，练习时长从应用或工作区可用时算起。本次未安装或运行推荐项目。"
    },
    "projects": [
      {
        "name": "Super Productivity",
        "repo": "super-productivity/super-productivity",
        "stars": 24615,
        "approx": false,
        "evidence": "https://github.com/super-productivity/super-productivity/commit/201c1cbf9874533c44151bedfbff2e6f991bce27",
        "en": {
          "category": "Personal planning · beginner",
          "tagline": "Put a task on today’s schedule and compare the time you reserved with the time you used.",
          "use": "Pick tasks for the day, arrange them around calendar events and run a timer against the active task. Export time sheets or bring in assigned issues from a connected tracker.",
          "why": "A rehearsal needs uninterrupted time. Seeing it beside meetings makes a 40-minute gap easier to spot before you promise to finish the slides.",
          "help": [
            "Reserve a slot to rehearse the opening and measure how much of it you spend trimming slides.",
            "Keep preparation and follow-up time on separate tasks so you can budget the next talk more accurately."
          ],
          "fit": "Free MIT-licensed app for Windows, macOS, Linux, Android, iOS and the web. A local plan works offline without an account. The web version has feature limits, and external integrations need connectivity. Best for an individual managing their own day. A shared approval process needs a team workspace.",
          "try": "In 15 minutes, add a slide review and a sound check. Schedule both, time five minutes of review and stop the timer. Check the recorded time against your plan, then move the sound check if the remaining gap is too short.",
          "maintenance": "Default branch commit 201c1cbf on 2026-12-13 (UTC) updated an end-to-end test to handle the task entry panel closing automatically."
        },
        "zh": {
          "category": "个人日程 · 新手可用",
          "tagline": "把任务排进今天的日程，对照预留时间和实际用时。",
          "use": "选出今天的任务，围绕日历中的会议安排时间，给当前任务启动计时器。可以导出工时表，也能从已连接的项目管理工具导入分配给自己的事项。",
          "why": "彩排需要一段连续时间。把它和会议放在一起看，能在承诺交稿前先找出有没有完整的 40 分钟空档。",
          "help": [
            "给开场彩排留出时间，记录其中多少时间花在了删改幻灯片上。",
            "把讲座准备和会后跟进分别计时，给下一场讲座估算用时。"
          ],
          "fit": "采用 MIT 许可的免费应用，支持 Windows、macOS、Linux、Android、iOS 和网页端。个人计划无需账号即可在本地离线使用。网页版有功能限制，外部集成需要联网。适合安排个人日程，团队共同审批则需要共享工作区。",
          "try": "用 15 分钟添加审阅幻灯片和试音两项任务。排好时间后，给审阅计时 5 分钟再停止。核对实际记录和计划，若剩余空档太短，就移动试音时间。",
          "maintenance": "2026-12-13（UTC）的默认分支提交 201c1cbf 更新了端到端测试，以处理任务输入面板自动关闭的情况。"
        }
      },
      {
        "name": "PLANKA",
        "repo": "plankanban/planka",
        "stars": 12751,
        "approx": false,
        "evidence": "https://github.com/plankanban/planka/commit/2cf423824a09f84df7dc3acf0ded9a700292d882",
        "en": {
          "category": "Shared Kanban board · beginner on an existing server",
          "tagline": "Keep the file under review, its deadline and the discussion on one card.",
          "use": "Create lists for review stages, attach files to cards, add due dates and custom fields, and discuss changes in comments. Other board members see updates in real time.",
          "why": "The person approving a poster can open one card to see which version is current and why a previous draft needed a change.",
          "help": [
            "Move a poster from Draft to Review with the current PDF attached and the review deadline visible.",
            "Record the speaker’s preferred title in a custom field and use a comment to explain the final wording."
          ],
          "fit": "Community is a browser-based board free to self-host under PLANKA’s Fair Use License. A Docker deployment needs a server, persistent storage and backups. Recurring cards and calendar views are Pro features. Teams needing those in the free edition should factor that in.",
          "try": "In 20 minutes, make Draft, Review and Approved lists. Add a sample poster card with a due date, attach a draft and leave one correction. Move it to Review and check that the file, comment and date travel with it.",
          "maintenance": "Default branch commit 2cf42382 on 2026-11-06 (UTC) applied outbound rules to notification services that use protocols other than HTTP."
        },
        "zh": {
          "category": "共享看板 · 已有服务器时新手可用",
          "tagline": "把待审文件、截止时间和讨论放在同一张卡片上。",
          "use": "按审阅阶段建立列表，在卡片上添加附件、截止时间和自定义字段，用评论沟通修改。其他看板成员可以实时看到更新。",
          "why": "审海报的人打开一张卡片就能核对当前版本，也能查到上一稿为什么要改。",
          "help": [
            "把海报从草稿移到待审，附上本次审核的 PDF 并标明截止时间。",
            "用自定义字段记录讲者希望使用的头衔，再用评论说明最后选定的措辞。"
          ],
          "fit": "社区版通过浏览器访问，按 PLANKA 的 Fair Use License 可免费自托管。用 Docker 部署需准备服务器、持久化存储和备份。重复卡片和日历视图属于 Pro 功能，依赖这两项功能的团队需考虑版本费用。",
          "try": "用 20 分钟建立草稿、待审、已通过三个列表。创建海报样例卡，设置期限，附上草稿并留一条修改意见。把卡片移到待审，确认附件、评论和期限都还在。",
          "maintenance": "2026-11-06（UTC）的默认分支提交 2cf42382 将出站规则应用到了使用非 HTTP 协议的通知服务。"
        }
      },
      {
        "name": "WeKan",
        "repo": "wekan/wekan",
        "stars": 21190,
        "approx": false,
        "evidence": "https://github.com/wekan/wekan/commit/305aff7be8b72807ef8e38a200e435172dd9669a",
        "en": {
          "category": "Multi-team boards · basic Kanban concepts",
          "tagline": "Give each team a horizontal row while everyone shares the same progress columns.",
          "use": "Swimlanes divide a board into rows. Lists represent stages, and cards carry checklists, labels and assignments. Switch to the assignee view to see work grouped by person.",
          "why": "A single Review column can mix unrelated tasks. Separate rows make it easier to see which team is waiting for decisions while keeping the stages comparable.",
          "help": [
            "Put speaker preparation and video production in different rows and compare their review queues.",
            "Group cards by assignee to check whether the same volunteer is handling both live captions and audience questions."
          ],
          "fit": "Free MIT-licensed web app. Self-hosting requires a server and database. The project specifies 1 GB of free RAM for WeKan and at least 4 GB total for a production server. A single short to-do list may not justify the setup.",
          "try": "In 20 minutes, make two swimlanes and three lists called Ready, Doing and Done. Add two cards per lane, assign a card in each to the same person and open the assignee view. Verify both appear together.",
          "maintenance": "Default branch commit 305aff7b on 2026-12-14 (UTC) added support for moving KanbanFlow cards between mapped columns."
        },
        "zh": {
          "category": "多团队看板 · 需要基本看板概念",
          "tagline": "每个团队各占一行，所有人共用同一套进度列。",
          "use": "泳道把看板横向分成多行，列表表示阶段，卡片可带检查清单、标签和负责人。切换到按负责人分组的视图，还能看到每个人手上的任务。",
          "why": "同一列待审任务可能混着不同团队的工作。分行后，能看清哪组在等待决定，也方便按相同阶段比较进度。",
          "help": [
            "将讲者准备和视频制作放在不同泳道，比较两组各有多少任务待审。",
            "按负责人查看卡片，检查现场字幕和观众提问是否都交给了同一名志愿者。"
          ],
          "fit": "采用 MIT 许可的免费网页应用。自托管需服务器和数据库。官方要求给 WeKan 至少留出 1 GB 可用内存，生产服务器总内存至少为 4 GB。只管一份短清单时，部署成本可能偏高。",
          "try": "用 20 分钟建两条泳道，设待办、进行中、已完成三列。每条泳道放两张卡，各选一张分给同一个人。切到按负责人分组的视图，核对两张卡是否出现在一起。",
          "maintenance": "2026-12-14（UTC）的默认分支提交 305aff7b 增加了在已建立映射的列之间移动 KanbanFlow 卡片的支持。"
        }
      },
      {
        "name": "Plane",
        "repo": "makeplane/plane",
        "stars": 64225,
        "approx": false,
        "evidence": "https://github.com/makeplane/plane/commit/9ce8ad23bab6f349b908e50f4334dbc6c87df9fd",
        "en": {
          "category": "Iteration planning · basic project management",
          "tagline": "See which work belongs to registration and which part of it is due in this week’s cycle.",
          "use": "Modules group related work items by topic. Cycles give a set of work items a time window. The cycle view includes a burn-down chart that shows how much work remains over time.",
          "why": "Registration can span several weeks. Keeping it as a module lets you plan a small weekly commitment without losing sight of later tasks.",
          "help": [
            "Group the sign-up form, confirmation email and attendance export in a Registration module.",
            "Put the form and email in the first cycle and review the remaining work before opening registration."
          ],
          "fit": "The AGPL-3.0 Community code can be self-hosted with Docker. A browser connects to the workspace. Self-hosting needs server resources and persistent storage, while hosted plans may charge. Cycle dates use the project time zone. A loosely organized personal list may gain little from fixed cycles.",
          "try": "In 25 minutes, add three work items to Registration. Create a one-week cycle containing two of them and complete one. Compare the module and cycle lists and find the item still outside the week’s plan.",
          "maintenance": "Default branch commit 9ce8ad23 on 2026-12-13 (UTC) restricted page locking to the owner or an administrator."
        },
        "zh": {
          "category": "迭代规划 · 需要基本项目管理知识",
          "tagline": "既能查看报名相关的全部工作，也能单独查看本周计划完成的部分。",
          "use": "模块按主题组织工作项，周期给一组工作项划定时间窗口。周期视图里的燃尽图显示剩余工作量随时间的变化。",
          "why": "报名工作可能持续数周。把它单独设为模块，每周只安排其中一部分，也能随时看到后续还有哪些事。",
          "help": [
            "将报名表、确认邮件和签到名单导出放在报名模块中。",
            "把表单和邮件排进第一周，开放报名前查看还剩多少工作。"
          ],
          "fit": "社区版代码采用 AGPL-3.0 许可，可通过 Docker 免费自托管，用浏览器访问工作区。自托管需要服务器资源和持久化存储，托管服务可能收费。周期日期按项目时区计算。零散的个人清单未必值得设置固定周期。",
          "try": "用 25 分钟给报名模块添加三个工作项。创建一周的周期，放入其中两项，完成一项。对照模块与周期列表，找出哪一项还没排进本周。",
          "maintenance": "2026-12-13（UTC）的默认分支提交 9ce8ad23 将锁定页面的权限限定为所有者或管理员。"
        }
      },
      {
        "name": "OpenProject",
        "repo": "opf/openproject",
        "stars": 18279,
        "approx": false,
        "evidence": "https://github.com/opf/openproject/commit/90972ac2299a1be070eeff5406c6adaec128a9fd",
        "en": {
          "category": "Dependency scheduling · basic Gantt chart skills",
          "tagline": "Trace how a delayed approval affects the tasks that follow it.",
          "use": "Give work packages dates and connect predecessors and successors in a Gantt chart. With automatic scheduling, a delay that consumes the gap between tasks can push the next task to a later working day.",
          "why": "A team can see whether moving the slide deadline uses up spare time or actually forces a new rehearsal date.",
          "help": [
            "Connect slide approval to rehearsal and check whether a late review changes the rehearsal start.",
            "Show a separate venue check alongside that chain so the team can see which work can proceed independently."
          ],
          "fit": "The GPL-3.0 Community edition is free to self-host and accessible in a browser. It needs a maintained server, database and backups. Hosted Enterprise service costs extra. Reliable scheduling depends on accurate links and working days. A simple checklist is easier for unrelated errands.",
          "try": "In 25 minutes, create approval and rehearsal work packages one working day apart. Link approval as the predecessor and enable automatic scheduling for the rehearsal. Extend approval past the planned start and inspect the revised date against the working calendar.",
          "maintenance": "Default branch commit 90972ac2 on 2026-12-14 (UTC) merged a Vite dependency update for the BlockNote extensions."
        },
        "zh": {
          "category": "依赖关系排期 · 需要基本甘特图知识",
          "tagline": "追踪一次审批推迟会影响哪些后续任务。",
          "use": "为工作包设置日期，在甘特图中连接前置与后续任务。使用自动排期时，如果延误耗尽了两项任务之间的空档，后续任务就可能顺延到之后的工作日。",
          "why": "团队可以判断幻灯片交稿延期是只用掉了缓冲时间，还是已经需要另约彩排日期。",
          "help": [
            "把幻灯片审批设为彩排的前置任务，查看晚审是否会改变彩排开始时间。",
            "在同一张图上另列场地检查，让团队看清哪些工作可以独立推进。"
          ],
          "fit": "采用 GPL-3.0 许可的社区版可免费自托管，通过浏览器使用。需要维护服务器、数据库和备份。企业版托管服务另收费。排期准确性取决于依赖关系和工作日设置。互不关联的琐事用普通清单更简单。",
          "try": "用 25 分钟创建审批和彩排两个工作包，中间留一个工作日。将审批设为前置任务，为彩排启用自动排期。把审批结束时间延至原定彩排开始之后，对照工作日历检查新日期。",
          "maintenance": "2026-12-14（UTC）的默认分支提交 90972ac2 合并了 BlockNote 扩展的 Vite 依赖更新。"
        }
      }
    ]
  },
  {
    "date": "2026-12-15",
    "checkedAt": "2026-12-15 21:20",
    "pick": {
      "en": "Suppose a 90-page report lands on your desk. To find a footnote on Windows, start with SumatraPDF. To show readers a page in a browser, use PDF.js. For a table you want to calculate with, try pdfplumber. To keep a chart exactly as it appears on the page, render it with PyMuPDF. Once you have checked the numbers, pdfmake can lay them out in a new report.",
      "zh": "拿到一份 90 页的报告，先看你想从中得到什么。在 Windows 上找脚注，用 SumatraPDF。要在网页里给读者预览某一页，用 PDF.js。想取出表格里的数字继续计算，可试 pdfplumber。要保留图表在原页上的样子，用 PyMuPDF 渲染。核对好数字后，可以用 pdfmake 排成一份新报告。"
    },
    "note": {
      "en": "Star counts are exact readings from the GitHub API for the five repositories between 21:19 and 21:20 Shanghai time on December 15. All five exceeded 10,000 stars, were unarchived and are new to this archive. We have no December 14 snapshots for them, so daily gains cannot be calculated. We checked official documentation and commits. The report scenario and exercises are editorial suggestions. Times assume the tools are set up. No recommended software was installed or run.",
      "zh": "12 月 15 日北京时间 21:19 至 21:20，核查了这五个仓库的 GitHub API 星标数，列出的是当时的精确值。五个仓库均超过一万星、未归档，且都是本日报首次推荐。缺少这些项目 12 月 14 日的快照，无法计算日增量。功能和维护记录依据官方文档与提交核查。报告场景和练习均为编辑建议，用时从环境就绪后算起。本次未安装或运行推荐软件。"
    },
    "projects": [
      {
        "name": "SumatraPDF",
        "repo": "sumatrapdfreader/sumatrapdf",
        "stars": 18236,
        "approx": false,
        "evidence": "https://github.com/sumatrapdfreader/sumatrapdf/commit/6784312b5df812c7c182b693a58f4dc0f953c7e3",
        "en": {
          "category": "Desktop reading · beginner",
          "tagline": "Keep the exact pages you need within reach while reading a long report on Windows.",
          "use": "Search the document with Ctrl+F, jump to a page with Ctrl+G and save the current page as a favorite with Ctrl+B. The reader also opens formats such as EPUB and DjVu.",
          "why": "A single number may depend on a definition dozens of pages away. Saving both pages lets you check the definition again without repeating a search.",
          "help": [
            "Bookmark the table of results and the appendix that defines its units.",
            "Look up a recurring phrase and compare how the executive summary and footnotes use it."
          ],
          "fit": "Free, open-source Windows desktop reader. A local file can be read offline. Ordinary text search relies on a searchable text layer. A scan made entirely of images needs text recognition before this workflow will work.",
          "try": "In 15 minutes, open a searchable report, find a unit such as kWh and favorite the results page. Jump to the methods page and favorite that too. Return to each page using the Favorites menu and compare the units.",
          "maintenance": "Default branch commit 6784312b on 2026-12-14 (UTC) fixed a case where letters typed in the find box triggered shortcuts."
        },
        "zh": {
          "category": "桌面阅读 · 新手可用",
          "tagline": "在 Windows 上读长报告时，随时回到需要反复核对的页面。",
          "use": "用 Ctrl+F 搜索全文，Ctrl+G 跳页，Ctrl+B 把当前页加入收藏。还可打开 EPUB、DjVu 等格式。",
          "why": "一个数字的定义可能写在几十页之外。把数据页和定义页都收藏起来，下次核对时就能直接跳转。",
          "help": [
            "收藏结果表所在页和说明计量单位的附录页。",
            "搜索反复出现的短语，比较摘要和脚注中用法的差别。"
          ],
          "fit": "免费开源的 Windows 桌面阅读器，本地文件可离线阅读。普通文字搜索依赖可搜索的文本层，只有图片的扫描件要先做文字识别。",
          "try": "用 15 分钟打开一份可搜索的报告，查找 kWh 等单位，收藏结果页。再跳到方法说明页并收藏，从收藏菜单分别返回两页，对照计量单位。",
          "maintenance": "2026-12-14（UTC）的默认分支提交 6784312b 修复了在查找框里输入字母时可能误触快捷键的问题。"
        }
      },
      {
        "name": "PDF.js",
        "repo": "mozilla/pdf.js",
        "stars": 54289,
        "approx": false,
        "evidence": "https://github.com/mozilla/pdf.js/commit/411de5547e4e1b99a0aa2dcbec46bd5e92d421a8",
        "en": {
          "category": "Browser previews · HTML and JavaScript",
          "tagline": "Render an existing PDF page at the width of a web page or sidebar.",
          "use": "Load a document, request a page and compute a viewport scale from the space available. Render the result to a canvas. The project also supplies a viewer with navigation and search.",
          "why": "A preview beside a citation lets a reader check a claim in the surrounding paragraph without losing their place in the article.",
          "help": [
            "Open a cited page beside a research note so readers can inspect a chart caption.",
            "Show the first page of each report in a catalog and load additional pages on demand."
          ],
          "fit": "Free Apache-2.0 library for browser applications, available as pdfjs-dist. Serve matching library and worker files. Remote documents need suitable cross-origin permissions. Large canvases use memory, and a canvas alone lacks selectable text and search controls.",
          "try": "In 25 minutes, serve the official example with a two-page PDF on the same origin. Render the first page at 480 pixels wide, then render page two after the first task finishes. Resize to 320 pixels and recalculate the scale from the page width.",
          "maintenance": "Default branch commit 411de554 on 2026-12-15 (UTC) merged a fix that maps ZapfDingbats glyph names to Unicode during text extraction."
        },
        "zh": {
          "category": "网页预览 · 需要 HTML 和 JavaScript 基础",
          "tagline": "按网页正文或侧栏的宽度显示已有的 PDF 页面。",
          "use": "加载文档、请求指定页面，按可用宽度计算视口缩放比例，再将页面渲染到画布。项目也提供带翻页和搜索功能的阅读器。",
          "why": "在引文旁显示对应页面，读者就能查看上下文，读完还可以接着看原文。",
          "help": [
            "在研究笔记旁打开引用页，让读者核对图注。",
            "给报告目录中的每份文件显示首页，其余页面按需加载。"
          ],
          "fit": "采用 Apache-2.0 许可的免费浏览器应用库，可通过 pdfjs-dist 获取。主库与后台工作脚本需要版本匹配。跨域读取文档需相应权限。大画布占用内存，单独的画布没有可选文字和搜索控件。",
          "try": "用 25 分钟把官方示例和一份两页的 PDF 放在同一站点下。先按 480 像素宽渲染首页，完成后再显示第二页。把容器改到 320 像素宽，根据页面宽度重新计算缩放比例。",
          "maintenance": "2026-12-15（UTC）的默认分支提交 411de554 合并了文本提取时将 ZapfDingbats 字形名称映射为 Unicode 的修复。"
        }
      },
      {
        "name": "pdfplumber",
        "repo": "jsvine/pdfplumber",
        "stars": 10972,
        "approx": false,
        "evidence": "https://github.com/jsvine/pdfplumber/commit/9478f2d99d63bf118ff953ee0691a105307e1db7",
        "en": {
          "category": "Table extraction · basic Python",
          "tagline": "Read table cells and check where the parser placed each column boundary.",
          "use": "Inspect characters and lines, crop a page to a bounding box and call extract_tables() to get rows and cells. A debug_tablefinder() overlay shows the detected lines, intersections and table regions.",
          "why": "A plausible total can hide a number that slipped into the next column. The overlay lets you trace that error back to a specific boundary.",
          "help": [
            "Extract the figures from a ruled expense table and compare each row with the original.",
            "Crop away a repeated footer that the parser has mistaken for an extra row."
          ],
          "fit": "Free MIT-licensed Python library for desktop or server use. Start with a machine-generated PDF containing text. Image-only scans need OCR first. Merged headers and faint rules can require manual settings, and debug images consume memory.",
          "try": "In 20 minutes, extract one page with a small ruled table. Count its rows and columns, inspect the debug overlay and compare three values with the PDF. Crop to the table and repeat if a footer appears in the output.",
          "maintenance": "Default branch commit 9478f2d9 on 2026-11-21 (UTC) bumped the package version to 0.11.11."
        },
        "zh": {
          "category": "表格提取 · 需要 Python 基础",
          "tagline": "读取表格单元格，并检查程序把每条列边界划在了哪里。",
          "use": "可查看字符和线条，按坐标框裁出表格，用 extract_tables() 取得行和单元格。debug_tablefinder() 会在页面图上标出识别到的线段、交点和表格区域。",
          "why": "即使总数看着合理，也可能有数字被放进相邻列。叠加边界图能帮助定位是哪条分隔线出了问题。",
          "help": [
            "提取带边框的费用表，逐行对照原文件核查金额。",
            "裁掉被程序误识别成额外一行的重复页脚。"
          ],
          "fit": "采用 MIT 许可的免费 Python 库，可在桌面或服务器上运行。适合由软件生成且含文本的 PDF。纯图片扫描件需先做 OCR，合并表头或浅色线条可能需要手动调参，调试图也会占用内存。",
          "try": "用 20 分钟提取一页带边框的小表格。数一数行列，查看边界叠加图，再对照原文抽查三个数值。若结果里出现页脚，裁到表格范围后重试。",
          "maintenance": "2026-11-21（UTC）的默认分支提交 9478f2d9 将包版本更新到 0.11.11。"
        }
      },
      {
        "name": "PyMuPDF",
        "repo": "pymupdf/PyMuPDF",
        "stars": 11324,
        "approx": false,
        "evidence": "https://github.com/pymupdf/PyMuPDF/commit/356f96046a79c1feb3c46e9eba8fdedc6c23d45a",
        "en": {
          "category": "Page rendering and assembly · basic Python",
          "tagline": "Turn a page into a PNG or copy selected pages into a smaller PDF.",
          "use": "Use get_pixmap() to render a page at a chosen resolution. Use insert_pdf() to copy a range of source pages into a new document while retaining the page content in PDF form.",
          "why": "A chart drawn with vector lines can be absent from a list of embedded images. Rendering the page captures the lines, labels and legend together.",
          "help": [
            "Make a preview of a chart page whose plotted lines disappear when you extract only image objects.",
            "Collect three nonconsecutive appendix pages in a new PDF for a reviewer."
          ],
          "fit": "Python wheels are available for Windows, macOS and Linux. The AGPL-3.0 edition is available without a license fee under its terms. Artifex offers commercial licensing for proprietary applications. High resolutions use more memory, and PNG output loses selectable text.",
          "try": "In 20 minutes, render the same page at 96 and 150 dpi. Compare the smallest labels and file sizes. Copy the original page into a new PDF with insert_pdf() and check whether text that was selectable in the source still selects.",
          "maintenance": "Default branch commit 356f9604 on 2026-12-14 (UTC) added a regression test in the pixmap test suite."
        },
        "zh": {
          "category": "页面渲染与重组 · 需要 Python 基础",
          "tagline": "把页面转成 PNG，或将指定页面复制成一份较小的 PDF。",
          "use": "用 get_pixmap() 按指定分辨率渲染页面，也可以用 insert_pdf() 将源文件中的指定页复制到新文档，保留 PDF 形式的页面内容。",
          "why": "用矢量线条绘制的图表可能不会出现在内嵌图片列表里。渲染整页可以把曲线、标签和图例一起保留下来。",
          "help": [
            "给一页图表制作预览，解决单独提取图片对象时缺失曲线的问题。",
            "把附录中三个不连续的页面汇成一份 PDF，方便审阅。"
          ],
          "fit": "提供 Windows、macOS 和 Linux 的 Python 预编译包。遵守 AGPL-3.0 条款可免许可费使用该版本，Artifex 也为专有应用提供商业许可。分辨率越高越占内存，输出 PNG 后文字无法直接选取。",
          "try": "用 20 分钟分别按 96 和 150 dpi 渲染同一页，对比最小的标签和文件大小。再用 insert_pdf() 把原页复制进新 PDF，检查原本可选的文字还能否选取。",
          "maintenance": "2026-12-14（UTC）的默认分支提交 356f9604 在像素图测试集中增加了回归测试。"
        }
      },
      {
        "name": "pdfmake",
        "repo": "bpampuch/pdfmake",
        "stars": 12378,
        "approx": false,
        "evidence": "https://github.com/bpampuch/pdfmake/commit/2780a50e8d1388cdfd79b24fcd996ee4e291a590",
        "en": {
          "category": "PDF generation · JavaScript and structured data",
          "tagline": "Generate a new report from rows of data and repeat the column headings on each page.",
          "use": "Describe paragraphs, tables, images and margins in a JavaScript object. Set headerRows on a table to repeat headings after page breaks. Register fonts that cover the characters in your data.",
          "why": "When a table grows by a few rows each month, its page breaks move. A repeated header helps readers tell which column is the current month on every page.",
          "help": [
            "Create a monthly activity report from a list of events and attendance counts.",
            "Generate a bilingual handout with a font that contains the Chinese characters in the event names."
          ],
          "fit": "Free MIT-licensed library for browsers and Node.js. Provide suitable font files and check their embedding terms. Large fonts can increase the browser download. Editing the original layout of an existing PDF calls for a different tool.",
          "try": "In 25 minutes, build a two-column table with headerRows set to 1 and enough rows to force a page break. Add a Chinese title using a compatible font. Inspect page two for the header and both pages for missing glyphs.",
          "maintenance": "Default branch commit 2780a50e on 2026-12-12 (UTC) switched SVG measurement to svg-to-pdfkit."
        },
        "zh": {
          "category": "生成 PDF · 需要 JavaScript 和结构化数据基础",
          "tagline": "把一行行数据生成新报告，跨页时自动重复表头。",
          "use": "用 JavaScript 对象描述段落、表格、图片和页边距。用表格的 headerRows 指定跨页后重复的表头行数，再注册覆盖所需字符的字体。",
          "why": "每月多几行数据，分页位置就可能变化。每页都带表头，读者翻到下一页也能看出哪一列是本月数据。",
          "help": [
            "根据活动名称和出席人数清单生成月度活动报告。",
            "使用包含活动名称所需汉字的字体，生成中英双语讲义。"
          ],
          "fit": "采用 MIT 许可的免费库，支持浏览器和 Node.js。需要提供合适的字体文件并确认其嵌入许可，大字体文件会增加浏览器下载量。若要直接修改现有 PDF 的原版式，需要其他工具。",
          "try": "用 25 分钟创建两列表格，把 headerRows 设为 1，添加足够多的行让表格跨页。用兼容字体加上中文标题。检查第二页是否重复了表头，再查两页是否有缺字。",
          "maintenance": "2026-12-12（UTC）的默认分支提交 2780a50e 改用 svg-to-pdfkit 测量 SVG 尺寸。"
        }
      }
    ]
  },
  {
    "date": "2026-12-16",
    "checkedAt": "2026-12-16 16:51",
    "pick": {
      "en": "Suppose a workshop signup form works on your laptop but fails for a teammate. Start with pnpm if the dependency versions differ. Use Vite to compare the development page with the built site. If a request contains the string “2” where the server expects a number, try Zod. ESLint can catch a misspelled variable in the submission handler. Prettier helps keep the fix easy to read in review.",
      "zh": "假设一张工作坊报名表在你的电脑上可用，到了同事那边却出错。依赖版本不一致时先看 pnpm。要对照开发页面和构建后的页面，用 Vite。服务端要求数字，收到的却是字符串“2”，可用 Zod 检查。提交函数里拼错的变量名可以交给 ESLint 查找，最后用 Prettier 统一格式，方便审阅修改。"
    },
    "note": {
      "en": "Exact GitHub API star counts for these five repositories were checked between 16:50 and 16:51 Shanghai time on December 16. All exceeded 10,000 stars, were unarchived and appear here for the first time. We lack December 15 snapshots for them, so daily gains cannot be calculated. We checked official documentation and default branch commits. The signup form is a fictional example. Exercises assume a working development environment and a disposable sample project. We did not install or run these tools.",
      "zh": "12 月 16 日北京时间 16:50 至 16:51，核查了这五个仓库的 GitHub API 星标数，列出的是当时的精确值。五个仓库均超过一万星、未归档，且均为本日报首次推荐。缺少这些项目 12 月 15 日的快照，无法计算日增量。功能和维护信息依据官方文档与默认分支提交核查。报名表是虚构示例。练习假设已备好开发环境和可随时丢弃的示例项目，本次未安装或运行推荐工具。"
    },
    "projects": [
      {
        "name": "pnpm",
        "repo": "pnpm/pnpm",
        "stars": 37270,
        "approx": false,
        "evidence": "https://github.com/pnpm/pnpm/commit/e67a3fb31325a1fb4d13c0ea97468f77a7a3e6e4",
        "en": {
          "category": "Package management · basic terminal skills",
          "tagline": "Check that a teammate can install the dependencies recorded for a project.",
          "use": "pnpm keeps package files in a shared store keyed by content and links them into projects. A frozen install checks the dependency declarations against pnpm-lock.yaml and fails if it would need to update the lockfile.",
          "why": "A teammate who changes package.json can forget the matching lockfile update. A frozen install makes that mismatch visible before anyone investigates the form itself.",
          "help": [
            "Check that a fresh copy of the signup project installs from its committed lockfile.",
            "Reuse identical package files across several small workshop sites on the same drive."
          ],
          "fit": "Free MIT-licensed CLI for Windows, macOS and Linux. Use a compatible runtime or standalone distribution. The store needs disk space and uncached packages require registry access. Switching an established project to another package manager takes coordination.",
          "try": "In 15 minutes, take a sample project with a pnpm lockfile and run pnpm install --frozen-lockfile. Change one dependency to an incompatible version in a copy of package.json inside a separate test folder with the original lockfile. Repeat the command there and read which declaration is out of sync.",
          "maintenance": "Default branch commit e67a3fb3 on 2026-12-16 (UTC) fixed version parsing for numbers up to JavaScript’s maximum safe integer."
        },
        "zh": {
          "category": "依赖管理 · 需要基本终端操作",
          "tagline": "检查同事能否按项目记录的版本安装依赖。",
          "use": "pnpm 按文件内容建立共享存储，再将包文件链接到各个项目。冻结安装会核对依赖声明和 pnpm-lock.yaml，若需要更新锁文件，安装就会报错。",
          "why": "同事改了 package.json 后可能忘记同步锁文件。冻结安装能提前暴露这个差异，方便先排查环境再查表单。",
          "help": [
            "拿一份刚检出的报名项目，检查能否按提交的锁文件安装。",
            "在同一磁盘的多个工作坊小站之间复用内容相同的包文件。"
          ],
          "fit": "采用 MIT 许可的免费命令行工具，支持 Windows、macOS 和 Linux。需要兼容的运行环境或独立发行版。共享存储占用磁盘，未缓存的包需要访问软件源。已有项目切换包管理器时需团队配合。",
          "try": "用 15 分钟在带 pnpm 锁文件的示例项目里运行 pnpm install --frozen-lockfile。将 package.json 和原锁文件复制到独立测试目录，把其中一项依赖改成不兼容的版本。在该目录重复命令，查看报错指出了哪项声明不一致。",
          "maintenance": "2026-12-16（UTC）的默认分支提交 e67a3fb3 修复了版本号解析，使其支持数值达到 JavaScript 最大安全整数的情况。"
        }
      },
      {
        "name": "Vite",
        "repo": "vitejs/vite",
        "stars": 84507,
        "approx": false,
        "evidence": "https://github.com/vitejs/vite/commit/c88b7c42d606c79af71a43bb9275f72fdd1145ab",
        "en": {
          "category": "Development server and builds · HTML, CSS and JavaScript",
          "tagline": "Compare an editable page with the production files it generates.",
          "use": "The development server updates modules as you edit. The build command produces deployable assets, normally in dist. The preview command serves those files locally for inspection.",
          "why": "A page can look correct during development while a logo disappears in the built version. Previewing the output gives you a second place to check the asset path.",
          "help": [
            "Change the signup button’s focus style and see the result as you edit.",
            "Inspect a built confirmation page for missing images and failed asset requests."
          ],
          "fit": "Free MIT-licensed tool for Windows, macOS and Linux with a compatible Node.js runtime and a browser. Templates can have stricter runtime requirements. Preview is for local checks. Production hosting and the form submission service need separate setup.",
          "try": "In 20 minutes, use a Vite starter with dev, build and preview scripts. Run pnpm dev and edit a button label and a CSS rule. Run pnpm build followed by pnpm preview. Check both changes and the logo in the preview.",
          "maintenance": "Default branch commit c88b7c42 on 2026-12-15 (UTC) recorded the release of Vite 8.4.4."
        },
        "zh": {
          "category": "开发服务器与构建 · 需要 HTML、CSS 和 JavaScript 基础",
          "tagline": "对照正在编辑的网页和构建生成的发布文件。",
          "use": "开发服务器会在编辑时更新模块。构建命令生成可部署的资源，默认放在 dist 目录。预览命令在本地提供这些文件，供你检查。",
          "why": "开发时页面看着正常，构建后却可能丢失标志图片。预览构建产物时可以再检查一遍资源路径。",
          "help": [
            "修改报名按钮获得键盘焦点时的样式，边改边看效果。",
            "打开构建后的确认页，检查缺失图片和加载失败的资源请求。"
          ],
          "fit": "采用 MIT 许可的免费工具，支持 Windows、macOS 和 Linux，需要兼容的 Node.js 和浏览器。个别模板对运行环境要求更高。预览用于本地检查，正式托管和表单提交服务需另行配置。",
          "try": "用 20 分钟打开带 dev、build 和 preview 脚本的 Vite 示例。运行 pnpm dev，修改按钮文字和一条 CSS 规则。依次运行 pnpm build 和 pnpm preview，在预览里核对两处修改和标志图片。",
          "maintenance": "2026-12-15（UTC）的默认分支提交 c88b7c42 记录了 Vite 8.4.4 的发布。"
        }
      },
      {
        "name": "Zod",
        "repo": "colinhacks/zod",
        "stars": 44570,
        "approx": false,
        "evidence": "https://github.com/colinhacks/zod/commit/410dd2641e460c54f039d28460948a62adfcf00e",
        "en": {
          "category": "Runtime validation · JavaScript or TypeScript",
          "tagline": "Check the values that actually arrive when someone submits a form.",
          "use": "Describe the expected fields with an object schema. In Zod 4, z.int().positive() accepts positive safe integers. Calling safeParse returns either parsed data or an error with details you can map to form fields.",
          "why": "A numeric input can reach your code as text. A strict schema makes the team decide where to convert that text and how to report invalid entries.",
          "help": [
            "Show an error beside the seat count when the submitted value is zero or fractional.",
            "Check a batch of imported registrations and record the row numbers of entries missing a required name."
          ],
          "fit": "Free MIT-licensed library for browser and server JavaScript. Small forms need no hosted validation service. Developers must define conversion rules. Checking that a count is positive still leaves the server responsible for checking available seats.",
          "try": "In 15 minutes, define a seats field with z.int().positive() in a Zod 4 object. Call safeParse on objects containing 2, the string “2”, 0 and 1.5. Verify that only the numeric 2 passes and inspect the field path for each failure.",
          "maintenance": "Default branch commit 410dd264 on 2026-12-15 (UTC) restored full issue lists for each alternative when reporting union validation errors."
        },
        "zh": {
          "category": "运行时数据校验 · 需要 JavaScript 或 TypeScript 基础",
          "tagline": "检查用户提交表单时实际传来的值。",
          "use": "用对象模式描述各字段的要求。Zod 4 的 z.int().positive() 接受安全整数范围内的正整数。调用 safeParse 可以拿到解析后的数据，或得到能对应到表单字段的详细错误。",
          "why": "数字输入框的值传到代码里时可能还是文本。采用严格校验后，团队需要明确在哪一步转换文本，以及怎样提示填写错误。",
          "help": [
            "当报名人数为零或小数时，在人数输入框旁显示错误。",
            "批量导入报名记录时，记下遗漏必填姓名的行号。"
          ],
          "fit": "采用 MIT 许可的免费库，适用于浏览器和服务端 JavaScript。小表单无需托管校验服务。类型转换规则要由开发者指定。即使人数是正整数，服务端也要另外检查剩余名额。",
          "try": "用 15 分钟在 Zod 4 对象中以 z.int().positive() 定义 seats 字段。分别把数字 2、字符串“2”、0 和 1.5 放入对象，调用 safeParse。核对是否只有数字 2 通过，再查看每次失败的字段路径。",
          "maintenance": "2026-12-15（UTC）的默认分支提交 410dd264 恢复了联合类型校验失败时为每个候选项列出全部问题的行为。"
        }
      },
      {
        "name": "ESLint",
        "repo": "eslint/eslint",
        "stars": 27709,
        "approx": false,
        "evidence": "https://github.com/eslint/eslint/commit/7e5c8a9cb386281277ca0c871df2586fd1ba0a5e",
        "en": {
          "category": "Static analysis · JavaScript basics",
          "tagline": "Find references to misspelled names before someone clicks Submit.",
          "use": "ESLint reads source files and applies configured rules. In JavaScript, no-undef flags references to undeclared variables and no-unused-vars identifies declarations that go unused.",
          "why": "A typo can produce two related clues. The intended name is declared but unused, and the name used in the calculation has no declaration.",
          "help": [
            "Catch a typo in the variable holding the number of seats before the handler runs.",
            "Find an obsolete discount calculation left behind when a form switches to free registration."
          ],
          "fit": "Free MIT-licensed CLI and editor integrations for a compatible Node.js environment on Windows, macOS or Linux. Configure the globals your code can use. Rules cover selected code patterns. A successful check still leaves the actual submission flow to test.",
          "try": "In 15 minutes, enable no-undef and no-unused-vars on a sample JavaScript module. Declare seatCount inside an exported function and return seatCout. Run pnpm exec eslint signup.js, read both messages, correct the spelling and check that they disappear.",
          "maintenance": "Default branch commit 7e5c8a9c on 2026-12-16 (UTC) fixed how no-unused-private-class-members handles logical assignments."
        },
        "zh": {
          "category": "静态分析 · 需要 JavaScript 基础",
          "tagline": "在用户点击提交之前找出拼错的变量名。",
          "use": "ESLint 读取源文件并执行配置的规则。检查 JavaScript 时，no-undef 标出未声明的变量引用，no-unused-vars 找出声明后却没用到的变量。",
          "why": "一次拼写错误可能产生两条相关线索。原本要用的变量声明后没有被引用，而参与计算的名字又找不到声明。",
          "help": [
            "在提交函数运行前，发现存放报名人数的变量名拼错了。",
            "表单改为免费报名后，找出遗留的闲置折扣计算。"
          ],
          "fit": "采用 MIT 许可的免费命令行工具，可集成到编辑器中。支持 Windows、macOS 和 Linux，需要兼容的 Node.js。应配置代码允许使用的全局变量。规则只覆盖选定的代码模式，实际提交流程仍需测试。",
          "try": "用 15 分钟在 JavaScript 示例模块中启用 no-undef 和 no-unused-vars。在导出的函数内声明 seatCount，却返回 seatCout。运行 pnpm exec eslint signup.js，读完两条提示后修正拼写，再检查提示是否消失。",
          "maintenance": "2026-12-16（UTC）的默认分支提交 7e5c8a9c 修复了 no-unused-private-class-members 处理逻辑赋值的方式。"
        }
      },
      {
        "name": "Prettier",
        "repo": "prettier/prettier",
        "stars": 52817,
        "approx": false,
        "evidence": "https://github.com/prettier/prettier/commit/b86d12000b6989e883fe0972f974397a5572b990",
        "en": {
          "category": "Code formatting · beginner with a terminal",
          "tagline": "Apply the same formatting to a form’s code each time it changes.",
          "use": "Prettier parses supported files and prints them using consistent layout rules. The --check flag lists formatting differences, --write rewrites the named files, and .prettierignore excludes paths.",
          "why": "When a reviewer is checking a change to a seat limit, inconsistent indentation can bury the one number that matters. A common format makes later edits easier to inspect.",
          "help": [
            "Check a single signup component for formatting drift before submitting a change.",
            "Exclude generated files from formatting so the review stays focused on the source a person edited."
          ],
          "fit": "The MIT-licensed formatter is free to run locally through Node.js on Windows, macOS or Linux. Match the project’s version and settings. Writing changes can touch many lines in an older file. Business rules and broken references require separate checks.",
          "try": "In 15 minutes, take a scratch copy of signup.js and change its indentation. Run pnpm exec prettier signup.js --check, then repeat with --write. Inspect the diff and run --check again. Confirm the seat limit still has the same value.",
          "maintenance": "Default branch commit b86d1200 on 2026-12-16 (UTC) updated the postcss-less dependency to version 9."
        },
        "zh": {
          "category": "代码格式化 · 会基本终端操作即可",
          "tagline": "每次修改表单代码后，都能按同一套规则整理版式。",
          "use": "Prettier 解析支持的文件，再按统一规则输出。--check 列出格式差异，--write 改写指定文件，.prettierignore 可排除指定路径。",
          "why": "审阅报名人数上限的修改时，杂乱的缩进容易淹没真正要看的那个数字。统一格式后，后续修改更容易核对。",
          "help": [
            "提交修改前，单独检查报名组件的格式是否偏离约定。",
            "排除自动生成的文件，让审阅集中在手工更改的源文件上。"
          ],
          "fit": "采用 MIT 许可的免费格式化工具，可在 Windows、macOS 或 Linux 上通过 Node.js 本地运行。版本和配置需与项目一致。写回旧文件可能改动很多行，业务规则和错误引用还需另外检查。",
          "try": "用 15 分钟在练习目录复制一份 signup.js 并打乱缩进。先运行 pnpm exec prettier signup.js --check，再将参数换成 --write。查看差异，再执行一次 --check，确认名额上限的数值没有变化。",
          "maintenance": "2026-12-16（UTC）的默认分支提交 b86d1200 将 postcss-less 依赖更新到了第 9 版。"
        }
      }
    ]
  },
  {
    "date": "2026-12-19",
    "checkedAt": "2026-12-19 12:06",
    "pick": {
      "en": "Which screen do you need to see? Use scrcpy to bring an Android phone onto your computer. If both computers are on your desk and you can already see both displays, Deskflow lets you share a keyboard and mouse. RustDesk lets you see and operate a second desktop from elsewhere. For streaming a game from a powerful PC to a laptop, the last two projects work together. Sunshine sends the video from the PC and Moonlight plays it on the laptop.",
      "zh": "先看你要用哪块屏幕。想把安卓手机画面放到电脑上，用 scrcpy。两台电脑都在桌上、两块屏幕都看得见，可以用 Deskflow 共用一套键鼠。想从别处查看和操作另一台电脑的桌面，可用 RustDesk。若要在笔记本上玩台式机运行的游戏，最后两个项目要配合使用。Sunshine 在台式机上发送画面，Moonlight 在笔记本上接收播放。"
    },
    "note": {
      "en": "The GitHub API returned these exact star counts between 12:05 and 12:06 Shanghai time on December 19. All five repositories were unarchived, had more than 10,000 stars and appear here for the first time. We have no December 18 snapshots for them, so daily gains cannot be calculated. We checked official documentation and default branch commits. Exercises assume installed apps and devices you control. We did not run these projects or measure latency.",
      "zh": "12 月 19 日北京时间 12:05 至 12:06 核查，星标数为 GitHub API 当时返回的精确值。五个仓库均未归档、超过一万星，且均为本日报首次推荐。缺少这些项目 12 月 18 日的快照，无法计算日增量。功能与维护情况依据官方文档和默认分支提交核查。练习为编辑建议，假设应用已装好并使用自己的设备。本次未运行推荐项目或测试延迟。"
    },
    "projects": [
      {
        "name": "scrcpy",
        "repo": "Genymobile/scrcpy",
        "stars": 158517,
        "approx": false,
        "evidence": "https://github.com/Genymobile/scrcpy/commit/a31f44f40b2b60bd46980b29d1fd33d4c80b82ce",
        "en": {
          "category": "Android mirroring · basic USB setup",
          "tagline": "Show and control an Android phone in a desktop window.",
          "use": "Connect over USB or TCP/IP, use the computer’s keyboard and mouse to operate the phone and optionally record the display. You can limit the video dimensions or turn off audio forwarding.",
          "why": "A phone demonstration is easier to follow when the audience can see the exact taps in the same screen share as your slides.",
          "help": [
            "Walk through an Android settings menu during a workshop while keeping notes open beside it.",
            "Record a short reproduction of a layout issue on a physical phone for a developer."
          ],
          "fit": "Free Apache-2.0 application for Windows, macOS and Linux. Screen mirroring needs Android 5 or later, and audio forwarding needs Android 11 or later. The usual USB setup requires a data cable and USB debugging authorization. An iPhone needs a different solution.",
          "try": "In 15 minutes, connect your Android phone by USB, authorize your computer and start scrcpy --max-size=1280 --no-audio. Open a sample note and rotate the phone. Check whether the text stays legible in both orientations at your presentation size.",
          "maintenance": "Default branch commit a31f44f4 on 2026-12-11 (UTC) bumped the project version to 5.1."
        },
        "zh": {
          "category": "安卓投屏 · 需要基本 USB 连接操作",
          "tagline": "在电脑窗口里显示和操作安卓手机。",
          "use": "通过 USB 或 TCP/IP 连接，用电脑键盘和鼠标操作手机，还能录制屏幕。可以限制画面尺寸或关闭声音转发。",
          "why": "演示手机操作时，把投屏窗口和幻灯片放在同一块共享屏幕上，观众能跟着看每一步点在哪里。",
          "help": [
            "在工作坊里演示安卓设置菜单，旁边同时打开讲稿。",
            "用真机录下页面排版异常的复现过程，供开发者排查。"
          ],
          "fit": "采用 Apache-2.0 许可的免费应用，支持 Windows、macOS 和 Linux。投屏需要 Android 5 及以上版本，转发音频需要 Android 11 及以上版本。常规 USB 连接需要数据线并授权 USB 调试。iPhone 用户需另选工具。",
          "try": "用 15 分钟通过 USB 连接安卓手机，授权自己的电脑，运行 scrcpy --max-size=1280 --no-audio。打开一条示例笔记，旋转手机，按演示时的窗口大小检查横屏和竖屏下的文字是否都清晰。",
          "maintenance": "2026-12-11（UTC）的默认分支提交 a31f44f4 将项目版本更新至 5.1。"
        }
      },
      {
        "name": "Deskflow",
        "repo": "deskflow/deskflow",
        "stars": 32682,
        "approx": false,
        "evidence": "https://github.com/deskflow/deskflow/commit/06016d0a37191a91cd09d0772bc89ef608a60c42",
        "en": {
          "category": "Shared keyboard and mouse · basic local networking",
          "tagline": "Move the pointer between two computers as though their displays belonged to one desk setup.",
          "use": "The computer with the keyboard and mouse sends input to another computer over the network. Arrange the screens to match their physical positions and move across an edge to switch. Clipboard sharing can carry text between them.",
          "why": "When both screens are visible, you can keep each computer running its own applications and move between them without reaching for another keyboard.",
          "help": [
            "Keep a reference document on the left laptop and type notes into a desktop editor on the right.",
            "Copy a sample color code from a design workstation and paste it into a test page on a second machine."
          ],
          "fit": "Free GPL-licensed software for Windows, macOS and Linux. Both computers need Deskflow, network connectivity and visible displays. Windows also needs the Visual C++ Redistributable. Deskflow shares input and clipboard data. To see a screen in another room you need video streaming.",
          "try": "In 20 minutes, put two computers side by side and configure the keyboard computer as the server. Place the client on the matching side in the layout. Move across the shared edge, type in a blank document and copy a short test sentence back.",
          "maintenance": "Default branch commit 06016d0a on 2026-12-14 (UTC) fixed repeated cursor locking when the pointer touched a screen edge."
        },
        "zh": {
          "category": "共享键盘鼠标 · 需要局域网基础",
          "tagline": "让鼠标指针在两台电脑的屏幕间移动，共用一套键鼠。",
          "use": "连接键盘和鼠标的电脑通过网络把输入发送给另一台电脑。按照实际位置排列屏幕，指针移过边缘时就能切换设备。共享剪贴板还可以在两台机器间传递文本。",
          "why": "两块屏幕都看得见时，各自运行各自的应用，切换操作对象时手不用离开键盘。",
          "help": [
            "在左侧笔记本上查看参考资料，在右侧台式机的编辑器里记笔记。",
            "从设计工作站复制一个示例色号，粘贴到另一台电脑的测试页面里。"
          ],
          "fit": "采用 GPL 许可的免费软件，支持 Windows、macOS 和 Linux。两台电脑都需安装 Deskflow，网络互通，且屏幕都要看得见。Windows 还需 Visual C++ 运行库。它共享输入和剪贴板，若要看到另一个房间的屏幕，还需传输画面。",
          "try": "用 20 分钟把两台电脑并排放置，将连着键盘的电脑设为服务端。在布局中把客户端放到对应一侧。指针越过相邻边缘后，在空白文档里打字，再复制一句测试文字回来。",
          "maintenance": "2026-12-14（UTC）的默认分支提交 06016d0a 修复了指针触碰屏幕边缘时反复锁定光标的问题。"
        }
      },
      {
        "name": "RustDesk",
        "repo": "rustdesk/rustdesk",
        "stars": 136265,
        "approx": false,
        "evidence": "https://github.com/rustdesk/rustdesk/commit/15624fb6f84f6edd4fc4b2e45f3ef13e168c4383",
        "en": {
          "category": "Remote desktop · basic permissions setup",
          "tagline": "View another computer’s desktop and use its applications from your current screen.",
          "use": "Start a remote session between two devices and allow the needed display and input permissions on the receiving side. RustDesk offers a public connection service and supports running your own rendezvous and relay servers.",
          "why": "If a long export is already running on a workstation, you can read its progress dialog from a laptop without moving the project files.",
          "help": [
            "Check whether a render on your own desktop has finished and read any error message.",
            "Help a colleague who has accepted a session locate the correct print setting while they watch."
          ],
          "fit": "The AGPL-3.0 client is free for Windows, macOS and Linux. Server Pro has paid features. Self-hosting requires a reachable server and maintenance. Screen capture and keyboard permissions depend on the OS. A slow connection can make precise pointer work uncomfortable.",
          "try": "In 20 minutes, use two computers you control. Request a session, accept it at the second computer and open a blank editor. Confirm that you can see the window and type a test line with input enabled. End the session and confirm it has closed on both sides.",
          "maintenance": "Default branch commit 15624fb6 on 2026-12-18 (UTC) fixed a case where keys could remain held after a typing controller disconnected."
        },
        "zh": {
          "category": "远程桌面 · 需要基本权限设置",
          "tagline": "在当前屏幕上查看另一台电脑的桌面并操作其中的应用。",
          "use": "在两台设备之间发起远程会话，在被控端授予所需的屏幕和输入权限。RustDesk 提供公共连接服务，也支持自己部署负责连接协调与数据中继的服务器。",
          "why": "工作站已经在导出大型项目时，可以从笔记本查看进度窗口，省去搬动项目文件的步骤。",
          "help": [
            "查看自己台式机上的渲染是否完成，读出可能出现的错误提示。",
            "在同事接受会话后，和对方一起找到正确的打印设置。"
          ],
          "fit": "采用 AGPL-3.0 许可的客户端可在 Windows、macOS 和 Linux 上免费使用。Server Pro 有付费功能。自托管需要可访问的服务器和日常维护。录屏与键盘权限因系统而异，网络慢时很难精细操作指针。",
          "try": "用 20 分钟在自己的两台电脑上练习。发起会话，在第二台电脑上接受连接并打开空白编辑器。确认能看到窗口，启用输入后键入一行测试文字。结束会话，检查两端都已断开。",
          "maintenance": "2026-12-18（UTC）的默认分支提交 15624fb6 修复了输入控制端断开后部分按键可能仍处于按下状态的问题。"
        }
      },
      {
        "name": "Sunshine",
        "repo": "SunshineStream/Sunshine",
        "stars": 45085,
        "approx": false,
        "evidence": "https://github.com/SunshineStream/Sunshine/commit/30662b32a06664afcef4a06b81cb0cbc7593e9d7",
        "en": {
          "category": "Streaming host · desktop and network setup",
          "tagline": "Run an application on a desktop PC and stream its picture and sound to Moonlight.",
          "use": "Sunshine captures the host display, encodes the stream and receives input from the client. Its web interface manages pairing and the applications available to launch. Compatible graphics hardware can encode video, with software encoding also available.",
          "why": "The computer doing the rendering can stay at the desk. A second device can display the result while the game and its files stay on the host.",
          "help": [
            "Make a game installed on the desktop available to a laptop in the living room.",
            "Add a drawing application to the host’s launch list and check that a paired client can open it."
          ],
          "fit": "Free GPL-3.0 host for supported Windows, Linux and macOS systems. The host must stay awake. Check capture and encoder support for the OS and GPU. Software encoding consumes CPU time. A stable wired connection is preferable for a first test.",
          "try": "In 25 minutes, open Sunshine’s web interface on the host. On the same local network, select that host in Moonlight and enter the displayed PIN in Sunshine. Start the Desktop stream and check that pointer motion and sound reach the client before adding a game.",
          "maintenance": "Default branch commit 30662b32 on 2026-12-17 (UTC) combined the AMD64 and ARM64 Windows installation packages in a single installer."
        },
        "zh": {
          "category": "串流主机端 · 需要桌面系统与网络配置基础",
          "tagline": "让台式机运行应用，把画面和声音传给 Moonlight。",
          "use": "Sunshine 捕获主机画面、编码音视频流并接收客户端输入。在网页管理界面中可以配对设备、管理可启动的应用。兼容的显卡可承担视频编码，也可使用软件编码。",
          "why": "负责渲染的电脑可以留在书桌旁。另一台设备负责显示，游戏和文件都保留在主机上。",
          "help": [
            "在客厅的笔记本上玩已安装在台式机上的游戏。",
            "把绘图应用加进主机的启动列表，检查配对过的客户端能否打开它。"
          ],
          "fit": "采用 GPL-3.0 许可的免费主机端，支持符合要求的 Windows、Linux 和 macOS 系统。主机必须保持唤醒。要核对系统和显卡支持的画面捕获与编码方式。软件编码会占用 CPU，初次测试宜使用稳定的有线网络。",
          "try": "用 25 分钟在主机打开 Sunshine 网页管理界面。在同一局域网的 Moonlight 中选择这台主机，把显示的配对码输入 Sunshine。启动桌面串流，确认客户端能看到指针移动并听到声音，再添加游戏。",
          "maintenance": "2026-12-17（UTC）的默认分支提交 30662b32 把 Windows 的 AMD64 和 ARM64 安装包整合进同一个安装程序。"
        }
      },
      {
        "name": "Moonlight PC",
        "repo": "moonlight-stream/moonlight-qt",
        "stars": 20319,
        "approx": false,
        "evidence": "https://github.com/moonlight-stream/moonlight-qt/commit/ba46d3fb4d3b13bc1a71ddbb81951aba7ff9625e",
        "en": {
          "category": "Streaming client · beginner with a configured host",
          "tagline": "Use a laptop or small computer as the screen and controller for a Sunshine host.",
          "use": "The moonlight-qt client decodes the host’s video and sends keyboard, mouse or gamepad input back. It supports hardware decoding and several codecs, including H.264, HEVC and AV1 on compatible hardware.",
          "why": "If playback stutters, changing one client setting at a time helps you find a resolution and frame rate that work on that device.",
          "help": [
            "Use a laptop and a gamepad to play a game running on your desktop PC.",
            "Use direct mouse control to navigate a streamed desktop, then switch to pointer capture for a game that needs continuous mouse movement."
          ],
          "fit": "Free GPL-3.0 client for Windows, macOS and Linux, with builds for Raspberry Pi 4 and 5. You need a running host and a reliable network. AV1 needs a supported host GPU and a compatible client decoder. A client alone cannot run the remote game.",
          "try": "In 20 minutes, connect to a paired host at 720p and 60 fps. Play the same short scene twice, switching only the resolution to 1080p for the second run. Compare text clarity, dropped frames and response to input, then keep the setting that works better on your network.",
          "maintenance": "Default branch commit ba46d3fb on 2026-12-19 (UTC) added libusb to Windows, macOS and AppImage builds."
        },
        "zh": {
          "category": "串流客户端 · 主机已配置时新手可用",
          "tagline": "用笔记本或小型电脑显示 Sunshine 主机的画面并控制主机。",
          "use": "moonlight-qt 客户端解码主机发来的视频，再把键盘、鼠标或手柄输入传回主机。支持硬件解码，兼容的设备可使用 H.264、HEVC 和 AV1 等编码格式。",
          "why": "若播放卡顿，每次只修改一项客户端设置，有助于找到适合当前设备的分辨率和帧率。",
          "help": [
            "在笔记本上连接手柄，玩台式机正在运行的游戏。",
            "浏览串流桌面时直接控制鼠标，玩需要连续转动视角的游戏时切换为指针捕获模式。"
          ],
          "fit": "采用 GPL-3.0 许可的免费客户端，支持 Windows、macOS 和 Linux，也提供树莓派 4 和 5 的版本。需要运行中的主机和可靠的网络。使用 AV1 需要主机显卡支持编码，客户端也要能解码。游戏由远端主机运行。",
          "try": "用 20 分钟连接已配对的主机，先设置为 720p、60 帧每秒。重复体验同一段场景，第二次只把分辨率改为 1080p。对照文字清晰度、丢帧和操作响应，保留更适合当前网络的设置。",
          "maintenance": "2026-12-19（UTC）的默认分支提交 ba46d3fb 为 Windows、macOS 和 AppImage 构建加入了 libusb。"
        }
      }
    ]
  },
  {
    "date": "2026-12-20",
    "checkedAt": "2026-12-20 11:43",
    "pick": {
      "en": "A reader asks whether they can renew a book that someone else has reserved. The handbook allows one renewal, with an exception on the next line. Start with AnythingLLM to read the cited passage. If the exception is missing, inspect the retrieved passages in RAGFlow or write a small retrieval test in LlamaIndex. Dify can route an empty search to a help message. Ragas helps check whether the answer adds claims the retrieved text cannot support.",
      "zh": "有人问，借的书已被他人预约，还能续借吗？手册写着可以续借一次，例外条件却在下一行。先用 AnythingLLM 查看回答引用的原文。如果漏掉例外，可在 RAGFlow 里检查检索到的段落，或用 LlamaIndex 写个检索测试。找不到资料时，可用 Dify 转到求助提示。最后用 Ragas 检查回答有没有添加原文无法支持的说法。"
    },
    "note": {
      "en": "GitHub API counts for these five repositories were checked at 11:43 Shanghai time on December 20. The figures are exact for that check. All five were unarchived, exceeded 10,000 stars and are new to this archive. December 19 snapshots for these projects are unavailable, so daily gains cannot be calculated. We verified features and maintenance against official documentation, source files and commits. The library policy is fictional. The exercises assume working installations and configured models. We did not run the projects or benchmark their answers.",
      "zh": "12 月 20 日北京时间 11:43 核查，星标数为 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档、超过一万星，且都是本日报首次推荐。缺少这些项目 12 月 19 日的快照，无法计算日增量。功能和维护情况已对照官方文档、源文件及提交记录核实。借阅规则为虚构示例，练习时长从软件和模型配置完成后算起。本次未运行推荐项目或实测回答质量。"
    },
    "projects": [
      {
        "name": "AnythingLLM",
        "repo": "Mintplex-Labs/anything-llm",
        "stars": 69432,
        "approx": false,
        "evidence": "https://github.com/Mintplex-Labs/anything-llm/commit/f4634c2aa8dd71d0c7387972b73fdb24f6df8d78",
        "en": {
          "category": "Desktop document chat · beginner",
          "tagline": "Ask a question about a handbook and open the citation beside the answer.",
          "use": "Create a workspace, add documents to its searchable collection and choose a local or hosted language model. The chat interface lets you follow source citations back to the material it used.",
          "why": "It gives a reader a place to check the exact wording of a rule before passing it on. A cited paragraph may contain a condition the summary left out.",
          "help": [
            "Look up how many times a book can be renewed and compare the answer with the policy text.",
            "Keep a draft handbook in a separate workspace so you can ask the same question about two editions independently."
          ],
          "fit": "The MIT-licensed desktop app is free on Windows, macOS and Linux. Local models need disk space and memory. Hosted providers may receive document excerpts and charge for usage. Readers who need guaranteed answers still have to inspect the source.",
          "try": "In 15 minutes, add a two-line text file to a test workspace and finish embedding it. Allow one renewal on line one and exclude reserved books on line two. Ask about a reserved book, open the citation and check whether both lines are present.",
          "maintenance": "Default branch commit f4634c2a on 2026-12-17 (UTC) added reuse of token counts for long strings."
        },
        "zh": {
          "category": "桌面文档问答 · 新手可用",
          "tagline": "向手册提问，再打开回答旁的引文核对原文。",
          "use": "创建工作区，把文档加入可检索的资料库，选择本地或托管语言模型。可以从聊天界面的来源引文回到回答所用的资料。",
          "why": "转述规则前可以先核实具体措辞。即使回答引用了正确的段落，摘要也可能漏掉其中一个条件。",
          "help": [
            "查询一本书最多能续借几次，对照手册核实次数。",
            "把修订草案放在独立工作区，分别向两个版本提同一个问题。"
          ],
          "fit": "采用 MIT 许可的桌面应用可在 Windows、macOS 和 Linux 上免费使用。本地模型需要磁盘空间和内存，托管服务商可能接收文档片段并按量收费。需要确认规则准确无误的读者仍须检查原文。",
          "try": "用 15 分钟把两行文字加入测试工作区并完成向量化。第一行写允许续借一次，第二行写已被预约的书除外。询问已被预约的书能否续借，打开引文检查是否包含两行。",
          "maintenance": "2026-12-17（UTC）的默认分支提交 f4634c2a 增加了对长字符串词元计数结果的复用。"
        }
      },
      {
        "name": "RAGFlow",
        "repo": "infiniflow/ragflow",
        "stars": 95707,
        "approx": false,
        "evidence": "https://github.com/infiniflow/ragflow/commit/99b71423cfb31fbd251592837c3c4bc8c7ff2cbb",
        "en": {
          "category": "Document processing and search · Docker or an existing instance",
          "tagline": "See which passages a question retrieves before asking a model to write an answer.",
          "use": "Choose how to divide a document into chunks, inspect the boundaries and run a retrieval test. You can adjust the similarity threshold and the relative weight of keyword and semantic matches.",
          "why": "If the rule and its exception land in separate chunks, the model may receive only the rule. Looking at the actual results tells you whether to change the split or investigate the answer generation step.",
          "help": [
            "Check whether a table heading stays with the loan periods beneath it.",
            "Compare a search for the exact term “reservation” with a reader’s phrasing, “another person wants this book.”"
          ],
          "fit": "Apache-2.0 code with a browser interface. The Docker quick start recommends 4 CPU cores, 16 GB RAM and 50 GB free disk space. Models can add hardware or API costs. A small laptop may struggle. Retrieval test settings must be applied separately to the assistant.",
          "try": "In 25 minutes, open a parsed, enabled handbook in a test dataset. Search for the renewal exception twice, changing only the keyword weight. Record where the exception ranks and whether the surrounding rule appears with it.",
          "maintenance": "Default branch commit 99b71423 on 2026-12-19 (UTC) reworked the memory retrieval implementation."
        },
        "zh": {
          "category": "文档处理与检索 · 需要 Docker 基础或可用实例",
          "tagline": "在模型写出答案前，先看问题实际找回了哪些段落。",
          "use": "选择文档切分方法，检查片段边界，再运行检索测试。可以调整相似度阈值，以及关键词匹配和语义匹配各自的权重。",
          "why": "如果规则和例外被切在两段里，模型可能只看到前半段。查看实际结果，就能判断应调整切分方式，还是继续排查生成答案的步骤。",
          "help": [
            "检查借阅期限表格的表头是否与下方的期限数字保留在一起。",
            "分别用原词“预约”和读者的说法“还有别人想借这本书”试搜，比较结果。"
          ],
          "fit": "采用 Apache-2.0 许可，提供网页界面。官方 Docker 快速入门建议配置 4 核 CPU、16 GB 内存和 50 GB 可用磁盘空间。模型可能增加硬件或接口成本，低配置笔记本运行起来较吃力。检索测试里的参数还需单独应用到助手。",
          "try": "用 25 分钟在测试数据集中选取已完成解析且已启用的手册。针对续借例外查两次，只改关键词权重。记录例外条款排在第几位，以及旁边有没有同时出现一般规则。",
          "maintenance": "2026-12-19（UTC）的默认分支提交 99b71423 重构了记忆检索的实现。"
        }
      },
      {
        "name": "Dify",
        "repo": "langgenius/dify",
        "stars": 163360,
        "approx": false,
        "evidence": "https://github.com/langgenius/dify/commit/ee81c85513e5cae9a1eb2f65a6e6bd13cbd36583",
        "en": {
          "category": "Visual workflows · basic knowledge base setup",
          "tagline": "Decide what a document assistant should do when a search returns nothing.",
          "use": "In a workflow, connect a Classic Knowledge Retrieval node to an If-Else node. Test whether the result array is empty. Pass available passages to the language model as context or send a prepared response down the empty branch.",
          "why": "An explicit fallback gives the reader a next step when the handbook contains no matching passage. A populated result still needs a relevance check.",
          "help": [
            "Send readers to the circulation desk when a search produces no evidence.",
            "Pass the retrieved renewal policy to a model with instructions to quote the sentence that covers reservations."
          ],
          "fit": "Browser-based, with hosted plans or self-hosting. The Docker setup needs at least 2 CPU cores and 4 GiB RAM. Model usage may cost extra. Dify’s license adds conditions on multi-tenant services and frontend branding. Review those terms before offering a shared commercial service.",
          "try": "In 25 minutes, connect a classic test knowledge base to a workflow. Route empty results to a fixed message. Try a renewal question and a question about bicycle storage. Inspect the result array and branch taken for each, including any unrelated matches.",
          "maintenance": "Default branch commit ee81c855 on 2026-12-20 (UTC) added a filterable selection control to the Dify UI library."
        },
        "zh": {
          "category": "可视化工作流 · 需要基本知识库配置经验",
          "tagline": "为文档助手设定检索不到资料时的处理方式。",
          "use": "在工作流中把经典知识库检索节点接到条件分支节点，检查 result 数组是否为空。有片段时将其作为上下文交给语言模型，空结果则走预先写好的回复分支。",
          "why": "手册检索不到相关内容时，固定回复能告诉读者下一步该问谁。即使返回了片段，也要检查内容是否相关。",
          "help": [
            "检索结果为空时，提示读者向借还书服务台咨询。",
            "把找到的续借规则交给模型，请它引用涉及预约的那句话。"
          ],
          "fit": "通过浏览器使用，可选托管方案或自行部署。Docker 部署至少需要 2 核 CPU 和 4 GiB 内存，模型调用可能另收费。Dify 许可对多租户服务和前端品牌标识另有条件，提供共享商业服务前需查阅条款。",
          "try": "用 25 分钟将经典测试知识库接入工作流，让空结果走固定回复分支。分别询问续借和自行车停放问题。查看每次的 result 数组与实际走过的分支，留意是否搜到了无关片段。",
          "maintenance": "2026-12-20（UTC）的默认分支提交 ee81c855 在 Dify 界面组件库中加入了可筛选的选择控件。"
        }
      },
      {
        "name": "LlamaIndex",
        "repo": "run-llama/llama_index",
        "stars": 53307,
        "approx": false,
        "evidence": "https://github.com/run-llama/llama_index/commit/7735c135639c38700e7382420c993ac47a341cd2",
        "en": {
          "category": "Retrieval in Python · comfortable writing short scripts",
          "tagline": "Write a repeatable check for whether the right paragraph appears among the first few results.",
          "use": "Load files with SimpleDirectoryReader, build a VectorStoreIndex and call its retriever directly. The similarity_top_k setting controls how many highly ranked text segments to request. You can inspect their text before generating a response.",
          "why": "A short script lets you rerun the same questions after a handbook revision and see which passages changed rank.",
          "help": [
            "Check whether the reservation exception appears in the first three results for several phrasings.",
            "Compare the original and revised handbooks in separate indexes and flag answers that point to different clauses."
          ],
          "fit": "Free MIT-licensed Python framework. A small in-memory index needs an embedding model. Hosted embeddings may incur fees, while a local model needs storage and RAM. Large collections need a storage plan. This route suits people who want control over the code.",
          "try": "In 20 minutes, index four short text files with distinct policies. Run the same question with similarity_top_k set to 1 and then 3. Print each returned passage and its source filename. Note the first position at which the exception appears, or record a miss.",
          "maintenance": "Default branch commit 7735c135 on 2026-12-16 (UTC) updated a dependency lockfile."
        },
        "zh": {
          "category": "Python 检索开发 · 能编写简单脚本",
          "tagline": "用可重复运行的测试，检查关键段落能否出现在前几条检索结果里。",
          "use": "用 SimpleDirectoryReader 载入文件，建立 VectorStoreIndex，再直接调用检索器。similarity_top_k 控制请求返回的高排名文本片段数量，生成回答前就能查看内容。",
          "why": "手册修订后，重新跑一遍同样的问题，就能看出哪些条款的排名发生了变化。",
          "help": [
            "用几种不同说法提问，检查预约例外能否进入前三条。",
            "给原版和修订版分别建索引，找出相同问题检索到不同条款的情况。"
          ],
          "fit": "采用 MIT 许可的免费 Python 框架。小型内存索引需要嵌入模型。托管嵌入服务可能收费，本地模型占用磁盘和内存。大规模资料需规划存储。适合希望自行编写和控制检索逻辑的人。",
          "try": "用 20 分钟给四个内容不同的短规则文件建索引。对同一问题先将 similarity_top_k 设为 1，再设为 3。打印每个片段的正文和源文件名，记录例外第一次出现的位置，没找到也记下来。",
          "maintenance": "2026-12-16（UTC）的默认分支提交 7735c135 更新了依赖锁文件。"
        }
      },
      {
        "name": "Ragas",
        "repo": "vibrantlabsai/ragas",
        "stars": 16643,
        "approx": false,
        "evidence": "https://github.com/vibrantlabsai/ragas/commit/8c63f10d500c44efbf24fdb9e2920de2104c321c",
        "en": {
          "category": "Answer evaluation · Python and a configured evaluator",
          "tagline": "Measure how much of a generated answer the retrieved passages actually support.",
          "use": "The Faithfulness metric uses an evaluator to break an answer into claims and check each against the supplied context. The score is the fraction of claims supported by that context.",
          "why": "An answer can get the renewal rule right and invent a fee in the next sentence. A claim-level check gives a reviewer a reason to examine the extra sentence.",
          "help": [
            "Compare two prompts on the same set of questions and look for unsupported additions.",
            "Test a response against an old handbook and a new one to see how changing the evidence affects the score."
          ],
          "fit": "Free Apache-2.0 Python package. This metric needs an evaluator model, which may use paid API calls or local compute. The evaluator can make mistakes. Even a fully supported answer can repeat an outdated rule or leave out an exception.",
          "try": "In 20 minutes, write two answers to one question using the same short passage. Add an invented fee to the second answer. Score both with Faithfulness, mark each claim by hand and investigate any disagreement with the evaluator.",
          "maintenance": "Default branch commit 8c63f10d on 2026-11-14 (UTC) corrected the metric names shown in deprecation warnings."
        },
        "zh": {
          "category": "回答评估 · 需要 Python 和已配置的评估模型",
          "tagline": "衡量生成答案里的说法有多少能得到检索原文的支持。",
          "use": "Faithfulness 指标用评估模型把答案拆成若干条陈述，逐条对照给定的上下文，得到有依据的陈述占全部陈述的比例。",
          "why": "回答可能把续借规则说对了，却在下一句编出一笔费用。逐条核对能帮助审阅者发现这句多出来的话。",
          "help": [
            "用同一组问题比较两种提示词，查看哪种更容易增加无依据的内容。",
            "把同一个回答分别与新旧手册对照，观察证据变动如何影响得分。"
          ],
          "fit": "采用 Apache-2.0 许可的免费 Python 包。该指标需要评估模型，可能产生接口费用或占用本地算力。模型判断会出错。即使每条陈述都有依据，回答仍可能沿用过期规定或漏掉例外条件。",
          "try": "用 20 分钟根据同一段原文给一个问题写两份答案，第二份加上一笔虚构的费用。用 Faithfulness 分别打分，再手工逐条标记依据，检查人工判断与模型结果不一致的地方。",
          "maintenance": "2026-11-14（UTC）的默认分支提交 8c63f10d 更正了弃用警告中显示的指标名称。"
        }
      }
    ]
  },
  {
    "date": "2026-12-21",
    "checkedAt": "2026-12-21 09:03",
    "pick": {
      "en": "Try this in a scratch file. Write ID=A17 on two lines and Note=A17 on a third. The new ID is B24, but the note must keep the old value. Choose Notepad++ for a contiguous block on Windows or VS Code for a folder of files. In Zed you can pick individual matches. Helix lets you select by pattern, and Neovim can ask about each change. Afterward, search for A17. Only the note should match.",
      "zh": "在练习文件里写三行，前两行都是 ID=A17，第三行是 Note=A17。把编号改为 B24，备注里的旧编号要保留。在 Windows 上改连续几行可以用 Notepad++，改一批文件可以用 VS Code。想逐个挑选匹配项，可以用 Zed。想按格式选中多处文本，可以用 Helix。希望每次替换都先确认，可以用 Neovim。改完再搜 A17，应该只剩备注这一处。"
    },
    "note": {
      "en": "At 09:03 Shanghai time on December 21, the GitHub API returned the exact star counts shown for these five repositories. All five were unarchived, had over 10,000 stars and are new to this archive. No December 20 counts are available for them, so daily gains cannot be calculated. We checked official manuals, code, licenses and commits. The exercises use default bindings and sample files with the editors already installed. We did not run the editors or compare performance.",
      "zh": "12 月 21 日北京时间 09:03 核查，表中星标数为 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档、超过一万星，且都是本日报首次推荐。缺少这五个项目 12 月 20 日的星标快照，无法计算日增量。已核对官方手册、代码、许可及提交记录。练习使用默认键位和示例文件，时间从安装完成后算起。本次未运行这些编辑器，也未比较性能。"
    },
    "projects": [
      {
        "name": "Notepad++",
        "repo": "notepad-plus-plus/notepad-plus-plus",
        "stars": 30212,
        "approx": false,
        "evidence": "https://github.com/notepad-plus-plus/notepad-plus-plus/commit/1c7b23e4e52a93c0c9802e43c34e972616d5d422",
        "en": {
          "category": "Windows text editing · beginner",
          "tagline": "Limit a batch replacement to the lines you highlight.",
          "use": "In the Replace dialog, In selection confines Replace All to highlighted text. The same scope works for Count on the Find tab. Find Next can still move outside the selection.",
          "why": "A visible boundary is useful when the live list and a historical note share a file. You can check the number of replacements against the number of rows you picked.",
          "help": [
            "Update a room code in this week's schedule while keeping last week's schedule below it intact.",
            "Change the unit label in one block of a supplier export and leave the explanatory footer alone."
          ],
          "fit": "Good for occasional edits in a Windows desktop window. Notepad++ is free under GPLv3 with project exceptions. The exercise needs only a local text file. For scattered rows, one continuous selection could include unrelated entries.",
          "try": "In 15 minutes, highlight just the two ID lines. Press Ctrl+H, choose Normal, enter A17 and B24 in the find and replacement boxes, and explicitly check In selection. Choose Replace All. Expect two replacements. Close the dialog and inspect the note.",
          "maintenance": "Default branch commit 1c7b23e4 on 2026-12-19 (UTC) fixed a Style Configurator crash involving negative font sizes."
        },
        "zh": {
          "category": "Windows 文本编辑 · 新手可用",
          "tagline": "先框出要改的几行，再把批量替换限制在里面。",
          "use": "在替换窗口勾选“选区内”，就能让“全部替换”只处理选中的文字。查找页的“计数”也支持限定选区。“查找下一个”仍可能跳到选区外。",
          "why": "现行清单和历史备注放在同一份文件时，选区能直观标出边界。还可以把替换次数与选中的行数对照。",
          "help": [
            "只更新本周排班表中的房间编号，保留下方上周的排班记录。",
            "修改供应商导出文件中某一段的单位标记，保留末尾的说明文字。"
          ],
          "fit": "适合偶尔用 Windows 桌面窗口修改文本的人。Notepad++ 免费，采用带项目例外条款的 GPLv3 许可，练习只需一个本地文本文件。若目标行很分散，连续选区容易夹进无关内容。",
          "try": "用 15 分钟只选中两行 ID。按 Ctrl+H，选择普通模式，在查找框填 A17，替换框填 B24，手动确认已勾选“选区内”。点击“全部替换”，预期替换两处。关掉窗口再核对备注。",
          "maintenance": "2026-12-19（UTC）的默认分支提交 1c7b23e4 修复了负数字号引发的样式配置器崩溃问题。"
        }
      },
      {
        "name": "Visual Studio Code",
        "repo": "microsoft/vscode",
        "stars": 194613,
        "approx": false,
        "evidence": "https://github.com/microsoft/vscode/commit/7c72ad73f2ddda8ff3036e6e7ec7d6e1e5e7295e",
        "en": {
          "category": "Folder search · beginner",
          "tagline": "Preview a proposed replacement across files and decide which changes to apply.",
          "use": "Open a folder in VS Code, expand Search and enter a replacement. Results are grouped by file. Include and exclude patterns narrow the search, and the diff shows the proposed edits. You can accept one match, one file or the full set.",
          "why": "The filename and surrounding lines give you two clues about whether a match belongs in the update. Check both before editing a whole folder.",
          "help": [
            "Update a product code in current Markdown pages while excluding the archive folder.",
            "Correct a venue in several event drafts, applying only the matches that refer to the new event."
          ],
          "fit": "Useful for desktop users managing several files on Windows, macOS or Linux. VS Code is free under Microsoft's product license. The Code - OSS repository uses MIT. Local search needs no extension. Ignore rules and search exclusions can hide files, so check the result list for missing names.",
          "try": "In 20 minutes, split the two ID lines between east.txt and west.txt and add Note=A17 to west.txt. Open their folder, search for A17 with **/*.txt as the include pattern and preview B24. Apply just the two ID changes, then search again for the remaining note.",
          "maintenance": "Default branch commit 7c72ad73 on 2026-12-20 (UTC) removed an unused futures executor from the command-line tool."
        },
        "zh": {
          "category": "文件夹搜索 · 新手可用",
          "tagline": "跨文件预览替换结果，再决定哪些修改要保留。",
          "use": "用 VS Code 打开文件夹，展开搜索面板并输入替换文字。结果按文件分组，可用包含和排除模式缩小范围，差异视图会显示修改前后的内容。可以逐处、逐文件或一次应用全部修改。",
          "why": "文件名和匹配行上下文都能帮助判断这一处是否该改。在整个文件夹内替换前，先对照这两条线索。",
          "help": [
            "更新现行 Markdown 页面中的产品编号，排除归档文件夹。",
            "修正多份活动草稿的场地名称，只改指向新活动的那些位置。"
          ],
          "fit": "适合在 Windows、macOS 或 Linux 桌面管理多个文件的人。VS Code 可按微软产品许可免费使用，Code - OSS 仓库采用 MIT 许可。本地搜索无需扩展。忽略规则和搜索排除项可能隐藏文件，需检查结果中是否漏了预期文件。",
          "try": "用 20 分钟把两行 ID 分别放进 east.txt 和 west.txt，再给 west.txt 加上 Note=A17。打开所在文件夹，搜索 A17，在包含文件框填 **/*.txt，预览替换为 B24 的结果。只应用两处 ID 修改，再搜一次确认只剩备注。",
          "maintenance": "2026-12-20（UTC）的默认分支提交 7c72ad73 移除了命令行工具中未使用的异步任务执行器。"
        }
      },
      {
        "name": "Zed",
        "repo": "zed-industries/zed",
        "stars": 97323,
        "approx": false,
        "evidence": "https://github.com/zed-industries/zed/commit/424843ec7fd80495be12ed3d7daaa4f4dbc4dacf",
        "en": {
          "category": "Multiple cursors · comfortable with shortcuts",
          "tagline": "Build a set of matches on screen, skip an exception and type the replacement once.",
          "use": "Select Next adds another occurrence of the selected text. Its skip variant moves only the newest selection to the following match. Earlier selections stay in place, so typing changes them together.",
          "why": "This works well when the exception is obvious to a reader but awkward to describe with a search pattern. You can inspect the selected words before typing.",
          "help": [
            "Change two labels in a form mockup while keeping an example of the old label between them.",
            "Rename a workshop in the heading and closing invitation while preserving a quoted review in the middle."
          ],
          "fit": "Best for a few visible matches. Long files make offscreen selections easy to miss. The free editor runs on macOS, Windows and Linux. Linux needs compatible Vulkan graphics. Most code uses GPL-3.0-or-later, with marked Apache-2.0 components. Optional hosted AI may cost extra.",
          "try": "In 15 minutes, put the note between the ID lines. Select the first A17. Press Ctrl+D to add the note's match, then Ctrl+K followed by Ctrl+D to move that second selection to the last line. On macOS use Cmd in place of Ctrl. Check both ID values are selected, then type B24.",
          "maintenance": "Default branch commit 424843ec on 2026-12-20 (UTC) added mouse and drag selection of cells in the tabular data preview."
        },
        "zh": {
          "category": "多光标编辑 · 需要熟悉快捷键",
          "tagline": "在屏幕上挑出几处匹配，跳过例外，再一次输入新文字。",
          "use": "“选择下一处”会把下一处相同文本加入选区。使用跳过操作时，只有最新加入的选区移到下一个匹配位置，之前选中的文字仍会保留，随后输入就能同步修改。",
          "why": "有些例外一眼就能认出，却很难写成搜索规则。用这种方式可以在输入前逐个检查选中的词。",
          "help": [
            "修改表单草图里的两个标签，保留夹在中间的旧标签示例。",
            "同时更新标题和末尾邀请语里的工作坊名称，保留中间引用的旧评价。"
          ],
          "fit": "适合在屏幕内挑选少量匹配项，长文件中容易漏看屏幕外的选区。免费编辑器支持 macOS、Windows 和 Linux，Linux 需有兼容 Vulkan 的图形设备和驱动。大部分代码采用 GPL-3.0-or-later，另有标明 Apache-2.0 的组件。可选的托管 AI 服务可能另行收费。",
          "try": "用 15 分钟把备注放到两行 ID 中间。选中第一个 A17，按 Ctrl+D 加选备注中的匹配项，再依次按 Ctrl+K、Ctrl+D，把第二个选区移到最后一行。macOS 把 Ctrl 换成 Cmd。确认选中的是两行 ID 的值，再输入 B24。",
          "maintenance": "2026-12-20（UTC）的默认分支提交 424843ec 为表格数据预览增加了鼠标点选和拖选单元格的功能。"
        }
      },
      {
        "name": "Helix",
        "repo": "helix-editor/helix",
        "stars": 47344,
        "approx": false,
        "evidence": "https://github.com/helix-editor/helix/commit/ffcec2edeb996a0169ca50e5d3e707cf1a1fb4b4",
        "en": {
          "category": "Terminal editing · basic regular expressions",
          "tagline": "Select every line that fits a rule and inspect the selections before changing them.",
          "use": "Helix applies commands to selections. In normal mode, % selects the file and s turns matches of a regular expression inside that selection into separate selections. The c command replaces their contents by entering insert mode.",
          "why": "If the same code appears in notes, the field name and line boundaries can distinguish the records you mean. A longer ID that starts with the same characters makes a useful test case.",
          "help": [
            "Change standalone ID fields while keeping the old value inside comments.",
            "Switch exact lines reading status=draft to status=ready while leaving status=draft-review untouched."
          ],
          "fit": "Good for repeated, consistently formatted records in a terminal on Linux, macOS or Windows. Helix is free under MPL-2.0. These commands need no language server. Unexpected spaces or indentation can prevent exact matches, and modal editing takes practice.",
          "try": "In 20 minutes, add ID=A170 as a fourth line. In normal mode press %, then s, enter ^ID=A17$ and press Enter. Inspect the two selections. Press c, type ID=B24 and press Esc. Both Note=A17 and ID=A170 should survive unchanged.",
          "maintenance": "Default branch commit ffcec2ed on 2026-11-30 (UTC) fixed completion handling before the editor applies a workspace edit from a language server."
        },
        "zh": {
          "category": "终端编辑 · 需要一点正则表达式基础",
          "tagline": "按规则选出符合条件的每一行，核对选区后再修改。",
          "use": "Helix 把命令应用到选区。在普通模式按 % 选中整个文件，再按 s，可把选区内符合正则表达式的内容变成多个独立选区。按 c 会删除选中内容并进入插入模式，随后能同时输入新内容。",
          "why": "备注里也出现同一编号时，可以用字段名和行首行尾区分目标记录。再加一个开头相同的长编号，就能检查规则会不会误选。",
          "help": [
            "修改独占一行的 ID 字段，保留注释中的旧值。",
            "只把整行为 status=draft 的记录改成 status=ready，保留 status=draft-review。"
          ],
          "fit": "适合在 Linux、macOS 或 Windows 终端处理格式统一的重复记录。Helix 采用 MPL-2.0 许可，可免费使用，这些命令无需语言服务器。多出的空格或缩进会让精确匹配漏行，切换编辑模式也需要练习。",
          "try": "用 20 分钟在第四行加上 ID=A170。普通模式下先按 %，再按 s，输入 ^ID=A17$ 后按回车。检查两处选区，按 c，输入 ID=B24，再按 Esc。Note=A17 和 ID=A170 应保持原样。",
          "maintenance": "2026-11-30（UTC）的默认分支提交 ffcec2ed 修正了应用语言服务器发来的工作区修改前关闭补全菜单的逻辑。"
        }
      },
      {
        "name": "Neovim",
        "repo": "neovim/neovim",
        "stars": 104503,
        "approx": false,
        "evidence": "https://github.com/neovim/neovim/commit/5f9ac12fc2648fd38bd843e7ea34007c783dcaa6",
        "en": {
          "category": "Interactive substitution · basic command mode",
          "tagline": "Approve or skip each replacement as the editor reaches it.",
          "use": "The substitute command accepts a line range and flags. With default settings, % covers the file, g includes multiple matches on each line and c requests confirmation for each occurrence. Answer y to replace, n to skip or q to stop.",
          "why": "Two identical strings on one line can have different meanings. The prompt gives you time to read the sentence around each match and decide which one to keep.",
          "help": [
            "Update the current item code on a line that also lists its previous code.",
            "Change a person's name in your own notes while keeping the original wording in a quotation."
          ],
          "fit": "Useful for terminal users working through ambiguous cases on Linux, macOS or Windows. Neovim is free under Apache-2.0 with some code under the Vim license. No plugin is required. Confirming hundreds of obvious matches is tedious, and quitting leaves earlier accepted edits in place.",
          "try": "In 15 minutes, put ID=A17 and Note=A17 on one line separated by a space, then put ID=A17 on the next. Press Esc, enter :%s/A17/B24/gc and press Enter. Answer y, n, y. Verify the note on the first line still says A17. Press u in normal mode to undo the trial.",
          "maintenance": "Default branch commit 5f9ac12f on 2026-12-21 (UTC) fixed a scrolling loop involving concealed lines and virtual lines."
        },
        "zh": {
          "category": "交互式替换 · 需要了解命令模式",
          "tagline": "编辑器每找到一处匹配，就由你决定替换还是跳过。",
          "use": "替换命令可以指定行范围并添加标志。默认设置下，% 指整个文件，g 包括同一行的多处匹配，c 要求逐处确认。按 y 替换，按 n 跳过，按 q 停止。",
          "why": "同一行里的两段相同文字可能意思不同。每次确认时都可以先读上下文，再决定保留哪一处。",
          "help": [
            "同一行同时列出当前编号和曾用编号时，只改当前编号。",
            "修改自己笔记中的人名，同时保留引文中的原始写法。"
          ],
          "fit": "适合在 Linux、macOS 或 Windows 终端逐处判断有歧义的内容。Neovim 免费，采用 Apache-2.0 许可，部分代码沿用 Vim 许可。练习无需插件。数百处明确的匹配逐一确认很费时，按 q 停止也会保留先前已接受的修改。",
          "try": "用 15 分钟把 ID=A17 和 Note=A17 用空格隔开放在第一行，第二行写 ID=A17。按 Esc，输入 :%s/A17/B24/gc 并回车，依次回答 y、n、y。检查第一行备注是否仍为 A17。在普通模式按 u 撤销本次练习。",
          "maintenance": "2026-12-21（UTC）的默认分支提交 5f9ac12f 修复了隐藏行与虚拟行同时出现时可能发生的滚动循环。"
        }
      }
    ]
  },
  {
    "date": "2026-12-22",
    "checkedAt": "2026-12-22 09:04",
    "pick": {
      "en": "A workshop moves from 10:00 to 10:30. Which records need to change? Grist can show the new time on every linked registration. NocoDB can track who still needs to confirm. If you are earlier in the planning process, try Formbricks to find out who can attend live. Use listmonk for people who separately requested future announcements, and Jitsi Meet to rehearse the session. Pick the exercise that matches your task. Each one works independently.",
      "zh": "工作坊从 10:00 改到 10:30，要改多少条记录？用 Grist 可以让关联的报名记录一起显示新时间，用 NocoDB 可以跟进谁还没确认。如果还在筹备阶段，可用 Formbricks 了解谁能参加直播。自愿订阅后续活动消息的人可用 listmonk 单独管理，开场前则可用 Jitsi Meet 彩排。五个练习彼此独立，选眼下用得上的一个即可。"
    },
    "note": {
      "en": "The figures are exact GitHub API star counts for these five repositories at 09:04 Shanghai time on December 22. All five were unarchived, exceeded 10,000 stars and are new to this archive. There are no December 21 snapshots for these projects, so daily gains cannot be calculated. We checked official documentation, source code, licenses and default branch commits. Exercises assume a working installation or account and fictional data. We did not run these projects, send messages or test integrations.",
      "zh": "12 月 22 日北京时间 09:04 核查，星标数为 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档、超过一万星，且都是本日报首次推荐。缺少这五个项目 12 月 21 日的快照，无法计算日增量。已核对官方文档、源代码、许可和默认分支提交。练习使用虚构数据，时长从软件或账号就绪后算起。本次未运行这些项目、发送消息或测试项目间的集成。"
    },
    "projects": [
      {
        "name": "Formbricks",
        "repo": "formbricks/formbricks",
        "stars": 13427,
        "approx": false,
        "evidence": "https://github.com/formbricks/formbricks/commit/dc08b93aa1309060457694d4632e39aa0c61fbd3",
        "en": {
          "category": "Link surveys · beginner",
          "tagline": "Ask about preferred times only if someone plans to attend live.",
          "use": "A link survey can take different paths. On the Flow tab, attach a rule to a block of questions and use Jump to to send some respondents to a later block or an ending. Questions on skipped pages remain unanswered.",
          "why": "A blank time preference is easy to misread. Keeping the attendance answer alongside it tells you whether the person ever saw the time question.",
          "help": [
            "Offer a choice of morning or afternoon to live attendees while letting readers who only want notes skip that choice.",
            "Ask first-time attendees which setup instructions they need and let returning participants go straight to topic suggestions."
          ],
          "fit": "Good for browser-based surveys. A shared survey link alone cannot reserve a seat. The hosted service offers a free tier. Running the AGPLv3 core yourself requires server resources such as a Docker host. Enterprise features have separate terms.",
          "try": "In 15 minutes, make three blocks for attendance, time and topic. Under attendance, add a rule that jumps to topic for the answer “Notes only”. Preview both routes without publishing. Both should reach topic, and only the live route should show the time choices.",
          "maintenance": "Default branch commit dc08b93a on 2026-12-21 (UTC) corrected the brand color and Prometheus port in the environment reference."
        },
        "zh": {
          "category": "链接问卷 · 新手可用",
          "tagline": "只向准备参加直播的人询问方便的时间。",
          "use": "链接问卷可以按回答走不同路径。在流程页（Flow）给题组添加规则，用“跳转至”（Jump to）把部分答题者带到后面的题组或结束页。跳过页面里的题目会留空。",
          "why": "时间偏好留空很容易被误读。把是否参加直播的回答放在旁边，就能判断对方有没有看到选时间的题。",
          "help": [
            "让直播参与者在上午和下午之间选择，只想看讲义的人可以跳过这道题。",
            "询问首次参加的人需要哪些准备指南，让老学员直接填写选题建议。"
          ],
          "fit": "适合用浏览器做调查。单靠一个问卷链接无法保证留座。托管版提供免费档，自建 AGPLv3 核心版需要能运行 Docker 等服务的服务器资源。企业功能另有许可条款。",
          "try": "用 15 分钟创建参加方式、时间、主题三个题组。在参加方式下添加规则，选“只看讲义”就跳到主题。无需发布，分别预览两条路径。两条路径都应到达主题，只有直播路径会显示时间选项。",
          "maintenance": "2026-12-21（UTC）的默认分支提交 dc08b93a 更正了环境配置参考文档中的品牌色和 Prometheus 端口。"
        }
      },
      {
        "name": "Grist",
        "repo": "gristlabs/grist-core",
        "stars": 12230,
        "approx": false,
        "evidence": "https://github.com/gristlabs/grist-core/commit/5fecfbce4c4c482c768fa74c69facde2971fb6a7",
        "en": {
          "category": "Linked spreadsheets · familiar with tables",
          "tagline": "Change a session time once and see the new label on each linked registration.",
          "use": "A Reference column points to a row in another table. Show Column lets you choose the label people see, such as a session name and time. Grist stores the row ID, so editing the label keeps the link intact.",
          "why": "When a session moves, you can check exactly which signups follow it. Giving each session a distinct label also makes the list easier to navigate when two groups start at the same time.",
          "help": [
            "Move a morning class by half an hour without retyping the time on each registration.",
            "Link sessions to instructors so correcting the spelling of a name updates the displayed name across the schedule."
          ],
          "fit": "Useful for spreadsheet users willing to set up two tables. The Apache-2.0 Community edition can run in Docker with persistent storage. A desktop app and hosted plans are available, with some features sold separately. A reference alone does not enforce a seat limit.",
          "try": "In 20 minutes, add Morning 10:00 and Afternoon 14:00 to a Sessions table. In Signups, create a Reference to Sessions and display its label. Assign two test rows to Morning and one to Afternoon. Rename Morning to Morning 10:30. Check that exactly two labels changed.",
          "maintenance": "Default branch commit 5fecfbce on 2026-12-20 (UTC) updated the French translation through Weblate."
        },
        "zh": {
          "category": "关联表格 · 熟悉基本表格操作",
          "tagline": "改一次场次时间，让关联的报名记录一起显示新时间。",
          "use": "引用列（Reference）指向另一张表的一条记录。“显示列”（Show Column）决定读者看到哪个标签，例如包含名称和时间的场次标签。Grist 保存的是记录编号，修改标签后关联依然有效。",
          "why": "场次改期时，可以直接检查哪些报名记录会跟着变化。给各场次起不同的名字，也方便区分同时开课的两个小组。",
          "help": [
            "把上午课推迟半小时，无需在每条报名记录上重填时间。",
            "把场次关联到讲师表，纠正一次姓名拼写，就能让课表里的相关记录显示正确的名字。"
          ],
          "fit": "适合愿意建两张表的电子表格用户。采用 Apache-2.0 许可的免费社区版可用 Docker 运行，需配置持久化存储。另有桌面应用和托管方案，部分功能单独收费。单靠引用列无法限制报名人数。",
          "try": "用 20 分钟在场次表中填入“上午场 10:00”和“下午场 14:00”。在报名表创建指向场次表的引用列，显示场次标签。让两条测试记录选上午场，一条选下午场。把上午场改为“上午场 10:30”，检查是否恰好有两条标签变化。",
          "maintenance": "2026-12-20（UTC）的默认分支提交 5fecfbce 通过 Weblate 更新了法语翻译。"
        }
      },
      {
        "name": "NocoDB",
        "repo": "nocodb/nocodb",
        "stars": 65779,
        "approx": false,
        "evidence": "https://github.com/nocodb/nocodb/commit/0a7ef2153282a24d0eb72dd97329552f0d07fa8c",
        "en": {
          "category": "Registration board · beginner",
          "tagline": "Move a registration card to update its status in the underlying table.",
          "use": "Create a single-select field for status and use it to group a Kanban view into columns. With edit access, dragging a card to another column changes that record. A grid view of the same table shows the updated value.",
          "why": "The board makes unresolved requests easy to spot, while the grid lets you check the details. Both views use the same records, so there is only one roster to maintain.",
          "help": [
            "After a time change, move registrations from Awaiting reply to Confirmed as people respond.",
            "Keep a separate Waitlist column and review the grid before assigning a newly available place."
          ],
          "fit": "Suitable for coordinators who can edit a shared table. Moving a card cannot by itself verify an available seat. A cloud free tier is available. A local trial can use Docker and SQLite. The Sustainable Use License limits use to internal business, personal or noncommercial purposes and restricts redistribution.",
          "try": "In 20 minutes, make three fictional registrations in the grid. Add a Status field with Awaiting reply, Confirmed and Waitlist. Start all three in Awaiting reply. Group a Kanban view by Status and move one card to Confirmed. Return to the grid and check that one status changed and all three rows remain.",
          "maintenance": "Default branch commit 0a7ef215 on 2026-12-19 (UTC) merged a fix for thousands separators in the fill handle."
        },
        "zh": {
          "category": "报名看板 · 新手可用",
          "tagline": "拖动一张报名卡片，就能更新底表里对应的状态。",
          "use": "创建一个状态单选字段，用它给看板分列。有编辑权限时，把卡片拖到另一列会修改对应记录。打开同一张表的网格视图，就能看到更新后的值。",
          "why": "看板便于发现还有哪些请求没处理，网格适合核对细节。两个视图共用一组记录，只需维护一份名单。",
          "help": [
            "时间变更后，按参与者的回复把报名卡片从“待回复”移到“已确认”。",
            "单列“候补”名单，出现空位后先回网格核对，再分配名额。"
          ],
          "fit": "适合有共享表格编辑权限的协调人员。拖动卡片本身无法核实是否还有空位。云端有免费档，本地试用可用 Docker 和 SQLite。Sustainable Use License 将使用范围限定为企业内部、个人或非商业用途，并限制再分发。",
          "try": "用 20 分钟在网格中新建三条虚构报名记录。添加状态单选字段，选项为“待回复”“已确认”“候补”。先将三条都设为“待回复”，再建一个按状态分列的看板，拖一张卡到“已确认”。回到网格，确认只有一条状态变化，三条记录都还在。",
          "maintenance": "2026-12-19（UTC）的默认分支提交 0a7ef215 合并了填充柄处理千位分隔符的修复。"
        }
      },
      {
        "name": "listmonk",
        "repo": "knadh/listmonk",
        "stars": 24792,
        "approx": false,
        "evidence": "https://github.com/knadh/listmonk/commit/1c53af73702547ed11ece6f0fa71cc7aab85772d",
        "en": {
          "category": "Mailing lists · self-hosting experience",
          "tagline": "Keep future workshop announcements separate from the attendance roster.",
          "use": "listmonk groups subscribers into lists and lets you choose which lists a campaign targets. With double opt-in, ordinary campaigns for that list only include confirmed subscriptions. A draft can be previewed before sending.",
          "why": "Someone who booked a place may have no interest in future events. A separate subscription list makes that distinction visible when you review the audience for a draft.",
          "help": [
            "Prepare a monthly workshop digest for readers who asked for updates, leaving the event roster out of the import.",
            "Keep organizer bulletins on a separate list and check the selected audience before scheduling a message."
          ],
          "fit": "Best for a team that already runs services. The free AGPLv3 application needs PostgreSQL and a host for the binary or Docker stack. Real delivery needs a configured backend such as SMTP, which may cost extra. For a one-off reminder the setup may be excessive.",
          "try": "In 20 minutes on a test instance, create two empty lists called Future workshops and Organizers. Set the first to double opt-in. Draft a newsletter targeting only Future workshops, open its preview and check the audience again. Leave it as a draft without importing addresses or sending anything.",
          "maintenance": "Default branch commit 1c53af73 on 2026-12-18 (UTC) made list subscriptions available on the subscriber object during campaign delivery."
        },
        "zh": {
          "category": "邮件订阅管理 · 需要自建服务经验",
          "tagline": "把后续工作坊的消息订阅名单与本次活动报名表分开管理。",
          "use": "listmonk 将订阅者分到不同名单，可为每次邮件活动选择目标名单。名单启用双重确认后，面向这份名单的常规邮件只发给已确认订阅的人。发送前可以预览草稿。",
          "why": "报名参加一次活动的人未必想继续收消息。单独维护订阅名单，在审核草稿收件范围时就能看清这一区别。",
          "help": [
            "为主动订阅的读者准备工作坊月报，保留活动报名表，不把它导入订阅系统。",
            "为组织者简报单建名单，在安排发送时间之前核对所选收件范围。"
          ],
          "fit": "适合已有服务运维经验的团队。采用 AGPLv3 许可的免费应用需要 PostgreSQL 和能运行二进制程序或 Docker 服务的主机。实际投递还需配置 SMTP 等发送服务，可能另收费。只发一次提醒时，搭建成本可能过高。",
          "try": "用 20 分钟在测试实例新建“后续工作坊”和“组织者”两份空名单。给前者启用双重确认。起草一份只面向“后续工作坊”的简报，预览正文并再次核对收件范围。保留草稿，不导入地址，也不发送。",
          "maintenance": "2026-12-18（UTC）的默认分支提交 1c53af73 让邮件投递过程中的订阅者对象包含所属名单的订阅信息。"
        }
      },
      {
        "name": "Jitsi Meet",
        "repo": "jitsi/jitsi-meet",
        "stars": 30459,
        "approx": false,
        "evidence": "https://github.com/jitsi/jitsi-meet/commit/5e2d80459c1afde227b2bb80845f8a09a86bd993",
        "en": {
          "category": "Video workshops · beginner",
          "tagline": "Rehearse a screen share and the handoff to audience questions in a browser.",
          "use": "Jitsi Meet offers browser meetings and mobile apps. Presenters can share content, participants can raise a hand, and the group can use chat or polls to collect questions and responses.",
          "why": "The audience view is worth checking before a demonstration. Slides that look clear on a laptop can be hard to read on a phone, especially when a large application window is shared.",
          "help": [
            "Check a sample slide on a second device and enlarge the text if the labels are hard to read.",
            "Have a second participant raise a hand during the demo and check where the presenter sees the signal."
          ],
          "fit": "Good for live sessions with a reliable connection. The free meet.jit.si service requires the meeting creator to sign in. The Apache-2.0 project also supports self-hosting with Debian packages or Docker, which needs server capacity and bandwidth. A live demo is a poor fit for intermittent access.",
          "try": "In 15 minutes, open a test meeting on a computer and join from a second device with its microphone and speaker muted. Share a slide containing only sample text. Check the smallest line on the second screen, raise a hand there, then stop sharing and verify the slide disappears.",
          "maintenance": "Default branch commit 5e2d8045 on 2026-12-22 (UTC) fixed a delay-related bug that could restart a stopped shared video."
        },
        "zh": {
          "category": "视频工作坊 · 新手可用",
          "tagline": "在浏览器里彩排屏幕共享，以及从演示切换到观众提问的过程。",
          "use": "Jitsi Meet 提供浏览器会议和移动应用。主讲人能共享内容，参与者可以举手，大家还能通过聊天或投票收集问题和反馈。",
          "why": "演示前值得从观众端看一遍。笔记本上清楚的幻灯片到了手机上可能很难读，尤其是共享大型应用窗口时。",
          "help": [
            "在第二台设备上查看样例幻灯片，如果图表标签难以辨认，就放大文字。",
            "演示时请第二位参与者举手，检查主讲人能在哪里看到提示。"
          ],
          "fit": "适合网络稳定的直播活动。免费公共服务 meet.jit.si 要求会议创建者登录。采用 Apache-2.0 许可的项目也能用 Debian 软件包或 Docker 自建，需要服务器资源和带宽。连接时断时续时不适合依靠实时演示。",
          "try": "用 15 分钟在电脑上开一场测试会议，第二台设备关闭麦克风和扬声器后加入。共享一页只含示例文字的幻灯片，在第二块屏幕上检查最小的一行字并举手。最后停止共享，确认观众端已看不到幻灯片。",
          "maintenance": "2026-12-22（UTC）的默认分支提交 5e2d8045 修复了延迟返回的消息可能让已停止的共享视频重新播放的问题。"
        }
      }
    ]
  },
  {
    "date": "2026-12-23",
    "checkedAt": "2026-12-23 08:59",
    "pick": {
      "en": "How many bikes will people rent at 8 a.m.? In UCI’s Bike Sharing hour.csv, casual plus registered already equals the answer, cnt. Leave both counts out. Use only hr, weekday, workingday and mnth as inputs. Sort by dteday and hr, train through September 2012, validate in October and save November and December for one final test. Start with AutoGluon to compare models. Try XGBoost for early stopping, LightGBM for tree size or CatBoost for category labels. Use SHAP to inspect a particular forecast.",
      "zh": "早上八点会有多少人次租车？在 UCI 共享单车数据集的 hour.csv 中，临时用户租借量 casual 加上注册用户租借量 registered 就是答案 cnt。排除这两列，只用小时 hr、星期 weekday、是否工作日 workingday 和月份 mnth 作为输入。按日期 dteday 和小时 hr 排序，用截至 2012 年 9 月的数据训练，10 月验证，11 月和 12 月留到最后测试一次。先用 AutoGluon 比较模型，再按需要用 XGBoost 练习提前停止训练，用 LightGBM 调整树的大小，用 CatBoost 处理类别，或用 SHAP 查看某一次预测的依据。"
    },
    "note": {
      "en": "Dataset for the exercise: H. Fanaee-T, Bike Sharing (2013), UCI Machine Learning Repository, CC BY 4.0, https://doi.org/10.24432/C5W894. GitHub API star counts are exact for the five repositories at 08:59 Shanghai time on December 23. All five were unarchived and new to this archive. CatBoost is the only exception to the 10,000-star guideline because it lets learners compare categorical and numeric inputs directly. We lack December 22 counts for these projects, so daily gains cannot be calculated. We checked official documentation, code, licenses and commits. Exercises assume installed packages and prepared data. We did not run benchmarks or train models.",
      "zh": "练习数据来源为 H. Fanaee-T 于 2013 年发布在 UCI 机器学习数据仓库的 Bike Sharing 数据集，采用 CC BY 4.0 许可，https://doi.org/10.24432/C5W894 。星标数为 12 月 23 日北京时间 08:59 核查时 GitHub API 返回的五个仓库的精确值。五个项目均未归档，且都是本日报首次推荐。只有 CatBoost 不到一万星，因它方便学习者直接比较类别输入与数值输入而破例入选。缺少这五个项目 12 月 22 日的快照，无法计算日增量。已核对官方文档、代码、许可和提交记录。练习时长从安装和数据准备完成后算起。本次未实测性能或训练模型。"
    },
    "projects": [
      {
        "name": "AutoGluon",
        "repo": "autogluon/autogluon",
        "stars": 10875,
        "approx": false,
        "evidence": "https://github.com/autogluon/autogluon/commit/077daa65e5da73b69166ce459c5be3da8d7f0355",
        "en": {
          "category": "Automated model comparison · basic Python and tables",
          "tagline": "Give several models the same rental records and compare their errors alongside prediction time.",
          "use": "TabularPredictor takes a table and the name of its target column. Its leaderboard reports validation scores, training time and prediction time. The default scoring format flips the sign of mean absolute error (MAE) so a larger score ranks higher.",
          "why": "MAE tells you how far a forecast misses by on average, in rentals per hour. In the default ranking, a hypothetical score of −12 beats −18. The corresponding errors are 12 and 18 rentals.",
          "help": [
            "Compare two candidates with similar validation errors and see which takes less time to predict the same batch.",
            "Check whether the best model improves on a simple forecast using the training average for each hour and workday flag."
          ],
          "fit": "Good for a first comparison on Windows, macOS or Linux. The Apache-2.0 Python package is free to run locally. Multiple models need RAM and disk space for saved files. A very short budget can leave few candidates to compare.",
          "try": "In 25 minutes, set label='cnt', problem_type='regression' and eval_metric='mean_absolute_error'. Fit the training table with presets='medium_quality', tuning_data set to October and time_limit=120 seconds. Call leaderboard() and compare score_val with pred_time_val. Keep the last two months out of this ranking.",
          "maintenance": "Default branch commit 077daa65 on 2026-12-22 (UTC) fixed repeated identical shuffles when estimating time series feature importance."
        },
        "zh": {
          "category": "自动比较模型 · 需要基础 Python 和表格知识",
          "tagline": "把相同的租车记录交给多个模型，同时比较误差和预测耗时。",
          "use": "TabularPredictor 接收表格和目标列名，排行榜会列出验证得分、训练时间和预测时间。默认评分格式会把平均绝对误差（MAE）取负，让分数越高的模型排在越前面。",
          "why": "MAE 表示每小时租借量的预测平均偏差多少人次。假设默认排行榜显示 −12 和 −18，前者更好，对应的误差分别是 12 和 18 人次。",
          "help": [
            "两个模型的验证误差接近时，比较它们对同一批数据做预测的耗时。",
            "先用训练数据按小时和是否工作日分组求平均，再检查排名第一的模型能否超过这个简单预测方法。"
          ],
          "fit": "适合在 Windows、macOS 或 Linux 上初次比较模型的人。采用 Apache-2.0 许可的 Python 包可在本地免费运行。保存多个模型需要内存和磁盘空间，时间预算过短可能只来得及训练少数模型。",
          "try": "用 25 分钟设置 label='cnt'、problem_type='regression' 和 eval_metric='mean_absolute_error'。训练时指定 presets='medium_quality'，将 10 月数据传给 tuning_data，设置 time_limit=120，单位为秒。调用 leaderboard()，对照 score_val 和 pred_time_val。最后两个月的数据留到最终测试。",
          "maintenance": "2026-12-22（UTC）的默认分支提交 077daa65 修复了估算时间序列特征重要性时多次打乱数据却得到相同顺序的问题。"
        }
      },
      {
        "name": "XGBoost",
        "repo": "dmlc/xgboost",
        "stars": 29141,
        "approx": false,
        "evidence": "https://github.com/dmlc/xgboost/commit/f8af6f745a7a18201aaf0f93c03ca7cb72f4a7a5",
        "en": {
          "category": "Boosted trees · familiar with Python model training",
          "tagline": "Watch the validation error to decide when to stop adding trees.",
          "use": "XGBRegressor builds trees in sequence. Set early_stopping_rounds on the estimator and pass a separate evaluation set to fit. With early stopping, the scikit-learn interface uses best_iteration for prediction.",
          "why": "You can distinguish the last round trained from the round that gave the best validation score. The extra rounds allow time for a possible improvement.",
          "help": [
            "Identify when training error keeps falling while October error begins to rise.",
            "Check whether a larger round limit helps when training reaches the current limit before early stopping can trigger."
          ],
          "fit": "Useful for Python users who can keep validation and test rows separate. The Apache-2.0 library has no local license fee. CPU training with the histogram method is enough for this small table. Without a separate validation period, the stopping point says little about future performance.",
          "try": "In 20 minutes, set tree_method='hist', n_estimators=300, eval_metric='mae' and early_stopping_rounds=15. Pass training and October pairs to eval_set in that order. Inspect evals_result() and compare the length of the October curve with best_iteration + 1, since round indices start at zero.",
          "maintenance": "Default branch commit f8af6f74 on 2026-12-22 (UTC) suppressed warnings from the sphinx-llm documentation tool."
        },
        "zh": {
          "category": "梯度提升树 · 需要了解 Python 模型训练",
          "tagline": "观察验证误差，决定什么时候停止添加新树。",
          "use": "XGBRegressor 依次训练多棵树。在模型上设置 early_stopping_rounds，再给 fit 传入独立的评估数据。启用提前停止后，scikit-learn 接口会在预测时使用 best_iteration 指定的最佳轮次。",
          "why": "实际训练结束的轮次可能晚于验证得分最好的轮次。多训练几轮，是为了给模型继续改善的机会。",
          "help": [
            "查看训练误差仍在下降时，10 月的验证误差从哪一轮开始上升。",
            "如果训练触及轮数上限时还没触发提前停止，可以检查调高上限是否有帮助。"
          ],
          "fit": "适合能把验证数据和测试数据分开的 Python 用户。采用 Apache-2.0 许可，本地使用无需许可费。这张小表用 CPU 和直方图算法即可训练。缺少独立验证时段时，停止轮次很难说明未来表现。",
          "try": "用 20 分钟设置 tree_method='hist'、n_estimators=300、eval_metric='mae' 和 early_stopping_rounds=15。把训练集和 10 月验证集各自的输入与目标值配对，按这个顺序传入 eval_set。查看 evals_result()，将 10 月误差曲线的长度与 best_iteration + 1 比较，因为轮次编号从零开始。",
          "maintenance": "2026-12-22（UTC）的默认分支提交 f8af6f74 消除了文档工具 sphinx-llm 产生的警告。"
        }
      },
      {
        "name": "LightGBM",
        "repo": "lightgbm-org/LightGBM",
        "stars": 19114,
        "approx": false,
        "evidence": "https://github.com/lightgbm-org/LightGBM/commit/cb69ca3e41bd68336eac76bc87e9a854455db515",
        "en": {
          "category": "Tree complexity · basic Python regression",
          "tagline": "Change how finely a tree can divide hours into groups with different rental demand.",
          "use": "LightGBM grows a tree by splitting the leaf with the greatest gain. In LGBMRegressor, num_leaves caps the leaves in each tree and min_child_samples sets the minimum sample count for a leaf.",
          "why": "A small group of unusual hours may fit the training data closely and generalize poorly. Comparing two leaf limits on the same month makes that trade-off visible.",
          "help": [
            "Check whether extra leaves reduce error during weekday commuting hours but increase it on weekends.",
            "Raise the minimum leaf size in a separate trial to see how predictions change for rarely observed hour and month combinations."
          ],
          "fit": "Good for controlled experiments with Python on a local CPU. The MIT-licensed package is free and needs memory for the dataset and histograms. Larger trees can overfit, and the leaf limit alone cannot tell you how deep a branch will grow.",
          "try": "In 20 minutes, fit two LGBMRegressor models with 100 trees each and num_leaves set to 7 and 31. Keep the other settings fixed. Compare training and October MAE for both. If only training improves, record that result before trying a new setting.",
          "maintenance": "Default branch commit cb69ca3e on 2026-12-21 (UTC) added PyArrow and Polars support to the Python Dataset.add_features_from() method."
        },
        "zh": {
          "category": "决策树复杂度 · 需要基础 Python 回归知识",
          "tagline": "调整一棵树能把不同租借需求的时段分得多细。",
          "use": "LightGBM 优先分裂能带来最大增益的叶子。在 LGBMRegressor 中，num_leaves 限制每棵树的叶子数，min_child_samples 设定每个叶子的最少样本数。",
          "why": "少数特殊时段可能在训练数据上拟合得很准，换到新月份就不再准确。在同一个验证月份比较两种叶子数上限，可以看清这一取舍。",
          "help": [
            "检查增加叶子后，工作日通勤时段的误差是否变小，周末误差是否反而增大。",
            "单独做一次提高每个叶子最少样本数的实验，观察少见的小时与月份组合的预测变化。"
          ],
          "fit": "适合用 Python 在本地 CPU 上做对照实验。软件包采用 MIT 许可，可免费使用，数据集和直方图需要内存。树过大可能过拟合，单看叶子数上限也无法确定某条分支会长多深。",
          "try": "用 20 分钟训练两个 LGBMRegressor 模型，各用 100 棵树，num_leaves 分别设为 7 和 31。保持其余设置相同，对比两个模型在训练集和 10 月验证集上的 MAE。如果只有训练误差下降，先记下结果，再试其他设置。",
          "maintenance": "2026-12-21（UTC）的默认分支提交 cb69ca3e 让 Python 的 Dataset.add_features_from() 方法支持 PyArrow 和 Polars 数据。"
        }
      },
      {
        "name": "CatBoost",
        "repo": "catboost/catboost",
        "stars": 9261,
        "approx": false,
        "evidence": "https://github.com/catboost/catboost/commit/42bebbefdc5995e96f27095367d15ff18b87fb40",
        "en": {
          "category": "Categorical features · comfortable with DataFrames",
          "tagline": "Compare treating a weekday as a category with treating it as a number.",
          "use": "CatBoostRegressor accepts a mix of numerical and categorical columns. Pass the categorical column indices through cat_features. CatBoost handles their encoding during training, so you can keep the original category labels in the input table.",
          "why": "The weekday codes are labels. A split on a numeric threshold can only separate consecutive codes in one step. Declaring categories gives the model other ways to group days. This experiment is why we included a project below 10,000 stars.",
          "help": [
            "Check whether a categorical weekday improves the forecast for Saturday mornings.",
            "On a station-level dataset, use station names as categories without giving them an arbitrary numerical order."
          ],
          "fit": "Good for mixed tables in Python. The Apache-2.0 library is free to run on a CPU. High-cardinality fields can require more memory. With only a few categories, the numeric version may work just as well, so measure both.",
          "try": "In 25 minutes, order the columns as hr, weekday, workingday, mnth. Fit a numeric baseline. In copies of both feature tables, convert weekday to strings, then fit again with cat_features=[1]. Keep the iteration count and random seed fixed. Compare October MAE and the errors at 8 a.m.",
          "maintenance": "Default branch commit 42bebbef on 2026-12-21 (UTC) added Pool.set_label to the Python interface."
        },
        "zh": {
          "category": "类别特征 · 需要熟悉数据表操作",
          "tagline": "把星期分别当作类别和数字，比较两种输入方式。",
          "use": "CatBoostRegressor 能同时接收数值列和类别列。通过 cat_features 指定类别列的位置，CatBoost 会在训练时处理编码，输入表里可以保留原始类别标签。",
          "why": "星期编号是标签。用单个数值阈值切分时，一次只能按编号顺序划开。声明为类别后，模型可以用其他方式给不同日期分组。正是为了演示这个区别，本期破例纳入这一未满一万星的项目。",
          "help": [
            "检查把星期作为类别后，周六上午的租借量预测是否更准。",
            "换用按站点记录的数据时，可以直接把站名当作类别，避免人为给站点排出数字顺序。"
          ],
          "fit": "适合用 Python 处理混合类型表格。采用 Apache-2.0 许可，可在 CPU 上免费运行。类别取值很多时可能需要更多内存。类别少时，直接用数字的表现也可能一样好，需要实际比较。",
          "try": "用 25 分钟按 hr、weekday、workingday、mnth 排列各列，先训练一个全数值模型。在训练和验证输入表的副本中都把 weekday 转为字符串，再用 cat_features=[1] 训练一次。保持迭代次数和随机种子相同，比较 10 月的整体 MAE 和早上八点的误差。",
          "maintenance": "2026-12-21（UTC）的默认分支提交 42bebbef 为 Python 接口增加了 Pool.set_label 方法。"
        }
      },
      {
        "name": "SHAP",
        "repo": "shap/shap",
        "stars": 25941,
        "approx": false,
        "evidence": "https://github.com/shap/shap/commit/f2ce12ae88a83ce8d90ee20082f0ec0e6ba3d603",
        "en": {
          "category": "Prediction explanations · a fitted tree model and Python",
          "tagline": "See how a model arrived at one unusually high or low forecast.",
          "use": "TreeExplainer computes feature contributions for supported tree models. A waterfall plot for one row starts at a reference value and shows how positive and negative contributions add up to the model output.",
          "why": "A forecast can be close to the observed count for surprising reasons. Looking at the contributions for one hour can reveal which inputs are worth checking in the source table.",
          "help": [
            "Compare two 8 a.m. forecasts and inspect how much the workday flag contributes in each case.",
            "For a large October error, inspect the strongest contribution and check that the corresponding calendar field was entered correctly."
          ],
          "fit": "Useful after fitting a compatible model in Python. SHAP uses the MIT license. This small example needs a CPU, a plotting library and a few rows. Explaining a large batch can consume more memory. A contribution describes the model and cannot establish a cause of demand.",
          "try": "In 15 minutes, take a fitted squared-error XGBoost regressor and select two October input rows. Run explainer = shap.TreeExplainer(model), then values = explainer(rows). Plot shap.plots.waterfall(values[0]). Check that the base value plus the contributions agrees with the first prediction within rounding, then inspect the second row.",
          "maintenance": "Default branch commit f2ce12ae on 2026-12-13 (UTC) aligned TreeExplainer background data with the input type expected by the model."
        },
        "zh": {
          "category": "预测解释 · 需要 Python 和已训练的树模型",
          "tagline": "查看模型怎样得出某一次异常偏高或偏低的预测。",
          "use": "TreeExplainer 能为支持的树模型计算各特征的贡献。单条记录的瀑布图从基准值开始，显示正负贡献如何相加得到模型输出。",
          "why": "即使预测接近实际租借量，模型依赖的因素也可能出乎意料。查看一个小时的贡献分布，可以判断哪些输入值得回到原始表格核对。",
          "help": [
            "对比两次早上八点的预测，查看是否工作日这个字段分别贡献了多少。",
            "找出 10 月误差较大的一个时段，查看贡献最大的特征，核对相应的日历字段有没有填错。"
          ],
          "fit": "适合已在 Python 中训练好兼容模型的人。SHAP 采用 MIT 许可，可免费使用。这个小练习只需 CPU、绘图库和少量记录，批量解释大量数据会占用更多内存。特征贡献描述的是模型行为，无法证明需求变化的原因。",
          "try": "用 15 分钟做一次核对。准备一个以平方误差为目标的 XGBoost 回归模型，从 10 月数据中选两行输入，记作 rows。运行 explainer = shap.TreeExplainer(model)，再运行 values = explainer(rows)。用 shap.plots.waterfall(values[0]) 绘图。允许少量舍入误差，核对基准值加各项贡献是否等于第一行预测，再看第二行。",
          "maintenance": "2026-12-13（UTC）的默认分支提交 f2ce12ae 让 TreeExplainer 的背景数据类型与模型预期的输入类型保持一致。"
        }
      }
    ]
  },
  {
    "date": "2026-12-27",
    "checkedAt": "2026-12-27 13:48",
    "pick": {
      "en": "Make a practice folder with Inbox and Archive inside. Put a few similarly named notes in each. Try Yazi to read a note before opening it, superfile to see both lists at once, ranger to bookmark a frequent destination or nnn to switch folders on a narrow screen. If you want to see where the space went, start with Broot. Each exercise works on its own.",
      "zh": "在练习目录里建两个文件夹 Inbox 和 Archive，各放几份名字相近的笔记。想先看内容可以用 Yazi，想并排看两份清单可以用 superfile，常去的目录可以用 ranger 保存为书签，窄屏下切换目录可以用 nnn。想查空间花在哪儿，先试 Broot。每个练习都可以单独做。"
    },
    "note": {
      "en": "Checked at 13:48 Shanghai time on December 27. GitHub’s public pages showed rounded counts for these five repositories. The nnn page was indexed a day earlier. The December 26 readings were more precise, so we cannot calculate exact daily changes. All five exceed 10,000 stars and are new to this archive. We checked official guides, key bindings and commits. Exercises assume default settings and installed tools. We did not run the programs.",
      "zh": "12 月 27 日北京时间 13:48 核查。五个仓库的星标数均为 GitHub 公开页面显示的约数，其中 nnn 页面为前一天抓取。12 月 26 日的读数精度更高，无法据此计算准确日增量。五个项目均超过一万星，都是本日报首次推荐。已核对官方说明、键位和提交记录。练习从安装完成后算起，使用默认设置。本次未运行这些软件。"
    },
    "projects": [
      {
        "name": "Yazi",
        "repo": "sxyazi/yazi",
        "stars": 44300,
        "approx": true,
        "evidence": "https://github.com/sxyazi/yazi/commit/1c46bfbb6a39db1364c96661c47e79a1b739abf0",
        "en": {
          "category": "File previews · basic terminal navigation",
          "tagline": "Read the section that distinguishes two drafts while keeping the file list visible.",
          "use": "Filter names in the current folder with f. Highlight a text file and scroll its preview with uppercase J and K.",
          "why": "When drafts share the same introduction, a paragraph near the end may be the quickest clue to the version you want.",
          "help": [
            "Find the meeting notes that contain the revised deadline.",
            "Check the column headings in two text exports before importing one."
          ],
          "fit": "Free under MIT for Windows, macOS and Linux. A terminal is enough for plain text. Image support varies by terminal and some formats need extra tools. Use a dedicated viewer for page layout.",
          "try": "In 15 minutes, put a different closing line in two long notes. Filter for part of their names, move between them and use J to find each ending. Use K to return to the heading.",
          "maintenance": "Commit 1c46bfbb on December 24 added the ya url command and configurable output formats."
        },
        "zh": {
          "category": "文件预览 · 会用终端浏览目录",
          "tagline": "保留文件列表，直接预览能区分两份草稿的段落。",
          "use": "按 f 筛选当前目录的文件名。定位到文本文件后，按大写 J 和 K 上下滚动预览。",
          "why": "草稿开头一样时，末尾一段常常更能说明哪份是需要的版本。",
          "help": [
            "找出写有新截止日期的会议笔记。",
            "导入前先核对两个文本导出文件的列名。"
          ],
          "fit": "采用 MIT 许可，可在 Windows、macOS 和 Linux 免费使用。纯文本只需终端，图片支持取决于终端，部分格式需要额外工具。核对页面排版更适合用专用阅读器。",
          "try": "用 15 分钟给两份长笔记写上不同的末行。按文件名片段筛选，在两份笔记之间切换，按 J 找到各自的结尾，再按 K 回到标题。",
          "maintenance": "12 月 24 日的提交 1c46bfbb 增加了 ya url 命令和可配置的输出格式。"
        }
      },
      {
        "name": "superfile",
        "repo": "yorukot/superfile",
        "stars": 24300,
        "approx": true,
        "evidence": "https://github.com/yorukot/superfile/commit/8c80d8a85f8954701991de84d733358edc6c5c2d",
        "en": {
          "category": "Side-by-side folders · beginner",
          "tagline": "Keep two directories visible while checking an archive.",
          "use": "Uppercase N opens another file panel at the current path. Tab switches focus and w closes the focused panel.",
          "why": "Seeing both paths and filenames together helps you spot missing items before copying anything.",
          "help": [
            "Compare delivery filenames against an archive.",
            "Check whether every photo folder has a matching folder of captions."
          ],
          "fit": "Free under MIT on Windows, macOS and Linux. Use a wide terminal. Matching filenames alone cannot establish identical contents.",
          "try": "In 15 minutes, press N in the practice folder. Enter Inbox in one panel and Archive in the other. Use Tab to compare three names, note any gaps and close one panel with w.",
          "maintenance": "Commit 8c80d8a8 on December 22 added on-demand folder size calculations in the file panel."
        },
        "zh": {
          "category": "并排浏览 · 新手可用",
          "tagline": "核对归档时同时查看两个目录。",
          "use": "按大写 N 在当前路径新开文件面板，按 Tab 切换焦点，按 w 关闭当前面板。",
          "why": "同时看到两边的路径和文件名，复制之前就能发现可能缺少的文件。",
          "help": [
            "对照交付清单和存档中的文件名。",
            "检查每个照片目录是否都有同名的说明文字目录。"
          ],
          "fit": "采用 MIT 许可，可在 Windows、macOS 和 Linux 免费使用。适合宽屏终端。仅凭同名无法确认内容相同。",
          "try": "用 15 分钟在练习目录按 N。两个面板分别进入 Inbox 和 Archive。用 Tab 切换并核对三个文件名，记下缺项后按 w 关闭一个面板。",
          "maintenance": "12 月 22 日的提交 8c80d8a8 让文件面板可以按需计算目录大小。"
        }
      },
      {
        "name": "ranger",
        "repo": "ranger/ranger",
        "stars": 17500,
        "approx": true,
        "evidence": "https://github.com/ranger/ranger/commit/4bd20bb023bcbaddb03a5bf6680817fc8a68d9e8",
        "en": {
          "category": "Directory bookmarks · keyboard users",
          "tagline": "Jump back to a deeply nested folder with two keystrokes.",
          "use": "Press m followed by a letter to bookmark the current directory. An apostrophe followed by that letter returns to it. The default configuration saves bookmarks immediately.",
          "why": "A short key is useful when the same destination appears in several tasks throughout the week.",
          "help": [
            "Jump back to the current semester’s notes after reading an older syllabus.",
            "Return to the export directory after inspecting source images."
          ],
          "fit": "Free under GPLv3. A Unix terminal with Python and curses is a good fit. Rich previews may require helpers. Bookmarks need updating when a directory moves.",
          "try": "In 15 minutes, check the bookmark list with m. Pick an unused letter such as a. In Archive press ma, visit Inbox, then press 'a to return. Remove the practice bookmark with uma.",
          "maintenance": "The November 26 merge 4bd20bb0 added an EditorConfig file for contributors."
        },
        "zh": {
          "category": "目录书签 · 适合键盘操作",
          "tagline": "用两个按键回到多层目录中的常用位置。",
          "use": "在当前目录按 m 再按一个字母保存书签。按英文单引号再按该字母就能返回。默认配置会立即保存书签。",
          "why": "一周内不同任务反复用到同一个目录时，可以省去逐层查找的步骤。",
          "help": [
            "看完旧课程大纲后跳回本学期的笔记目录。",
            "查看原始图片后返回导出目录。"
          ],
          "fit": "采用 GPLv3 许可，可免费使用。适合有 Python 和 curses 的 Unix 终端。复杂预览可能需要辅助工具，目录移动后要更新书签。",
          "try": "用 15 分钟按 m 查看书签，选一个空闲字母，例如 a。在 Archive 按 ma，去 Inbox 后按 'a 返回。最后用 uma 移除练习书签。",
          "maintenance": "11 月 26 日合并的提交 4bd20bb0 增加了供贡献者使用的 EditorConfig 文件。"
        }
      },
      {
        "name": "nnn",
        "repo": "jarun/nnn",
        "stars": 22200,
        "approx": true,
        "evidence": "https://github.com/jarun/nnn/commit/7efba9c2114b79bc4d977f1bd339a0727160a3b6",
        "en": {
          "category": "Directory switching · basic terminal skills",
          "tagline": "Switch between folders while giving the active list the full terminal width.",
          "use": "Number keys 1 through 8 select contexts. A new context starts with the previous one’s state. Its directory can then change independently.",
          "why": "A single list leaves room for long names on small screens. The context indicator helps you check which location you are viewing.",
          "help": [
            "Keep incoming files in one context and finished exports in another.",
            "Use a third context for reference material while working over a remote shell."
          ],
          "fit": "Free under BSD-2-Clause on Linux, macOS, WSL and Termux. A text terminal suffices. Comparing two lists simultaneously is awkward in this layout.",
          "try": "In 15 minutes, open Inbox in context 1. Press 2 and navigate to Archive. Alternate between 1 and 2, checking the active number and path each time. Try a third location with 3.",
          "maintenance": "Merge 7efba9c addressed waiting for Enter on big-endian systems."
        },
        "zh": {
          "category": "目录切换 · 需要基础终端操作",
          "tagline": "来回切换文件夹，让当前清单占满终端宽度。",
          "use": "数字键 1 到 8 可切换工作区。新工作区会复制前一个工作区的状态，之后可以独立切换目录。",
          "why": "小屏幕只显示一份清单，能给长文件名留出更多空间。工作区编号能帮助确认当前位置。",
          "help": [
            "一个工作区查看新文件，另一个查看已完成的导出文件。",
            "通过远程终端工作时，在第三个工作区保留参考资料。"
          ],
          "fit": "采用 BSD-2-Clause 许可，在 Linux、macOS、WSL 和 Termux 上可免费使用，只需文本终端。需要同时对比两份清单时不太方便。",
          "try": "用 15 分钟在工作区 1 打开 Inbox。按 2 后进入 Archive，轮流按 1 和 2，每次核对当前编号和路径。再按 3 尝试第三个位置。",
          "maintenance": "合并提交 7efba9c 修正了大端序系统中等待回车键的处理。"
        }
      },
      {
        "name": "Broot",
        "repo": "Canop/broot",
        "stars": 13300,
        "approx": true,
        "evidence": "https://github.com/Canop/broot/commit/fa597e3ed62eca965e573c7db3bbb989b4947e7d",
        "en": {
          "category": "Disk usage · basic command line",
          "tagline": "Follow the largest branches of a folder tree to find what occupies space.",
          "use": "The -w option emphasizes large files and directories. Broot computes sizes in the background while you navigate the tree.",
          "why": "A folder containing many small exports can outweigh a single large file. Looking at folder totals helps decide where to investigate first.",
          "help": [
            "Find the largest month in a photo archive.",
            "Check whether intermediate renders take more space than the final video."
          ],
          "fit": "Free under MIT on Linux, macOS and Windows. Scanning a large tree takes disk reads and time. Wait for totals to settle. Size cannot tell you whether a file is disposable.",
          "try": "In 20 minutes, add a sample image to Archive and a few text notes to Inbox. Run broot -w in the parent folder. Let the totals settle, open the larger branch and identify the file contributing most of its size.",
          "maintenance": "Commit fa597e3e fixed broken links in the README and project website."
        },
        "zh": {
          "category": "磁盘占用 · 会用基本命令行",
          "tagline": "沿着目录树中占用较大的分支找到占空间的文件。",
          "use": "使用 -w 选项突出显示大文件和大目录。浏览目录树时，Broot 会在后台计算大小。",
          "why": "许多小导出文件加起来可能比单个大文件更占空间。比较目录总量可以确定从哪儿开始检查。",
          "help": [
            "找出照片存档里占用空间最多的月份。",
            "比较中间渲染文件与成片的空间占用。"
          ],
          "fit": "采用 MIT 许可，可在 Linux、macOS 和 Windows 免费使用。扫描大型目录需要时间和磁盘读取，需等待总量稳定。文件大小无法说明它是否可以删除。",
          "try": "用 20 分钟在 Archive 放一张示例图片，在 Inbox 放几份文本笔记。进入共同的上级目录运行 broot -w。等总量稳定后打开较大的分支，找出占用最多的文件。",
          "maintenance": "提交 fa597e3e 修复了 README 和项目网站中的失效链接。"
        }
      }
    ]
  },
  {
    "date": "2026-12-28",
    "checkedAt": "2026-12-28 14:35",
    "pick": {
      "en": "Design a toolbar for a reading list. Try Lucide for matching line weights, Tabler for a bookmark that changes when saved, or Heroicons for a tiny search button. Font Awesome Free is useful when a download symbol also appears in a document. Use Simple Icons when the destination is a specific brand. Keep the action label visible in each sketch.",
      "zh": "给阅读清单设计一排工具按钮。想统一线条粗细可以试 Lucide，想用书签形状区分收藏状态可以试 Tabler，小尺寸搜索按钮可选 Heroicons。下载符号还要放进文档时，可以看看 Font Awesome Free。链接指向特定品牌时，再查 Simple Icons。每张草图都保留操作文字。"
    },
    "note": {
      "en": "Exact GitHub API readings for these five repositories were collected from 14:34 to 14:35 Shanghai time on December 28. All five were unarchived, above 10,000 stars and new to this archive. We have no December 27 readings for them, so daily gains cannot be calculated. We checked official files, licenses and default branch commits. The dates for Heroicons and Font Awesome are older. These exercises use static artwork and do not assume frequent releases. We did not run the libraries.",
      "zh": "12 月 28 日北京时间 14:34 至 14:35 从 GitHub API 取得这五个仓库的精确星标数。五个项目均未归档、超过一万星，且是首次推荐。缺少这些项目 12 月 27 日的读数，无法计算日增量。已核对官方文件、许可和默认分支提交。Heroicons 和 Font Awesome 的提交时间较早，练习使用静态图标，不依赖频繁更新。本次未运行这些库。"
    },
    "projects": [
      {
        "name": "Lucide",
        "repo": "lucide-icons/lucide",
        "stars": 26810,
        "approx": false,
        "evidence": "https://github.com/lucide-icons/lucide/commit/d12716834ef2abe45c351e72f023ab69b6738fe2",
        "en": {
          "category": "Line icons · basic SVG editing",
          "tagline": "Give a row of actions a consistent stroke weight.",
          "use": "The search SVG uses a 24-unit grid, a stroke width of 2 and currentColor. Inline SVG can inherit the surrounding text color. You can adjust the stroke width separately.",
          "why": "Changing one attribute lets you compare line weights while keeping the size and label fixed.",
          "help": [
            "Match a search icon to a light typeface.",
            "Check whether a filter symbol stays distinct on a dark toolbar."
          ],
          "fit": "Free SVGs work in browsers and vector editors. Keep the ISC notice and the MIT terms for listed Feather derivatives. Thin lines can disappear at small sizes. Plain SVG needs no framework.",
          "try": "In 15 minutes, place two copies of Search beside identical labels. Set the stroke widths to 1.5 and 2. Compare them at 24 and 16 pixels on both backgrounds.",
          "maintenance": "On 2026-12-24 (UTC), commit d1271683 added direct links to the icon drawer and fixed a demo link."
        },
        "zh": {
          "category": "线条图标 · 需要基础 SVG 编辑能力",
          "tagline": "统一一排操作按钮的线条粗细。",
          "use": "搜索图标采用 24 单位网格，描边宽度为 2，颜色使用 currentColor。内联 SVG 可以继承周围的文字颜色，也可以单独调节描边宽度。",
          "why": "只改一个属性，就能在尺寸和文字相同的情况下比较线条粗细。",
          "help": [
            "给细字重的标题搭配搜索图标。",
            "检查深色工具栏上的筛选符号能否看清。"
          ],
          "fit": "免费 SVG 可在浏览器和矢量编辑器中使用，无需框架。保留 ISC 声明，列出的 Feather 衍生图标还涉及 MIT 条款。小尺寸下细线可能看不清。",
          "try": "用 15 分钟在两份相同的文字旁放置搜索图标，描边宽度分别设为 1.5 和 2。在深浅背景上分别以 24 和 16 像素查看。",
          "maintenance": "2026-12-24（UTC）的提交 d1271683 为图标详情面板增加了直达链接，并修复了演示链接。"
        }
      },
      {
        "name": "Tabler Icons",
        "repo": "tabler/tabler-icons",
        "stars": 23141,
        "approx": false,
        "evidence": "https://github.com/tabler/tabler-icons/commit/169bd1f5f60ebfd2db9c9f74b8eb0f10fd860621",
        "en": {
          "category": "State indicators · beginner",
          "tagline": "Show whether a reader has saved an article.",
          "use": "The outline and filled folders both contain bookmark.svg on a 24-unit grid. Switching the asset changes the interior while keeping the same space in the layout.",
          "why": "A change in shape gives readers another cue when both states use the same color.",
          "help": [
            "Pair the outline bookmark with Save and the filled one with Saved.",
            "Check whether saved entries remain recognizable in a grayscale printout."
          ],
          "fit": "Free under MIT. A browser or SVG editor is enough. The filled set has fewer designs, so verify both files exist before planning a toggle.",
          "try": "In 15 minutes, duplicate an article row and swap the bookmark variant and label. Use one color. Check that the text stays aligned and ask which row looks saved.",
          "maintenance": "On 2026-12-24 (UTC), commit 169bd1f5 merged a release update."
        },
        "zh": {
          "category": "状态图标 · 新手可用",
          "tagline": "让读者看出文章是否已经收藏。",
          "use": "线框和实心目录中都有基于 24 单位网格的 bookmark.svg。切换文件可以改变图标内部的填充，同时保持布局占位一致。",
          "why": "即使两个状态用同一种颜色，形状变化也能提供额外提示。",
          "help": [
            "用空心书签搭配“收藏”，实心书签搭配“已收藏”。",
            "检查灰度打印后还能否辨认已收藏条目。"
          ],
          "fit": "采用 MIT 许可，免费使用，浏览器或 SVG 编辑器即可。实心款的种类较少，设计切换按钮前先确认两种文件都存在。",
          "try": "用 15 分钟复制一行文章，换上另一款书签和对应文字。统一颜色，检查文字是否对齐，再判断哪行看起来已收藏。",
          "maintenance": "2026-12-24（UTC）的提交 169bd1f5 合并了一次版本发布更新。"
        }
      },
      {
        "name": "Heroicons",
        "repo": "tailwindlabs/heroicons",
        "stars": 23979,
        "approx": false,
        "evidence": "https://github.com/tailwindlabs/heroicons/commit/616b7a4dbbf3d011760af8066262cd5c6b3868f3",
        "en": {
          "category": "Small controls · beginner",
          "tagline": "Choose a magnifier drawn for a compact search field.",
          "use": "Heroicons provides solid icons on 16, 20 and 24 unit grids plus 24 unit outlines. You can copy SVGs or import components for React and Vue.",
          "why": "The smaller drawing gives you a way to check how much detail survives at the final display size.",
          "help": [
            "Place a magnifier inside a narrow mobile search field.",
            "Try a 20 pixel arrow beside a short pagination label."
          ],
          "fit": "Free under MIT. Use a browser and an SVG editor for the exercise. The 16 and 20 sets are solid, which limits choices for a strictly outline design.",
          "try": "In 15 minutes, display the 16 and 24 solid magnifiers at the same 16 pixel width. At normal zoom, compare the opening in the circle and the angle of the handle.",
          "maintenance": "On 2026-05-12 (UTC), commit 616b7a4d updated the repository’s OIDC configuration."
        },
        "zh": {
          "category": "小尺寸控件 · 新手可用",
          "tagline": "为紧凑的搜索框选择专门按小尺寸绘制的放大镜。",
          "use": "Heroicons 提供 16、20 和 24 单位网格的实心图标，以及 24 单位的线框图标。可复制 SVG，也可在 React 和 Vue 中导入组件。",
          "why": "用小尺寸专用图稿做对照，可以判断实际显示时还保留了多少细节。",
          "help": [
            "在手机窄搜索框内放一个放大镜。",
            "在简短的翻页文字旁试用 20 像素箭头。"
          ],
          "fit": "采用 MIT 许可，可免费使用，练习只需浏览器和 SVG 编辑器。16 和 20 系列为实心款，纯线框设计的选择有限。",
          "try": "用 15 分钟把 16 和 24 两款实心放大镜都显示为 16 像素宽。以正常缩放比例比较圆环内部的空隙和手柄角度。",
          "maintenance": "2026-05-12（UTC）的提交 616b7a4d 更新了仓库的 OIDC 配置。"
        }
      },
      {
        "name": "Font Awesome Free",
        "repo": "FortAwesome/Font-Awesome",
        "stars": 77104,
        "approx": false,
        "evidence": "https://github.com/FortAwesome/Font-Awesome/commit/14c65a3747d0f3b751f15831fc719236aea8729d",
        "en": {
          "category": "Web and document icons · beginner",
          "tagline": "Reuse a familiar download symbol in a web page and its companion guide.",
          "use": "The Free distribution includes individual SVGs and font files. The solid download SVG includes an attribution comment. Desktop fonts provide another option for applications that accept installed fonts.",
          "why": "Choosing the format early helps you keep the symbol and its credits with the document when sharing it.",
          "help": [
            "Place a download arrow beside the format and file size on a reading list.",
            "Use the same arrow in a PDF handout so readers can find the corresponding control."
          ],
          "fit": "The Free edition works in browsers and compatible desktop tools. SVG icons use CC BY 4.0, fonts use SIL OFL 1.1 and code uses MIT. Keep attribution. Pro assets require separate access.",
          "try": "In 20 minutes, place the Free download SVG beside a PDF label in a sample guide. Export one page and check the arrow at normal zoom. Include a source and license credit if export removes the original comment.",
          "maintenance": "On 2026-07-15 (UTC), commit 14c65a37 released version 7.3.1."
        },
        "zh": {
          "category": "网页与文档图标 · 新手可用",
          "tagline": "在网页和配套指南中复用同一款下载符号。",
          "use": "免费版包含独立 SVG 和字体文件。实心下载图标的 SVG 含署名注释，支持安装字体的应用也可选桌面字体。",
          "why": "提前选定格式，分享文档时更容易把符号和署名一起保留下来。",
          "help": [
            "在阅读清单的格式和文件大小旁放下载箭头。",
            "在 PDF 讲义里用同款箭头帮助读者找到对应按钮。"
          ],
          "fit": "免费版适用于浏览器和兼容的桌面工具。SVG 图标采用 CC BY 4.0，字体采用 SIL OFL 1.1，代码采用 MIT。需保留署名，Pro 素材需另行取得使用权限。",
          "try": "用 20 分钟在示例指南的 PDF 标签旁放置免费版下载图标。导出一页，以正常比例检查箭头。如果导出时原注释丢失，补上来源和许可说明。",
          "maintenance": "2026-07-15（UTC）的提交 14c65a37 发布了 7.3.1 版。"
        }
      },
      {
        "name": "Simple Icons",
        "repo": "simple-icons/simple-icons",
        "stars": 26428,
        "approx": false,
        "evidence": "https://github.com/simple-icons/simple-icons/commit/bdb4f106a53f2468024038146b41b590200caa87",
        "en": {
          "category": "Brand links · beginner",
          "tagline": "Identify the service a link opens with a recognizable brand mark.",
          "use": "The catalog provides brand SVGs. Its package also exposes metadata such as the title and hexadecimal color, which can help match an icon to a service name.",
          "why": "A brand mark can help readers distinguish a link to a project repository from a link to its manual. The adjacent text still needs to describe the destination.",
          "help": [
            "Label the source repository in a tutorial footer.",
            "Check a resource directory for a service that has changed its logo."
          ],
          "fit": "The catalog is free to browse and SVGs need only a browser. The repository’s CC0 dedication does not clear third-party rights. Check each brand’s rules. Generic actions such as saving need a different symbol.",
          "try": "In 15 minutes, look up a service used in a sample reading list. Compare the catalog entry with the brand’s official guidance. Sketch the link with its full text and check that it still makes sense with the icon hidden.",
          "maintenance": "On 2026-12-27 (UTC), commit bdb4f106 bumped the version to 16.42.0."
        },
        "zh": {
          "category": "品牌链接 · 新手可用",
          "tagline": "用熟悉的品牌标志提示链接会打开哪个服务。",
          "use": "目录提供品牌 SVG，软件包还包含名称、十六进制颜色值等信息，便于核对标志和服务名称。",
          "why": "品牌标志可以帮助读者区分项目仓库和使用手册的链接。旁边的文字仍要说明去向。",
          "help": [
            "在教程页脚标明源码仓库的入口。",
            "检查资源目录中的服务是否已经更换标志。"
          ],
          "fit": "目录可免费浏览，查看 SVG 只需浏览器。仓库的 CC0 声明不涵盖第三方权利，需核对各品牌规则。保存等通用操作则适合用其他符号。",
          "try": "用 15 分钟查找示例阅读清单中的一个服务，对照品牌官方指南核对目录条目。画出带完整文字的链接，隐藏图标后检查文字能否独立说明去向。",
          "maintenance": "2026-12-27（UTC）的提交 bdb4f106 将版本号更新至 16.42.0。"
        }
      }
    ]
  },
  {
    "date": "2026-12-29",
    "checkedAt": "2026-12-29 09:05",
    "pick": {
      "en": "Try finding 6 in [2, 4, 7, 9]. It is missing, yet it has a perfectly good insertion index of 2, counting from zero. Trace the search in Hello Algo, then compare two Python functions or try JavaScript’s findIndex. For a different kind of practice, use Rustlings to read compiler feedback or Learn Git Branching to see where a commit goes.",
      "zh": "试着在 [2, 4, 7, 9] 里找 6。它不在数组里，但按从零开始的下标计算，插入位置是 2。先跟着《Hello 算法》推演查找过程，再对照两个 Python 函数或试试 JavaScript 的 findIndex。想换种练习，可以用 Rustlings 解读编译器提示，或用 Learn Git Branching 看提交落在哪条分支上。"
    },
    "note": {
      "en": "GitHub API counts for these five repositories were checked at 09:05 Shanghai time on December 29. The figures are exact for that check. All five were unarchived, above 10,000 stars and new to this archive. We lack December 28 counts for them, so daily gains cannot be calculated. We reviewed official lessons, repository files and default branch commits. The JavaScript tutorial’s latest commit dates to July. Exercises assume any required tools are installed. We did not run the projects.",
      "zh": "12 月 29 日北京时间 09:05 核查，星标数是 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档、超过一万星，且都是首次推荐。缺少这五个项目 12 月 28 日的读数，无法计算日增量。已核对官方课程、仓库文件和默认分支提交。JavaScript 教程最近一次提交在 7 月。练习从所需工具安装完成后算起，本次未运行推荐项目。"
    },
    "projects": [
      {
        "name": "Hello Algo",
        "repo": "krahets/hello-algo",
        "stars": 133656,
        "approx": false,
        "evidence": "https://github.com/krahets/hello-algo/commit/9cad5e3eeb49aeaf53689736dcfe5295791cbb7e",
        "en": {
          "category": "Visual algorithms · beginner",
          "tagline": "Follow a binary search one comparison at a time.",
          "use": "The illustrated chapter shows how the middle value of a sorted array determines which half remains. Related chapters cover insertion points and boundaries.",
          "why": "Writing down the surviving interval makes it easier to spot a loop that keeps testing the same index.",
          "help": [
            "Trace a lookup for the first number in a sorted list.",
            "Explain why a missing value eventually leaves an empty search interval."
          ],
          "fit": "Free in a browser under CC BY-NC-SA 4.0. Paper is enough for tracing. This search assumes sorted input. Commercial reuse needs separate consideration.",
          "try": "In 15 minutes, draw four boxes for 2, 4, 7 and 9. Search for 6 with inclusive bounds and round the midpoint down. Cross out each discarded range. Repeat with 7 and mark where the two searches diverge.",
          "maintenance": "On 2026-12-28 (UTC), commit 9cad5e3e added local reading progress to the book navigation."
        },
        "zh": {
          "category": "算法图解 · 适合入门",
          "tagline": "逐次比较，跟着图解走完二分查找。",
          "use": "图解章节展示如何用有序数组的中间值判断保留哪一半。相邻章节还讲解插入点和边界查找。",
          "why": "把每轮剩余的区间写下来，更容易发现循环为什么反复检查同一个下标。",
          "help": [
            "推演查找有序列表第一个数的过程。",
            "解释目标缺失时，查找区间为什么最终会变空。"
          ],
          "fit": "浏览器可免费阅读，采用 CC BY-NC-SA 4.0 许可，纸笔即可推演。这种查找要求输入有序，商业复用需另行核实授权。",
          "try": "用 15 分钟画四个格子，填入 2、4、7、9。用左右端点都包含的区间查找 6，中点向下取整，每次划掉排除的范围。再找 7，标出两次查找从哪一步开始不同。",
          "maintenance": "2026-12-28（UTC）的提交 9cad5e3e 在书籍导航中增加了本地阅读进度。"
        }
      },
      {
        "name": "The Algorithms — Python",
        "repo": "TheAlgorithms/Python",
        "stars": 227049,
        "approx": false,
        "evidence": "https://github.com/TheAlgorithms/Python/commit/9059f70e80e3be3c987b9e7c20d63f5053b0d440",
        "en": {
          "category": "Python source reading · basic loops",
          "tagline": "Compare an exact lookup with a search for an insertion point.",
          "use": "The file searches/binary_search.py includes binary_search and bisect_left with examples. The first returns −1 on a miss. The second returns the first position where the value could go while preserving order.",
          "why": "In Python, using −1 as a list index reads the last item. A missed lookup can quietly produce a plausible but wrong answer.",
          "help": [
            "Check a product code before indexing a sorted catalog.",
            "Find where a new score belongs when several existing scores are equal."
          ],
          "fit": "Free under MIT. A browser is enough to read the examples. Local doctests require compatible Python. These teaching implementations assume sorted input and need review before production use.",
          "try": "In 20 minutes, trace both functions for 6 in [2, 4, 7, 9]. Expect −1 and 2 respectively. Repeat with 12 and explain why the insertion position of 4 is outside the valid list indices.",
          "maintenance": "On 2026-12-08 (UTC), commit 9059f70e corrected a missing-value check to compare with −1."
        },
        "zh": {
          "category": "Python 源码阅读 · 需要理解循环",
          "tagline": "对照精确查找和插入点查找。",
          "use": "文件 searches/binary_search.py 给出了 binary_search 和 bisect_left 及其示例。前者找不到时返回 −1，后者返回保持有序的最左插入位置。",
          "why": "Python 用 −1 作列表下标会读到最后一项。查找失败时若直接使用返回值，可能得到看似合理的错误答案。",
          "help": [
            "在有序目录中先确认商品编号存在，再按下标取值。",
            "已有多个相同分数时，确定新分数应插入的位置。"
          ],
          "fit": "采用 MIT 许可，浏览器即可免费阅读示例。本地运行文档测试需要兼容的 Python。这些教学实现要求输入有序，用于生产前需要审查。",
          "try": "用 20 分钟推演两个函数在 [2, 4, 7, 9] 中查找 6 的过程，预期分别得到 −1 和 2。再换成 12，解释为什么插入位置 4 超出了可读取的列表下标范围。",
          "maintenance": "2026-12-08（UTC）的提交 9059f70e 修正了查找失败时的判断，改为与 −1 比较。"
        }
      },
      {
        "name": "The Modern JavaScript Tutorial",
        "repo": "javascript-tutorial/en.javascript.info",
        "stars": 25560,
        "approx": false,
        "evidence": "https://github.com/javascript-tutorial/en.javascript.info/commit/20208769e528337949e946f526534d61d38bac47",
        "en": {
          "category": "JavaScript arrays · basic functions",
          "tagline": "Choose whether a search should return an item or its position.",
          "use": "The array methods chapter compares find, findIndex and findLastIndex. A callback tests each candidate. A failed find returns undefined, while findIndex returns −1.",
          "why": "A match at position zero and a missing match behave differently in a truthiness check. An explicit comparison with −1 avoids confusing them.",
          "help": [
            "Return the first article matching a title for display.",
            "Locate the last repeated entry before highlighting its row."
          ],
          "fit": "Free to read in a browser. The console can run small examples. The repository requests permission for reuse beyond reading, so check LICENSE.md before republishing. These methods can scan the whole array.",
          "try": "In 15 minutes, set a = [2, 4, 7, 9] in a browser console. Compare a.find(x => x === 6) and a.findIndex(x => x === 6). Replace 6 with 2 and check that the index is zero.",
          "maintenance": "On 2026-07-25 (UTC), commit 20208769 merged a correction converting prompt input to numbers with unary plus."
        },
        "zh": {
          "category": "JavaScript 数组 · 需要基础函数知识",
          "tagline": "按实际需要选择返回元素还是返回位置。",
          "use": "数组方法章节比较了 find、findIndex 和 findLastIndex。回调函数逐项判断，找不到时 find 返回 undefined，findIndex 返回 −1。",
          "why": "下标 0 在条件判断中为假，未找到时的 −1 却为真。显式与 −1 比较能避免混淆。",
          "help": [
            "返回第一篇标题匹配的文章用于展示。",
            "定位最后一条重复记录，再高亮对应行。"
          ],
          "fit": "浏览器可免费阅读，控制台能运行小示例。仓库要求阅读之外的复用先获得许可，转载前应查阅 LICENSE.md。这些方法可能扫描整个数组。",
          "try": "用 15 分钟在浏览器控制台设定 a = [2, 4, 7, 9]。比较 a.find(x => x === 6) 和 a.findIndex(x => x === 6)。把 6 换成 2，确认下标为零。",
          "maintenance": "2026-07-25（UTC）的提交 20208769 合并了一项修正，使用一元加号将输入框中的内容转换为数字。"
        }
      },
      {
        "name": "Rustlings",
        "repo": "rust-lang/rustlings",
        "stars": 65200,
        "approx": false,
        "evidence": "https://github.com/rust-lang/rustlings/commit/1781f2c5539c70f67d6e77bb1cd0b212fd7f62d1",
        "en": {
          "category": "Rust exercises · basic terminal skills",
          "tagline": "Fix one short program and see what the compiler says next.",
          "use": "Watch mode checks exercises as you edit. TODO markers identify work to do, and h requests a hint for the current exercise.",
          "why": "Changing one line at a time lets you connect a diagnostic to the edit that resolved it.",
          "help": [
            "Practice declaring a variable before using it.",
            "Compare an immutable binding with one that permits reassignment."
          ],
          "fit": "Free under MIT. Local practice needs the Rust toolchain, an editor and terminal, plus disk space for builds. The exercises assume some reading alongside them.",
          "try": "In 20 minutes, open a variables exercise in watch mode. Read the first diagnostic, predict a fix and save one change. Ask for a hint with h if needed. Explain the result before moving on.",
          "maintenance": "On 2026-12-28 (UTC), commit 1781f2c5 updated dependencies after a Serde version was withdrawn."
        },
        "zh": {
          "category": "Rust 练习 · 需要基础终端操作",
          "tagline": "修好一小段程序，观察编译器接下来给出什么反馈。",
          "use": "监视模式会在编辑时检查练习。TODO 标出待完成内容，按 h 可查看当前题目的提示。",
          "why": "每次只改一行，便于把一条报错和解决它的修改对应起来。",
          "help": [
            "练习先声明变量再使用。",
            "比较不可变绑定和允许重新赋值的绑定。"
          ],
          "fit": "采用 MIT 许可，可免费使用。本地练习需要 Rust 工具链、编辑器、终端和编译所需磁盘空间。适合配合教材学习，单靠练习难以系统掌握概念。",
          "try": "用 20 分钟在监视模式打开一道变量题。读第一条报错，预测修复方法，改一处并保存。需要时按 h 看提示，能解释结果后再继续。",
          "maintenance": "2026-12-28（UTC）的提交 1781f2c5 在一个 Serde 版本被撤回后更新了依赖。"
        }
      },
      {
        "name": "Learn Git Branching",
        "repo": "pcottle/learnGitBranching",
        "stars": 34364,
        "approx": false,
        "evidence": "https://github.com/pcottle/learnGitBranching/commit/e9dd356ad3ba5670e369e82ac72a3c60b02daaa3",
        "en": {
          "category": "Git diagrams · beginner",
          "tagline": "Watch a branch label move when you make a commit.",
          "use": "The browser sandbox draws commits and branch pointers after each simulated command. Guided levels provide a target graph, and undo reverses the last sandbox command.",
          "why": "The diagram shows why creating a branch and switching to it are separate operations.",
          "help": [
            "Predict which branch advances when you commit after creating a branch.",
            "Compare a feature branch with its starting point before learning to merge."
          ],
          "fit": "The MIT project runs free in a browser without a local checkout. It models Git history. File conflicts and real remote permissions need separate practice.",
          "try": "In 15 minutes, enter git branch notes in the sandbox. Check the current branch, run git checkout notes and then git commit. Find the label that moved. Enter undo and inspect the graph again.",
          "maintenance": "On 2026-12-28 (UTC), commit e9dd356a merged an Underscore dependency update."
        },
        "zh": {
          "category": "Git 图解 · 适合入门",
          "tagline": "观察提交后分支标签移到了哪里。",
          "use": "浏览器沙盒在每次模拟命令后绘出提交和分支指针。引导关卡提供目标图，undo 可以撤销上一次沙盒操作。",
          "why": "从图中可以直接看出创建分支和切换分支是两个操作。",
          "help": [
            "预测创建新分支后直接提交会让哪条分支前进。",
            "学习合并之前，先对照功能分支和它的起点。"
          ],
          "fit": "项目采用 MIT 许可，浏览器可免费使用，无需本地仓库。模拟重点是 Git 历史，文件冲突和真实远程权限需要另外练习。",
          "try": "用 15 分钟在沙盒输入 git branch notes，核对当前分支，再依次运行 git checkout notes 和 git commit。找出移动的标签，输入 undo 后再看一次提交图。",
          "maintenance": "2026-12-28（UTC）的提交 e9dd356a 合并了 Underscore 依赖更新。"
        }
      }
    ]
  },
  {
    "date": "2026-12-30",
    "checkedAt": "2026-12-30 13:45",
    "pick": {
      "en": "Start with a public tutorial you want to revisit. Dark Reader adjusts the page colors, Vimium opens references from the keyboard, and SingleFile keeps a copy for offline reading. If the tutorial links to code, Refined GitHub can copy a link to the exact revision you read. For repeated forms, try Bitwarden’s identity feature with fictional details. Each exercise stands alone.",
      "zh": "找一篇想重读的公开教程。用 Dark Reader 调整配色，用 Vimium 通过键盘打开参考链接，再用 SingleFile 留一份离线副本。如果教程引用了代码，可用 Refined GitHub 复制指向所读版本的链接。经常填表的人还可以用虚构资料试试 Bitwarden 的身份信息功能。每项练习都能单独完成。"
    },
    "note": {
      "en": "GitHub API counts for the five repositories were checked at 13:45 Shanghai time on December 30. These are exact readings for that check. All five were unarchived, exceeded 10,000 stars and are new to this archive. Bitwarden’s count covers its clients repository. No December 29 snapshot exists for these projects, so daily gains cannot be calculated. We checked official documentation, repository files and default branch commits. The exercises assume installed extensions. We did not run them.",
      "zh": "12 月 30 日北京时间 13:45 核查，星标数是 GitHub API 当时返回的五个仓库的精确值。五个项目均未归档、超过一万星，且是首次推荐。Bitwarden 的星标数对应整个客户端仓库。缺少这些项目 12 月 29 日的快照，无法计算日增量。已核对官方文档、仓库文件和默认分支提交。练习从安装完成后算起，本次未运行这些扩展。"
    },
    "projects": [
      {
        "name": "Dark Reader",
        "repo": "darkreader/darkreader",
        "stars": 22730,
        "approx": false,
        "evidence": "https://github.com/darkreader/darkreader/commit/0dc472b0562f22992725e96945bed7336754bb74",
        "en": {
          "category": "Reading preferences · beginner",
          "tagline": "Give a bright tutorial a darker background and tune its contrast.",
          "use": "The extension generates a dark theme for a page. Adjust brightness, contrast and sepia, or choose which domains use the theme.",
          "why": "A setting that works for paragraphs can make a diagram hard to read. Site controls let you keep a useful setting elsewhere.",
          "help": [
            "Check whether inline code remains distinct from surrounding prose.",
            "Exclude a chart dashboard whose series colors need to stay as published."
          ],
          "fit": "Free on desktop Firefox and Chrome under MIT. No separate server is needed. For color-sensitive work, check the original page with the extension off.",
          "try": "In 15 minutes, find a tutorial with a diagram and code. Toggle the theme and change only contrast. Compare link text, code punctuation and the chart legend. Exclude the site if any labels become unclear.",
          "maintenance": "On 2026-12-29 (UTC), commit 0dc472b0 restored a link check for Firefox."
        },
        "zh": {
          "category": "阅读偏好 · 新手可用",
          "tagline": "把明亮的教程页面换成深色背景，再微调对比度。",
          "use": "扩展为网页生成深色主题。可以调整亮度、对比度和棕褐色滤镜，也可以指定哪些域名启用主题。",
          "why": "适合读正文的配色可能让图表难以辨认。单独设置站点，就能在其他页面继续使用喜欢的配色。",
          "help": [
            "查看行内代码和周围文字是否仍容易区分。",
            "把需要保留原始曲线颜色的数据看板加入排除列表。"
          ],
          "fit": "采用 MIT 许可，桌面 Firefox 和 Chrome 可免费使用，无需自建服务器。需要核对颜色时，应关闭扩展查看原页。",
          "try": "用 15 分钟找一篇带图表和代码的教程。切换主题后只调对比度，比较链接文字、代码标点和图例。若有标签看不清，就排除该站点。",
          "maintenance": "2026-12-29（UTC）的提交 0dc472b0 恢复了 Firefox 的一项链接检查。"
        }
      },
      {
        "name": "Vimium",
        "repo": "philc/vimium",
        "stars": 27200,
        "approx": false,
        "evidence": "https://github.com/philc/vimium/commit/e66c09c256da535eab0f292ac92a733d80ce68c1",
        "en": {
          "category": "Keyboard navigation · a few shortcuts",
          "tagline": "Open a footnote in another tab without moving the pointer.",
          "use": "Press f to show letter hints for links and type a hint to follow it. Uppercase F opens the chosen link in a new tab. Use j and k to scroll and gg to return to the top.",
          "why": "You can gather references while keeping your place in a long article. The hints also identify small link targets.",
          "help": [
            "Open two citations from a research summary for later comparison.",
            "Return to the contents at the top of a long manual."
          ],
          "fit": "Free MIT extension for Chrome and Firefox. A keyboard and an ordinary webpage suffice. Browser settings pages can restrict extensions, and sites with their own shortcuts may need exclusions.",
          "try": "In 15 minutes, click outside any text field on a public article. Press F and type the letters beside a citation. Confirm the article remains available. Return to it, scroll with j and k, then press gg.",
          "maintenance": "On 2026-11-27 (UTC), commit e66c09c2 added a Firefox development command to the build script."
        },
        "zh": {
          "category": "键盘导航 · 需记几个快捷键",
          "tagline": "不用移动鼠标，就能在新标签页打开脚注。",
          "use": "按 f 显示链接的字母提示，键入对应字母即可访问。大写 F 会在新标签页打开所选链接。按 j 和 k 滚动，按 gg 回到页首。",
          "why": "阅读长文时可以保留原来的阅读位置，顺手收集参考资料。字母提示也能帮你定位很小的链接。",
          "help": [
            "从研究摘要中打开两条引文，稍后对照阅读。",
            "快速回到长手册页首的目录。"
          ],
          "fit": "Chrome 和 Firefox 上可免费使用，采用 MIT 许可。只需键盘和普通网页。浏览器设置页可能限制扩展，有自定义快捷键的站点可能需要单独排除。",
          "try": "用 15 分钟在公开文章的输入框外点击一下。按大写 F，键入引文旁的字母，确认原文仍在。回到原文，按 j 和 k 滚动，再按 gg 返回页首。",
          "maintenance": "2026-11-27（UTC）的提交 e66c09c2 在构建脚本中增加了 Firefox 开发命令。"
        }
      },
      {
        "name": "SingleFile",
        "repo": "gildas-lormeau/SingleFile",
        "stars": 23304,
        "approx": false,
        "evidence": "https://github.com/gildas-lormeau/SingleFile/commit/2271dc2bb200e86ba5b63a8f30461f5ab044b82a",
        "en": {
          "category": "Offline reading · beginner",
          "tagline": "Save a page and its resources in one HTML file.",
          "use": "The toolbar button saves the current page. The context menu can also capture selected content. Open the saved HTML in a browser to read it offline.",
          "why": "Keeping text, images and styles together makes a saved guide easier to move between folders.",
          "help": [
            "Pack a tutorial for a train journey with unreliable reception.",
            "Save just the relevant section of a long public reference page for a study folder."
          ],
          "fit": "Free under AGPLv3 on Chrome and Firefox. Allow disk space for embedded images. Live searches, streaming media and content that never loaded may be missing from the copy.",
          "try": "In 20 minutes, scroll through a short illustrated guide until its images load. Clear any text selection and use the toolbar button. Open the downloaded file offline and check the first image, last paragraph and a table.",
          "maintenance": "On 2026-12-30 (UTC), commit 2271dc2b added cancellation of a save when leaving its page in Safari."
        },
        "zh": {
          "category": "离线阅读 · 新手可用",
          "tagline": "把网页和相关资源保存在一个 HTML 文件里。",
          "use": "工具栏按钮可保存当前网页，右键菜单还能只保存选中的内容。用浏览器打开保存的 HTML 即可离线阅读。",
          "why": "文字、图片和样式放在一起，移动指南时就不用分别整理资源文件夹。",
          "help": [
            "为网络不稳定的火车旅程准备一份离线教程。",
            "从很长的公开参考页面中只保存需要的章节，放进学习目录。"
          ],
          "fit": "采用 AGPLv3 许可，Chrome 和 Firefox 可免费使用。内嵌图片需要磁盘空间，实时搜索、流媒体和未加载的内容可能无法保留。",
          "try": "用 20 分钟浏览一篇带插图和表格的短指南，等图片加载完成。取消文字选区，点击工具栏按钮。离线打开下载文件，检查首张图、末段文字和表格。",
          "maintenance": "2026-12-30（UTC）的提交 2271dc2b 增加了在 Safari 离开页面时取消保存的处理。"
        }
      },
      {
        "name": "Refined GitHub",
        "repo": "refined-github/refined-github",
        "stars": 32693,
        "approx": false,
        "evidence": "https://github.com/refined-github/refined-github/commit/2f8da48da159755a8c7484a960dc44fadb62ec7e",
        "en": {
          "category": "Source references · basic GitHub familiarity",
          "tagline": "Copy a link that points to the exact file revision you reviewed.",
          "use": "On a GitHub file page, the copy-on-y feature extends the y shortcut by copying the permanent URL to the clipboard. The URL identifies a commit instead of following the branch tip.",
          "why": "A moving branch can make yesterday’s notes confusing. A permanent link lets a reader inspect the version behind your observation.",
          "help": [
            "Cite the precise example used in a programming lesson.",
            "Keep the old configuration file handy while comparing it with a newer revision."
          ],
          "fit": "Free MIT extension for Chrome and Firefox. It needs access to GitHub pages and the clipboard feature must work. A link still requires access to the repository.",
          "try": "In 15 minutes, open a public README as a file on the default branch. With copy-on-y enabled, press y outside any input. Paste into a local note and find the commit ID after /blob/. Reopen the link and verify a sentence.",
          "maintenance": "On 2026-12-29 (UTC), commit 2f8da48d removed the jump-to-conversation-close-event feature."
        },
        "zh": {
          "category": "源码引用 · 需要了解 GitHub 基本操作",
          "tagline": "复制准确指向所读文件版本的链接。",
          "use": "在 GitHub 文件页，copy-on-y 功能扩展了 y 快捷键，会把永久链接复制到剪贴板。链接中使用具体提交编号，分支更新后仍指向原版本。",
          "why": "分支内容变化后，旧笔记可能难以理解。永久链接方便读者核对当时的依据。",
          "help": [
            "在编程笔记中引用课程使用的具体示例。",
            "对照新版配置时，随时回看旧版配置文件。"
          ],
          "fit": "采用 MIT 许可，Chrome 和 Firefox 可免费使用。扩展需要访问 GitHub 页面，复制功能依赖剪贴板可用。打开链接仍需具备仓库访问权限。",
          "try": "用 15 分钟从公开仓库默认分支进入 README 文件页。启用 copy-on-y 后，在输入框外按 y。粘贴到本地笔记，在 /blob/ 后查找提交编号，再打开链接核对其中一句话。",
          "maintenance": "2026-12-29（UTC）的提交 2f8da48d 移除了 jump-to-conversation-close-event 功能。"
        }
      },
      {
        "name": "Bitwarden",
        "repo": "bitwarden/clients",
        "stars": 14567,
        "approx": false,
        "evidence": "https://github.com/bitwarden/clients/commit/a9d6ae8c7e4a0f08c4c8fc8f09b36e6c13b49d4b",
        "en": {
          "category": "Form filling · vault setup required",
          "tagline": "Reuse a contact profile when a form asks for the same details again.",
          "use": "An Identity item stores contact fields. Enable identity suggestions in the browser extension and select a profile to fill matching fields on a form.",
          "why": "Choosing a named profile gives you a chance to check which details belong on the current form. Field mapping still needs review.",
          "help": [
            "Keep work and personal contact details in separately named entries.",
            "Fill a sample event form and inspect which name and address fields were recognized."
          ],
          "fit": "Chrome and Firefox users need a vault. The free plan supports identities, with paid plans available. The clients repository defaults to GPLv3 with separately licensed Bitwarden code. Unusual field labels may cause omissions.",
          "try": "In 15 minutes, create a fictional identity in a test vault. Enable identity suggestions and try a practice form you control. Check each field against the entry, including any blank fields. Leave the form unsubmitted.",
          "maintenance": "On 2026-12-29 (UTC), commit a9d6ae8c updated a GitHub Actions dependency."
        },
        "zh": {
          "category": "表单填写 · 需先设置密码库",
          "tagline": "遇到反复填写的联系方式时，可以复用一份个人资料。",
          "use": "身份信息条目能保存联系字段。在浏览器扩展中启用身份信息建议，选择一份资料后即可填入表单中匹配的字段。",
          "why": "选用有明确名称的资料，方便确认当前表单该用哪套信息。字段对应关系仍需自己核对。",
          "help": [
            "分别为工作和个人联系方式建立名称不同的条目。",
            "填写活动示例表单，检查哪些姓名和地址字段能被识别。"
          ],
          "fit": "Chrome 和 Firefox 用户需要先设置密码库。免费方案支持身份信息，另有付费方案。客户端仓库默认采用 GPLv3，部分代码另用 Bitwarden 许可。特殊字段名可能导致漏填。",
          "try": "用 15 分钟在测试密码库创建一份虚构身份资料。启用身份信息建议，在自己控制的练习表单中试填。逐项与条目核对，包括空白字段，练习结束时无需提交。",
          "maintenance": "2026-12-29（UTC）的提交 a9d6ae8c 更新了一项 GitHub Actions 依赖。"
        }
      }
    ]
  },
  {
    "date": "2026-12-31",
    "checkedAt": "2026-12-31 14:47–14:48",
    "pick": {
      "en": "A team closes for December 31 and January 1. The calendar entry ends on January 2, the weekly report puts both days in 2026, and a colleague in London sees Shanghai midnight at 16:00 on December 31. All three can be correct. Try FullCalendar for the display, date-fns for week labels, Day.js for input checks, Luxon for meeting times or Pendulum for monthly exports.",
      "zh": "团队在 12 月 31 日和 1 月 1 日放假。日历的结束日期填 1 月 2 日，周报把这两天都归到 2026 年，伦敦同事看到的上海元旦零点则是当地 12 月 31 日 16:00。这三种结果都可以成立。用 FullCalendar 检查日历显示，用 date-fns 核对周标签，用 Day.js 校验输入，用 Luxon 换算会议时间，或用 Pendulum 划分月度导出范围。"
    },
    "note": {
      "en": "Exact GitHub API counts for these five repositories were collected between 14:47 and 14:48 Shanghai time on December 31. All were unarchived and new to this archive. Pendulum is the sole exception to the 10,000-star guideline because it gives Python users a way to reproduce the same month boundary in a reporting script. No December 30 readings are available for these projects, so daily gains cannot be calculated. We checked official docs, source and commits. Luxon’s latest default branch commit was in August. Exercises assume installed packages. We verified the ISO week examples separately with Python’s standard library and did not run the featured projects.",
      "zh": "12 月 31 日北京时间 14:47 至 14:48 从 GitHub API 取得五个仓库的精确星标数。五个仓库均未归档且首次入选。只有 Pendulum 未满一万星，因它便于 Python 用户在报表脚本中复现同一个跨月边界而破例入选。缺少这些项目 12 月 30 日的读数，无法计算日增量。已核对官方文档、源码和提交记录。Luxon 默认分支最近一次提交在 8 月。练习从安装完成后算起。ISO 周示例另用 Python 标准库核实，本次未运行推荐项目。"
    },
    "projects": [
      {
        "name": "FullCalendar",
        "repo": "fullcalendar/fullcalendar",
        "stars": 20864,
        "approx": false,
        "evidence": "https://github.com/fullcalendar/fullcalendar/commit/d61a2e1ce2cf227856ce9b1a37a4b1b60213d922",
        "en": {
          "category": "Web calendars · basic JavaScript",
          "tagline": "Display a two-day closure that crosses New Year’s Eve.",
          "use": "An all-day event includes its start date and excludes its end date. The month grid renders the dates covered by that interval.",
          "why": "The grid makes a missing final day easy to see before a schedule goes public.",
          "help": [
            "Show both days of an office closure across two month views.",
            "Translate a form’s inclusive last day into the next calendar date for the event end."
          ],
          "fit": "Good for browser interfaces with a JavaScript setup. Standard is free under MIT. Premium plugins have separate terms. A simple date calculation needs no calendar component.",
          "try": "In 20 minutes, add an event with allDay set to true, start set to 2026-12-31 and end set to 2027-01-02. Check both months. Change the end to January 1 and see which day disappears.",
          "maintenance": "On 2026-12-17 (UTC), commit d61a2e1c updated the dependency lockfile and build configuration."
        },
        "zh": {
          "category": "网页日历 · 需要基础 JavaScript",
          "tagline": "在日历上完整显示跨年的两天假期。",
          "use": "全天事件包含开始日期，结束日期当天不计入。月视图会显示区间覆盖的日期。",
          "why": "发布排班表前，直接看月历就容易发现最后一天有没有漏掉。",
          "help": [
            "切换两个月的视图，核对办公室跨年放假的两天。",
            "把表单中包含在内的最后一天换算成次日，作为事件结束日期。"
          ],
          "fit": "适合已有 JavaScript 环境的浏览器界面。标准版采用 MIT 许可，可免费使用。高级插件另有条款。只做日期运算时无需引入日历组件。",
          "try": "用 20 分钟新建事件，设置 allDay 为 true，start 为 2026-12-31，end 为 2027-01-02。检查两个月的视图，再把结束日期改为 1 月 1 日，观察哪一天消失了。",
          "maintenance": "2026-12-17（UTC）的提交 d61a2e1c 更新了依赖锁文件和构建配置。"
        }
      },
      {
        "name": "date-fns",
        "repo": "date-fns/date-fns",
        "stars": 36675,
        "approx": false,
        "evidence": "https://github.com/date-fns/date-fns/commit/a9739fb3e5384a810e90d7376446f6d84ecc5029",
        "en": {
          "category": "Weekly reporting · basic JavaScript",
          "tagline": "Give the first days of January the correct ISO week label.",
          "use": "Pair getISOWeekYear with getISOWeek on the same date. ISO weeks begin on Monday, and the week containing January 4 is week one.",
          "why": "Combining the calendar year with an ISO week number can split a single week into two report groups.",
          "help": [
            "Keep December 31 and January 1 in the same weekly timesheet.",
            "Generate sortable archive labels by padding the week number to two digits."
          ],
          "fit": "Free MIT functions for Node.js and browsers. Use a consistent local date context. A business calendar that starts weeks on Sunday may require different rules.",
          "try": "In 15 minutes, call both functions on new Date(2027, 0, 1) and new Date(2027, 0, 4). January is month zero here. Expect 2026-W53 and 2027-W01. Compare with getFullYear() on the first date.",
          "maintenance": "On 2026-10-23 (UTC), commit a9739fb3 fixed development exports for functional programming and locale modules."
        },
        "zh": {
          "category": "周报分组 · 需要基础 JavaScript",
          "tagline": "给一月初的日期标上正确的 ISO 周次。",
          "use": "对同一日期配合使用 getISOWeekYear 和 getISOWeek。ISO 周从周一开始，包含 1 月 4 日的那周为第一周。",
          "why": "如果把公历年份直接拼到 ISO 周数前面，可能把同一周拆成两组。",
          "help": [
            "让 12 月 31 日和 1 月 1 日出现在同一份周工时表中。",
            "将周数补齐两位，生成便于排序的归档标签。"
          ],
          "fit": "采用 MIT 许可，可在 Node.js 和浏览器中免费使用。需保持本地日期口径一致。若业务规定周日为一周的开始，应另选规则。",
          "try": "用 15 分钟对 new Date(2027, 0, 1) 和 new Date(2027, 0, 4) 分别调用两个函数。这里一月的月份编号为 0。预期得到 2026-W53 和 2027-W01。对第一个日期再调用 getFullYear() 作比较。",
          "maintenance": "2026-10-23（UTC）的提交 a9739fb3 修复了函数式编程和本地化模块在开发环境中的导出问题。"
        }
      },
      {
        "name": "Day.js",
        "repo": "iamkun/dayjs",
        "stars": 48608,
        "approx": false,
        "evidence": "https://github.com/iamkun/dayjs/commit/64ab52953f8146a8d45f6cff90b0e3fe4e2a0111",
        "en": {
          "category": "Date validation · basic JavaScript",
          "tagline": "Catch a nonexistent February date before importing a schedule.",
          "use": "Enable CustomParseFormat, then pass the expected format and true to the parser. Strict validation checks both the date and its written form.",
          "why": "A permissive parser can roll an extra day into March. A rejected row gives the author a chance to correct it.",
          "help": [
            "Flag February 29 in a non-leap year.",
            "Find slash-separated dates in a file that requires hyphens."
          ],
          "fit": "Free under MIT in browsers and Node.js. The plugin must be loaded. A valid date can still fall outside a booking window.",
          "try": "In 15 minutes, enable the plugin with dayjs.extend(customParseFormat). Try dayjs(value, 'YYYY-MM-DD', true).isValid() with 2027-02-29, 2028-02-29 and 2028/02/29. Only the middle value should pass.",
          "maintenance": "On 2026-12-30 (UTC), commit 64ab5295 updated the documentation."
        },
        "zh": {
          "category": "日期校验 · 需要基础 JavaScript",
          "tagline": "导入日程前找出并不存在的二月日期。",
          "use": "启用 CustomParseFormat 插件，解析时传入预期格式和 true。严格校验会同时检查日期是否存在、写法是否符合要求。",
          "why": "宽松解析可能把多出来的一天顺延到三月。标出错误行能让填表人有机会纠正。",
          "help": [
            "标记平年出现的 2 月 29 日。",
            "找出要求使用连字符的文件中混入的斜杠日期。"
          ],
          "fit": "采用 MIT 许可，浏览器和 Node.js 均可免费使用，需要加载插件。合法日期仍可能超出预约期限。",
          "try": "用 15 分钟通过 dayjs.extend(customParseFormat) 启用插件。给 dayjs(value, 'YYYY-MM-DD', true).isValid() 依次传入 2027-02-29、2028-02-29 和 2028/02/29。预期只有中间一项通过。",
          "maintenance": "2026-12-30（UTC）的提交 64ab5295 更新了文档。"
        }
      },
      {
        "name": "Luxon",
        "repo": "moment/luxon",
        "stars": 16458,
        "approx": false,
        "evidence": "https://github.com/moment/luxon/commit/f427515a38f6a671f8de663e6bcc040ed81f114e",
        "en": {
          "category": "Time zones · JavaScript date handling",
          "tagline": "Show the same meeting in two cities even when their calendars show different years.",
          "use": "Create a DateTime with an explicit zone. By default setZone changes the local representation while preserving the instant. Compare toMillis() to check that property.",
          "why": "A matching timestamp catches an accidental reschedule when someone copies the same clock reading into a different zone.",
          "help": [
            "Show a Shanghai countdown in a London calendar.",
            "Check a meeting invitation after switching the viewer’s time zone."
          ],
          "fit": "Free MIT library for browsers and Node.js with Intl and time zone support. A fixed offset can be misleading for recurring meetings across daylight saving changes.",
          "try": "In 20 minutes, create DateTime.fromISO('2027-01-01T00:00', {zone:'Asia/Shanghai'}). Call setZone('Europe/London') on the result. Expect December 31 at 16:00 in London. Confirm both toMillis() values match.",
          "maintenance": "On 2026-08-09 (UTC), commit f427515a reworked duration conversion and normalization."
        },
        "zh": {
          "category": "时区换算 · 需要掌握 JavaScript 日期处理",
          "tagline": "同一次会议在两座城市显示的年份可以不同。",
          "use": "指定时区创建 DateTime。默认情况下，setZone 改变当地显示方式，同时保留同一时刻。可用 toMillis() 检查这一点。",
          "why": "对照时间戳，可以发现把相同钟点直接抄到另一个时区造成的意外改期。",
          "help": [
            "在伦敦日历里显示上海的跨年倒计时。",
            "切换查看者的时区后核对会议邀请。"
          ],
          "fit": "采用 MIT 许可，可在支持 Intl 和时区数据的浏览器及 Node.js 中免费使用。跨越夏令时变化的重复会议若只用固定时差，可能算错。",
          "try": "用 20 分钟创建 DateTime.fromISO('2027-01-01T00:00', {zone:'Asia/Shanghai'})，对结果调用 setZone('Europe/London')。伦敦应显示 12 月 31 日 16:00。确认两个对象的 toMillis() 值相等。",
          "maintenance": "2026-08-09（UTC）的提交 f427515a 调整了时长换算和规范化逻辑。"
        }
      },
      {
        "name": "Pendulum",
        "repo": "python-pendulum/pendulum",
        "stars": 6691,
        "approx": false,
        "evidence": "https://github.com/python-pendulum/pendulum/commit/74e7b19cba01de22b8cc44612143243aff4d0813",
        "en": {
          "category": "Monthly exports · basic Python",
          "tagline": "Give every record at midnight exactly one reporting month.",
          "use": "Use start_of('month') on a zoned date, then add(months=1) to get the next boundary. Include timestamps at the start and exclude those at the next boundary.",
          "why": "This avoids guessing the last representable fraction of a second. Adjacent monthly exports can share the same cutoff.",
          "help": [
            "Keep a New Year’s midnight order out of December’s export.",
            "Convert UTC logs to the reporting zone with in_timezone before assigning a month."
          ],
          "fit": "Free under MIT in a Python environment. Choose the reporting zone first. If a source timestamp has no zone information, establish its meaning before conversion.",
          "try": "In 20 minutes, create pendulum.datetime(2026, 12, 15, tz='Asia/Shanghai'). Derive both month boundaries. Test local records at December 31 at 23:59 and January 1 at 00:00 using start <= timestamp < end. Only the first belongs in December.",
          "maintenance": "On 2026-12-04 (UTC), commit 74e7b19c added free-threaded Python wheels for Windows x86-64 and macOS arm64."
        },
        "zh": {
          "category": "月度导出 · 需要基础 Python",
          "tagline": "让零点的每条记录只归入一个报表月份。",
          "use": "对带时区的日期调用 start_of('month')，再用 add(months=1) 求下月起点。纳入起点时刻，排除下月起点。",
          "why": "这样无需猜测系统能表示的最后一秒有多少位小数，相邻两个月可以共用同一个分界时刻。",
          "help": [
            "让元旦零点的订单只进入一月报表。",
            "先用 in_timezone 将 UTC 日志转换到报表时区，再判断所属月份。"
          ],
          "fit": "采用 MIT 许可，在 Python 环境中可免费使用。需先确定报表时区。源时间戳缺少时区时，先核实它代表哪里的时间。",
          "try": "用 20 分钟创建 pendulum.datetime(2026, 12, 15, tz='Asia/Shanghai')，算出本月和下月起点。用 start <= timestamp < end 检查当地 12 月 31 日 23:59 和 1 月 1 日 00:00 两条记录。只有第一条应归入十二月。",
          "maintenance": "2026-12-04（UTC）的提交 74e7b19c 增加了适用于 Windows x86-64 和 macOS arm64 的自由线程版 Python 预编译包。"
        }
      }
    ]
  },
  {
    "date": "2027-01-02",
    "checkedAt": "2027-01-02 08:56–08:57",
    "pick": {
      "en": "Start with a reading list of three books. Give two the status unread and one the status done. Click can restrict a filter to those two words. Typer can turn a function parameter into a limit on the number of results. Choose either for a first command. Try Textual if you want to browse rows, Poetry when you need a package, and pipx to check that the installed command works outside the project.",
      "zh": "准备一份三本书的阅读清单，两本标为 unread，一本标为 done。用 Click 可以把筛选条件限定为这两个词，用 Typer 可以通过函数参数限制显示条数。写第一条命令时任选其一即可。想逐行浏览就试 Textual，需要打包时用 Poetry，最后用 pipx 检查安装后的命令能否在项目目录外运行。"
    },
    "note": {
      "en": "Exact GitHub API counts for these five repositories were collected between 08:56 and 08:57 Shanghai time on January 2, 2027. All five were unarchived, exceeded 10,000 stars and are new to this archive. No January 1 readings are available for them, so daily gains cannot be calculated. We checked official documentation, source files and default branch commits. The exercises assume a working Python setup and the relevant tools installed. We did not run the projects.",
      "zh": "2027 年 1 月 2 日北京时间 08:56 至 08:57 从 GitHub API 取得五个仓库的精确星标数。五个项目均未归档、超过一万星，且都是首次推荐。缺少这些项目 1 月 1 日的读数，无法计算日增量。已核对官方文档、源文件和默认分支提交。练习从 Python 环境和相应工具安装完成后算起。本次未运行推荐项目。"
    },
    "projects": [
      {
        "name": "Click",
        "repo": "pallets/click",
        "stars": 17904,
        "approx": false,
        "evidence": "https://github.com/pallets/click/commit/fb0a8e1a6283e5267478120a6cc0a01909fff3b0",
        "en": {
          "category": "Command options · basic Python",
          "tagline": "Give a command a short list of accepted values and a useful error for typos.",
          "use": "Use click.command() to mark a function as a command and click.option() to declare a flag that takes a value. A Choice type checks the input before the function runs.",
          "why": "A misspelled filter can otherwise look like a successful search with no matches. An explicit error tells the reader what to fix.",
          "help": [
            "Restrict a reading list filter to unread and done.",
            "Let an export command accept only csv or json and show the choices in its help."
          ],
          "fit": "Free under BSD-3-Clause. A Python interpreter and terminal suffice. Good for explicit rules, though a fixed list is awkward when users invent new tags every day.",
          "try": "In 20 minutes, add a --status option with type=click.Choice(['unread', 'done']) to a function that filters the three books. Call the decorated function at the script entry point. Try --help, then --status unread and --status unred. Expect two books for the valid spelling and an error for the typo.",
          "maintenance": "On 2026-12-26 (UTC), commit fb0a8e1a reorganized tests."
        },
        "zh": {
          "category": "命令选项 · 需要基础 Python",
          "tagline": "给命令规定可接受的选项值，拼写错误时提示如何修正。",
          "use": "用 click.command() 标记命令函数，用 click.option() 声明带值的选项。Choice 类型在函数运行前检查输入。",
          "why": "筛选条件拼错时，空结果容易让人以为没有匹配项。明确报错能指出需要修改的地方。",
          "help": [
            "把阅读状态限定为 unread 和 done。",
            "让导出命令只接受 csv 或 json，并在帮助中列出选项。"
          ],
          "fit": "采用 BSD-3-Clause 许可，可免费使用，只需 Python 解释器和终端。适合规则明确的命令，用户每天自创标签时固定列表不太方便。",
          "try": "用 20 分钟给筛选三本书的函数添加 --status 选项，设置 type=click.Choice(['unread', 'done'])。在脚本入口调用装饰后的函数。依次试 --help、--status unread 和 --status unred。正确拼写应返回两本书，拼错应报错。",
          "maintenance": "2026-12-26（UTC）的提交 fb0a8e1a 重新整理了测试。"
        }
      },
      {
        "name": "Typer",
        "repo": "fastapi/typer",
        "stars": 20655,
        "approx": false,
        "evidence": "https://github.com/fastapi/typer/commit/a5823002313021dc32e2848a6e69e5703dbd82da",
        "en": {
          "category": "Function to command · Python type hints",
          "tagline": "Expose an existing function as a terminal command using its parameter types.",
          "use": "typer.run(main) uses the function signature to build a command. A parameter such as limit: int = 2 becomes an integer option with a default and generated help.",
          "why": "The default is visible beside the Python code that uses it. Changing the signature also changes the command interface.",
          "help": [
            "Print just the first two books when no limit is given.",
            "Reject a word such as three where a numeric result count is expected."
          ],
          "fit": "Free MIT package for Python terminals. Useful if you already use annotations. An integer type alone still accepts negative values, so define a minimum if needed.",
          "try": "In 15 minutes, define main(limit: int = 2) to print the first limit entries, then call typer.run(main). Compare the default output with --limit 1. Try --limit three and check that the command reports a type error.",
          "maintenance": "On 2026-12-31 (UTC), commit a5823002 updated the release notes."
        },
        "zh": {
          "category": "函数转命令 · 需要了解 Python 类型标注",
          "tagline": "利用函数参数类型，把已有函数变成终端命令。",
          "use": "typer.run(main) 根据函数签名构建命令。像 limit: int = 2 这样的参数会变成带默认值和自动帮助的整数选项。",
          "why": "默认值就在使用它的代码旁边，修改函数签名也会改变命令接口。",
          "help": [
            "没有指定数量时只打印前两本书。",
            "在要求输入数字的地方拒绝 three 这样的单词。"
          ],
          "fit": "采用 MIT 许可，在 Python 终端环境中可免费使用。适合习惯类型标注的人。整数类型本身也接受负数，如有需要应另设下限。",
          "try": "用 15 分钟定义 main(limit: int = 2)，让它打印前 limit 条记录，再调用 typer.run(main)。比较默认输出与 --limit 1 的结果。试试 --limit three，查看命令是否提示类型错误。",
          "maintenance": "2026-12-31（UTC）的提交 a5823002 更新了版本说明。"
        }
      },
      {
        "name": "Textual",
        "repo": "Textualize/textual",
        "stars": 37988,
        "approx": false,
        "evidence": "https://github.com/Textualize/textual/commit/f69e7d783f28bea326823a6a8d03ac7c2f4e6a18",
        "en": {
          "category": "Interactive tables · Python classes",
          "tagline": "Browse books with a movable row cursor in a terminal.",
          "use": "DataTable accepts column labels and rows of values. Set cursor_type to 'row' to highlight the entire record.",
          "why": "A highlight connects a long title to the status at the other end of its row.",
          "help": [
            "Review unread books without printing the list repeatedly.",
            "Compare authors when two titles look alike."
          ],
          "fit": "Free MIT framework for Python on Windows, macOS and Linux. Use an interactive terminal. Plain line output is simpler for pipelines.",
          "try": "In 25 minutes, adapt the official DataTable example. Add Title and Status with add_columns, pass three tuples to add_rows and choose row mode. Move down twice and check the highlighted status in a narrow window.",
          "maintenance": "On 2026-12-14 (UTC), commit f69e7d78 revised the project’s AI contribution guidelines."
        },
        "zh": {
          "category": "交互表格 · 需要了解 Python 类",
          "tagline": "在终端里用行光标浏览书目。",
          "use": "DataTable 接收列名和多行数据。将 cursor_type 设为 'row' 即可高亮整条记录。",
          "why": "整行高亮方便将长书名和行末的状态对应起来。",
          "help": [
            "逐项浏览未读书目，无需反复打印清单。",
            "书名相近时对照作者。"
          ],
          "fit": "采用 MIT 许可，在 Windows、macOS 和 Linux 的 Python 环境中可免费使用。需要交互终端，命令管道用逐行输出更简单。",
          "try": "用 25 分钟改写官方 DataTable 示例。用 add_columns 添加 Title 和 Status，用 add_rows 传入三个元组，选择整行模式。向下移动两次，在窄窗口里核对高亮行的状态。",
          "maintenance": "2026-12-14（UTC）的提交 f69e7d78 修订了项目的 AI 辅助贡献指南。"
        }
      },
      {
        "name": "Poetry",
        "repo": "python-poetry/poetry",
        "stars": 34475,
        "approx": false,
        "evidence": "https://github.com/python-poetry/poetry/commit/c34e254620676198104a2d78991eae701efbed95",
        "en": {
          "category": "Packaging · Python project basics",
          "tagline": "Build a wheel that includes a named terminal command.",
          "use": "Poetry resolves dependencies, records versions in a lock file and builds Python packages from pyproject.toml.",
          "why": "Inspecting the wheel shows whether the command definition and the module it calls travel together.",
          "help": [
            "Check that the reading list module is included.",
            "Spot an incorrect entry point before distributing a tool."
          ],
          "fit": "Free under MIT. Allow disk space for Python environments and builds. Installing the wheel alone does not apply the development lock file.",
          "try": "In 25 minutes, use a sample package with a zero-argument main function in shelf_demo/cli.py. Under [project.scripts] add shelf-demo = 'shelf_demo.cli:main'. Run poetry build -f wheel. Open the wheel in dist as a ZIP and check cli.py and entry_points.txt.",
          "maintenance": "On 2027-01-01 (UTC), commit c34e2546 fixed version constraints for dependencies from direct sources."
        },
        "zh": {
          "category": "打包 · 需要 Python 项目基础",
          "tagline": "构建一个包含终端命令入口的 wheel。",
          "use": "Poetry 解析依赖，用锁文件记录版本，并根据 pyproject.toml 构建 Python 包。",
          "why": "查看 wheel 可以确认命令定义和它调用的模块是否一起打包。",
          "help": [
            "核实阅读清单模块是否已经包含在内。",
            "分发前找出写错的命令入口。"
          ],
          "fit": "采用 MIT 许可，免费使用。需要为 Python 环境和构建产物留出空间。单独安装 wheel 不会自动应用开发锁文件。",
          "try": "用 25 分钟准备示例包，在 shelf_demo/cli.py 中定义无参 main 函数。在 [project.scripts] 下写入 shelf-demo = 'shelf_demo.cli:main'。运行 poetry build -f wheel。按 ZIP 格式打开 dist 中的 wheel，核对 cli.py 和 entry_points.txt。",
          "maintenance": "2027-01-01（UTC）的提交 c34e2546 修复了直接指定来源的依赖项的版本约束处理。"
        }
      },
      {
        "name": "pipx",
        "repo": "pypa/pipx",
        "stars": 13084,
        "approx": false,
        "evidence": "https://github.com/pypa/pipx/commit/0804e40807c333b5fac3a3432747054ae26eed91",
        "en": {
          "category": "Installing applications · basic terminal skills",
          "tagline": "Run a packaged command outside its source folder.",
          "use": "pipx installs an application in a dedicated virtual environment and exposes its commands through PATH. Use pipx list to inspect them.",
          "why": "Running from another directory can reveal a dependency on a local file missing from the package.",
          "help": [
            "Verify that shelf-demo appears under the expected package.",
            "Keep two tools with conflicting dependency versions in separate environments."
          ],
          "fit": "Free under MIT on Windows, macOS and Linux. Requires Python, disk space per environment and a configured PATH. Libraries imported by your code belong in the project environment.",
          "try": "In 20 minutes, run pipx install followed by the path to your own wheel in a fresh test environment. Check pipx list. Run shelf-demo from an empty folder and verify the output. Remove the test installation with pipx uninstall shelf-demo.",
          "maintenance": "On 2026-12-19 (UTC), commit 0804e408 released version 1.22.0."
        },
        "zh": {
          "category": "安装应用 · 需要基本终端操作",
          "tagline": "在源码目录之外运行打包好的命令。",
          "use": "pipx 把应用装进独立虚拟环境，通过 PATH 提供命令。用 pipx list 可以查看这些命令。",
          "why": "换到其他目录运行，能帮助发现程序依赖了未打包的本地文件。",
          "help": [
            "确认 shelf-demo 出现在预期的包名下。",
            "让两个依赖版本冲突的工具使用各自的环境。"
          ],
          "fit": "采用 MIT 许可，Windows、macOS 和 Linux 上可免费使用。需要 Python、各环境的磁盘空间和正确的 PATH 配置。自己代码要导入的库适合装在项目环境里。",
          "try": "用 20 分钟在全新测试环境中执行 pipx install，后接自己构建的 wheel 路径。检查 pipx list，在空文件夹运行 shelf-demo 并核对输出，再用 pipx uninstall shelf-demo 移除本次测试安装。",
          "maintenance": "2026-12-19（UTC）的提交 0804e408 发布了 1.22.0 版。"
        }
      }
    ]
  }
];
