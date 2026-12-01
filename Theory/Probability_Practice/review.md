---
title: "概率论与数理统计（精简复习版）"
outline: [2, 3]
---

# 概率论与数理统计（精简复习版）

> 整理自本地课程资料，原稿更新于 2026-11-05。文中的测试结果、实验读数均沿用原稿。


浙江大学 竺可桢学院 混合2504班 邓欢桐 3250102223

---


![文中配图](/semester-2026/66c804ef7452546b.png)
![文中配图](/semester-2026/8c6475688493c55f.png)
![文中配图](/semester-2026/5ad03bb23f294e41.png)


---
[[toc]]
<div style="display: block !important; text-align: center !important; margin: 60px auto 20px !important; padding: 20px 0 !important; width: 85% !important; border-top: 1px dashed #b1c2ca !important; border-bottom: 1px dashed #b1c2ca !important; font-family: '钟齐志莽行书', cursive !important; font-size: 20px !important; line-height: 1.8 !important; letter-spacing: 2px !important; font-weight: normal !important; font-style: italic !important; color: #2d4856 !important;">“爱你是孤单的心事”<span style="display: block !important; text-align: right !important; margin-top: 10px !important; font-size: 18px !important;">—— 2026.7.17 玉湖七幢</span></div>

> **定位说明**：本册为《概率论与数理统计》考前高密度复习讲义，省去基础概念铺垫与冗长算术代入，聚焦**核心定理条件、必背公式表、标准解题模板与高频易错陷阱**。完整推导与全部课件例题详解请查阅主讲义 `Probability_and_Mathematical_Statistics.md`。

---

## Chapter 1：概率论的基本概念

### 1.1 事件运算与概率基本公式

1. **吸收律与德摩根对偶律（De Morgan）**：
   - 若 $A\subseteq B$，则 $AB=A,\ A\cup B=B$；
   - **长杠变短杠、交并互换**：
     $$
     \boxed{\overline{A\cup B}=\overline{A}\cap\overline{B},\qquad\overline{A\cap B}=\overline{A}\cup\overline{B},\qquad\overline{\bigcup_{i=1}^{n}A_i}=\bigcap_{i=1}^{n}\overline{A_i},\qquad\overline{\bigcap_{i=1}^{n}A_i}=\bigcup_{i=1}^{n}\overline{A_i}}.
     $$
2. **差事件与加法（容斥）公式**：

   - **差化交（必会）**：
     $$
     \boxed{P(B-A)=P(B\overline{A})=P(B)-P(AB)}\qquad(\text{特别当 }A\subseteq B\text{ 时，}P(B-A)=P(B)-P(A));
     $$
   - **加法公式**：
     $$
     \boxed{P(A\cup B)=P(A)+P(B)-P(AB)},
     $$
     $$
     \boxed{P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(AB)-P(AC)-P(BC)+P(ABC)};
     $$
   - **“至少发生一个”转补事件**：$P\left(\bigcup_{i=1}^{n}A_i\right)=1-P\left(\bigcap_{i=1}^{n}\overline{A_i}\right)$。

---

### 1.2 古典概型与四大经典抽样模型

| 模型名称 | 问题描述 | 核心概率公式 |
| --- | --- | --- |
| **超几何模型（不放回取产品）** | $N$ 件含 $D$ 件次品，不放回取 $n$ 件恰含 $k$ 件次品 | $P(X=k)=\dfrac{\binom{D}{k}\binom{N-D}{n-k}}{\binom{N}{n}}$ |
| **二项模型（有放回取产品）** | 同上，改为**有放回**抽取 $n$ 件恰含 $k$ 件次品 | $P(X=k)=\binom{n}{k}\left(\dfrac{D}{N}\right)^k\left(1-\dfrac{D}{N}\right)^{n-k}$ |
| **分球入盒（生日问题）** | $n$ 个不同球独立等可能投入 $N$ 个盒（$n\le N$），每盒至多一球 | $P=\dfrac{A_N^n}{N^n}=\dfrac{N(N-1)\cdots(N-n+1)}{N^n}$ |
| **抽签次序无关性** | $a$ 红 $b$ 白不放回依次取，第 $k$ 次取到红球 | $P(\text{第 }k\text{ 次红球})=\dfrac{a}{a+b}$（与次序 $k$ 无关，但各次不独立） |

---

### 1.3 条件概率、全概率公式与 Bayes 公式

1. **条件概率与乘法公式**：
   $$
   \boxed{P(B\mid A)=\frac{P(AB)}{P(A)}\quad\bigl(P(A)>0\bigr),\qquad P(A_1A_2\cdots A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cdots A_{n-1})}.
   $$
   > **注意**：条件概率 $P(\cdot\mid A)$ 对固定条件 $A$ 满足概率的一切性质，如 $P(\overline{B}\mid A)=1-P(B\mid A)$，$P(B_1\cup B_2\mid A)=P(B_1\mid A)+P(B_2\mid A)-P(B_1B_2\mid A)$；但切勿对条件取补（$P(B\mid A)+P(B\mid\overline{A})\ne 1$）！
2. **全概率公式（由因求果）与 Bayes 公式（由果溯因）**：
   设 $B_1,B_2,\ldots,B_n$ 构成样本空间 $S$ 的一个**完备事件组（划分）**（两两互斥且 $\bigcup_{i=1}^{n}B_i=S$，$P(B_i)>0$）：
   $$
   \boxed{P(A)=\sum_{i=1}^{n}P(B_i)P(A\mid B_i),\qquad P(B_i\mid A)=\frac{P(B_i)P(A\mid B_i)}{\sum_{j=1}^{n}P(B_j)P(A\mid B_j)}}.
   $$

---

### 1.4 事件的独立性与伯努利概型

1. **独立性定义与等价性质**：$A,B$ 独立 $\iff \boxed{P(AB)=P(A)P(B)}\iff (A,\overline{B}),(\overline{A},B),(\overline{A},\overline{B})$ 均独立。
2. **多个事件独立**：$A_1,\ldots,A_n$ **相互独立**要求任意 $k$ 个（$2\le k\le n$）事件的交概率都等于各自概率之积（共 $2^n-n-1$ 个等式）。**相互独立 $\implies$ 两两独立，但两两独立 $\not\implies$ 相互独立**（如四色四面体反例：$P(AB)=P(A)P(B)$，但 $P(ABC)\ne P(A)P(B)P(C)$）。
3. **小概率事件在大量重复试验中的必发律**：单次发生概率为 $p$，独立重复 $n$ 次**至少发生一次**的概率为 $1-(1-p)^n$。若要求该概率 $\ge 1-\alpha$，所需最小试验次数为：
   $$
   \boxed{1-(1-p)^n\ge 1-\alpha\iff n\ge\frac{\ln\alpha}{\ln(1-p)}\quad(\text{注意 }\ln(1-p)<0\text{，除过去不等号反向})}.
   $$

> **Chapter 1 高频易错辨析**：
>
> - **“互斥” vs “独立”**：当 $P(A)>0,P(B)>0$ 时，**互斥与独立水火不容**（互斥则 $AB=\varnothing\implies P(AB)=0\ne P(A)P(B)$；独立则 $P(AB)=P(A)P(B)>0\implies AB\ne\varnothing$）。计算 $P(A\cup B)$ 时先看题目给的是“互斥”还是“独立”！
> - **概率为 $0$ 与不可能事件**：$\varnothing\implies P=0$，但 $P(A)=0\not\implies A=\varnothing$（如连续型随机变量单点概率为 $0$）。同理 $P(A)=1\not\implies A=S$。但若 $P(A)=0$ 或 $1$，则 $A$ 与**任何事件 $B$ 都相互独立**。

---

## Chapter 2：随机变量及其概率分布

### 2.1 分布函数与概率密度的核心性质

1. **分布函数 $F(x)=P(X\le x)$ 的充要条件**：（1）单调不减；（2）$F(-\infty)=0,\ F(+\infty)=1$；（3）**右连续** $F(x^+)=F(x)$。
2. **端点开闭与单点跳跃概率（离散/混合型必考）**：
   $$
   \boxed{\begin{aligned}
   P(a<X\le b)&=F(b)-F(a), & P(X=a)&=F(a)-F(a^-),\\
   P(a\le X\le b)&=F(b)-F(a^-), & P(a<X<b)&=F(b^-)-F(a).
   \end{aligned}}
   $$
