# conference

[查看网站 →](https://fanxin-gmail.github.io/conference/)

跟踪 ACL、EMNLP、AAAI、ICLR、ICML、NeurIPS、WWW、CVPR、ICCV、ECCV 在 2021–2027 年的录取率与投稿数量。时间轴另含 SIGIR。

CV 领域纳入的三个会议均为 ICORE2026 A*：[CVPR](https://portal.core.edu.au/conf-ranks/604/)、[ICCV](https://portal.core.edu.au/conf-ranks/638/)、[ECCV](https://portal.core.edu.au/conf-ranks/479/)。

## 页面功能

- 两张交互趋势图，逐年标记录取率与投稿论文数量，可独立显示 / 隐藏会议，也可一键全选或取消全选。
- 投稿截止时间轴从今天起显示未来六个月内已公布、尚未截止的主会全文投稿日期。每个节点标注会议届次，筛选会议时横轴范围保持不变。
- 会议举办时间轴展示今天前后各一年的官方会期，每场会议只标记首日。两条时间轴都标出今天，共用会议筛选，点击节点可查看官方来源。
- 数据与来源默认折叠，展开后可按会议与年份筛选 55 条原始记录，每条含来源、核验日期和统计范围。
- 下载 CSV（遵循表格当前筛选）；仓库同时提供完整 JSON。
- 适配手机；数据点支持键盘 Tab / Enter / Space 操作。

## 统计方法

2021–2026 年的统计已收齐。2027 年目前仅收录 AAAI，每条曲线末端标注该会议最新数据所属年份。部分数字来自录取决定公告或参会机构报道，最终出版篇数可能不同。

ICCV 在 2021、2023、2025 年举办，ECCV 在 2022、2024、2026 年举办；其他年份没有数据点，不填零，也不补造年度记录。隔年举办的相邻两届用线连接；ICCV 最新点标注 `’25`，引线从实际 2025 年位置起画。[CVF 举办周期说明](https://www.thecvf.com/?page_id=529)。

页面和 CSV 展示录取率与投稿数量，录取数量仅保留在原始 JSON 中用于计算。投稿数量采用各届来源公布的统计口径，部分为有效投稿、送审数或 ARR 投稿池，并非统一的初始创建投稿总量；完整口径保留在 JSON 中以便追溯。

图表录取率统一按 `accepted / submissions * 100` 计算，页面显示一位小数，CSV 保留四位。`submissions` 是来源公布的**统计分母**，可能是完整投稿、有效投稿、送审论文、或 ARR 调整后的投稿池，不能假设全部为初始投稿。来源原报百分比另存为 `reportedRate`，原报率缺失为 `null`，不能以零代替。

统计范围：ACL / EMNLP 主会长短论文，AAAI Main Technical Track，ICLR / ICML / NeurIPS / WWW 主研究轨，CVPR / ICCV / ECCV 主会议。排除 Findings、独立 Position / Datasets & Benchmarks / Special 轨、Workshop、Industry、Demo 和受邀期刊论文。Poster、Spotlight、Oral 是展示形式，存在包含关系，不重复累加。

录取数使用来源公布的录取统计快照，可能与之后最终出版数不同。各届流程与分母定义有变化，录取率不适合直接作为难度或会议质量排名。

### 重要口径

- **ACL / EMNLP**：采用 ACL Anthology 程序主席序言。ARR 年份在每行说明分母调整。ACL 2024 为官方 940；EMNLP 2023 排除 58 篇受邀期刊论文，采用 1047；EMNLP 2024 采用 1271 录取决定，非后来撤稿后的 1268 出版数。
- **AAAI**：未取得主办方逐年精确总量报告，使用当届参会研究机构同期报道，页面明确标记。2021 / 2022 / 2024 多采用送审分母；2021 机构原文“超过 7911”带有近似性。不要称全部数据为主办方官方核实。
- **ICLR**：2021 主席录取公告为 860 / 2997；后来官方 fact sheet 的 total submissions 为 3014，不混用。2022 官方百分比存在轻微算术差异；页面按整数计算。2023–2025 采用官方 fact sheet / 新闻稿的数字。
- **ICML 2024**：常见 2609 / 9473 **包含 Position Papers**。主席通知邮件明确给出 Position 75 / 286，因此本项目研究轨采用 `(2609−75) / (9473−286) = 2534 / 9187`。来源为研究者上传至 OpenReview 的主席邮件存档，页面标记“主席邮件存档”；部分访问可能要求验证。官方 fact sheet 只给粗略总量。其他早期 ICML 年份使用参会研究机构同期报告，2025 录取数与官方 fact sheet 交叉核验。
- **NeurIPS 2022**：录取数取大会主席官方 highlights，分母取官方 2023 ethics review 对照表。2022 fact sheet 混合总量且有不一致数字，不用其 2905 作为主轨录取数。

### WWW 与 CV 会议来源说明

- **WWW**：2021–2023 采用参会高校或作者的同期统计，2022 另由官方 Newsletter 核对录取总量。2024 使用官方 Newsletter，2025–2026 使用程序主席序言。2021 的 357 与部分报道的 355 属于不同统计快照，不能称为最终出版数。2025 分母 2062 是剔除 desk reject 后送审数，序言原始完整投稿 2500；2026 分母 3370 是完整投稿，其中 3112 送审，两年口径不同。
- **CVPR**：2022–2026 优先采用程序主席报告、官方接受论文页及会议声明；2021 的来源和百分比差异保留在逐行记录。采用 2022 官方报告的 2064 / 8161、2023 官方的 2359 / 9155、2026 主席致辞的 4089 / 16092，不直接照搬汇总站常见的略有差异计数。
- **ICCV**：2021 采用后续官方回顾 1612 / 6152，与早期录取通知报道 1617 / 6236 不混用。2023 采用官方 Program Overview 的 2160 / 8260，分母为完整投稿；其中 8088 篇分配评审。2025 使用官方主席致辞 2701 / 11239。
- **ECCV**：2022 使用官方主席致辞及出版社的 1645 / 5804，包含 157 oral；不能误用后续历史图中仅非 oral 的 1488。2024 官方数量为 2387 / 8585，按数量计算 27.80%，同一报告另报 27.9%。2026 采用 Springer 正式论文集 2834 / 10473，保留与初期报道 2883 的阶段差异，不推断差异原因。

### 2026 年来源说明

- **ACL**：正式主席序言 2296 主会录取，不采用早期通知或汇总站的其他快照。
- **EMNLP**：正式论文集程序主席序言第 viii 页（PDF 第 8 页）确认主会 2704 / 17661，15.31%（2626 长文、78 短文）。分母包含 2033 撤稿与 1422 desk reject；May ARR 实际 committed 8642 另列，不替代该分母。Findings 2478 与受邀期刊论文不计入。此正式统计替代早期机构报道的 2719 / 17669；不推断快照差异原因。
- **AAAI**：4167 主技术轨录取，采用 Paderborn / HNI 2026-01-19 参会报告；官方开幕报告仅给约17.5%，无精确计数。
- **ICLR**：5355 录取，采用程序主席 2026-03-31 官方回顾；后续 fact sheet 的5357为另一统计快照。
- **ICML**：6352 研究论文录取，采用官方录取结果公告，该公告将 Position 轨单独列出。后续官方 fact sheet 记载6552，原因未明确，不能推断为跨轨道合计；本项目保留通知时的决定快照。
- **NeurIPS** 采用[程序主席回顾](https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-main-track-review-process/)与[官方统计表](https://media.neurips.cc/Conferences/NeurIPS2026/press/NeurIPS2026-Fact_Sheet.pdf#page=2)确认的主轨最终议程数据。有效投稿 30,709 篇，收录 7,899 篇，录取率 25.7%。早期机构报道的推荐录取数为 7,900 篇。

### 2027 年来源说明

- **AAAI** 主技术轨投稿 42,024 篇，录取 5,545 篇，录取率 13.2%。[亚琛工业大学](https://moves.rwth-aachen.de/news/2026-12-01-paper-accepted-at-aaai-27/)与[华中科技大学](https://grid.hust.edu.cn/info/1053/3088.htm)的参会报道一致，页面标为机构报道。
- **ICLR** 的[参会团队报道](https://cida.uos.ac.kr/2026/12/17/ICLR-2027-TTFS-Transformer-conversion-accepted.html)仅给出约 45,000 篇投稿和约 24% 的录取率。等核实同一统计口径下的确切投稿数和录取数后再收录。

最近一次更新为 **2026-12-26**。逐条核验日期和来源见 [data/conferences.json](data/conferences.json)。

## 更新数据

1. 修改 `data/conferences.json`。每条保留 `conference`、`year`、`accepted`、`submissions`、`reportedRate`、`scope`、`note`、`sources`、`verifiedAt`。
2. 优先使用官方程序主席报告、统计表、新闻稿；需要机构报道或原始通知存档时，分别标记 `institution` 或 `archive`，并说明证据的限制。`official` 不能用于普通汇总站。
3. 更新对应记录的核验日期及顶层 `updatedAt`。新增会议时增加 `conferences` 元信息。隔年会议用 `eventYears` 列出窗口内的举办年份。只有窗口最后一年可以暂缺数据，在 `window.pending` 中列出当年举办但统计尚待核实的会议，补入数据时同步移除对应会议名。未举办的年份留空。
4. 运行 `node scripts/validate-data.mjs --write-csv` 生成可独立下载的 CSV，再运行 `node scripts/validate-data.mjs` 验证。检查 `node --check app.js`。
5. 提交并推送到 `main`。GitHub Pages 从 `main` 根目录自动发布，GitHub Actions 验证数据完整性、唯一性、来源字段及 CSV 一致性。

这是可持续维护的人工核验数据集，**未配置自动抓取或定期更新任务**。源站口径变化需要人工核对；不要无审查地用网页篇数覆盖历史录取决定数。

## 投稿截止时间轴

[data/deadlines.json](data/deadlines.json) 按会议名和届次（`edition`）逐条维护，可同时收录多届。按官网公布的主会或主研究轨全文截止时间添加记录。ACL 和 EMNLP 采用最后一个符合该届资格的 ARR 全文投稿截止时间，WWW 采用主研究轨长文截止时间。待公布或该届未举办的会议直接省略。

每条记录保留会议名、官方日历日期、截止时刻、原始时区和官网链接。官网只给出 AoE 日终时，显示原日期及「AoE 日终」，以次日 00:00 AoE 作为关闭边界。官网仅公布日期时，将 `deadlineAt` 设为 `null`，显示「时刻未公布」，保留至浏览器当地的该日期结束。例如 [EMNLP 2027](https://2027.emnlp.org/#important-dates) 已公布 ARR 投稿日期为 4 月 5 日，具体时刻待确认。更新时核对官网，修改 `updatedAt` 并运行 `node scripts/validate-data.mjs`。

以浏览器当地的今天为起点，截止日期最晚可到六个月后的同日（含当天），目标月份没有该日时取月末。页面每分钟按官网截止时刻移除已截止的节点。若本地已跨日而 AoE 尚未截止，节点保留在今天的位置，仍显示官网日期及原时区。

## 会议举办时间轴

[data/conference-starts.json](data/conference-starts.json) 跨届记录各场会议的官方会期与来源。图中仅标起始日期，结束日期用于判断是否仍在举办。多会场会议只显示一条记录，以主办方公布的最早开场和最晚结束为准。官网仅给出月份或未公布具体日期时，暂不添加节点。今天以浏览器的当地日期为准。

## 本地预览

无需安装依赖或构建。于仓库目录运行 `python3 -m http.server 8765`，访问 `http://localhost:8765`。请使用 HTTP 预览，直接双击 HTML 的 `file://` 模式会阻止浏览器读取 JSON。

图表由原生 SVG / JavaScript 绘制，无第三方图表运行库。使用系统字体，无外部字体请求。GitHub Pages 设为 `Deploy from a branch` → `main` → `/ (root)`。
