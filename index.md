---
layout: home
title: 首页
description: ZJU 课程笔记、实验记录和一些杂七杂八。
---

<HomeIntro />

<section class="course-section" aria-labelledby="courses-heading">
  <div class="section-heading">
    <div>
      <p class="eyebrow">COURSE NOTES</p>
      <h2 id="courses-heading">找一门课</h2>
    </div>
    <a :href="withBase('/Guide/logic.html')">课程之间的关系 ↗</a>
  </div>
  <CourseMatrix />
</section>

<div class="home-footnote">
  笔记是边学边记的，有些地方还没想明白。发现错误欢迎去
  <a href="https://github.com/2479717811dht-code/my_note/issues">GitHub 提个 issue</a>。
</div>

<script setup>
import { withBase } from 'vitepress'
import HomeIntro from './.vitepress/theme/HomeIntro.vue'
</script>