3. **连续型随机变量**：$F(x)=\int_{-\infty}^{x}f(t)\,dt$，**$F(x)$ 在 $\mathbb{R}$ 上处处连续**（故 $P(X=a)=0$，区间端点含不含等号概率完全相同）；在 $f(x)$ 的连续点处 $F'(x)=f(x)$。
4. **标准正态分布 $\Phi(x)$ 与一般正态 $N(\mu,\sigma^2)$ 转换**：
   $$
   \boxed{\Phi(-x)=1-\Phi(x),\qquad\Phi(0)=0.5,\qquad P(a<X\le b)=\Phi\left(\frac{b-\mu}{\sigma}\right)-\Phi\left(\frac{a-\mu}{\sigma}\right)},
   $$
   $$
   \boxed{P(|X-\mu|\le k\sigma)=2\Phi(k)-1\qquad(k=1:0.6827;\quad k=2:0.9545;\quad k=3:0.9973)}.
   $$

---

### 2.2 九大常见一维分布必背全表

| 分布名称与记号 | 分布律 $P(X=k)$ 或概率密度 $f(x)$ | 参数与适用场景 | 核心性质（无记忆性 / 近似） |
| --- | --- | --- | --- |
| **0-1 分布** $B(1,p)$ | $P(X=k)=p^k(1-p)^{1-k}\ (k=0,1)$ | 单次伯努利试验成功次数 | 二项分布 $n=1$ 特例 |
| **二项分布** $B(n,p)$ | $\binom{n}{k}p^k(1-p)^{n-k}\ (k=0,1,\ldots,n)$ | $n$ 重独立伯努利试验成功次数 | 最可能值 $k_0=\lfloor(n+1)p\rfloor$ |
| **泊松分布** $P(\lambda)$ | $\dfrac{\lambda^k}{k!}e^{-\lambda}\ (k=0,1,2,\ldots)$ | $\lambda>0$，单位时间/空间稀有事件数 | 当 $n$ 大、$p$ 小（$np=\lambda$）时近似 $B(n,p)$ |
| **超几何分布** $H(n,M,N)$ | $\dfrac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}$ | 不放回抽样成功次数 | 当 $N\to\infty$（$M/N\to p$）时趋于 $B(n,p)$ |
| **几何分布** $Ge(p)$ | $(1-p)^{k-1}p\ (k=1,2,\ldots)$ | **首次成功**时的总试验次数 | 尾概率 $P(X>m)=(1-p)^m$；**离散无记忆性** |
| **巴斯卡分布** $NB(r,p)$ | $\binom{k-1}{r-1}p^r(1-p)^{k-r}\ (k=r,r+1,\ldots)$ | **第 $r$ 次成功**时的总试验次数 | $r$ 个独立同分布 $Ge(p)$ 变量之和 |
| **均匀分布** $U(a,b)$ | $f(x)=\dfrac{1}{b-a}\ (a<x<b)$ | 区间 $(a,b)$ 内等可能取值 | 子区间概率等于长度比 $\dfrac{d-c}{b-a}$ |
| **指数分布** $E(\lambda)$ | $f(x)=\lambda e^{-\lambda x}\ (x>0)$ | $\lambda>0$（率参数），寿命/等待时间 | $F(x)=1-e^{-\lambda x}$，尾概率 $P(X>t)=e^{-\lambda t}$；**连续无记忆性** |
| **正态分布** $N(\mu,\sigma^2)$ | $f(x)=\dfrac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ 决定对称轴，$\sigma$ 决定高矮胖瘦 | 线性变换 $aX+b\sim N(a\mu+b,a^2\sigma^2)$ |

> **无记忆性（Memoryless Property）汇总**：
>
> - 连续型仅**指数分布**具有：$P(X>s+t\mid X>s)=P(X>t)$（用过 $s$ 小时未坏的元件，剩余寿命仍服从原指数分布 $E(\lambda)$）；
> - 离散型仅**几何分布**具有：$P(X>m+n\mid X>m)=P(X>n)$。

---

### 2.3 一维随机变量函数 $Y=g(X)$ 的分布

1. **通用分布函数法（万能四步）**：（1）确定 $Y=g(X)$ 的有效值域；（2）在有效值域内写 $F_Y(y)=P(g(X)\le y)$，解不等式化为关于 $X$ 的范围；（3）积分求 $F_Y(y)$；（4）对 $y$ 求导得 $f_Y(y)=F_Y'(y)$（**切记直接对积分变限求导：$\frac{d}{dy}\int_{a(y)}^{b(y)}f_X(x)\,dx=f_X(b(y))b'(y)-f_X(a(y))a'(y)$，不必先把原函数积出来！**）。
2. **严格单调可导变换公式**：若 $y=g(x)$ 严格单调，反函数为 $x=h(y)$ 且可导，则
   $$
   \boxed{f_Y(y)=\begin{cases}
   f_X\bigl(h(y)\bigr)\cdot|h'(y)|,&\alpha<y<\beta,\\
   0,&\text{其他}.
   \end{cases}}\qquad\text{（绝对值 }|h'(y)|\text{ 绝不可漏！）}
   $$
3. **两个必记变换结论**：
   - **标准正态平方**：若 $X\sim N(0,1)$，则 $Y=X^2\sim\chi^2(1)$，密度为 $f_Y(y)=\dfrac{1}{\sqrt{2\pi y}}e^{-y/2}$（$y>0$）；
   - **概率积分变换**：设连续型 $X$ 的分布函数严格单调为 $F_X(x)$，则随机变量 $\boxed{Y=F_X(X)\sim U(0,1)}$。

---

## Chapter 3：多元随机变量及其分布

### 3.1 联合分布、边际分布与条件分布公式对照表

| 概念 | 二元离散型 $(X,Y)$ | 二元连续型 $(X,Y)$ |
| --- | --- | --- |
| **基本分布与规范性** | $p_{ij}=P(X=x_i,Y=y_j)\ge 0$，$\sum_i\sum_j p_{ij}=1$ | $f(x,y)\ge 0$，$\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}f(x,y)\,dx\,dy=1$ |
| **区域概率** | $P((X,Y)\in D)=\sum_{(x_i,y_j)\in D}p_{ij}$ | $P((X,Y)\in D)=\iint_D f(x,y)\,dx\,dy$ |
| **分布函数 $F(x,y)$** | $F(x,y)=\sum_{x_i\le x}\sum_{y_j\le y}p_{ij}$ | $F(x,y)=\int_{-\infty}^{x}\int_{-\infty}^{y}f(u,v)\,du\,dv$，$\dfrac{\partial^2 F}{\partial x\partial y}=f(x,y)$ |
| **边际分布** | $p_{i\cdot}=\sum_{j}p_{ij}$（行和），$p_{\cdot j}=\sum_{i}p_{ij}$（列和） | $f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,dy$，$f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx$ |
| **条件分布** | $P(X=x_i\mid Y=y_j)=\dfrac{p_{ij}}{p_{\cdot j}}$ | $f_{X\mid Y}(x\mid y)=\dfrac{f(x,y)}{f_Y(y)}$，$f_{Y\mid X}(y\mid x)=\dfrac{f(x,y)}{f_X(x)}$ |
| **独立性充要条件** | $\forall i,j:\ p_{ij}=p_{i\cdot}p_{\cdot j}$（矩阵各行成比例） | $f(x,y)=f_X(x)f_Y(y)$ $\iff$ **矩形支撑域 $+$ $f(x,y)=m(x)n(y)$** |

> **二元分布函数 $F(x,y)$ 的必考性质**：
>
> - **极限注意**：$F(-\infty,y)=F(x,-\infty)=F(-\infty,-\infty)=0$（只要有一个趋于 $-\infty$ 即为 $0$），$F(+\infty,+\infty)=1$；
> - **边际分布函数**：$F_X(x)=F(x,+\infty)$，$F_Y(y)=F(+\infty,y)$；
> - **矩形区域二维差分非负性**：
>   $$
>   \boxed{P(x_1<X\le x_2,\ y_1<Y\le y_2)=F(x_2,y_2)-F(x_1,y_2)-F(x_2,y_1)+F(x_1,y_1)\ge 0}.
>   $$

---

### 3.2 二元均匀分布与二元正态分布

1. **有界区域 $D$ 上的二元均匀分布**：
   - 联合密度：$f(x,y)=\dfrac{1}{S_D}$（$(x,y)\in D$），区域概率为面积比 $P((X,Y)\in G)=\dfrac{S_{G\cap D}}{S_D}$；
   - **必考性质**：当 $D$ 不是边平行于坐标轴的矩形（如三角形、圆域、抛物线域）时，$X$ 与 $Y$ **不独立**，且**边际分布不是一维均匀分布**；但只要截面为单连通区间，**条件分布 $X\mid Y=y$ 与 $Y\mid X=x$ 必然是一维均匀分布**！
2. **二元正态分布 $(X,Y)\sim N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$**：
   - **边际分布（与 $\rho$ 无关）**：
     $$
     \boxed{X\sim N(\mu_1,\sigma_1^2),\qquad Y\sim N(\mu_2,\sigma_2^2)};
     $$
   - **条件分布（仍为一维正态）**：
     $$
     \boxed{Y\mid X=x\sim N\left(\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1),\ (1-\rho^2)\sigma_2^2\right),\qquad X\mid Y=y\sim N\left(\mu_1+\rho\frac{\sigma_1}{\sigma_2}(y-\mu_2),\ (1-\rho^2)\sigma_1^2\right)};
     $$
   - **独立充要条件**：$\boxed{X\text{ 与 }Y\text{ 相互独立}\iff\rho=0}$。

