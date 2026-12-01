<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { courseHref, filterCourses } from './course-catalog.mjs'
const currentCategory = ref('all')
const query = ref('')
const categories = [
  { key: 'all', name: '全部', icon: '📚' }, { key: 'core', name: '计算机', icon: '💻' },
  { key: 'math', name: '数理与通识', icon: '📐' }, { key: 'lab', name: '实验与作业', icon: '🔬' }
]
const courses = [
  {
    category: 'core',
    code: 'FDS',
    tag: '专业核心',
    tagType: 'core',
    icon: '🌲',
    title: '数据结构基础',
    desc: '树与森林 · 优先队列与堆 · 散列表 · 图论最短路径与并查集',
    chips: ['基础笔记', '图算法'],
    link: '/Theory/Fundamentals_of_Data_Structure'
  },
  {
    category: 'core',
    code: 'ADS',
    tag: '进阶算法',
    tagType: 'core',
    icon: '🚀',
    title: '高级数据结构与算法',
    desc: 'AVL 树 · 伸展树 · B+ 树 · 左倾堆 · 摊还分析与近似算法',
    chips: ['课程笔记', '摊还分析'],
    link: '/Theory/Advanced_Data_Structure_Algorithm_Analysis'
  },
  {
    category: 'core',
    code: 'CO',
    tag: '硬件系统',
    tagType: 'core',
    icon: '🖥️',
    title: '计算机组成',
    desc: 'RISC-V / MIPS · 指令集 · 单周期/流水线数据通路 · Cache 存储层次',
    chips: ['流水线微架构', 'Cache 映射'],
    link: '/Theory/Computer_Organization'
  },
  {
    category: 'core',
    code: 'DLD',
    tag: '硬件基石',
    tagType: 'core',
    icon: '⚡',
    title: '数字逻辑设计',
    desc: '布尔代数 · 卡诺图化简 · 组合时序逻辑 · 有限状态机 · Verilog 设计',
    chips: ['卡诺图', 'FSM 状态机'],
    link: '/Theory/Digital_Logic_Design'
  },
  {
    category: 'core',
    code: 'FPA',
    tag: '编程基石',
    tagType: 'core',
    icon: '💻',
    title: '程序设计与算法基础',
    desc: 'C/C++ 核心语法 · 指针内存模型 · 面向对象 · 基础算法与题型解析',
    chips: ['指针机制', '算法实战'],
    link: '/Theory/Fundamentals_of_Programming'
  },
  {
    category: 'math',
    code: 'DM',
    tag: '数理基石',
    tagType: 'math',
    icon: '📐',
    title: '离散数学',
    desc: '命题谓词逻辑 · 集合与等价偏序关系 · 图论与树 · 组合计数与母函数',
    chips: ['偏序关系', '图论定理'],
    link: '/Theory/Discrete_Mathematics'
  },
  {
    category: 'math',
    code: 'PMS',
    tag: '数理基石',
    tagType: 'math',
    icon: '🎲',
    title: '概率论与数理统计',
    desc: '随机变量及分布 · 期望与方差 · 大数定律极限定理 · 参数估计与假设检验',
    chips: ['分布律模型', '置信区间'],
    link: '/Theory/Probability_and_Mathematical_Statistics'
  },
  {
    category: 'math',
    code: 'MARX',
    tag: '通识课程',
    tagType: 'math',
    icon: '🚩',
    title: '马克思主义基本原理',
    desc: '唯物辩证法 · 实践与认识论 · 资本论与剩余价值 · 期末与考研背诵要点',
    chips: ['考点大纲', '背诵导图'],
    link: '/Theory/Marxism'
  },
  {
    category: 'lab',
    code: 'DLD LAB',
    tag: 'FPGA 实战',
    tagType: 'lab',
    icon: '🧪',
    title: '数字逻辑设计实验',
    desc: 'Vivado 仿真综合 · FPGA 板卡管脚约束 · 组合时序报告与大作业工程',
    chips: ['Verilog HDL', '大作业代码'],
    link: '/Lab/Digital-Logic-Design-Lab'
  },
  {
    category: 'lab',
    code: 'CO LAB',
    tag: 'CPU 架构',
    tagType: 'lab',
    icon: '⚙️',
    title: '计算机组成实验',
    desc: 'RISC-V 单周期 CPU 设计 · 汇编指令调试 · 中断异常与软硬件协同验证',
    chips: ['RISC-V 汇编', 'CPU 数据通路'],
    link: '/Lab/Computer-Organization-Lab'
  },
  {
    category: 'core',
    code: 'CO-MID',
    tag: '备考速查',
    tagType: 'core',
    icon: '🎯',
    title: '计组期中手册与速查卡',
    desc: 'RISC-V/MIPS 指令 · 单周期/流水线数据通路推导 · 冒险冲突与考场速查卡',
    chips: ['期中复习', '考场速查'],
    link: '/Theory/Computer_Organization_Midterm'
  },
  {
    category: 'core',
    code: 'ALGO',
    tag: '算法实战',
    tagType: 'core',
    icon: '💡',
    title: '算法设计与刷题实战手册',
    desc: '经典数据结构实现 · 动态规划状态转移 · 图论算法高频题型模板总结',
    chips: ['题型练习', '题型模板'],
    link: '/Theory/Algorithms_Practice'
  },
  {
    category: 'core',
    code: 'HDL',
    tag: '硬件描述',
    tagType: 'core',
    icon: '🔌',
    title: 'Verilog HDL 设计基础',
    desc: 'Verilog 核心语法 · 阻塞非阻塞避坑 · 组合时序电路建模与 FSM 工程规范',
    chips: ['Verilog语法', 'FSM规范'],
    link: '/Theory/Verilog_HDL'
  },
  {
    category: 'math',
    code: 'PHY',
    tag: '物理基石',
    tagType: 'math',
    icon: '🌌',
    title: '普通物理学（甲）I & II',
    desc: '经典力热基础 · 电磁学高斯环路定理 · 麦克斯韦方程组 · 波动光学与量子物理',
    chips: ['I & II 全览', '电磁与光学'],
    link: '/Theory/General_Physics'
  },
  {
    category: 'math',
    code: 'MECH',
    tag: '工程力学',
    tagType: 'math',
    icon: '⚙️',
    title: '力学导论期末复习',
    desc: '动量能量守恒 · 刚体转动动力学 · 考前速记导图与 25 道模拟题深度解析',
    chips: ['期末总复习', '考前速记'],
    link: '/Theory/Mechanics'
  },
  {
    category: 'math',
    code: 'SP',
    tag: '时事通识',
    tagType: 'math',
    icon: '📜',
    title: '形势与政策 I 复习笔记',
    desc: '时事热点专题系统梳理 · 政策背景深度剖析 · 期末要点与关键背诵资料',
    chips: ['复习笔记', '专题梳理'],
    link: '/Theory/Situation_and_Policy'
  },
  {
    category: 'lab',
    code: 'PHY LAB',
    tag: '物理实验',
    tagType: 'lab',
    icon: '🔬',
    title: '普通物理学实验',
    desc: '碰撞实验 · 磁滞回线 · 万用表设计 · 驻波 · 示波器 · 霍尔效应 · 北斗导航模拟',
    chips: ['实验记录', '数据处理分析'],
    link: '/Lab/Physics-Lab'
  },
  {
    category: 'lab',
    code: 'FDS PROJ',
    tag: '课程设计',
    tagType: 'lab',
    icon: '🌲',
    title: '数据结构基础大作业',
    desc: '检索算法经验复杂度评测 · 稀疏多项式运算 · 大规模网格最短路径寻路优化',
    chips: ['3大课程设计', '基准实测'],
    link: '/Lab/'
  },
  {
    category: 'lab',
    code: 'ADS PROJ',
    tag: '高阶课设',
    tagType: 'lab',
    icon: '🚀',
    title: '高级数据结构算法大作业',
    desc: 'SkipList 评测 · 路网最短路径 · 最优二叉树 · 最大团 · Shopping With Coupons',
    chips: ['5 个课程项目', '算法分析'],
    link: '/Lab/'
  },
  {
    category: 'lab',
    code: 'MAP',
    tag: '全局导引',
    tagType: 'life',
    icon: '🧭',
    title: '课程之间的关系',
    desc: '查找课程笔记，梳理编程、数据结构、数字逻辑和计组之间的联系。',
    chips: ['笔记导航', '课程联系'],
    link: '/Guide/logic'
  },
  {
    category: 'lab',
    code: 'BREAK',
    tag: '摸鱼小憩',
    tagType: 'life',
    icon: '☕',
    title: '摸鱼放松小站',
    desc: '赛博木鱼积攒功德 · 怀旧贪吃蛇 · 2048消除 · 极客冲浪社区与随笔',
    chips: ['木鱼功德+1', '益智街机'],
    link: '/Break/'
  }
]


