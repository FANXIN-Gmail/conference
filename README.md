# 主会长文录用率、投稿量与全文截稿日期

[查看网页](https://fanxin-gmail.github.io/conference/)

页面显示主会长文录用率与投稿量两张年度趋势图，以及未来半年内尚未截止的主会全文投稿时间轴。三者共用会议筛选。悬停或聚焦数据点可查看录用率、录用数与投稿量，点击可突出显示对应年份。SIGIR 仅有截稿日期。

页面不展示会议举办时间、数据来源或下载入口。来源链接保留在维护用的原始记录里，网页不加载会期文件或 CSV。

## 投稿截止时间轴

[data/deadlines.json](data/deadlines.json) 按会议名和届次（`edition`）逐条维护，可同时收录多届。按官网公布的主会或主研究轨全文截止时间添加记录。ACL 和 EMNLP 采用最后一个符合该届资格的 ARR 全文投稿截止时间，WWW 采用主研究轨长文截止时间。待公布或该届未举办的会议直接省略。

每条记录保留会议名、官方日历日期、截止时刻、原始时区和官网链接。官网只给出 AoE 日终时，显示原日期及「AoE 日终」，以次日 00:00 AoE 作为关闭边界。官网仅公布日期时，将 `deadlineAt` 设为 `null`，显示「时刻未公布」，保留至浏览器当地的该日期结束。例如 [EMNLP 2027](https://2027.emnlp.org/#important-dates) 已公布 ARR 投稿日期为 4 月 5 日，具体时刻待确认。更新时核对官网，修改 `updatedAt` 并运行 `node scripts/validate-data.mjs`。

以浏览器当地的今天为起点，截止日期最晚可到六个月后的同日（含当天），目标月份没有该日时取月末。页面每分钟按官网截止时刻移除已截止的节点。若本地已跨日而 AoE 尚未截止，页面仍显示官网日期及原时区。

## 本地预览

无需安装依赖或构建。于仓库目录运行 `python3 -m http.server 8765`，访问 `http://localhost:8765`。请使用 HTTP 预览，直接双击 HTML 的 `file://` 模式会阻止浏览器读取 JSON。

运行 `node scripts/validate-data.mjs`、`node --check app.js` 和 `node --check timeline.mjs` 检查数据与脚本。推送到 `main` 后，GitHub Pages 从仓库根目录发布。

## 历史统计档案

**两张图都只统计主会正式长文。** ACL 和 EMNLP 只取 Main Conference 的 Long Paper。采用统一研究论文格式的会议，取主会标准研究全文，包括 AAAI 的 Main Technical Track、ICLR / ICML / NeurIPS / WWW 的主研究轨和 CVPR / ICCV / ECCV 主会。

- 分子和分母同时排除 Short、Findings、Tiny Papers、Workshop、Industry、Demo、受邀期刊论文，以及独立的 Position、Datasets & Benchmarks 和其他特别轨。主轨内的研究主题保留。Oral、Spotlight、Poster 属于展示形式，每篇论文只计一次。
- 录用率按 `100 × accepted / submissions` 计算，图表保留一位小数，[CSV](data/conferences.csv) 保留四位。[JSON](data/conferences.json) 另存录用数、逐届口径、来源、核验日期和原报百分比 `reportedRate`。缺少原报百分比时记为 `null`。
- 各届分母沿用对应来源的完整投稿、有效投稿、送审数或 ARR 调整后的投稿池。撤稿和直接拒稿的处理因届次而异。录用决定与最终出版数量也可能有差异，跨年比较时需留意。
- 无法同时确认主会长文录用数和同口径投稿数时，两张图留空，CSV 省略该届。图中缺数届次不补零、不跨届连线。ICCV 和 ECCV [隔年举办](https://www.thecvf.com/?page_id=529)，按相邻举办届次连接。

### ACL 和 EMNLP 长文统计

| 会议 | 主会录用 | 长文投稿 | 录用率 | 统计依据 |
| --- | ---: | ---: | ---: | --- |
| ACL 2021 | 571 | 2,327 | 24.5% | [主席报告表 1，Long 行](https://www.aclweb.org/adminwiki/images/0/04/ACL-IJCNLP_2021_Program_Chair_Report.pdf#page=17) |
| ACL 2023 | 910 | 3,872 | 23.5% | [主席序言](https://aclanthology.org/2023.acl-long.0.pdf#page=10)，直接投稿 3,601 篇，ARR 转投 271 篇 |
| EMNLP 2021 | 650 | 2,540 | 25.6% | [主会送审统计表](https://aclanthology.org/2021.emnlp-main.0.pdf#page=5)，按表中口径，分子和分母均排除下一页另列的 ARR 试点 |
| EMNLP 2022 | 715 | 3,242 | 22.1% | [主席序言](https://aclanthology.org/2022.emnlp-main.0.pdf#page=7)，含 ARR 转投 |
| EMNLP 2023 | 901 | 3,868 | 23.3% | [主席序言](https://aclanthology.org/2023.emnlp-main.0.pdf#page=7)，含 ARR 转投 |
| EMNLP 2026 | 2,626 | 16,503 | 15.9% | [主会长文录用数](https://aclanthology.org/2026.emnlp-main.0.pdf#page=8)与[ARR 分轮次 Long 列](https://aclanthology.org/2026.emnlp-main.0.pdf#page=9)，含撤稿及直接拒稿 |

### 缺少可比数据的届次

下列届次的核验理由和原始链接保留在 `window.unavailable`，不参与统计。

- **ACL 2022** 的[程序主席报告第 3.4 节](https://docs.google.com/document/d/1NMuyNOMQD4Xt-tqh4CgiTYEkyhFAQBGFwcyfUCi2obc/edit?usp=sharing)另列了评审后确认投给 ACL 的 1,577 篇长文。历史对比采用更大的 ARR 投稿池，其中的长文数尚未核实。
- **ACL 2024–2026、EMNLP 2024–2025** 缺少与主会长文录用数对应的 ARR 长文投稿数。长短文合计数和论文集篇数都不能代替分母。
- **AAAI 2021–2023** 的机构报道未明确拆分主技术轨与特别轨。[AAAI Press 逐轨论文集](https://aaai.org/proceeding/aaai-37-2023/)可核对出版数，无法还原对应的投稿数。

### 重要口径

- **AAAI** 采用主技术轨统计，部分精确数字来自参会机构同期报道。2024 年以 9,862 篇送审论文为分母，[主轨录用名单](https://aaai.org/wp-content/uploads/2023/12/Main-Track.pdf)列出 2,342 篇。
- **ICLR** 2021 主席录取公告为 860 / 2997，后来官方 fact sheet 的 total submissions 为 3014，不混用。2022 官方百分比存在轻微算术差异，CSV 按整数计算。2023–2025 采用官方 fact sheet / 新闻稿的数字。
- **ICML 2024** 常见 2609 / 9473 **包含 Position Papers**。主席通知邮件明确给出 Position 75 / 286，因此本项目研究轨采用 `(2609−75) / (9473−286) = 2534 / 9187`。来源为研究者上传至 OpenReview 的主席邮件存档，原始数据标记“主席邮件存档”。部分访问可能要求验证。官方 fact sheet 只给粗略总量。其他早期 ICML 年份使用参会研究机构同期报告，2025 录取数与官方 fact sheet 交叉核验。
- **NeurIPS 2022** 录取数取大会主席官方 highlights，分母取官方 2023 ethics review 对照表。2022 fact sheet 混合总量且有不一致数字，不用其 2905 作为主轨录取数。

### WWW 与 CV 会议来源说明

- **WWW** 2021–2023 采用参会高校或作者的同期统计，2022 另由官方 Newsletter 核对录取总量。2024 使用官方 Newsletter，2025–2026 使用程序主席序言。2021 的 357 与部分报道的 355 属于不同统计快照，不能称为最终出版数。2025 分母 2062 是剔除 desk reject 后送审数，序言原始完整投稿 2500。2026 分母 3370 是完整投稿，其中 3112 送审，两年口径不同。
- **CVPR** 2022–2026 优先采用程序主席报告、官方接受论文页及会议声明。2021 按[中国计算机学会《顶会观察》](https://tc.ccf.org.cn/upload/resources/file/2021/09/27/171509.pdf#page=23)记录的 1,661 篇录用和 7,039 篇有效投稿重算为 23.6%。采用 2022 官方报告的 2064 / 8161、2023 官方的 2359 / 9155、2026 主席致辞的 4089 / 16092，不直接照搬汇总站常见的略有差异计数。
- **ICCV** 2021 采用后续官方回顾 1612 / 6152，与早期录取通知报道 1617 / 6236 不混用。2023 采用官方 Program Overview 的 2160 / 8260，分母为完整投稿。其中 8088 篇分配评审。2025 使用官方主席致辞 2701 / 11239。
- **ECCV** 2022 使用官方主席致辞及出版社的 1645 / 5804，包含 157 oral。不能误用后续历史图中仅非 oral 的 1488。2024 官方数量为 2387 / 8585，按数量计算 27.80%，同一报告另报 27.9%。2026 采用 Springer 正式论文集 2834 / 10473，保留与初期报道 2883 的阶段差异，不推断差异原因。

### 2026 年来源说明

- **AAAI** 4167 主技术轨录取，采用 Paderborn / HNI 2026-01-19 参会报告。官方开幕报告仅给约17.5%，无精确计数。
- **ICLR** 5355 录取，采用程序主席 2026-03-31 官方回顾。后续 fact sheet 的5357为另一统计快照。
- **ICML** 6352 研究论文录取，采用官方录取结果公告，该公告将 Position 轨单独列出。后续官方 fact sheet 记载6552，原因未明确，不能推断为跨轨道合计。本项目保留通知时的决定快照。
- **NeurIPS** 采用[程序主席回顾](https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-main-track-review-process/)与[官方统计表](https://media.neurips.cc/Conferences/NeurIPS2026/press/NeurIPS2026-Fact_Sheet.pdf#page=2)确认的主轨最终议程数据。有效投稿 30,709 篇，收录 7,899 篇，录取率 25.7%。早期机构报道的推荐录取数为 7,900 篇。

### 2027 年来源说明

- **AAAI** 主技术轨投稿 42,024 篇，录用 5,545 篇，录用率 13.2%。[西北大学](https://cs.nwu.edu.cn/info/1070/2439.htm)、[亚琛工业大学](https://moves.rwth-aachen.de/news/2026-12-01-paper-accepted-at-aaai-27/)与[华中科技大学](https://grid.hust.edu.cn/info/1053/3088.htm)的参会报道一致。
- **ICLR** 按 [2027 主会投稿规则](https://iclr.cc/Conferences/2027/AuthorGuidelines)和 [OpenReview 公开记录存档](https://huggingface.co/datasets/nielsr/iclr-2027-reviews/tree/9327bcfeb5c759588e93a604557e80a186d9e612/data)统计。2026-12-20 的存档中，`ICLR.cc/2027/Conference` 共 42,762 个独立投稿 ID。只计 10,876 篇 Accept，录用率为 **25.4%**。另有 19 篇 Conditional Accept、22,056 篇 Reject、7,561 篇撤稿和 2,250 篇直接拒稿，均只计入分母。结果与[首尔大学 NXC 实验室记录](https://nxc.snu.ac.kr/publications)一致。该数字为按公开决定计算的结果，尚待程序主席汇总。

最近一次更新为 **2026-12-28**。逐条核验日期和来源见 [data/conferences.json](data/conferences.json)。

### 更新历史统计档案

1. 修改 `data/conferences.json`。每条保留 `conference`、`year`、`accepted`、`submissions`、`reportedRate`、`scope`、`note`、`sources`、`verifiedAt`。先核对篇幅和轨道，`scope` 以「主会长文」或「主会研究全文」开头。必要时用 `displayNote` 简短说明数据点的特殊口径。
2. 优先使用官方程序主席报告、统计表或新闻稿。机构报道和原始通知存档分别标记 `institution` 和 `archive`，并说明证据的限制。
3. 更新核验日期和顶层 `updatedAt`。隔年会议用 `eventYears` 列出窗口内举办年份。末年待发布的会议列入 `window.pending`，已核验但无法计算的届次在 `window.unavailable` 记录会议、年份、原因、来源和核验日期。补入数据时同步移除相应占位记录。
4. 运行 `node scripts/validate-data.mjs --write-csv` 生成可独立下载的 CSV，再运行 `node scripts/validate-data.mjs` 验证。检查 `node --check app.js`。
5. 提交并推送到 `main`。GitHub Pages 从 `main` 根目录自动发布，GitHub Actions 验证数据完整性、唯一性、来源字段及 CSV 一致性。

网站数据由人工核验后更新。来源口径变化时，先核实分子、分母和统计时间，再调整历史数据。