---

### 3.3 二元随机变量函数的分布（三大题型模板）

#### 3.3.1 和的分布 $Z=X+Y$ 与卷积公式

1. **连续型一般公式与独立卷积公式**：
   $$
   \boxed{f_{X+Y}(z)=\int_{-\infty}^{+\infty}f(x,z-x)\,dx\quad\xlongequal{X,Y\text{ 独立}}\quad\int_{-\infty}^{+\infty}f_X(x)f_Y(z-x)\,dx}.
   $$
   - **定限口诀**：若 $x\in(a,b)$ 且 $y=z-x\in(c,d)$，则积分变量 $x$ 的范围为 $\boxed{\max(a,z-d)<x<\min(b,z-c)}$，根据 $\max$ 和 $\min$ 谁大谁小对 $z$ 分段积分（如两个独立 $U(0,1)$ 之和为 $(0,2)$ 上的三角分布）。
2. **三大分布的独立可加性（再生性——遇到直接写结果，无需卷积！）**：
   - **泊松分布**：$X\sim P(\lambda_1),\ Y\sim P(\lambda_2)$ 独立 $\implies\boxed{X+Y\sim P(\lambda_1+\lambda_2)}$；
   - **二项分布（同 $p$）**：$X\sim B(n_1,p),\ Y\sim B(n_2,p)$ 独立 $\implies\boxed{X+Y\sim B(n_1+n_2,p)}$；
   - **正态分布**：$X_i\sim N(\mu_i,\sigma_i^2)$ 独立 $\implies\boxed{\sum_{i=1}^{n}c_i X_i+b\sim N\left(\sum_{i=1}^{n}c_i\mu_i+b,\ \sum_{i=1}^{n}c_i^2\sigma_i^2\right)}$。
3. **离散型 $X$ 与连续型 $Y$ 独立相加 $Z=X+Y$**：
   用**全概率公式**按离散变量 $X$ 的取值展开分布函数：
   $$
   \boxed{F_Z(z)=\sum_{i}P(X=x_i)P(Y\le z-x_i)=\sum_{i}p_i F_Y(z-x_i),\qquad f_Z(z)=\sum_{i}p_i f_Y(z-x_i)}.
   $$

#### 3.3.2 极值分布 $M=\max(X_1,\ldots,X_n)$ 与 $N=\min(X_1,\ldots,X_n)$

设 $X_1,X_2,\ldots,X_n$ **相互独立**：

| 极值变量 | 独立不同分布的一般公式 | 独立同分布（i.i.d.，共同 $F(z),f(z)$）公式 |
| --- | --- | --- |
| **最大值 $M=\max X_i$** | $F_{\max}(z)=\prod_{i=1}^{n}F_{X_i}(z)$ | $\boxed{F_{\max}(z)=[F(z)]^n,\quad f_{\max}(z)=n[F(z)]^{n-1}f(z)}$ |
| **最小值 $N=\min X_i$** | $F_{\min}(z)=1-\prod_{i=1}^{n}\bigl[1-F_{X_i}(z)\bigr]$ | $\boxed{F_{\min}(z)=1-[1-F(z)]^n,\quad f_{\min}(z)=n[1-F(z)]^{n-1}f(z)}$ |

> **串联系统结论**：若 $X_i\sim E(\lambda_i)$（$i=1,\ldots,n$）相互独立，则 $\boxed{\min(X_1,\ldots,X_n)\sim E(\lambda_1+\lambda_2+\cdots+\lambda_n)}$。

---

## Chapter 4：随机变量的数字特征

### 4.1 期望、方差与协方差的运算性质总表

1. **随机变量函数的期望（LOTUS——无需先求 $g$ 的分布）**：
   $$
   E[g(X)]=\sum_k g(x_k)p_k\ \text{或}\ \int_{-\infty}^{+\infty}g(x)f(x)\,dx;\qquad E[g(X,Y)]=\sum_{i,j}g(x_i,y_j)p_{ij}\ \text{或}\ \iint_{\mathbb{R}^2}g(x,y)f(x,y)\,dx\,dy.
   $$
   （注意：期望存在要求级数或反常积分**绝对收敛**；**标准柯西分布** $f(x)=\frac{1}{\pi(1+x^2)}$ 虽关于原点对称，但因 $\int_0^\infty \frac{x}{1+x^2}dx=+\infty$，**数学期望不存在**！）
2. **期望、方差、协方差的核心运算律对比**：

| 运算性质                 | 数学期望 $E(\cdot)$              | 方差 $\text{Var}(\cdot)$                                     | 协方差 $\text{Cov}(\cdot,\cdot)$                            |
| ------------------------ | -------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------- |
| **定义与展开式**         | 重心加权平均                     | $\boxed{\text{Var}(X)=E(X^2)-[E(X)]^2}$                      | $\boxed{\text{Cov}(X,Y)=E(XY)-E(X)E(Y)}$                    |
| **常数与线性变换**       | $E(aX+b)=aE(X)+b$                | $\boxed{\text{Var}(aX+b)=a^2\text{Var}(X)}$                  | $\text{Cov}(aX+b,cY+d)=ac\,\text{Cov}(X,Y)$                 |
| **一般和差（无需独立）** | $\boxed{E(X\pm Y)=E(X)\pm E(Y)}$ | $\boxed{\text{Var}(X\pm Y)=\text{Var}(X)+\text{Var}(Y)\pm 2\text{Cov}(X,Y)}$ | $\text{Cov}(X_1+X_2,Y)=\text{Cov}(X_1,Y)+\text{Cov}(X_2,Y)$ |
| **独立（或不相关）时**   | $\boxed{E(XY)=E(X)E(Y)}$         | $\boxed{\text{Var}\left(\sum_{i=1}^{n}c_i X_i\right)=\sum_{i=1}^{n}c_i^2\text{Var}(X_i)}$ | $\text{Cov}(X,Y)=0$，$\rho_{XY}=0$                          |

> **解题必用技巧**：
>
> - **逆用方差公式求 $E(X^2)$**：已知均值和方差时，永远第一时间写出 $\boxed{E(X^2)=\text{Var}(X)+[E(X)]^2}$！
> - **指示变量分解法求复杂计数期望**：求“电梯停靠层数、配对成功个数、空盒个数”的期望时，设 $X=\sum_{i=1}^{n}X_i$（其中 $X_i\in\{0,1\}$），**无需 $X_i$ 独立**，直接用 $E(X)=\sum_{i=1}^{n}P(X_i=1)$！

---

### 4.2 常见分布的期望、方差与二阶原点矩速查表

| 分布名称与记号                 |   数学期望 $E(X)$    |  方差 $\text{Var}(X)$  |          二阶原点矩 $E(X^2)=\text{Var}(X)+[E(X)]^2$          |
| ------------------------------ | :------------------: | :--------------------: | :----------------------------------------------------------: |
| **0-1 分布** $B(1,p)$          |         $p$          |        $p(1-p)$        |                             $p$                              |
| **二项分布** $B(n,p)$          |         $np$         |       $np(1-p)$        |                       $np(1-p)+n^2p^2$                       |
| **泊松分布** $P(\lambda)$      |      $\lambda$       |       $\lambda$        |                     $\lambda+\lambda^2$                      |
| **几何分布** $Ge(p)$           |    $\dfrac{1}{p}$    |   $\dfrac{1-p}{p^2}$   |                      $\dfrac{2-p}{p^2}$                      |
| **均匀分布** $U(a,b)$          |   $\dfrac{a+b}{2}$   | $\dfrac{(b-a)^2}{12}$  |                   $\dfrac{a^2+ab+b^2}{3}$                    |
| **指数分布** $E(\lambda)$      | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ | $\dfrac{2}{\lambda^2}$（一般地 $E(X^k)=\dfrac{k!}{\lambda^k}$） |
| **正态分布** $N(\mu,\sigma^2)$ |        $\mu$         |       $\sigma^2$       |     $\sigma^2+\mu^2$（若 $Z\sim N(0,1)$ 则 $E(Z^4)=3$）      |
| **卡方分布** $\chi^2(n)$       |         $n$          |          $2n$          |                           $2n+n^2$                           |

---

### 4.3 相关系数、不相关性与多元正态分布

