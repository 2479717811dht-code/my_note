---
title: "讨论 12：匹配与 MaxCut"
outline: [2, 3]
---

# Discuss_12

> 整理自本地课程资料，原稿更新于 2026-12-01。文中的测试结果、实验读数均沿用原稿。


曹瑞、邓欢桐、柯博超
[[toc]]
## Question

### Q1. Maximum Bipartite Matching

![文中配图](/semester-2026/6888c4502dd67a4e.jpg)

### Q2. Big Improvement Flip for MaxCut

![文中配图](/semester-2026/d8aa509d0c3b48e6.jpg)

## Solution

### Q1. Maximum Bipartite Matching

#### (a) 构造反例

设二分图 $G=(A\cup B,E)$，其中顶点集合为

$$
A=\{a_1,a_2\},\quad B=\{b_1,b_2\}
$$

边集合为

$$
E=\{(a_1,b_1),(a_1,b_2),(a_2,b_2)\}.
$$

假设梯度上升算法首先选择边 $(a_1,b_2)$，
则当前匹配为

$$
M=\{(a_1,b_2)\}.
$$

此时，边 $(a_1,b_1)$ 的端点 $a_1$ 已被匹配，
边 $(a_2,b_2)$ 的端点 $b_2$ 已被匹配，
因此剩余两条边均无法加入当前匹配。

算法终止，得到

$$
|M|=1.
$$

然而，该二分图的最大匹配为

$$
M^*=\{(a_1,b_1),(a_2,b_2)\},
$$

其匹配大小为

$$
|M^*|=2.
$$

由于

$$
|M|<|M^*|,
$$

因此，梯度上升算法不一定能够得到最大匹配。


#### (b) 证明

由于 $M$ 是一个匹配，其中任意两条边均没有
公共端点，因此 $M$ 中的边共占用 $2|M|$ 个顶点。

又因为 $M'$ 也是一个匹配，所以每个顶点至多
属于 $M'$ 中的一条边。

因此，$M$ 所占用的 $2|M|$ 个顶点至多与
$M'$ 中的 $2|M|$ 条边发生冲突。

由题设可知

$$
|M'|>2|M|.
$$

因此，$M'$ 中至少存在一条边 $e'=(u,v)$，
其两个端点均未被 $M$ 中的边占用。

将 $e'$ 加入 $M$ 后，不会产生具有公共端点的边。

故

