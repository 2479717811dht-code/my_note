---
title: 课程之间的关系
description: 笔记目录和几门课程之间的联系。
---

# 课程之间的关系

这页是找笔记用的，也记一下几门课之间的联系。不是官方培养方案，选课还是看学院通知。

## 从哪里开始

| 想看什么 | 笔记 |
| --- | --- |
| 这学期新补的资料 | [2026 秋冬](./semester) |
| 编程基础 | [程序设计](/Theory/Fundamentals_of_Programming)、[算法练习](/Theory/Algorithms_Practice) |
| 数据结构 | [FDS](/Theory/Fundamentals_of_Data_Structure)、[ADS](/Theory/Advanced_Data_Structure_Algorithm_Analysis) |
| 硬件与系统 | [数字逻辑](/Theory/Digital_Logic_Design)、[计算机组成](/Theory/Computer_Organization)、[Verilog](/Theory/Verilog_HDL) |
| 数学 | [离散数学](/Theory/Discrete_Mathematics)、[概率统计](/Theory/Probability_and_Mathematical_Statistics) |
| 物理 | [普通物理](/Theory/General_Physics)、[力学导论](/Theory/Mechanics) |
| 实验报告 | [实验与作业](/Lab/) |

## 几门课怎么接起来

```mermaid
flowchart LR
  FPA["程序设计"] --> FDS["数据结构基础"]
  FDS --> ADS["高级数据结构"]
  DM["离散数学"] --> FDS
  DLD["数字逻辑"] --> CO["计算机组成"]
  HDL["Verilog"] --> LAB["计算机组成实验"]
  CO --> LAB
  PHY["普通物理"] --> PLAB["物理实验"]
```

FDS 里树、堆和图比较熟以后，ADS 的重点就转到复杂度分析和算法设计上。做讨论题时，结论之外的证明也要补上。

计组会反复用到数字逻辑里的组合逻辑、寄存器和状态机。看数据通路没感觉的话，可以对着实验波形按拍走一遍。

概率统计和物理常用的公式都带条件。复习时把条件也写下来，比单独抄公式有用。

## 其他

- [全部课程](/Theory/)
- [休息一下](/Break/)
- [GitHub 仓库](https://github.com/2479717811dht-code/my_note)

笔记里有些内容还没核对完，看到不对的地方可以提 issue。