1. **相关系数与最佳线性预测**：
   $$
   \boxed{\rho_{XY}=\frac{\text{Cov}(X,Y)}{\sqrt{\text{Var}(X)}\sqrt{\text{Var}(Y)}}=\text{Cov}(X^*,Y^*)\in[-1,1]}.
   $$
   - 用 $a+bX$ 线性逼近 $Y$，使均方误差 $e(a,b)=E[(Y-(a+bX))^2]$ 最小的最优系数为 $b_0=\dfrac{\text{Cov}(X,Y)}{\text{Var}(X)},\ a_0=E(Y)-b_0E(X)$，最小均方误差为 $\boxed{\min e(a,b)=\text{Var}(Y)(1-\rho_{XY}^2)}$；
   - $|\rho_{XY}|=1\iff P(Y=a+bX)=1$（$b>0$ 时 $\rho=1$，$b<0$ 时 $\rho=-1$）。
2. **不相关的五个等价条件与“独立 vs 不相关”辨析**：
   $$
   \boxed{X,Y\text{ 不相关}\iff\rho_{XY}=0\iff\text{Cov}(X,Y)=0\iff E(XY)=E(X)E(Y)\iff\text{Var}(X\pm Y)=\text{Var}(X)+\text{Var}(Y)}.
   $$
   - **一般情形**：**相互独立 $\implies$ 不相关，但 不相关 $\not\implies$ 相互独立**！（经典反例：$X\sim U(-1,1)$ 或 $N(0,1)$，令 $Y=X^2$，由奇函数对称性 $E(X)=E(X^3)=0\implies\text{Cov}(X,Y)=0$ 不相关，但 $Y=X^2$ 显然不独立。）
   - **二元/多元正态分布特例**：若 $(X,Y)$ 服从**二元正态分布**（或 $\boldsymbol{X}\sim N_n(\boldsymbol{\mu},\boldsymbol{\Sigma})$），则 $\boxed{\text{独立}\iff\text{不相关}\iff\rho=0\iff\boldsymbol{\Sigma}\text{ 为对角阵}}$！
   - **高频考题**：若 $(X,Y)\sim N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$，则 $(U,V)=(aX+bY,cX+dY)$ 仍服从二元正态分布，故 **$U$ 与 $V$ 独立 $\iff\text{Cov}(aX+bY,cX+dY)=0$**（特别地，$X+Y$ 与 $X-Y$ 独立 $\iff\text{Cov}(X+Y,X-Y)=\sigma_1^2-\sigma_2^2=0\iff\sigma_1=\sigma_2$）。
3. **上侧 $\alpha$ 分位数**：$P(X>x_\alpha)=\alpha\iff F(x_\alpha)=1-\alpha$。标准正态分布满足对称性 $\boxed{z_{1-\alpha}=-z_\alpha}$。

---

## Chapter 5：大数定律及中心极限定理

### 5.1 概率不等式与三大数定律

1. **马尔可夫不等式与切比雪夫不等式（分布未知时的概率上下界）**：
   $$
   \boxed{P(|Y|\ge\varepsilon)\le\frac{E(|Y|^k)}{\varepsilon^k}\quad(k>0);\qquad P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}\iff P(|X-\mu|<\varepsilon)\ge 1-\frac{\sigma^2}{\varepsilon^2}}.
   $$
2. **依概率收敛与连续映射定理**：$Y_n\xrightarrow{P}c\iff\forall\varepsilon>0,\ \lim_{n\to\infty}P(|Y_n-c|<\varepsilon)=1$。若 $X_n\xrightarrow{P}a,\ Y_n\xrightarrow{P}b$ 且 $g(x,y)$ 在 $(a,b)$ 处连续，则 $\boxed{g(X_n,Y_n)\xrightarrow{P}g(a,b)}$。
3. **三大数定律条件与结论对照表**：

| 定律名称             | 成立条件                                                     | 结论与统计意义                                               |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **切比雪夫大数定律** | $X_1,X_2,\ldots$ 相互独立（或两两不相关），方差存在且**一致有上界 $\text{Var}(X_i)\le C$** | $\dfrac{1}{n}\sum_{i=1}^{n}X_i-\dfrac{1}{n}\sum_{i=1}^{n}E(X_i)\xrightarrow{P}0$ |
| **伯努利大数定律**   | $S_n\sim B(n,p)$ 为 $n$ 重伯努利试验中事件 $A$ 发生的次数    | $\dfrac{S_n}{n}\xrightarrow{P}p$（频率稳定于概率）           |
| **辛钦大数定律**     | $X_1,X_2,\ldots$ **独立同分布（i.i.d.）**，且数学期望 $E(X_i)=\mu$ 存在（**无需方差存在**） | $\bar{X}_n=\dfrac{1}{n}\sum_{i=1}^{n}X_i\xrightarrow{P}\mu$；样本矩 $A_k\xrightarrow{P}E(X^k)$ |

---

### 5.2 中心极限定理（大样本正态近似模板）

1. **Lindeberg-Lévy 中心极限定理（i.i.d. 序列）**：设 $X_1,X_2,\ldots,X_n$ 独立同分布，$E(X_i)=\mu,\ \text{Var}(X_i)=\sigma^2>0$，当 $n$ 充分大时：
   $$
   \boxed{\frac{\sum_{i=1}^{n}X_i-n\mu}{\sqrt{n}\sigma}=\frac{\bar{X}_n-\mu}{\sigma/\sqrt{n}}\;\stackrel{\text{近似}}{\sim}\;N(0,1)\qquad\left(\text{即 }\sum_{i=1}^{n}X_i\stackrel{\text{近似}}{\sim}N(n\mu,n\sigma^2),\quad\bar{X}_n\stackrel{\text{近似}}{\sim}N\left(\mu,\frac{\sigma^2}{n}\right)\right)}.
   $$
2. **De Moivre-Laplace 中心极限定理（二项分布正态近似）**：设 $S_n\sim B(n,p)$，当 $n$ 很大时：
   $$
   \boxed{\frac{S_n-np}{\sqrt{np(1-p)}}\;\stackrel{\text{近似}}{\sim}\;N(0,1)\implies P(a<S_n\le b)\approx\Phi\left(\frac{b-np}{\sqrt{np(1-p)}}\right)-\Phi\left(\frac{a-np}{\sqrt{np(1-p)}}\right)}.
   $$

---

## Chapter 6：统计量与抽样分布

### 6.1 常用统计量与三大抽样分布

1. **统计量的核心判据**：样本 $(X_1,\ldots,X_n)$ 的函数，且**不含任何未知参数**。
2. **样本方差 $S^2$ 与二阶中心矩 $B_2$ 的必背恒等式与数字特征**：
   $$
   \boxed{S^2=\frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar{X})^2=\frac{1}{n-1}\left(\sum_{i=1}^{n}X_i^2-n\bar{X}^2\right),\qquad(n-1)S^2=nB_2=\sum_{i=1}^{n}(X_i-\bar{X})^2}.
   $$
   - 对**任意总体**（只要均值 $\mu$、方差 $\sigma^2$ 存在）：$\boxed{E(\bar{X})=\mu,\quad\text{Var}(\bar{X})=\frac{\sigma^2}{n},\quad E(S^2)=\sigma^2,\quad E(B_2)=\frac{n-1}{n}\sigma^2}$；
   - 对**正态总体 $N(\mu,\sigma^2)$**：$\boxed{\text{Var}(S^2)=\frac{2\sigma^4}{n-1}}$。
3. **三大抽样分布（$\chi^2,t,F$）构造式与性质对照表**：

| 分布名称         | 标准定义构造式（**分子分母必须独立！**）                     | 期望与方差                                             | 核心性质与分位数转换公式                                     |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------ |
| **$\chi^2(n)$**  | $\chi^2=\sum_{i=1}^{n}Z_i^2$（其中 $Z_i\stackrel{\text{i.i.d.}}{\sim}N(0,1)$） | $E=n,\ \text{Var}=2n$                                  | 独立可加：$\chi^2(n_1)+\chi^2(n_2)\sim\chi^2(n_1+n_2)$；非负右偏，双侧需查 $\chi^2_{\alpha/2}$ 与 $\chi^2_{1-\alpha/2}$ |
| **$t(n)$**       | $T=\dfrac{Z}{\sqrt{Y/n}}$（$Z\sim N(0,1),\ Y\sim\chi^2(n)$ 独立） | $E=0\ (n\ge 2)$，$\text{Var}=\dfrac{n}{n-2}\ (n\ge 3)$ | 关于 $y$ 轴对称，比 $N(0,1)$ 厚尾；$n\to\infty$ 趋于 $N(0,1)$；**$\boxed{t_{1-\alpha}(n)=-t_\alpha(n)}$** |
| **$F(n_1,n_2)$** | $F=\dfrac{X/n_1}{Y/n_2}$（$X\sim\chi^2(n_1),\ Y\sim\chi^2(n_2)$ 独立） | $E=\dfrac{n_2}{n_2-2}\ (n_2>2)$                        | $1/F\sim F(n_2,n_1)$；若 $T\sim t(n)$ 则 $T^2\sim F(1,n)$；**$\boxed{F_{1-\alpha}(n_1,n_2)=\frac{1}{F_\alpha(n_2,n_1)}}$** |