const filteredCourses = computed(() => filterCourses(courses, currentCategory.value, query.value))
function reset() { query.value = ''; currentCategory.value = 'all' }
</script>

<template>
  <div class="matrix-container">
    <!-- 分类切换导航条 -->
    <div class="catalog-tools">
    <div class="matrix-filter-bar" role="group" aria-label="课程分类">
      <button
        v-for="cat in categories"
        :key="cat.key"
        type="button"
        :class="['matrix-filter-btn', { active: currentCategory === cat.key }]"
        :aria-pressed="currentCategory === cat.key"
        @click="currentCategory = cat.key"
      >
        <span class="btn-icon">{{ cat.icon }}</span>
        <span>{{ cat.name }}</span>
        <span v-if="cat.key === 'all'" class="count-pill">{{ courses.length }}</span>
      </button>
    </div>

    <label class="course-search"><span class="search-label">搜索课程</span><input v-model="query" type="search" placeholder="课程名、缩写或关键词" autocomplete="off"></label>
    </div>
    <p class="result-count" role="status" aria-live="polite">{{ filteredCourses.length }} 门课程与专题</p>
    <!-- 课程卡片网格 -->
    <div v-if="filteredCourses.length" class="matrix-grid">
      <a
        v-for="item in filteredCourses"
        :key="item.code"
        :href="withBase(courseHref(item.link))"
        class="matrix-card"
      >
        <div class="card-top">
          <span class="code-badge">{{ item.code }}</span>
          <span :class="['tag-badge', item.tagType]">{{ item.tag }}</span>
        </div>

        <div class="card-body">
          <div class="icon-box">{{ item.icon }}</div>
          <div class="info-box">
            <span class="card-title">{{ item.title }}</span>
            <span class="card-desc">{{ item.desc }}</span>
          </div>
        </div>

        <div class="card-footer">
          <div class="chips-group">
            <span v-for="chip in item.chips" :key="chip" class="chip-item">
              {{ chip }}
            </span>
          </div>
        </div>
      </a>
    </div>
    <div v-else class="catalog-empty"><p>没有找到相关课程，换个词试试。</p><button type="button" @click="reset">清空筛选</button></div>
  </div>
