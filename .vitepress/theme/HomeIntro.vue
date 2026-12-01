<script setup>
import { withBase } from 'vitepress'
const updates = [
  { code: 'CO', title: '计组：期末复习', detail: '流水线、计算题、控制信号和易错点', link: '/Theory/Computer_Organization_Final/' },
  { code: 'PMS', title: '概率统计：按章练习', detail: '第 1—9 章题目、解析和知识点索引', link: '/Theory/Probability_Practice/' },
  { code: 'ADS', title: 'ADS：讨论与作业', detail: '装箱、背包、匹配和 MaxCut', link: '/Theory/ADS_Discussions/' },
  { code: 'PHY', title: '普物 II：公式与实验', detail: '电磁学速查、PN 结和拍频测量', link: '/Theory/Physics_II_Review/' }
]
</script>

<template>
  <div class="home-intro">
    <section class="home-hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> AR15LAL / ZJU · 2025</p>
        <h1 id="home-title">学过的东西，<br><span>在这里留一份。</span></h1>
        <p class="hero-description">一些课程笔记、实验记录，和没来得及整理完的想法。<br class="desktop-break">慢慢补，慢慢改。</p>
        <div class="hero-actions">
          <a class="primary-link" :href="withBase('/Guide/semester.html')">这学期的笔记 <span aria-hidden="true">↗</span></a>
          <a class="secondary-link" href="#courses-heading">全部课程 <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <aside class="semester-note" aria-label="本学期">
        <div class="note-top"><span>这一学期</span><span aria-hidden="true">✳</span></div>
        <p class="semester-year">2026<span>秋 / 冬</span></p>
        <div class="note-rule"></div>
        <p>算法 · 组成 · 概率 · 物理</p>
        <p class="note-small">上课没弄懂的，复习时再看一遍。</p>
        <a :href="withBase('/Guide/semester.html')">12 月 1 日整理 <span aria-hidden="true">→</span></a>
      </aside>
    </section>
    <section class="recent-section" aria-labelledby="recent-heading">
      <div class="section-heading">
        <div><p class="eyebrow">RECENTLY ADDED</p><h2 id="recent-heading">最近补了这些</h2></div>
        <a :href="withBase('/Guide/semester.html')">查看这一批 ↗</a>
      </div>
      <div class="recent-grid">
        <a v-for="item in updates" :key="item.code" :href="withBase(item.link)" class="recent-item">
          <span class="recent-code">{{ item.code }} <span aria-hidden="true">↗</span></span>
          <h3>{{ item.title }}</h3><p>{{ item.detail }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