---

### 6.2 正态总体下的四大抽样分布定理（全书统计推断引擎）

1. **单个正态总体 $X\sim N(\mu,\sigma^2)$**：
   - $\boxed{\bar{X}\sim N\left(\mu,\frac{\sigma^2}{n}\right)\implies Z=\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}\sim N(0,1)}$；
   - **Fisher 引理**：$\bar{X}$ 与 $S^2$ **相互独立**，且 $\boxed{\frac{(n-1)S^2}{\sigma^2}=\frac{nB_2}{\sigma^2}\sim\chi^2(n-1)}$（对比：已知 $\mu$ 时 $\sum_{i=1}^{n}\left(\frac{X_i-\mu}{\sigma}\right)^2\sim\chi^2(n)$）；
   - $\boxed{T=\frac{\bar{X}-\mu}{S/\sqrt{n}}\sim t(n-1)}$。
2. **两个独立正态总体 $X\sim N(\mu_1,\sigma_1^2),\ Y\sim N(\mu_2,\sigma_2^2)$**：
   - $\boxed{Z=\frac{(\bar{X}-\bar{Y})-(\mu_1-\mu_2)}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\sim N(0,1)}$；
   - 当**等方差 $\sigma_1^2=\sigma_2^2=\sigma^2$** 时：记合并样本方差 $\boxed{S_w^2=\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}}$，则
     $$
     \boxed{\frac{(n_1+n_2-2)S_w^2}{\sigma^2}\sim\chi^2(n_1+n_2-2),\qquad T=\frac{(\bar{X}-\bar{Y})-(\mu_1-\mu_2)}{S_w\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}\sim t(n_1+n_2-2)};
     $$
   - **方差比分布**：$\boxed{F=\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}=\frac{S_1^2}{S_2^2}\cdot\frac{\sigma_2^2}{\sigma_1^2}\sim F(n_1-1,\ n_2-1)}$。

---

## Chapter 7 & Chapter 8：参数估计与假设检验

### 7.1 点估计：矩估计与极大似然估计（MLE）

1. **矩估计法（MoM）**：
   - 单参数：令 $E(X)=\bar{X}$（若 $E(X)=0$ 则顺延令 $E(X^2)=A_2$ 或 $\text{Var}(X)=B_2$）；
   - 双参数：联立 $\begin{cases}E(X)=\bar{X}\\\text{Var}(X)=B_2=\frac{1}{n}\sum_{i=1}^{n}(X_i-\bar{X})^2\end{cases}$（等价于联立 $E(X)=A_1,\ E(X^2)=A_2$）。
2. **极大似然估计法（MLE）的两类标准模板**：
   - **类型 A（支撑域边界不含未知参数——求导法）**：写出 $L(\theta)=\prod_{i=1}^{n}f(x_i;\theta)$，取对数 $\ln L(\theta)=\sum_{i=1}^{n}\ln f(x_i;\theta)$，解对数似然方程 $\boxed{\frac{\partial\ln L(\theta)}{\partial\theta}=0}$；
   - **类型 B（支撑域边界含未知参数——次序统计量单调性法，切勿令导数为 $0$！）**：
     - 均匀分布 $U(a,b)$：非零条件 $a\le x_i\le b\ (\forall i)\iff a\le x_{(1)}$ 且 $b\ge x_{(n)}$，在这个范围内 $L(a,b)=(b-a)^{-n}$ 在区间最窄处最大 $\implies\boxed{\hat{a}_{\text{MLE}}=X_{(1)}=\min X_i,\quad\hat{b}_{\text{MLE}}=X_{(n)}=\max X_i}$；
     - 均匀分布 $U[0,\theta]$：非零条件 $\theta\ge x_{(n)}$，$L(\theta)=\theta^{-n}$ 单调递减 $\implies\boxed{\hat{\theta}_{\text{MLE}}=X_{(n)}=\max X_i}$；
     - 位移指数分布 $f(x)=\frac{1}{\theta}e^{-(x-\mu)/\theta}\ (x\ge\mu)$：非零条件 $\mu\le x_{(1)}$，固定 $\theta$ 时 $L(\mu,\theta)$ 关于 $\mu$ 单调递增 $\implies\boxed{\hat{\mu}_{\text{MLE}}=X_{(1)}=\min X_i}$，再对 $\theta$ 求导得 $\boxed{\hat{\theta}_{\text{MLE}}=\bar{X}-X_{(1)}}$。
   - **MLE 的不变性**：若 $\hat{\theta}$ 是 $\theta$ 的 MLE，则 $g(\theta)$ 的 MLE 直接就是 $g(\hat{\theta})$。

---

### 7.2 估计量的四大评选准则

| 准则名称                | 数学定义与判据                                               | 核心结论与必考反例                                           |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **1. 无偏性**           | $\boxed{E(\hat{\theta})=\theta}$（偏差 $b(\hat{\theta})=E(\hat{\theta})-\theta=0$） | $\bar{X},A_k,S^2$ 恒无偏；$B_2$ 有偏（$E(B_2)=\frac{n-1}{n}\sigma^2$）但渐近无偏；$U[0,\theta]$ 中 $E(X_{(n)})=\frac{n}{n+1}\theta$，纠偏后 $\boxed{\frac{n+1}{n}X_{(n)}}$ 无偏 |
| **2. 有效性**           | 同为无偏估计时，$\boxed{\text{Var}(\hat{\theta}_1)\le\text{Var}(\hat{\theta}_2)}$ | $U[0,\theta]$ 中：$\text{Var}\bigl(\frac{n+1}{n}X_{(n)}\bigr)=\frac{\theta^2}{n(n+2)}<\text{Var}(2\bar{X})=\frac{\theta^2}{3n}$ |
| **3. 均方误差（MSE）**  | $\boxed{MSE(\hat{\theta})=E[(\hat{\theta}-\theta)^2]=\text{Var}(\hat{\theta})+[E(\hat{\theta})-\theta]^2}$ | 正态方差估计中：$MSE(B_2)=\frac{2n-1}{n^2}\sigma^4<MSE(S^2)=\frac{2}{n-1}\sigma^4$（最优系数为 $\frac{1}{n+1}\sum(X_i-\bar{X})^2$） |
| **4. 相合性（一致性）** | 当 $n\to\infty$ 时 $\boxed{\hat{\theta}_n\xrightarrow{P}\theta}$ | **充分条件**：若 $\lim_{n\to\infty}E(\hat{\theta}_n)=\theta$ 且 $\lim_{n\to\infty}\text{Var}(\hat{\theta}_n)=0$（即 $MSE\to 0$），或由辛钦大数定律 + 连续映射定理，则必相合 |

---

### 7.3 正态总体参数的置信区间与假设检验一体化总表

> **对偶等价定理**：设在显著性水平 $\alpha$ 下检验双边假设 $H_0:\theta=\theta_0\leftrightarrow H_1:\theta\ne\theta_0$，则**样本落入接受域（不拒绝 $H_0$）$\iff\theta_0$ 落在 $1-\alpha$ 双侧置信区间 $(\hat{\theta}_L,\hat{\theta}_U)$ 内**！（因此：$\mu_1-\mu_2$ 的置信区间包含 $0\iff$ 不拒绝 $\mu_1=\mu_2$；$\sigma_1^2/\sigma_2^2$ 的置信区间包含 $1\iff$ 不拒绝 $\sigma_1^2=\sigma_2^2$。）

