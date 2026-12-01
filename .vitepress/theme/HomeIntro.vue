<script setup>
import { withBase } from 'vitepress'
const updates = [
  { code: 'CO', icon: '🖥️', title: '计算机组成', detail: '期末复习 · Lab 2–4', color: 'terracotta', link: '/Theory/Computer_Organization_Final/' },
  { code: 'PMS', icon: '🎲', title: '概率与统计', detail: '按章练习 · 知识点索引', color: 'blue', link: '/Theory/Probability_Practice/' },
  { code: 'ADS', icon: '🌲', title: '高级数据结构', detail: '讨论题 · Shopping With Coupons', color: 'green', link: '/Theory/ADS_Discussions/' },
  { code: 'PHY', icon: '🔬', title: '普通物理 II', detail: '公式速查 · 实验记录', color: 'gold', link: '/Theory/Physics_II_Review/' }
]
</script>

<template>
  <section class="semester-shelf" aria-labelledby="semester-heading">
    <div class="shelf-heading">
      <div><span class="shelf-kicker">RECENT NOTES · 2026 秋冬</span><h2 id="semester-heading">这学期的笔记</h2></div>
      <a class="shelf-all" :href="withBase('/Guide/semester.html')">本学期目录</a>
    </div>
    <div class="semester-books">
      <a v-for="item in updates" :key="item.code" :href="withBase(item.link)" :class="['semester-book', item.color]">
        <span class="book-icon" aria-hidden="true">{{ item.icon }}</span>
        <span class="book-copy"><strong>{{ item.title }}</strong><span>{{ item.detail }}</span></span>
        <span class="book-code">{{ item.code }}</span>
      </a>
    </div>
  </section>
</template>
