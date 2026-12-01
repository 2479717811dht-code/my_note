---
layout: home

hero:
  name: "My Note"
  text: "AR15LAL"
  tagline: "一个没有对象的野指针 · 浙江大学计算机系数字花园"
  image:
    src: /cute.gif
    alt: "Digital Garden Mascot"
  actions:
    - theme: brand
      text: "这学期的笔记"
      link: /Guide/semester
    - theme: alt
      text: "GitHub 仓库 ✦"
      link: https://github.com/2479717811dht-code/my_note

features:
  - icon: "🧭"
    title: "Course Map · 知识图谱"
    details: "课程脉络与全局导航，系统化梳理大学计算机专业知识图谱与选课逻辑"
    link: /Guide/logic
    linkText: "探索知识图谱"

  - icon: "💻"
    title: "Theory Notes · 专业理论"
    details: "理论课深度笔记，涵盖高阶数据结构、计算机组成、9章完备概率统计与普通物理"
    link: /Theory/
    linkText: "阅读理论课"

  - icon: "🧪"
    title: "Engineering Lab · 实验与课设"
    details: "实验实战与设计报告，涵盖 DLD/CO 硬件、大作业算法研讨与 14 项物理实验"
    link: /Lab/
    linkText: "进入实验集"

  - icon: "☕"
    title: "Take a Break · 摸鱼小憩"
    details: "在学术与代码间隙停下脚步，赛博木鱼、贪吃蛇、2048 与心境随笔"
    link: /Break/
    linkText: "呼吸片刻"
---

<div class="garden-badge-wrap">
  <div class="garden-badge">✨ 欢迎步入我的数字花园 · Digital Garden</div>
</div>

<div class="garden-quote-box">
  <div class="garden-quote-title">Moonlight & Starlight</div>
  <div class="garden-quote-content">
    "I got you, moonlight, you're my starlight. 在月光下与你紧紧相拥,你就是我的熠熠星辉."
  </div>
</div>

<HomeIntro />

## 找一门课 · Course & Notes Hub

涵盖理论专业课,数理基础,工程实验与后花园,全景速达:

<CourseMatrix />

## 阅览与排版特性 · Features

全站面向学术专业笔记体验深度调校,具备以下核心阅读特性:

<div class="features-bento-grid">
  <div class="feature-bento-card">
    <div class="feature-icon-box">📐</div>
    <div class="feature-content">
      <span class="feature-title">LaTeX 公式全量排版</span>
      <span class="feature-desc">复杂数学推导,渐近算法复杂度与概率分布模型清晰呈现</span>
    </div>
  </div>

  <div class="feature-bento-card">
    <div class="feature-icon-box">📊</div>
    <div class="feature-content">
      <span class="feature-title">Mermaid 动态图表</span>
      <span class="feature-desc">有限状态机 FSM,流水线数据通路与系统流程图原生直观解析</span>
    </div>
  </div>

  <div class="feature-bento-card">
    <div class="feature-icon-box">🎵</div>
    <div class="feature-content">
      <span class="feature-title">沉浸式伴读音乐</span>
      <span class="feature-desc">右上角治愈旋律一键启停,光环微律动陪伴深夜专注推导</span>
    </div>
  </div>

  <div class="feature-bento-card">
    <div class="feature-icon-box">📑</div>
    <div class="feature-content">
      <span class="feature-title">印鉴式层级导读目录</span>
      <span class="feature-desc">笔记保留 [toc] 自动构建树状速览,双侧目录无缝锚点跳转</span>
    </div>
  </div>
</div>

<div class="garden-banner-card">
  <img :src="withBase('/indexPerson.png')" alt="Always With You" class="garden-banner-img" />
</div>

## 学习心法 · Philosophy

<div class="garden-quote-box">
  <div class="garden-quote-title">格物致知 · 体系化推导</div>
  <div class="garden-quote-content">
    "学习不是把零碎的概念机械背诵,而是逐渐建立起能够自己推导,解释与解决真实工程问题的思维框架.纸上得来终觉浅,绝知此事要躬行."
  </div>
</div>

## 轻松一刻 · Memes

代码推导写累了?让思绪随奔跑的脚步放个假 ~

<div class="garden-meme-gallery">
  <div class="garden-meme-item">
    <img :src="withBase('/pig_to_right.gif')" alt="奔跑吧1" />
  </div>
  <div class="garden-meme-item">
    <img :src="withBase('/pig_to_left.gif')" alt="奔跑吧2" />
  </div>
</div>

<div class="lebron-motto">
  <div class="motto-crown-icon">👑</div>
  <div class="motto-tagline">STRIVE FOR GREATNESS · 追求伟大</div>
  <div class="motto-quote-en">"In Northeast Ohio, nothing is given. Everything is earned. You work for what you have."</div>
  <div class="motto-quote-cn">"在俄亥俄州东北部,没有什么是理所当然给予你的,一切都必须靠自己去赢取.唯有拼尽全力,方能追求伟大."</div>
  <div class="motto-author">-- LeBron Raymone James Sr. 👑</div>
</div>

<script setup>
import { withBase } from 'vitepress'
import PetalRain from './.vitepress/theme/PetalRain.vue'
import HomeIntro from './.vitepress/theme/HomeIntro.vue'
</script>

<PetalRain />