| 推断目标与条件                                               | 枢轴量 / 检验统计量（$H_0$ 下分布）                          | 双侧 $1-\alpha$ 置信区间（单侧将 $\alpha/2$ 换为 $\alpha$）  | 假设检验拒绝域（双边 $\ne$ / 右边 $>$ / 左边 $<$）           |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **单总体 $\mu$**（$\sigma^2$ 已知）                          | $Z=\dfrac{\bar{X}-\mu_0}{\sigma/\sqrt{n}}\sim N(0,1)$        | $\bar{X}\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt{n}}$            | 双：$|Z|\ge z_{\alpha/2}$；右：$Z\ge z_\alpha$；左：$Z\le -z_\alpha$ |
| **单总体 $\mu$**（$\sigma^2$ 未知）                          | $T=\dfrac{\bar{X}-\mu_0}{S/\sqrt{n}}\sim t(n-1)$             | $\bar{X}\pm t_{\alpha/2}(n-1)\dfrac{S}{\sqrt{n}}$            | 双：$|T|\ge t_{\alpha/2}(n-1)$；右：$T\ge t_\alpha$；左：$T\le -t_\alpha$ |
| **成对数据差 $\mu_D$**（$D_i=X_i-Y_i$）                      | $T=\dfrac{\bar{D}-\mu_{D0}}{S_D/\sqrt{n}}\sim t(n-1)$        | $\bar{D}\pm t_{\alpha/2}(n-1)\dfrac{S_D}{\sqrt{n}}$          | 双：$|T|\ge t_{\alpha/2}(n-1)$；右：$T\ge t_\alpha$；左：$T\le -t_\alpha$ |
| **单总体方差 $\sigma^2$**（$\mu$ 未知）                      | $\chi^2=\dfrac{(n-1)S^2}{\sigma_0^2}\sim\chi^2(n-1)$         | $\left(\dfrac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)},\ \dfrac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)}\right)$ | 双：$\chi^2\le\chi^2_{1-\alpha/2}$ 或 $\ge\chi^2_{\alpha/2}$；右：$\ge\chi^2_\alpha$；左：$\le\chi^2_{1-\alpha}$ |
| **双总体 $\mu_1-\mu_2$**（$\sigma_1^2,\sigma_2^2$ 已知）     | $Z=\dfrac{(\bar{X}-\bar{Y})-\delta}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\sim N(0,1)$ | $(\bar{X}-\bar{Y})\pm z_{\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n_1}+\dfrac{\sigma_2^2}{n_2}}$ | 双：$|Z|\ge z_{\alpha/2}$；右：$Z\ge z_\alpha$；左：$Z\le -z_\alpha$ |
| **双总体 $\mu_1-\mu_2$**（$\sigma_1^2=\sigma_2^2$ 未知）     | $T=\dfrac{(\bar{X}-\bar{Y})-\delta}{S_w\sqrt{\frac{1}{n_1}+\frac{1}{n_2}}}\sim t(n_1+n_2-2)$ | $(\bar{X}-\bar{Y})\pm t_{\alpha/2}\,S_w\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}$ | 双：$|T|\ge t_{\alpha/2}(n_1+n_2-2)$；右：$T\ge t_\alpha$；左：$T\le -t_\alpha$ |
| **双总体方差比 $\dfrac{\sigma_1^2}{\sigma_2^2}$**（$\mu_1,\mu_2$ 未知） | $F=\dfrac{S_1^2}{S_2^2}\sim F(n_1-1,n_2-1)$                  | $\left(\dfrac{S_1^2/S_2^2}{F_{\alpha/2}(n_1-1,n_2-1)},\ \dfrac{S_1^2}{S_2^2}F_{\alpha/2}(n_2-1,n_1-1)\right)$ | 双：$F\le F_{1-\alpha/2}$ 或 $\ge F_{\alpha/2}$；右：$F\ge F_\alpha$；左：$F\le F_{1-\alpha}$ |
| **大样本 0-1 分布 $p$**（$n>50$）                            | $Z=\dfrac{\hat{p}-p_0}{\sqrt{p_0(1-p_0)/n}}\stackrel{\text{近似}}{\sim}N(0,1)$ | $\hat{p}\pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1-\hat{p})}{n}}$（或解二次方程） | 双：$|Z|\ge z_{\alpha/2}$；右：$Z\ge z_\alpha$；左：$Z\le -z_\alpha$ |

---

### 7.4 假设检验核心概念与皮尔逊 $\chi^2$ 拟合优度检验

1. **假设设立三原则**：（1）**等号永远在原假设 $H_0$ 中**；（2）维持现状/标准放在 $H_0$；（3）想用强证据证实的结论（如“显著提高、显著大于、超标”）放在备择假设 $H_1$ 中。
2. **两类错误与 $P$-值**：
   - **第一类错误（弃真）**：$\alpha=P(\text{拒绝 }H_0\mid H_0\text{ 真})$；**第二类错误（存伪）**：$\beta=P(\text{不拒绝 }H_0\mid H_0\text{ 假})$。当样本量 $n$ 固定时，$\alpha$ 与 $\beta$ 此消彼长；要同时减小 $\alpha,\beta$ 唯靠增大 $n$。
   - **$P$-值决策律**：$\boxed{P\text{-值}\le\alpha\implies\text{拒绝 }H_0;\qquad P\text{-值}>\alpha\implies\text{不拒绝 }H_0}$（$P$-值是能拒绝 $H_0$ 的最小显著性水平）。
3. **皮尔逊 $\chi^2$ 拟合优度检验（检验 $H_0:F(x)=F_0(x)$）**：
   $$
   \boxed{\chi^2=\sum_{i=1}^{k}\frac{(n_i-n\hat{p}_i)^2}{n\hat{p}_i}=\sum_{i=1}^{k}\frac{n_i^2}{n\hat{p}_i}-n\;\stackrel{\text{近似}}{\sim}\;\chi^2(k-1-r),\qquad\text{右边拒绝域：}\chi_0^2\ge\chi^2_\alpha(k-1-r)}.
   $$
   - **两条必考规则**：（1）必须保证每一组的**理论频数 $n\hat{p}_i\ge 5$**，不足 $5$ 的首尾组必须与相邻组**合并**，$k$ 为**合并后的实际组数**；（2）$r$ 为分布 $F_0$ 中**用本次样本估计的未知参数个数**（若分布参数预先给定则 $r=0$，泊松分布估计 $\hat{\lambda}$ 则 $r=1$，正态分布估计 $\hat{\mu},\hat{\sigma}^2$ 则 $r=2$）。

---

## Chapter 9：方差分析与回归分析

### 9.1 单因素方差分析（One-Way ANOVA）与多重比较

1. **模型与原假设**：$r$ 个水平 $A_1,\ldots,A_r$，第 $i$ 水平样本量 $n_i$，总样本量 $n=\sum_{i=1}^{r}n_i$。模型为 $Y_{ij}=\mu+\delta_i+\varepsilon_{ij}$（$\sum_{i=1}^{r}n_i\delta_i=0,\ \varepsilon_{ij}\stackrel{\text{i.i.d.}}{\sim}N(0,\sigma^2)$）。检验：
   $$
   H_0:\mu_1=\mu_2=\cdots=\mu_r\quad(\iff\delta_1=\cdots=\delta_r=0).
   $$
2. **单因素方差分析表与核心公式**：

|       方差来源       | 平方和 $SS$（定义式与手算式）                                | 自由度 $df$ | 均方 $MS$ 及数学期望                                         |              $F$ 统计量与拒绝域              |
| :------------------: | ------------------------------------------------------------ | :---------: | ------------------------------------------------------------ | :------------------------------------------: |
| **因素 $A$（组间）** | $SS_A=\sum_{i=1}^{r}n_i(\bar{Y}_{i\cdot}-\bar{Y}_{\cdot\cdot})^2=\sum_{i=1}^{r}\dfrac{T_i^2}{n_i}-\dfrac{T^2}{n}$ |    $r-1$    | $MS_A=\dfrac{SS_A}{r-1}$，$E(MS_A)=\sigma^2+\dfrac{\sum n_i\delta_i^2}{r-1}$ | $\boxed{F=\frac{MS_A}{MS_E}\sim F(r-1,n-r)}$ |
| **误差 $E$（组内）** | $SS_E=\sum_{i=1}^{r}\sum_{j=1}^{n_i}(Y_{ij}-\bar{Y}_{i\cdot})^2=SS_T-SS_A$ |    $n-r$    | $MS_E=\dfrac{SS_E}{n-r}$，$\boxed{E(MS_E)=\sigma^2=\hat{\sigma}^2}$ |   **右边拒绝域**：$F\ge F_\alpha(r-1,n-r)$   |
|     **总和 $T$**     | $SS_T=\sum_{i=1}^{r}\sum_{j=1}^{n_i}(Y_{ij}-\bar{Y}_{\cdot\cdot})^2=\sum_{i,j}Y_{ij}^2-\dfrac{T^2}{n}$ |    $n-1$    |                                                              |                                              |

3. **多重比较（LSD 法——当 $F$ 检验拒绝 $H_0$ 后比较任意两水平 $\mu_i-\mu_j$）**：
   - **枢轴量**：$\boxed{t_{ij}=\frac{(\bar{Y}_{i\cdot}-\bar{Y}_{j\cdot})-(\mu_i-\mu_j)}{\sqrt{MS_E\left(\frac{1}{n_i}+\frac{1}{n_j}\right)}}\sim t(n-r)}$（**注意自由度是 $n-r$ 而不是 $n_i+n_j-2$！**）；
   - **$\mu_i-\mu_j$ 的 $1-\alpha$ 置信区间**：$(\bar{Y}_{i\cdot}-\bar{Y}_{j\cdot})\pm\text{LSD}_{ij}$，其中最小显著差 $\boxed{\text{LSD}_{ij}=t_{\alpha/2}(n-r)\sqrt{MS_E\left(\frac{1}{n_i}+\frac{1}{n_j}\right)}}$；若 $|\bar{Y}_{i\cdot}-\bar{Y}_{j\cdot}|\ge\text{LSD}_{ij}$ 则 $\mu_i,\mu_j$ 差异显著。

