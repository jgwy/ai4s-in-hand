<h1 align="center">AI4S in Hand（⚠️ Alpha内测版）</h1>

<p align="center"><strong>从科学问题到自主发现的 AI for Science 实践教程</strong></p>

> [!CAUTION]
> ⚠️ Alpha内测版本警告：此为早期内部构建版本，尚不完整且可能存在错误，欢迎大家提Issue反馈问题或建议。

AI4S in Hand 面向想进入 AI for Science（AI4S）的跨学科学习者。它不试图把自然科学压缩成术语表，也不重复一套通用机器学习课程，而是回答一个更实际的问题：

> 怎样把科学问题转化为可计算、可验证的 AI 任务，并让 AI 参与文献、假设、计算、实验与证据核验组成的科研循环？

本项目的学习终点不是“知道一些 AI4S 名词”，而是完成一个**可运行、可解释、可复现、带证据链的最小科学发现闭环**。

## 为什么是“双入口、同出口”

AI4S 的学习者经常卡在不同位置：Science 背景读者知道问题为何重要，却未必熟悉机器学习；AI 背景读者会训练模型，却未必理解科学变量、约束和验证逻辑。全书因此提供两个入口：

```text
Science 背景 ──→ 第一部分：AI 补给 ─────┐
                                      ├──→ 第三部分：AI 驱动科研新范式
AI 背景 ──────→ 第二部分：Science 补给 ─┘
```

- **Science 背景路线：**序章 → 第一部分全部 → 第 6、13 章及一个跨领域章 → 第三部分；
- **AI 背景路线：**序章 → 第二部分全部 → 第 4、5 章 → 第三部分；
- **完整路线：**序章 → 第一部分 → 第二部分 → 第三部分。

两条路线不是两套互不相干的教材。它们共享任务语言、贯穿案例和质量标准，并在第三部分汇合。

## 你将获得什么

完成核心内容后，你应该能够：

1. 把科学问题拆解为预测、模拟、生成、逆问题、优化或序贯决策任务；
2. 为科学数据选择合适的表示、划分、基线、指标和不确定性表达；
3. 识别数据泄漏、错误外推、引用幻觉和“高分即发现”等常见陷阱；
4. 理解物理先验、科学约束、实验验证和证据质量为何决定模型是否可信；
5. 使用代理模型、主动学习或贝叶斯优化搭建虚拟实验闭环；
6. 使用带来源追踪的方法完成文献检索与证据综合；
7. 区分自动化、自治和科学发现，并为 AI 辅助研究保留人类审查与可复现记录。

## 在线阅读

https://jgwy.github.io/ai4s-in-hand/

## 目录与进度

全书共 22 章，分为序章和三个部分。第二部分按学科分章，由对应学科背景的作者撰写。

| 章节 | 所属部分 | 状态 |
| --- | --- | :---: |
| [第 0 章 AI4S 学习地图](docs/preface/index.md) | 序章 | ✍️ |
| [第 1 章 科学问题与学习任务](docs/part1-ai-foundations/problem-to-task.md) | 第一部分 | ✍️ |
| [第 2 章 科学数据与可信基线](docs/part1-ai-foundations/data-and-baselines.md) | 第一部分 | ✍️ |
| [第 3 章 科学结构深度学习](docs/part1-ai-foundations/structured-deep-learning.md) | 第一部分 | ✍️ |
| [第 4 章 科学机器学习](docs/part1-ai-foundations/scientific-ml.md) | 第一部分 | ✍️ |
| [第 5 章 从预测到决策](docs/part1-ai-foundations/decision-and-discovery.md) | 第一部分 | ✍️ |
| [第 6 章 科学方法与可信验证](docs/part2-science-foundations/scientific-method.md) | 第二部分 | ✍️ |
| [第 7 章 数学](docs/part2-science-foundations/mathematics.md) | 第二部分 | 🚧 |
| [第 8 章 物理](docs/part2-science-foundations/physics.md) | 第二部分 | ✍️ |
| [第 9 章 力学与工程](docs/part2-science-foundations/mechanics.md) | 第二部分 | 🚧 |
| [第 10 章 化学与分子](docs/part2-science-foundations/chemistry.md) | 第二部分 | ✍️ |
| [第 11 章 材料科学](docs/part2-science-foundations/materials.md) | 第二部分 | ✍️ |
| [第 12 章 生命科学](docs/part2-science-foundations/life-sciences.md) | 第二部分 | ✍️ |
| [第 13 章 经典 AI4S 案例对照](docs/part2-science-foundations/classic-ai4s.md) | 第二部分 | ✍️ |
| [第 14 章 科研知识与文献智能](docs/part3-research-paradigm/literature-intelligence.md) | 第三部分 | ✍️ |
| [第 15 章 提出研究问题](docs/part3-research-paradigm/research-questions.md) | 第三部分 | ✍️ |
| [第 16 章 AI 辅助计算研究](docs/part3-research-paradigm/computational-research.md) | 第三部分 | ✍️ |
| [第 17 章 高通量与自动化实验室](docs/part3-research-paradigm/automated-labs.md) | 第三部分 | ✍️ |
| [第 18 章 自主发现闭环](docs/part3-research-paradigm/autonomous-discovery.md) | 第三部分 | ✍️ |
| [第 19 章 写作、评审与传播](docs/part3-research-paradigm/writing-and-review.md) | 第三部分 | ✍️ |
| [第 20 章 可信与负责任 AI4S](docs/part3-research-paradigm/responsible-ai4s.md) | 第三部分 | ✍️ |
| [第 21 章 综合项目](docs/part3-research-paradigm/capstone.md) | 第三部分 | ✍️ |

