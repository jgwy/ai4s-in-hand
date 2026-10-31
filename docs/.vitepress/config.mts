import { defineConfig } from 'vitepress'

const isEdgeOne = process.env.EDGEONE === '1'
const baseConfig = isEdgeOne ? '/' : '/ai4s-in-hand/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI4S in Hand',
  description: '从科学问题到自主发现的 AI for Science 实践教程',
  base: baseConfig,
  cleanUrls: true,
  // 内部规划文档不进入公开站点
  srcExclude: ['superpowers/**'],
  lastUpdated: true,
  markdown: {
    math: true
  },
  themeConfig: {
    logo: '/datawhale-logo.png',
    nav: [
      { text: '学习地图', link: '/preface/' },
      {
        text: '双入口',
        items: [
          { text: 'Science 背景：AI 补给', link: '/part1-ai-foundations/' },
          { text: 'AI 背景：Science 补给', link: '/part2-science-foundations/' },
          { text: '共同合流：科研新范式', link: '/part3-research-paradigm/' }
        ]
      },
      { text: '综合项目', link: '/projects/' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换'
            }
          }
        }
      }
    },
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '项目首页', link: '/' },
          { text: '第 0 章：AI4S 学习地图', link: '/preface/' }
        ]
      },
      {
        text: '第一部分：AI 补给',
        items: [
          { text: '部分导读与章节地图', link: '/part1-ai-foundations/' },
          { text: '第 1 章：科学问题与学习任务', link: '/part1-ai-foundations/problem-to-task' },
          { text: '第 2 章：科学数据与可信基线', link: '/part1-ai-foundations/data-and-baselines' },
          { text: '第 3 章：科学结构深度学习', link: '/part1-ai-foundations/structured-deep-learning' },
          { text: '第 4 章：科学机器学习', link: '/part1-ai-foundations/scientific-ml' },
          { text: '第 5 章：从预测到决策', link: '/part1-ai-foundations/decision-and-discovery' }
        ]
      },
      {
        text: '第二部分：Science 补给',
        items: [
          { text: '部分导读与章节地图', link: '/part2-science-foundations/' },
          { text: '第 6 章：科学方法与可信验证', link: '/part2-science-foundations/scientific-method' },
          { text: '第 7 章：数学 🚧', link: '/part2-science-foundations/mathematics' },
          { text: '第 8 章：物理', link: '/part2-science-foundations/physics' },
          { text: '第 9 章：力学与工程 🚧', link: '/part2-science-foundations/mechanics' },
          { text: '第 10 章：化学与分子', link: '/part2-science-foundations/chemistry' },
          { text: '第 11 章：材料科学', link: '/part2-science-foundations/materials' },
          { text: '第 12 章：生命科学', link: '/part2-science-foundations/life-sciences' },
          { text: '第 13 章：经典 AI4S 案例对照', link: '/part2-science-foundations/classic-ai4s' }
        ]
      },
      {
        text: '第三部分：科研新范式',
        items: [
          { text: '部分导读与章节地图', link: '/part3-research-paradigm/' },
          { text: '第 14 章：科研知识与文献智能', link: '/part3-research-paradigm/literature-intelligence' },
          { text: '第 15 章：提出研究问题', link: '/part3-research-paradigm/research-questions' },
          { text: '第 16 章：AI 辅助计算研究', link: '/part3-research-paradigm/computational-research' },
          { text: '第 17 章：高通量与自动化实验室', link: '/part3-research-paradigm/automated-labs' },
          { text: '第 18 章：自主发现闭环', link: '/part3-research-paradigm/autonomous-discovery' },
          { text: '第 19 章：写作、评审与传播', link: '/part3-research-paradigm/writing-and-review' },
          { text: '第 20 章：可信与负责任 AI4S', link: '/part3-research-paradigm/responsible-ai4s' },
          { text: '第 21 章：综合项目', link: '/part3-research-paradigm/capstone' }
        ]
      },
      {
        text: '项目与附录',
        items: [
          { text: '综合项目', link: '/projects/' },
          { text: '引用与事实核验', link: '/appendices/references' },
          { text: '可复现性规范', link: '/appendices/reproducibility' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/jgwy/ai4s-in-hand' }
    ],
    editLink: {
      pattern: 'https://github.com/jgwy/ai4s-in-hand/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    lastUpdated: {
      text: '最后更新于'
    },
    outline: {
      label: '本页目录',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    footer: {
      message: '本教程仍在持续核验与完善中。',
      copyright: '采用 CC BY-NC-SA 4.0 许可协议'
    }
  }
})