</template>

<style scoped>
.matrix-container {
  margin: 1.6rem 0 2.8rem;
  width: 100%;
}

/* 分类切换栏 */
.matrix-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
  background: rgba(184, 91, 68, 0.06);
  padding: 6px;
  border-radius: 14px;
  border: 1px solid rgba(184, 91, 68, 0.1);
  width: fit-content;
  max-width: 100%;
}

.matrix-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 10px;
  border: none;
  background: transparent;
  color: var(--wi-text-soft, #63544e);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.matrix-filter-btn:hover {
  color: var(--wi-accent, #b85b44);
  background: rgba(255, 255, 255, 0.6);
}

.matrix-filter-btn.active {
  background: #ffffff;
  color: var(--wi-accent, #b85b44);
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(184, 91, 68, 0.14), 0 1px 3px rgba(0, 0, 0, 0.03);
}

.btn-icon {
  font-size: 0.95rem;
}

.count-pill {
  font-size: 0.72rem;
  background: rgba(184, 91, 68, 0.1);
  color: var(--wi-accent-dark, #963d28);
  padding: 1px 6px;
  border-radius: 999px;
  margin-left: 2px;
}

/* 卡片网格 */
.matrix-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  width: 100%;
}

.matrix-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 20px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(253, 249, 243, 0.82) 100%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(184, 91, 68, 0.14);
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(184, 91, 68, 0.05);
  text-decoration: none !important;
  color: inherit !important;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.matrix-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent 0%, var(--wi-accent, #b85b44) 50%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.matrix-card:hover {
  transform: translateY(-4px);
  border-color: rgba(184, 91, 68, 0.42);
  box-shadow: 0 14px 34px -4px rgba(184, 91, 68, 0.16), 0 2px 8px rgba(0, 0, 0, 0.03);
}

.matrix-card:hover::before {
  opacity: 1;
}

/* 卡片顶部 */
.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.code-badge {
  font-family: var(--vp-font-family-mono, monospace);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--wi-accent-dark, #963d28);
  background: rgba(184, 91, 68, 0.09);
  padding: 3px 8px;
  border-radius: 6px;
  letter-spacing: 0.5px;
  border: 1px solid rgba(184, 91, 68, 0.15);
}

.tag-badge {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 999px;
  letter-spacing: 0.3px;
}

.tag-badge.core {
  background: rgba(184, 91, 68, 0.1);
  color: var(--wi-accent-dark, #963d28);
}

.tag-badge.math {
  background: rgba(78, 122, 199, 0.1);
  color: #2b5597;
}

.tag-badge.lab {
  background: rgba(46, 139, 87, 0.1);
  color: #246e44;
}

.tag-badge.life {
  background: rgba(198, 138, 76, 0.12);
  color: #945d1f;
}

/* 卡片内容 */
.card-body {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

.icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(184, 91, 68, 0.1) 0%, rgba(250, 245, 238, 0.8) 100%);
  border: 1px solid rgba(184, 91, 68, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.45rem;
  flex-shrink: 0;
  box-shadow: 0 2px 6px rgba(184, 91, 68, 0.04);
}

.info-box {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--wi-heading, #2a1e1b);
  line-height: 1.35;
  margin-bottom: 4px;
  display: block;
  transition: color 0.2s ease;
}

.matrix-card:hover .card-title {
  color: var(--wi-accent, #b85b44);
}

.card-desc {
  font-size: 0.84rem;
  color: var(--wi-muted, #95847d);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 卡片底部 */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(184, 91, 68, 0.08);
  padding-top: 10px;
  margin-top: auto;
}

.chips-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip-item {
  font-size: 0.72rem;
  color: var(--wi-text-soft, #63544e);
  background: #fbf7f2;
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid rgba(184, 91, 68, 0.08);
}

.card-arrow {
  color: var(--wi-muted, #95847d);
  font-size: 1.15rem;
  font-weight: bold;
  transition: transform 0.25s ease, color 0.25s ease;
  line-height: 1;
}

.matrix-card:hover .card-arrow {
  transform: translateX(4px);
  color: var(--wi-accent, #b85b44);
}

@media (max-width: 640px) {
  .matrix-grid {
    grid-template-columns: 1fr;
  }
}

/* 深色模式适配 */
.dark .matrix-filter-bar {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.08);
}

.dark .matrix-filter-btn {
  color: #a89f9c;
}

.dark .matrix-filter-btn:hover {
  color: #e58d76;
  background: rgba(255, 255, 255, 0.08);
}

.dark .matrix-filter-btn.active {
  background: rgba(217, 120, 96, 0.22);
  color: #f2a694;
  border: 1px solid rgba(217, 120, 96, 0.4);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.dark .matrix-card {
  background: linear-gradient(145deg, rgba(32, 27, 26, 0.94) 0%, rgba(25, 21, 20, 0.88) 100%);
  border-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.32);
}

.dark .matrix-card:hover {
  border-color: rgba(217, 120, 96, 0.45);
  box-shadow: 0 14px 36px -4px rgba(0, 0, 0, 0.55), 0 0 16px rgba(217, 120, 96, 0.12);
}

.dark .code-badge {
  color: #f0a895;
  background: rgba(217, 120, 96, 0.16);
  border-color: rgba(217, 120, 96, 0.28);
}

.dark .icon-box {
  background: linear-gradient(135deg, rgba(217, 120, 96, 0.15) 0%, rgba(35, 30, 28, 0.8) 100%);
  border-color: rgba(217, 120, 96, 0.2);
}

.dark .card-title {
  color: #f0eae4;
}

.dark .card-desc {
  color: #a49690;
}

.dark .chip-item {
  color: #b0a39c;
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.08);
}

.dark .card-footer {
  border-top-color: rgba(255, 255, 255, 0.06);
}

.dark .tag-badge.math {
  background: rgba(96, 140, 205, 0.16);
  color: #a4c2ea;
}

.dark .tag-badge.lab {
  background: rgba(72, 158, 108, 0.16);
  color: #92d3ab;
}

.dark .tag-badge.life {
  background: rgba(212, 158, 90, 0.16);
  color: #ecc991;
}
</style>