状态说明：✍️ 可试读的 Alpha 初稿，仍待领域专家和社区共同审阅；🚧 撰写中。

## 贯穿案例

- **分子或材料性质预测与序贯筛选：**贯穿数据表示、结构感知模型、可信划分、不确定性、贝叶斯优化和虚拟实验闭环；
- **动力系统或 PDE 代理模型：**贯穿数值模拟、物理约束、代理模型、外推和物理一致性评价；
- **蛋白质预训练表示迁移（扩展）：**展示科学基础模型的使用方式，不要求从头训练大模型。

核心实验优先支持 CPU 或免费 Notebook 环境。当前提供三个已从头执行的教学 Notebook：

- [科学数据划分与可信基线](notebooks/part1/02_scientific_data_baseline.ipynb)
- [动力系统代理的插值与外推](notebooks/part1/04_dynamics_surrogate.ipynb)
- [有限预算序贯筛选](notebooks/part1/05_sequential_screening.ipynb)

它们使用确定性合成数据演示评估逻辑，不把教学结果外推为真实分子、材料或物理系统的性能结论。

## 本地阅读

需要 Node.js 18 或更高版本。

```bash
npm install
npm run docs:dev      # 本地预览
npm run docs:build    # 构建静态站点
```

## 写作与引用原则

- 先讲科学问题，再引入方法；每个高级方法都要和简单基线比较；
- 重要事实回到原始论文、勘误、DOI、官方文档或机构来源；
- 同时说明数据划分、指标、适用范围、失败案例和证据质量；
- 区分已证实能力、研究原型与未来设想；
- 不把模型生成的文本、产品宣传或单次演示直接当作科学证据；
- 自动化实验室以架构、虚拟实验和安全设计为主，不提供缺乏安全条件的危险实验操作指引。

详细规则见[引用与事实核验](docs/appendices/references.md)和[可复现性规范](docs/appendices/reproducibility.md)。

## 参与贡献

- 如果你发现了一些问题，可以提 Issue 进行反馈，如果提完没有人回复你可以联系[保姆团队](https://github.com/datawhalechina/DOPMC/blob/main/OP.md)的同学进行反馈跟进~
- 如果你想参与贡献本项目，可以提 Pull Request，如果提完没有人回复你可以联系[保姆团队](https://github.com/datawhalechina/DOPMC/blob/main/OP.md)的同学进行反馈跟进~
- 如果你对 Datawhale 很感兴趣并想要发起一个新的项目，请按照 [Datawhale 开源项目指南](https://github.com/datawhalechina/DOPMC/blob/main/GUIDE.md)进行操作即可~

## 贡献者名单

| 姓名 | 职责 | 简介 |
| :---- | :---- | :---- |
| 张正明（[@jgwy](https://github.com/jgwy)） | 项目负责人 | Datawhale 意向成员，东南大学化学化工学院本科生 |

## 关注我们

<div align=center>
<p>扫描下方二维码关注公众号：Datawhale</p>
<img src="https://raw.githubusercontent.com/datawhalechina/pumpkin-book/master/res/qrcode.jpeg" width = "180" height = "180">
</div>

## LICENSE

本作品采用 [CC BY-NC-SA 4.0](http://creativecommons.org/licenses/by-nc-sa/4.0/) 许可协议。
