# SEAN · 王一帆

[浏览作品集](https://seanfan1228-a11y.github.io/) · [精选项目](https://seanfan1228-a11y.github.io/#projects) · [经历与技能](https://seanfan1228-a11y.github.io/#experience)

关注 AI 解决方案、FDE 和 AI Agent 应用开发。三个项目分别展示了怎样核对保险问答的条款依据、追溯多智能体投研结论，以及复盘股票筛选结果。

| 项目 | 作品集详情 | 交互演示 |
| --- | --- | --- |
| 保险垂域知识库 RAG 问答系统 | [检索设计与效果评测](https://seanfan1228-a11y.github.io/insurance-rag.html) | [体验问答](https://seanfan1228-a11y.github.io/insurance-rag-python/) |
| Multi-Agent 金融投研工作台 | [研究分工与策略复盘](https://seanfan1228-a11y.github.io/quant.html) | [打开投研工作台](https://seanfan1228-a11y.github.io/quant-research-workbench/) |
| A 股筛选与相对强弱分析 | [筛选逻辑与市场对照](https://seanfan1228-a11y.github.io/market-screening.html) | [体验行情筛选](https://seanfan1228-a11y.github.io/market-screening-demo.html) |

## 维护网站

GitHub Pages 从 `main` 分支根目录发布，无需安装依赖。直接在 GitHub 打开文件，点击铅笔修改，选择 **Commit changes** 提交到 `main`。在 [Actions](https://github.com/seanfan1228-a11y/seanfan1228-a11y.github.io/actions) 可查看发布进度。

| 更新内容 | 对应文件 |
| --- | --- |
| 首页、项目卡片、实习和技能 | [index.html](index.html) 中的 `hero`、`projects`、`experience`、`skills` 区域 |
| 项目详情 | [insurance-rag.html](insurance-rag.html)、[quant.html](quant.html)、[market-screening.html](market-screening.html) |
| 图片和公开版简历 | [assets](assets/) 下的同名文件，简历为 `yifan-wang-resume.pdf` |
| 颜色、排版和交互 | [styles.css](styles.css)、[portfolio.js](portfolio.js)、[art.js](art.js) |

新增项目时，先将图片放入 `assets/`，再在 `index.html` 的精选项目中复制一整段 `<article class="showcase" …>…</article>`。为新项目设置独立的标题、ID 和关联标签，替换图集、说明及目标链接。如需详情页，可沿用现有详情页结构。

独立 Demo 由各自的项目仓库发布。仅调整 Demo 内容时，原链接保持不变即可。仓库及其历史记录公开，只提交可公开展示的材料。