$$
\boxed{M\cup\{e'\}\text{ 仍然是 }G\text{ 的一个匹配}.}
$$

证毕。


#### (c) 证明

设 $M$ 为梯度上升算法返回的局部最优匹配，
$M^*$ 为二分图 $G$ 的最大匹配。

采用反证法，假设

$$
|M|<\frac{1}{2}|M^*|.
$$

则有

$$
|M^*|>2|M|.
$$

根据 (b) 中的结论，必然存在一条边 $e'\in M^*$，
使得

$$
M\cup\{e'\}
$$

仍然是一个合法的匹配。

这说明当前匹配 $M$ 仍然可以通过增加一条边
得到改善，与算法已经终止、$M$ 为局部最优匹配
的条件矛盾。

因此，假设不成立，必有

$$
|M^*|\leq 2|M|.
$$

即

$$
\boxed{|M|\geq\frac{1}{2}|M^*|}.
$$

因此，梯度上升算法返回的匹配大小至少为
最大匹配大小的一半，该算法是一个
$2$-近似算法（2-approximation algorithm）。

证毕。


### Q2. Big Improvement Flip for MaxCut

设无向图 $G=(V,E)$ 的边权均为非负数，
近似参数满足 $0<\varepsilon\leq 1$。

记顶点总数为

$$
n=|V|,
$$

所有边的权重之和为

$$
W=\sum_{e\in E}w(e),
$$

当前划分 $(A,B)$ 的割权重为

$$
C=C(A,B).
$$

记 $\Delta_u$ 为将顶点 $u$ 移动到另一侧后
割权重的增加量，即翻转收益（Flip Gain）。


#### (1) 证明算法的近似比为 $2+\varepsilon$

当算法终止时，不存在满足翻转条件的顶点，
因此对于任意顶点 $u\in V$，均有

$$
\Delta_u<\frac{2\varepsilon}{n}C.
$$

对所有顶点的翻转收益求和，得到

$$
\begin{aligned}
\sum_{u\in V}\Delta_u
&<\sum_{u\in V}\frac{2\varepsilon}{n}C\\
&=n\cdot\frac{2\varepsilon}{n}C\\
&=2\varepsilon C.
\end{aligned}
$$

下面从边的角度计算所有顶点的翻转收益之和。

对于任意一条边 $e=(u,v)$，设其权重为 $w(e)$。

- 若 $u,v$ 位于同一侧，则该边为非割边。
  单独翻转任意一个端点都会使该边变为割边，
  从而使割权重增加 $w(e)$。
  因此，该边对翻转收益总和的贡献为 $2w(e)$。

- 若 $u,v$ 位于不同侧，则该边为割边。
  单独翻转任意一个端点都会使该边变为非割边，
  从而使割权重减少 $w(e)$。
  因此，该边对翻转收益总和的贡献为 $-2w(e)$。

由于所有边的权重之和为 $W$，
割边的权重之和为 $C$，
所以非割边的权重之和为 $W-C$。

因此，

$$
\begin{aligned}
\sum_{u\in V}\Delta_u
&=2(W-C)-2C\\
&=2W-4C.
\end{aligned}
$$

结合前面得到的不等式

$$
\sum_{u\in V}\Delta_u<2\varepsilon C,
$$

可得

$$
2W-4C<2\varepsilon C.
$$

整理得

$$
\begin{aligned}
2W&<4C+2\varepsilon C\\
2W&<2(2+\varepsilon)C\\
W&<(2+\varepsilon)C.
\end{aligned}
$$

由于边权均为非负数，最大割的权重不可能
超过所有边的权重之和，即

$$
OPT\leq W.
$$

因此，

$$
OPT\leq W<(2+\varepsilon)C.
$$

最终得到

$$
\boxed{(2+\varepsilon)C(A,B)\geq OPT}.
$$

故该算法是一个 $(2+\varepsilon)$-近似算法。

证毕。


#### (2) 证明算法的翻转次数上界

设 $C_i$ 为算法执行 $i$ 次翻转后的割权重，
其中初始割权重满足

$$
C_0\geq 1.
$$

根据算法的翻转条件，每次被选中的顶点
均满足

$$
\Delta_u\geq\frac{2\varepsilon}{n}C_i.
$$

因此，执行下一次翻转后，有

$$
\begin{aligned}
C_{i+1}
&=C_i+\Delta_u\\
&\geq C_i+\frac{2\varepsilon}{n}C_i\\
&=\left(1+\frac{2\varepsilon}{n}\right)C_i.
\end{aligned}
$$

这说明每次翻转至少使当前割权重变为原来的

$$
1+\frac{2\varepsilon}{n}
$$

倍。

经过 $k$ 次翻转后，由递推关系可得

$$
\begin{aligned}
C_k
&\geq
\left(1+\frac{2\varepsilon}{n}\right)C_{k-1}\\
&\geq
\left(1+\frac{2\varepsilon}{n}\right)^2C_{k-2}\\
&\geq\cdots\\
&\geq
\left(1+\frac{2\varepsilon}{n}\right)^kC_0.
\end{aligned}
$$

由于 $C_0\geq1$，所以

$$
C_k\geq
\left(1+\frac{2\varepsilon}{n}\right)^k.
$$

另一方面，割权重始终不超过所有边的权重之和，
因此

$$
C_k\leq W.
$$

结合上述两个不等式，得到

$$
\left(1+\frac{2\varepsilon}{n}\right)^k
\leq W.
$$

两边同时取自然对数，得到

$$
k\ln\left(1+\frac{2\varepsilon}{n}\right)
\leq\ln W.
$$

因此，

$$
k\leq
\frac{\ln W}
{\ln\left(1+\frac{2\varepsilon}{n}\right)}.
$$

根据对数不等式

$$
\ln(1+x)\geq\frac{x}{2},
\quad 0\leq x\leq1,
$$

由于 $0<\varepsilon\leq1$ 且 $n\geq2$，
令

$$
x=\frac{2\varepsilon}{n},
$$

可得

$$
\ln\left(1+\frac{2\varepsilon}{n}\right)
\geq\frac{\varepsilon}{n}.
$$

代入翻转次数的上界，得到

$$
\begin{aligned}
k
&\leq
\frac{\ln W}
{\ln\left(1+\frac{2\varepsilon}{n}\right)}\\
&\leq\frac{\ln W}{\varepsilon/n}\\
&=\frac{n}{\varepsilon}\ln W.
\end{aligned}
$$

因此，算法至多经过

$$
\boxed{O\left(\frac{n}{\varepsilon}\log W\right)}
$$

次翻转后终止。

证毕。


#### (3) 判断算法返回的割是否一定为局部最优解

答案：不一定。

对于单顶点翻转而言，一个割是局部最优解，
当且仅当任意顶点的翻转都不能增加割权重，即

$$
\forall u\in V,\quad \Delta_u\leq0.
$$

然而，本算法的终止条件为

$$
\forall u\in V,\quad
\Delta_u<\frac{2\varepsilon}{n}C.
$$

因此，算法终止时仍然可能存在顶点 $u$，满足

$$
0<\Delta_u<\frac{2\varepsilon}{n}C.
$$

此时，虽然翻转顶点 $u$ 能够增加割权重，
但其增加量未达到算法规定的翻转门槛，
因此算法不会执行该次翻转。

下面构造一个具体的反例。

设图 $G$ 包含三个顶点 $u,v,z$，以及两条边，
其权重分别为

$$
w(u,v)=1,\quad w(v,z)=10.
$$

令初始划分为

$$
A=\{u,v\},\quad B=\{z\},
$$

并取

$$
\varepsilon=\frac{1}{2}.
$$

此时，顶点总数 $n=3$，当前割权重 $C=10$，
算法的翻转门槛为

$$
\frac{2\varepsilon}{n}C
=\frac{10}{3}.
$$

分别计算三个顶点的翻转收益，得到

$$
\begin{aligned}
\Delta_u&=1,\\
\Delta_v&=1-10=-9,\\
\Delta_z&=-10.
\end{aligned}
$$

由于所有顶点的翻转收益均小于 $\frac{10}{3}$，
因此算法直接终止。

然而，将顶点 $u$ 从集合 $A$ 移动到集合 $B$
后，新的划分为

$$
A'=\{v\},\quad B'=\{u,z\}.
$$

此时，两条边均为割边，因此新的割权重为

$$
C(A',B')=1+10=11>10.
$$

这说明算法返回的割仍然可以通过单顶点翻转
得到改善。

因此，Big-Improvement-Flip 算法返回的割
不一定是单顶点翻转意义下的局部最优解。

证毕。