---

### 9.2 一元线性回归分析六大核心问题公式总表

模型：$Y_i=\beta_0+\beta_1 x_i+\varepsilon_i$，$\varepsilon_i\stackrel{\text{i.i.d.}}{\sim}N(0,\sigma^2)$（$i=1,\ldots,n$）。
基础离差记号：$S_{xx}=\sum(x_i-\bar{x})^2=\sum x_i^2-n\bar{x}^2$，$S_{yy}=\sum(y_i-\bar{y})^2=\sum y_i^2-n\bar{y}^2$，$S_{xy}=\sum(x_i-\bar{x})(y_i-\bar{y})=\sum x_iy_i-n\bar{x}\bar{y}$，样本相关系数 $r=\dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$。

| 核心问题                                                     | 必背公式与抽样分布结论                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------ |
| **1. $\beta_0,\beta_1$ 的最小二乘估计（OLS / MLE）**         | $\boxed{\hat{\beta}_1=\frac{S_{xy}}{S_{xx}},\qquad\hat{\beta}_0=\bar{y}-\hat{\beta}_1\bar{x}}$；经验回归直线 $\hat{y}=\hat{\beta}_0+\hat{\beta}_1 x$ 必过 $(\bar{x},\bar{y})$，残差和 $\sum e_i=0$ |
| **2. 平方和分解与误差方差 $\sigma^2$ 的无偏估计**            | $SS_T=S_{yy}=SS_R+SS_E$，其中回归平方和 $\boxed{SS_R=\hat{\beta}_1 S_{xy}=\frac{S_{xy}^2}{S_{xx}}=r^2 S_{yy}}$（$df_R=1$），残差平方和 $SS_E=S_{yy}-SS_R=(1-r^2)S_{yy}$（$df_E=n-2$）；无偏估计 $\boxed{\hat{\sigma}^2=s^2=MS_E=\frac{SS_E}{n-2}}$ |
| **3. 估计量的分布与独立性（定理 9.4.1）**                    | $\boxed{\hat{\beta}_1\sim N\left(\beta_1,\frac{\sigma^2}{S_{xx}}\right),\quad\hat{\beta}_0\sim N\left(\beta_0,\left(\frac{1}{n}+\frac{\bar{x}^2}{S_{xx}}\right)\sigma^2\right)}$；**$\hat{\beta}_1$ 与 $\bar{Y}$ 独立**；$(\hat{\beta}_0,\hat{\beta}_1)$ 与 $\dfrac{SS_E}{\sigma^2}\sim\chi^2(n-2)$ 独立 |
| **4. 回归显著性检验（$H_0:\beta_1=0$）与 $\beta_1$ 置信区间** | **$F$ 检验**：$\boxed{F=\frac{SS_R/1}{SS_E/(n-2)}=\frac{SS_R}{s^2}\sim F(1,n-2)}$，拒绝域 $F\ge F_\alpha(1,n-2)$；**$t$ 检验**：$\boxed{T=\frac{\hat{\beta}_1}{s/\sqrt{S_{xx}}}\sim t(n-2)}$，满足 $\boxed{T^2=F}$；**$\beta_1$ 的 $1-\alpha$ 置信区间**：$\boxed{\hat{\beta}_1\pm t_{\alpha/2}(n-2)\frac{s}{\sqrt{S_{xx}}}}$ |
| **5. 给定 $x_0$ 处理论均值 $E(y_0)=\mu(x_0)$ 的置信区间**    | 点估计 $\hat{y}_0=\hat{\beta}_0+\hat{\beta}_1 x_0$；$1-\alpha$ 置信区间：$\boxed{\hat{y}_0\pm t_{\alpha/2}(n-2)\,s\sqrt{\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}}}$ |
| **6. 给定 $x_0$ 处个体观测值 $y_0$ 的预测区间**              | 点预测 $\hat{y}_0=\hat{\beta}_0+\hat{\beta}_1 x_0$；$1-\alpha$ 预测区间：$\boxed{\hat{y}_0\pm t_{\alpha/2}(n-2)\,s\sqrt{1+\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}}}$（**根号内多加 $1$！**） |

---

### 9.3 回归诊断（基于残差 $e_i=y_i-\hat{y}_i$）与修正方法速查表

| 违背的模型假定                                               | 残差图异常特征                                       | 标准修正方法                                                 |
| ------------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------ |
| **1. 非线性**                                                | $(x_i,e_i)$ 或 $(\hat{y}_i,e_i)$ 图呈抛物线弯曲趋势  | 引入高次项（如 $y=\beta_0+\beta_1 x+\beta_2 x^2+\varepsilon$）或对 $x$ 作函数变换 |
| **2. 异方差性**（$\text{Var}(\varepsilon_i)$ 非常数）        | 残差图呈向右张开的**喇叭口型**或倒喇叭型             | 对响应变量 $Y$ 作方差稳定化变换：$\sigma_Y^2\propto E(Y)$ 用 $\sqrt{Y}$；$\sigma_Y^2\propto E(Y)(1-E(Y))$ 用 $\arcsin\sqrt{Y}$；$\sigma_Y^2\propto[E(Y)]^2$ 用 **$\ln Y$**；$\sigma_Y^2\propto[E(Y)]^4$ 用 $1/Y$ |
| **3. 误差自相关**（$\varepsilon_i=\rho\varepsilon_{i-1}+u_i$） | 序列残差图 $(i,e_i)$ 呈连续波浪集团或密集交替锯齿    | **广义差分法**：（1）算 $r=\dfrac{\sum_{i=2}^{n}e_ie_{i-1}}{\sum_{i=1}^{n}e_i^2}$；（2）令 $y_i^*=y_i-ry_{i-1},\ x_i^*=x_i-rx_{i-1}$；（3）拟合 $y^*=\hat{\beta}_0^*+\hat{\beta}_1^*x^*$；（4）还原 $\boxed{\hat{\beta}_1=\hat{\beta}_1^*,\ \hat{\beta}_0=\frac{\hat{\beta}_0^*}{1-r}}$ |
| **4. 误差非正态**                                            | 残差直方图明显偏态，或正态 $\chi^2$ 拟合优度检验拒绝 | 对响应变量 $Y$ 实施 **Box-Cox 幂变换** $Y^{(\lambda)}=(Y^\lambda-1)/\lambda$ |

---

## Appendix：课件常用 Excel 概率统计函数汇总

| 类别                     | 函数功能                                            | Excel 公式语法（新版 / 旧版兼容）                            |
| ------------------------ | --------------------------------------------------- | ------------------------------------------------------------ |
| **分布概率计算**         | 二项分布 $B(n,p)$ 点概率 / 累积分布                 | `=BINOM.DIST(k, n, p, FALSE)`（点概率）/ `TRUE`（累积 $F(k)$） |
|                          | 泊松分布 $P(\lambda)$ 点概率 / 累积分布             | `=POISSON.DIST(k, lambda, FALSE)` / `TRUE`                   |
|                          | 正态分布 $N(\mu,\sigma^2)$ 密度 / 分布函数          | `=NORM.DIST(x, mu, sigma, FALSE)` / `TRUE`（标准正态 `=NORM.S.DIST(z, TRUE)`） |
| **上侧 $\alpha$ 分位数** | 标准正态上 $\alpha$ 分位数 $z_\alpha$               | `=NORM.S.INV(1 - alpha)`                                     |
|                          | $\chi^2(n)$ 上 $\alpha$ 分位数 $\chi^2_\alpha(n)$   | `=CHISQ.INV.RT(alpha, n)` 或 `=CHISQ.INV(1 - alpha, n)`（旧版 `=CHIINV(alpha, n)`） |
|                          | $t(n)$ 上 $\alpha$ 分位数 $t_\alpha(n)$             | `=T.INV(1 - alpha, n)` 或双侧 `=T.INV.2T(2 * alpha, n)`（旧版 `=TINV(2 * alpha, n)`） |
|                          | $F(n_1,n_2)$ 上 $\alpha$ 分位数 $F_\alpha(n_1,n_2)$ | `=F.INV.RT(alpha, n1, n2)`（旧版 `=FINV(alpha, n1, n2)`）    |
| **区间与假设检验**       | 均值置信区间半宽度 $\Delta$（$\sigma$ 已知 / 未知） | `=CONFIDENCE.NORM(alpha, sigma, n)` / `=CONFIDENCE.T(alpha, s, n)` |
|                          | $t$ 检验直接输出 $P$-值（成对 / 双样本）            | `=T.TEST(array1, array2, tails, type)`（`tails=1,2`；`type=1` 成对，`2` 等方差，`3` 异方差） |
|                          | 双样本方差齐性 $F$ 检验输出双尾 $P$-值              | `=F.TEST(array1, array2)`                                    |
| **方差与回归模块**       | 单因素方差分析 / 一元线性回归全表                   | 菜单栏：`数据` $\to$ `数据分析` $\to$ `单因素方差分析` / `回归` |

