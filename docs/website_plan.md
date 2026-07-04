# Auden 产品网站开发方案

## 网站目标

本网站面向康莱德比赛评委、导师、潜在用户和合作方，目标是在 30 秒内讲清 Auden 解决的问题、目标用户、产品工作方式、技术路线、当前进展和下一步验证计划。

## 页面结构

1. Hero 首屏：项目名称、一句话价值主张、产品概念图、主要跳转按钮。
2. Problem 问题：说明听障与聋哑用户在公共场景主动表达中的断点。
3. Solution 方案：展示场景先行、个体化音类、多模态确认和语音播报。
4. Product Demo 演示：用餐饮、医疗、出行三种场景展示候选表达流程。
5. Technology 技术：解释眼镜、手机、指环、个体化训练的分层架构。
6. Market & Impact 价值：说明目标用户、落地场景和待验证价值假设。
7. Roadmap 进展：区分已完成资料、孵化周重点和下一步验证。
8. Team & Contact 展示入口：作为后续接入 Demo 视频、Figma 原型和日志的入口。

## 技术选型

- 方案：Vite + React。
- 原因：结构更清晰，页面可独立维护，适合后续加入 Demo 视频、Figma 原型入口、测试日志和更复杂的交互模块。
- 图片：未使用现有宣传海报。首屏产品图由图像生成工具创建并保存到 `src/assets/auden-hero-product.png`。

## 文件结构

```text
auden-product-site/
  package.json
  vite.config.js
  index.html
  src/
    main.jsx
    App.jsx
    App.css
    index.css
    components/
      Header.jsx
      Layout.jsx
      Reveal.jsx
    data/
      siteContent.js
    pages/
      HomePage.jsx
      ProblemPage.jsx
      SolutionPage.jsx
      DemoPage.jsx
      TechnologyPage.jsx
      ImpactPage.jsx
      RoadmapPage.jsx
      TeamPage.jsx
    assets/
      auden-hero-product.png
  docs/
    website_plan.md
```

## 开发步骤

1. 阅读通用网站编程指南、Auden 项目方案和立项书。
2. 提炼比赛展示所需页面模块与文案。
3. 生成非海报类产品视觉图。
4. 创建静态网页结构、响应式样式和少量交互脚本。
5. 本地打开检查布局、导航、图片和交互。

## 验收标准

1. 首屏能说明项目名称、目标用户、核心价值和产品形态。
2. 页面包含 Problem、Solution、Demo、Technology、Impact、Roadmap。
3. 不使用 `宣传海报.jpg`。
4. 不编造市场数据、准确率、用户反馈或实验结果。
5. 手机端不横向溢出，按钮与正文不重叠。
6. 导航和场景切换按钮可点击。
7. 图片有可访问的 `alt` 文本。

## 风险和降级方案

1. 真实原型照片缺失：当前使用生成的产品概念图，后续替换为真实原型照片。
2. 用户验证数据不足：页面使用“待验证价值假设”，不写未经验证的效果数字。
3. Demo 视频未完成：当前用交互式场景面板表达流程，后续可加入视频入口。
4. 硬件小型化风险：网站明确第一版优先验证手机与指环主链路，再扩展眼镜端能力。
