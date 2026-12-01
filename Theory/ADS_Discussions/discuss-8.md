---
title: "讨论 8：动态规划"
outline: [2, 3]
---

# 讨论 8：动态规划

> 整理自本地课程资料，原稿更新于 2026-11-03。文中的测试结果、实验读数均沿用原稿。


曹瑞、邓欢桐、柯博超
[[toc]]
## Chapter 1：Question

![alt text](/semester-2026/b5e2ff563cabc66f.png)
![alt text](/semester-2026/633c1b50932565a6.jpg)

## Chapter 2：Solution

### 2.1 8-1 Longest palindrome subsequence

**算法设计思路：动态规划**

我们可以使用动态规划来求解给定字符串的最长回文子序列。
1. **状态定义**：设 `dp[i][j]` 表示字符串从索引 `i` 到 `j` 的子串中，最长回文子序列的长度。
2. **状态转移方程**：
   - 如果 `S[i] == S[j]`，那么这两个字符可以作为回文串的首尾，因此 `dp[i][j] = dp[i+1][j-1] + 2`。
   - 如果 `S[i] != S[j]`，则最长回文子序列要么不包含 `S[i]`，要么不包含 `S[j]`。取两者的最大值：`dp[i][j] = max(dp[i+1][j], dp[i][j-1])`。
3. **边界条件**：对于任意 `i`，单个字符本身就是一个长度为1的回文子序列，即 `dp[i][i] = 1`。
4. **计算顺序**：由于 `dp[i][j]` 依赖于 `dp[i+1][j-1]`，我们需要按照子串的长度从短到长进行计算。

**伪代码描述：**

```c
Algorithm LongestPalindromeSubsequence(S):
    n = S.length
    Create a 2D array dp of size n x n, initialized to 0

    // Base case: single characters
    for i from 0 to n-1:
        dp[i][i] = 1

    // DP for substring lengths from 2 to n
    for length from 2 to n:
        for i from 0 to n - length:
            j = i + length - 1
            if S[i] == S[j] and length == 2:
                dp[i][j] = 2
            else if S[i] == S[j]:
                dp[i][j] = dp[i+1][j-1] + 2
            else:
                dp[i][j] = max(dp[i+1][j], dp[i][j-1])

    return dp[0][n-1]
```

**复杂度分析**：时间复杂度为 $\mathcal{O}(n^2)$，空间复杂度为 $\mathcal{O}(n^2)$，其中 $n$ 为字符串长度。

---

### 2.2 8-2 The Best Polygon

**算法设计思路：动态规划**

该问题要求在一个凸 $N$ 边形中，找出顶点都在原多边形上且面积最大的凸 $n$ 边形。由于凸多边形的面积可以通过剖分为多个三角形的面积之和来计算，这满足最优子结构性质。

1. **基本思想**：我们可以枚举凸 $n$ 边形的起点 $v\_start$（共有 $N$ 种选择）。固定起点后，问题转化为从剩下的顶点中按逆时针顺序再选出 $n-1$ 个顶点。
2. **状态定义**：固定起点 $v_0$ 后，设 `dp[k][i]` 表示以 $v_0$ 为起点、当前以 $v_i$ 为终点、且共包含 $k$ 个顶点的多边形的最大面积。
3. **状态转移方程**：
为了得到以 $v_i$ 结尾的 $k$ 边形，我们需要枚举它的前一个顶点 $v_j$ (其中 $0 < j < i$)。新增的面积即为三角形 $\triangle v_0 v_j v_i$ 的面积。

$$dp[k][i] = \max_{j} \{ dp[k-1][j] + \text{Area}(v_0, v_j, v_i) \}$$


4. **最终答案**：对所有可能的起点 $v\_start$ 执行上述 DP，并记录在所有情况下的 $\max(dp[n][i])$。

**伪代码描述：**

```c
Algorithm BestPolygon(Vertices V, N, n):
    max_total_area = 0

    // 遍历每一个顶点作为选定 n 边形的起点 v_start
    for start from 0 to N-1:
        // 重新编号顶点，使得 V[start] 为 0 号顶点
        // dp[k][i] 表示从 0 号点到 i 号点，组成 k 边形的最大面积
        Initialize dp array of size (n+1) x N with -infinity

        // Base case: 两点退化为线段，面积为0
        for i from 1 to N-1:
            dp[2][i] = 0

        // 动态规划填表
        for k from 3 to n:
            for i from k-1 to N-1:
                for j from k-2 to i-1:
                    // Area(0, j, i) 是三角形(V[start], V[j], V[i])的面积
                    current_area = dp[k-1][j] + Area(V[start], V[(start+j)%N], V[(start+i)%N])
                    if current_area > dp[k][i]:
                        dp[k][i] = current_area

        // 更新全局最大值
        for i from n-1 to N-1:
            if dp[n][i] > max_total_area:
                max_total_area = dp[n][i]

    return max_total_area

```

**复杂度分析**：外层循环遍历起点需要 $\mathcal{O}(N)$，内部 DP 状态数为 $n \times N$，每次转移需要枚举 $j$ $\mathcal{O}(N)$，因此总时间复杂度为 $\mathcal{O}(N^3 n)$。