---

## 全书考前避坑与高频题型 20 条黄金法则

1. **【Ch1 独立 vs 互斥】** 当 $P(A)>0,P(B)>0$ 时，**互斥必不独立，独立必不互斥**；千万不要画无交集的 Venn 图去理解相互独立。
2. **【Ch1 抓阄与放回】** 超几何分布（不放回）与二项分布（有放回）**期望完全相同**（均为 $n\frac{M}{N}$），但超几何分布方差多乘一个有限总体修正因子 $\dfrac{N-n}{N-1}$；逐个不放回抓阄第 $k$ 次抓中的无条件概率恒等于 $\dfrac{M}{N}$（抓阄无关先后）。
3. **【Ch2 分布函数端点跳跃】** 含阶跃点的混合型或离散型分布函数 $F(x)=P(X\le x)$ 永远**右连续**；求含开端点的区间概率必须减去单点质量：$P(a\le X<b)=F(b-0)-F(a-0)$，$P(X=x_0)=F(x_0)-F(x_0-0)$。
4. **【Ch2 指数分布无记忆性】** 连续型中唯独指数分布满足 $P(X>s+t\mid X>s)=P(X>t)$；若元件已正常工作 $s$ 小时，其**剩余寿命仍服从原指数分布 $\text{Exp}(\lambda)$**，期望剩余寿命不变。
5. **【Ch2 函数密度变换雅可比】** 已知 $X$ 的密度 $f_X(x)$ 求 $Y=g(X)$ 的密度，务必写全三步：（1）反解 $x=h(y)$；（2）乘雅可比绝对值 $\left|h'(y)\right|$；（3）**标注 $y$ 的非零支撑域**！若 $g(x)$ 非单调（如 $Y=X^2$），优先用分布函数法 $F_Y(y)=P(g(X)\le y)$ 求导。
6. **【Ch3 二元均匀分布陷阱】** 区域 $D$ 上的二元均匀分布，其**边际分布通常不再是均匀分布**（除非 $D$ 是边平行于坐标轴的矩形），但任一截面上的**条件分布必是该截线段上的一维均匀分布**！
7. **【Ch3 卷积公式与条件密度定限】** 非矩形区域（如三角形 $0<x<y<1$）求边际密度或用卷积公式 $f_Z(z)=\int f_X(x)f_Y(z-x)\,\mathrm{d}x$ 时，**被积函数非零不等式组对积分上下限的截断**是决定成败的唯一关键；条件密度 $f_{Y|X}(y\mid x)$ 的定义域与分母 $f_X(x)$ 中，$x$ 视为固定常数。
8. **【Ch3 极值分布口诀】** 独立随机变量序列求最值：最大值分布函数乘积（$\boxed{F_{\max}(z)=\prod F_i(z)}$），最小值生存函数乘积（$\boxed{1-F_{\min}(z)=\prod [1-F_i(z)]}$）；特に $X_i\sim\text{Exp}(\lambda_i)$ 独立时，$\min X_i\sim\text{Exp}(\sum\lambda_i)$。
9. **【Ch4 方差与二阶原点矩】** 看到求 $E(X^2)$，立刻反应 $\boxed{E(X^2)=\text{Var}(X)+[E(X)]^2}$；看到独立线性组合 $aX-bY+c$ 的方差，负号平方变正号、常数项方差为 $0$：$\text{Var}(aX-bY+c)=a^2\text{Var}(X)+b^2\text{Var}(Y)$（不独立则加 $-2ab\text{Cov}(X,Y)$）。
10. **【Ch4 指示变量分解法】** 配对问题、随机入盒空盒数、序列升降次数等复杂离散计数变量 $X$，切忌硬求分布律！直接设 $X=\sum_{i=1}^{n}I_i$（$I_i\in\{0,1\}$），利用 $E(X)=\sum p_i$ 及 $E(I_iI_j)=P(A_iA_j)$ 秒算期望与方差。
11. **【Ch4 不相关与独立的等价边界】** 一般情况下“独立 $\Longrightarrow$ 不相关（$\rho=0$）”，反之不成立（如 $Y=X^2,\ X\sim N(0,1)$）；**唯独在（二元）正态分布或 (0-1) 两点分布下，独立与 $\rho=0$ 完全等价**。
12. **【Ch5 切比雪夫 vs 中心极限定理】** 题目**只给期望和方差、未给具体分布且 $n$ 较小**时，用切比雪夫不等式放缩；题目出现**大量独立同分布随机变量累加（$n\ge 30$）且给了 $\Phi(z)$ 表值**时，必用中心极限定理标准化为 $\dfrac{\sum X_i-n\mu}{\sqrt{n}\sigma}\approx N(0,1)$。
13. **【Ch6 样本方差 $S^2$ 与二阶中心矩 $B_2$】** 永远盯紧分母是 $n-1$ 还是 $n$：$\boxed{(n-1)S^2=nB_2=\sum(X_i-\bar{X})^2}$；正态总体下 $\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$ 且**$\bar{X}$ 与 $S^2$ 相互独立**（Fisher 引理）。
14. **【Ch6 三大抽样分布构造抓手】** 凑 $t(n)$ 找“分子标准正态 $\div\sqrt{\text{分母 }\chi^2(n)/n}$ 且分子分母独立”；凑 $F(n_1,n_2)$ 找两个独立卡方各自除以自由度之比；注意 **$X\sim N(0,\sigma^2)$ 已知 $\mu=0$ 时 $\sum X_i^2/\sigma^2\sim\chi^2(n)$（自由度不减 1）**，减去样本均值 $\bar{X}$ 才损失 1 个自由度变 $\chi^2(n-1)$。
15. **【Ch7 均匀分布边界参数的 MLE】** 凡是未知参数 $\theta$ 出现在支撑域边界上（如 $U(0,\theta)$、$U(\theta_1,\theta_2)$、位移指数分布），**对数似然求导必失效**！必须写出指示函数 $\mathbf{1}_{\{x_{(n)}\le\theta\}}$，利用单调性得极值统计量（如 $\hat{\theta}_L=X_{(n)}$），且此类 MLE 通常有偏，需除以 $\frac{n}{n+1}$ 修正为无偏估计。
16. **【Ch7 无偏性的非线性陷阱】** 线性运算保无偏，但**非线性变换不保无偏**！$E(S^2)=\sigma^2\not\Rightarrow E(S)=\sigma$（实际上 $E(S)<\sigma$），$E(\bar{X})=\mu\not\Rightarrow E(\bar{X}^2)=\mu^2$（实际上 $E(\bar{X}^2)=\mu^2+\text{Var}(\bar{X})$，故 $\mu^2$ 的无偏估计是 $\bar{X}^2-\frac{S^2}{n}$）。
17. **【Ch7-Ch8 枢轴量与检验统计量分母口诀】** 单正态或双正态均值推断：**$\sigma$ 已知用 $Z$（标准正态），$\sigma$ 未知用 $S$ 替 $\sigma$ 变 $t$**；单正态方差推断用 $\chi^2=\frac{(n-1)S^2}{\sigma_0^2}$；双正态方差比推断用 $F=\frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}$。注意**先将题目给的方差写成 $\sigma^2$（标准差平方）**，切勿把方差直接当标准差代入分母！
18. **【Ch8 原假设设定与 $\chi^2$ 拟合优度自由度】** 含等号或受保护的现状永远放在原假设 $H_0$，想证实的显著变化/达标放在备择假设 $H_1$；皮尔逊 $\chi^2=\sum\frac{(O_i-n\hat{p}_i)^2}{n\hat{p}_i}$ 拟合优度检验中，**先将 $np_i<5$ 的尾部组别合并**得到合并后组数 $k$，再扣减由样本估计的独立未知参数个数 $r$，最终自由度为 $\boxed{df=k-1-r}$。
19. **【Ch9 方差分析自由度与多重比较 LSD】** 单因素方差分析 $r$ 个水平、总样本量 $n$：**组间自由度 $r-1$，组内（误差）自由度 $n-r$，总自由度 $n-1$**；多重比较 LSD 检验中所用的误差均方统一取总表中的 $MS_E$，临界值查 $t_{\alpha/2}(n-r)$。
20. **【Ch9 一元线性回归决定系数与预测区间】** 回归平方和 $SS_R=\hat{\beta}_1 S_{xy}=r^2 S_{yy}$，残差平方和 $SS_E=(1-r^2)S_{yy}$，误差方差无偏估计 $\hat{\sigma}^2=s^2=\dfrac{SS_E}{n-2}$（自由度是 $n-2$）；在 $x_0$ 处**个体观测值 $y_0$ 的预测区间比均值 $E(y_0)$ 的置信区间在根号下多加一个 $1$**！
