---
title: "普通物理学（H）II · 公式总表与求导速查"
outline: [2, 3]
---

# 普通物理学（H）II · 公式总表与求导速查

> 整理自本地课程资料，原稿更新于 2026-11-20。文中的测试结果、实验读数均沿用原稿。


> 覆盖 Chap.22–32（电磁学）全部公式，与 `questions/大学物理II-练习题全集.md`（见本地原资料）
> 里 169 道题所用到的工具一一对应。分三块：
> **第 1–9 节** 按章节的公式表；**第 10 节** 求导快速查询（含"函数 → 导数 → 极值位置"三列对照）；
> **第 11–13 节** 配套积分表、换元套路、量纲与极限自检清单。
>
> 约定：矢量用粗箭头 $\vec E$，单位用国际单位制（SI）；$\hat r$ 表示从源点指向场点的单位矢量。
> 公式表里的"条件"列不是摆设——绝大多数错误都出在把只在特定对称性下成立的式子当成通用公式。

---

## 目录

[[toc]]

## 0. 常数、单位与符号

### 0.1 基本常数

| 量 | 符号 | 数值 | 备注 |
|:-:|:-:|:-:|:-:|
| 库仑常量 | $k=\dfrac{1}{4\pi\varepsilon_0}$ | $8.99\times10^{9}\ \mathrm{N\cdot m^2/C^2}$ | 精确关系 $k=c^2\times10^{-7}$ |
| 真空电容率 | $\varepsilon_0$ | $8.854\times10^{-12}\ \mathrm{F/m}$ | $=\mathrm{C^2/(N\cdot m^2)}$ |
| 真空磁导率 | $\mu_0$ | $4\pi\times10^{-7}=1.257\times10^{-6}\ \mathrm{H/m}$ | 精确值（SI 定义） |
| 光速 | $c$ | $2.998\times10^{8}\ \mathrm{m/s}$ | $\mu_0\varepsilon_0=1/c^2$ |
| 基本电荷 | $e$ | $1.602\times10^{-19}\ \mathrm{C}$ | |
| 电子质量 | $m_e$ | $9.109\times10^{-31}\ \mathrm{kg}$ | |
| 质子质量 | $m_p$ | $1.673\times10^{-27}\ \mathrm{kg}$ | $\alpha$ 粒子 $=6.645\times10^{-27}\ \mathrm{kg}$ |
| 玻尔磁子 | $\mu_B=\dfrac{e\hbar}{2m_e}$ | $9.274\times10^{-24}\ \mathrm{J/T}$ | $\hbar=1.055\times10^{-34}\ \mathrm{J\cdot s}$ |
| 电子伏 | $\mathrm{eV}$ | $1.602\times10^{-19}\ \mathrm{J}$ | 能量单位 |
| 地球半径 | $R_\oplus$ | $6.37\times10^{6}\ \mathrm{m}$ | 表面积 $5.1\times10^{14}\ \mathrm{m^2}$ |
| 铜的自由电子密度 | $n$ | $\approx8.5\times10^{28}\ \mathrm{m^{-3}}$ | 需自己补的常用假设值 |
| 铜的电阻率 | $\rho$ | $\approx1.7\times10^{-8}\ \Omega\cdot\mathrm m$ | 20 ℃ |

### 0.2 单位与量纲对照

| 物理量 | 单位 | 等价写法 | 量纲检查的用法 |
|---|---|---|---|
| 电场强度 $E$ | $\mathrm{V/m}$ | $\mathrm{N/C}$ | $E=\dfrac{F}{q}\Rightarrow\dfrac{\mathrm N}{\mathrm C}$ |
| 电势 $V$ | $\mathrm V$ | $\mathrm{J/C}$ | $V=\dfrac{U}{q}$ |
| 电通量 $\Phi_E$ | $\mathrm{N\cdot m^2/C}$ | $\mathrm{V\cdot m}$ | $q/\varepsilon_0$ 的单位 |
| 电容 $C$ | $\mathrm F$ | $\mathrm{C/V}$ | 任何电容结果都应落 F |
| 电阻 $R$ | $\Omega$ | $\mathrm{V/A}$ | |
| 电阻率 $\rho$ | $\Omega\cdot\mathrm m$ | | $R=\rho L/A$ |
| 电流密度 $j$ | $\mathrm{A/m^2}$ | | $I=\int j\,dA$ |
| 磁感应强度 $B$ | $\mathrm T$ | $\mathrm{Wb/m^2}=\mathrm{N/(A\cdot m)}$ | $F=iLB$ |
| 磁场强度 $H$ | $\mathrm{A/m}$ | | $\oint H\cdot dl=i_{\text{自由}}$ |
| 磁化强度 $M$ | $\mathrm{A/m}$ | | $B=\mu_0(H+M)$ |
| 磁通量 $\Phi_B$ | $\mathrm{Wb}$ | $\mathrm{T\cdot m^2}=\mathrm{V\cdot s}$ | $\varepsilon=-\dfrac{d\Phi}{dt}$ |
| 电感 $L$、互感 $M$ | $\mathrm H$ | $\mathrm{V\cdot s/A}=\mathrm{Wb/A}$ | |
| 磁矩 $\mu$ | $\mathrm{A\cdot m^2}$ | $\mathrm{J/T}$ | $\tau=\mu B$ |
| 能量密度 $u$ | $\mathrm{J/m^3}$ | | $\frac12\varepsilon_0E^2$、$\dfrac{B^2}{2\mu_0}$ |
| 坡印廷矢量 $S$ | $\mathrm{W/m^2}$ | | 强度 |

### 0.3 三个"看起来像"但完全不同名的量

| 容易混 | 区别 | 判别式 |
|---|---|---|
| $E$ 与 $D$ | $D=\varepsilon_0\kappa E$；$E$ 由**全部**电荷（自由 + 束缚）决定，$D$ 只由**自由**电荷的通量决定 | $\oint\vec D\cdot d\vec A=q_{\text{自由}}$ |
| $B$ 与 $H$ | $B=\mu H$；$B$ 由**全部**电流决定，$H$ 只由**自由**电流决定 | $\oint\vec H\cdot d\vec l=i_{\text{自由}}$ |
| 电势 $V$ 与电势能 $U$ | $V$ 是场本身的性质（与试探电荷无关），$U=qV$ 才是电荷的能量 | $U=qV$ |

---

## 1. 静电场（Chap.22–25）

### 1.1 库仑定律与点电荷的场

| 内容 | 公式 | 条件/备注 |
|---|---|---|
| 库仑力（大小） | $F=\dfrac{1}{4\pi\varepsilon_0}\dfrac{\lvert q_1q_2\rvert}{r^2}$ | 点电荷或球对称且 $r>$ 半径 |
| 库仑力（矢量） | $\vec F_{12}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}\hat r$ | $\hat r$ 由 1 指向 2 |
| 场强定义 | $\vec E=\dfrac{\vec F}{q_0}$ | $q_0$ 为试探电荷（要足够小） |
| 点电荷的场 | $\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r^2}\hat r$ | 球对称分布外部同样适用 |
| 叠加原理 | $\vec E=\sum_i\vec E_i$，$\vec E=\int\dfrac{dq}{4\pi\varepsilon_0r^2}\hat r$ | 矢量叠加，必须先分解再相加 |

三种电荷元的写法（**取微元时最容易错的一步**）：

$$dq=\lambda\,dl\qquad dq=\sigma\,dA\qquad dq=\rho\,dV$$

**常用 $dA$、$dV$**：细环 $dA=2\pi r\,dr$；圆柱壳 $dV=2\pi rL\,dr$；球壳 $dV=4\pi r^2dr$；球坐标 $dV=r^2\sin\theta\,dr\,d\theta\,d\varphi$。

### 1.2 连续带电体的场——必背结果表

| 几何 | 场强 | 条件 / 极限 |
|---|---|---|
| 无限长直线（线密度 $\lambda$） | $E=\dfrac{\lambda}{2\pi\varepsilon_0 r}$ | 径向；$L\gg r$ |
| 有限长线（长 $L$，中垂面上距 $y$） | $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{\lambda L}{y\sqrt{y^2+L^2/4}}$ | $y\gg L$ 回到点电荷；$L\gg y$ 回到无限长 |
| 半无限长线（端点截面内） | $E=\dfrac{\lambda}{4\pi\varepsilon_0 r}$ | 只有无限长的一半 |
| 无限大均匀带电面 | $E=\dfrac{\sigma}{2\varepsilon_0}$ | 与距离无关；**绝缘薄板** |
| 导体表面附近 | $E=\dfrac{\sigma}{\varepsilon_0}$ | 单侧；差一个因子 2 |
| 均匀带电圆环（轴线） | $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{qz}{(R^2+z^2)^{3/2}}$ | $z=0$ 处为零 |
| 均匀带电圆盘（轴线） | $E=\dfrac{\sigma}{2\varepsilon_0}\left(1-\dfrac{z}{\sqrt{R^2+z^2}}\right)$ | $z\ll R$ 回到面；$z\gg R$ 回到点电荷 |
| 均匀带电球壳 | $E=\begin{cases}0,&r<R\\ \dfrac{q}{4\pi\varepsilon_0r^2},&r>R\end{cases}$ | 球壳定理 |
| 均匀带电球体 | $E=\begin{cases}\dfrac{qr}{4\pi\varepsilon_0R^3},&r<R\\ \dfrac{q}{4\pi\varepsilon_0r^2},&r>R\end{cases}$ | 球内 $\propto r$，球面处连续 |

**幂次律速记**：点电荷 $1/r^2$、无限长线 $1/r$、无限大面 $r^0$（常数）——"维数越低，衰减越慢"。

### 1.3 高斯定理

$$\oint_S\vec E\cdot d\vec A=\frac{q_{\text{内}}}{\varepsilon_0}\qquad\Longleftrightarrow\qquad \nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}$$

| 对称性 | 高斯面 | 通量写成 | 场强 |
|---|---|---|---|
| 球对称 | 同心球面 | $E\cdot4\pi r^2$ | $\dfrac{q_{\text{内}}}{4\pi\varepsilon_0r^2}$ |
| 柱对称 | 同轴闭合圆柱（含两底面） | $E\cdot2\pi rh$ | $\dfrac{\lambda_{\text{内}}}{2\pi\varepsilon_0r}$ |
| 面对称 | 轴线垂直面、两端等距的圆柱 | $E\cdot2A$ | $\dfrac{\sigma_{\text{内}}}{2\varepsilon_0}$ |

**用高斯定理求场的三个前提**（缺一不可）：① 由对称性知道 $\vec E$ 的方向；② 由对称性知道 $\lvert\vec E\rvert$ 只依赖一个坐标；③ 高斯面上 $\vec E$ 要么垂直且大小恒定，要么平行（通量为零）。

**结论对但方法错的两个典型**：① 有限长线、带孔平面、立方体阵列——**没有**对称性，只能积分或叠加；
② "面内电荷为零"本身推不出 $E=0$，还要靠对称性（球壳内、空腔内）。

### 1.4 电势与电势能

| 内容 | 公式 | 备注 |
|---|---|---|
| 电势能 | $U=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r}$ | 零点取无穷远 |
| 电势 | $V=\dfrac{U}{q_0}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r}$ | 标量，可直接相加 |
| 叠加 | $V=\sum_i\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_i}{r_i}$，$V=\int\dfrac{dq}{4\pi\varepsilon_0r}$ | **不需要分解矢量**，这是它比 $E$ 好算的原因 |
| 由场求电势 | $V_B-V_A=-\int_A^B\vec E\cdot d\vec s$ | 路径无关（静电场保守） |
| 由电势求场 | $\vec E=-\nabla V$ | 负号表示场指向电势降低方向 |
| 电场力的功 | $W_{A\to B}=q(V_A-V_B)=-q\Delta V$ | 与路径无关 |
| 外力的功（缓慢移动） | $W_{\text{外}}=q(V_B-V_A)=\Delta U$ | 动能不变 |
| 电势能（点电荷在外场中） | $U=qV$ | $q$ 带符号 |

必背结果表：

| 几何 | 电势 |
|---|---|
| 点电荷 | $V=\dfrac{q}{4\pi\varepsilon_0r}$ |
| 电偶极子（远场） | $V=\dfrac{1}{4\pi\varepsilon_0}\dfrac{\vec p\cdot\hat r}{r^2}=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$ |
| 圆环轴线 | $V=\dfrac{q}{4\pi\varepsilon_0\sqrt{R^2+z^2}}$ |
| 圆盘轴线 | $V=\dfrac{\sigma}{2\varepsilon_0}\left(\sqrt{R^2+z^2}-z\right)$ |
| 球壳 | $V=\begin{cases}\dfrac{q}{4\pi\varepsilon_0R},&r\le R\\ \dfrac{q}{4\pi\varepsilon_0r},&r\ge R\end{cases}$ |
| 均匀球体 | $V=\begin{cases}\dfrac{q}{8\pi\varepsilon_0}\left(\dfrac{3}{R}-\dfrac{r^2}{R^3}\right),&r\le R\\ \dfrac{q}{4\pi\varepsilon_0r},&r\ge R\end{cases}$ |
| 无限长线（参考点 $r_0$，不能取无穷远为零点） | $V=\dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r_0}{r}$ |

### 1.5 电偶极子

| 内容 | 公式 |
|---|---|
| 偶极矩 | $\vec p=q\vec d$（方向由 $-q$ 指向 $+q$） |
| 偶极子的场（远场） | $\vec E=\dfrac{1}{4\pi\varepsilon_0r^3}\left[3(\vec p\cdot\hat r)\hat r-\vec p\right]$ |
| 轴向 / 中垂面 | $E_{\text{轴}}=\dfrac{2p}{4\pi\varepsilon_0r^3}$，$E_{\text{垂}}=\dfrac{p}{4\pi\varepsilon_0r^3}$（方向与 $\vec p$ 相反） |
| 偶极子的电势 | $V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$ |
| 均匀场中的力矩 | $\vec\tau=\vec p\times\vec E$，$\tau=pE\sin\theta$ |
| 均匀场中的势能 | $U=-\vec p\cdot\vec E=-pE\cos\theta$（零点在 $\theta=90^\circ$） |
| 力矩做的功 | $W=pE(\cos\theta_1-\cos\theta_2)$ |

### 1.6 电荷系统的静电能

$$U=\frac12\sum_i q_iV_i\qquad\text{（连续分布）}\qquad U=\frac12\int V\,dq$$

- 球壳：$U=\dfrac{q^2}{8\pi\varepsilon_0R}$（三种算法都该给这个值：$\frac12\int Vdq$、$\frac{q^2}{2C}$、$\frac12\varepsilon_0E^2$ 体积分）。
- 电容器：$U=\dfrac{q^2}{2C}=\dfrac12CV^2=\dfrac12qV$。
- 能量密度：$u_E=\dfrac12\varepsilon_0E^2$（有介质时 $u=\dfrac12\vec D\cdot\vec E$）。

**$\frac12$ 的判断**：$\sum q_iV_i$ 里每一对电荷被数了两次，所以要除以 2；把"一份电荷 $dq$ 搬到已有电荷的场里"时**不除 2**（$dU=V\,dq$）。

### 1.7 梯度（三种坐标系）

$$\text{直角：}\nabla V=\frac{\partial V}{\partial x}\hat i+\frac{\partial V}{\partial y}\hat j+\frac{\partial V}{\partial z}\hat k$$

$$\text{柱坐标：}\nabla V=\frac{\partial V}{\partial r}\hat r+\frac1r\frac{\partial V}{\partial\varphi}\hat\varphi+\frac{\partial V}{\partial z}\hat k$$

$$\text{球坐标：}\nabla V=\frac{\partial V}{\partial r}\hat r+\frac1r\frac{\partial V}{\partial\theta}\hat\theta+\frac{1}{r\sin\theta}\frac{\partial V}{\partial\varphi}\hat\varphi$$

- 只依赖 $r$ 时三者都退化为 $E_r=-\dfrac{dV}{dr}$。
- 等势面与电场线处处垂直；$\vec E$ 指向 $V$ 减小最快的方向。

### 1.8 导体（静电平衡）

| 推论 | 内容 |
|---|---|
| ① | 导体内部 $\vec E=0$ |
| ② | 整个导体是等势体，表面是等势面 |
| ③ | 表面处 $\vec E$ 垂直于表面，$E=\sigma/\varepsilon_0$ |
| ④ | 导体内部处处净电荷为零，电荷只分布在表面（含空腔内表面与外表面） |

| 情形 | 结论 |
|---|---|
| 空腔内有电荷 $q$ | 内表面感应 $-q$，外表面 $+q+Q_{\text{导体}}$ |
| 空腔导体接地 | 外表面电荷为零，外部无场（**单向**屏蔽：外部影响被挡、腔内影响可外泄） |
| 两个连接（等势）导体球 | $q\propto R$，$\sigma=\dfrac{q}{4\pi R^2}\propto\dfrac1R$，$E_{\text{表}}\propto\dfrac1R$ |
| 孤立导体球电容 | $C=4\pi\varepsilon_0R$ |
| 两块平行导体板（电荷 $Q_A,Q_B$，面积 $S$） | $\sigma_1=\sigma_4=\dfrac{Q_A+Q_B}{2S}$，$\sigma_2=-\sigma_3=\dfrac{Q_A-Q_B}{2S}$ |
| 板间 / 板外场强 | 同上记号的平行板：板间 $\dfrac{\sigma}{\varepsilon_0}$，板外 $0$ |

**静电屏蔽的两句话**：外场不能进入空腔（壳不接地也成立）；腔内电荷产生的场能穿出，只有**接地**才同时屏蔽内外。

---

## 2. 电容与电介质（Chap.26）

### 2.1 电容的定义与三种几何

$$C=\frac{q}{\Delta V}\qquad(\text{与 }q\text{ 无关，只由几何与介质决定})$$

| 几何 | 电容 | 备注 |
|---|---|---|
| 平行板（面积 $S$、间距 $d$） | $C=\dfrac{\varepsilon_0S}{d}$ | 有介质 $C=\dfrac{\kappa\varepsilon_0S}{d}$ |
| 圆柱形（长 $L$、半径 $a<b$） | $C=\dfrac{2\pi\varepsilon_0L}{\ln(b/a)}$ | $L\gg a,b$ |
| 球形（内 $a$、外 $b$） | $C=\dfrac{4\pi\varepsilon_0ab}{b-a}$ | $b\to\infty$ 退化为孤立球 |
| 孤立球（半径 $R$） | $C=4\pi\varepsilon_0R$ | 地球 $\approx710\ \mu\mathrm F$ |

**求电容的四步流水线**：设 $\pm q$ → 求板间 $\vec E$ → 沿场线积分得 $\Delta V$ → 取比值。

### 2.2 串联与并联

$$\text{并联：}C=\sum_iC_i\ (\text{电压相同})\qquad
\text{串联：}\frac1C=\sum_i\frac1{C_i}\ (\text{电荷相同})$$

判据只有一条：**"同一份电荷、电压相加"是串联；"同一电压、电荷相加"是并联**。几何上，串联相当于把间隙叠长，并联相当于把正对面积拼大。

### 2.3 静电能

$$U=\frac{q^2}{2C}=\frac12CV^2=\frac12qV\qquad u_E=\frac12\varepsilon_0E^2$$

- **接电源（$V$ 不变）**：$U=\frac12CV^2$，$C$ 变大则能量变大，差额由电源补。
- **断开电源（$q$ 不变）**：$U=\dfrac{q^2}{2C}$，$C$ 变大则能量变小，差额转化为机械功。
- **充电一半能量去哪了**：$q_0$ 的电荷经电阻给电容充电，电阻上耗散的能量恰好等于电容最终能量，与 $R$ 无关（$R>0$）。

### 2.4 电介质

| 内容 | 公式 |
|:-:|:-:|
| 相对电容率 | $\kappa=\varepsilon/\varepsilon_0>1$，$\vec E$ 被削弱为 $\vec E_0/\kappa$ |
| 电位移 | $\vec D=\varepsilon_0\kappa\vec E=\varepsilon\vec E$ |
| 介质中的高斯定理 | $\oint_S\vec D\cdot d\vec A=q_{\text{自由,内}}$ |
| 极化强度 | $\vec P=(\kappa-1)\varepsilon_0\vec E$ |
| 束缚面电荷 | $\sigma_{\text{b}}=\lvert\vec P\cdot\hat n\rvert$，$\sigma_{\text{b}}=\sigma_{\text{free}}\left(1-\dfrac1\kappa\right)$ |
| 边界：切向 | $E_{1t}=E_{2t}$（电场切向连续） |
| 边界：法向 | $D_{1n}=D_{2n}$（无自由面电荷）；$D_{1n}-D_{2n}=\sigma_{\text{free}}$（有自由面电荷） |

### 2.5 插入金属层 / 介质板

| 插的是什么 | 电容 | 口诀 |
|---|---|---|
| 金属薄层（厚 $t$） | $C=\dfrac{\varepsilon_0S}{d-t}$ | 金属是等势体，只"削短"间隙 |
| 介质板（厚 $t$、$\kappa$） | $C=\dfrac{\varepsilon_0S}{d-t+t/\kappa}$ | $\kappa\to\infty$ 回到金属层 |
| 介质占一半厚度 | 两段**串联** | 串联看 $D$（同一份 $D$，$E_1/E_2=\kappa_2/\kappa_1$） |
| 介质占一半面积 | 两个**并联** | 并联看 $E$（同一 $E$，两端电压相同） |

**介质被吸入的力**（恒压时）：

$$F=\frac12V^2\frac{dC}{dx}\qquad(\text{方向指向 }C\text{ 增大的方向})$$

**一块介质板部分插入时**：$C(x)=\dfrac{\varepsilon_0 a}{d}\big[l_0+(\kappa-1)x\big]$，$F=\dfrac{\varepsilon_0a(\kappa-1)V^2}{2d}$（与 $x$ 无关）。

---

## 3. 稳恒电流（Chap.27）

### 3.1 电流与电流密度

| 内容 | 公式 | 备注 |
|---|---|---|
| 电流定义 | $i=\dfrac{dq}{dt}$ | 正电荷流动方向为正 |
| 电流与电流密度 | $i=\int_S\vec j\cdot d\vec A$ | 均匀时 $i=jA$ |
| 电流密度的微观式 | $\vec j=nq\vec v_d$ | $n$ 数密度、$v_d$ 漂移速度 |
| 漂移速度 | $v_d=\dfrac{j}{ne}=\dfrac{i}{neA}$ | 典型值 $10^{-4}$ m/s 量级，很慢 |
| 电荷守恒（连续方程） | $\oint_S\vec j\cdot d\vec A=-\dfrac{dq_{\text{内}}}{dt}$ | 稳恒时 $=$ 0 |

**注意方向**：$j$ 与**正电荷**运动方向相同；金属中电子带负电，$v_d$ 与 $j$ 反向。

### 3.2 欧姆定律的三种形式

$$\text{宏观：}V=iR\qquad
\text{微观：}\vec j=\sigma\vec E\quad\Longleftrightarrow\quad\vec E=\rho\vec j\qquad
\text{电导：}\sigma=\frac1\rho$$

| 量 | 单位 | 备注 |
|:-:|:-:|:-:|
| 电导率 $\sigma$ | $\mathrm{S/m}$ | 与"面电荷密度 $\sigma$"同名不同物，靠上下文区分 |
| 电阻率 $\rho$ | $\Omega\cdot\mathrm m$ | $R=\rho L/A$ |
| 温度关系 | $\rho(T)=\rho_0[1+\alpha(T-T_0)]$ | 金属 $\alpha>0$；半导体 $\alpha<0$ |

### 3.3 电阻的计算

$$R=\frac{\rho L}{A}\qquad R=\int\frac{\rho\,dl}{A(l)}\qquad(\text{非均匀截面积分})$$

**四步法**：认清等势面的形状 → 把电阻切成与等势面平行的薄层（**串联**）→ 写出 $dR=\dfrac{\rho\,dl}{A(l)}$ → 积分。

| 典型结果 | 电阻 |
|:-:|:-:|
| 均匀圆柱 | $\dfrac{\rho L}{\pi R^2}$ |
| 球形壳（内 $a$、外 $b$） | $\dfrac{\rho}{4\pi}\left(\dfrac1a-\dfrac1b\right)$ |
| 半球接地电极 | $\dfrac{\rho}{2\pi a}$（面积换成 $2\pi r^2$） |
| 截锥（两端半径 $a$、$b$，长 $l$） | $\dfrac{\rho l}{\pi ab}$ |

### 3.4 功率与焦耳热

$$P=i^2R=\frac{V^2}{R}=iV\qquad P=\int\vec j\cdot\vec E\,dV$$

**三条等价的功率式要按"哪个量已知且不变"来选**：$i$ 不变用 $i^2R$，$V$ 不变用 $V^2/R$。

---

## 4. 直流电路（Chap.28）

### 4.1 电动势与基尔霍夫规则

| 内容 | 公式 | 备注 |
|---|---|---|
| 电动势 | $\varepsilon=\dfrac{dW_{\text{非静电力}}}{dq}$ | 单位 V，是"每库仑电荷获得的能量" |
| 节点规则 | $\sum I_{\text{入}}=\sum I_{\text{出}}$ | 电荷守恒 |
| 回路规则 | $\sum\varepsilon=\sum iR$ | 绕行一周电势升降之和为零 |
| 含内阻的电源 | $V_{\text{端}}=\varepsilon-ir$ | 放电；充电时 $V_{\text{端}}=\varepsilon+ir$ |
| 串并联 | $R_{\text{串}}=\sum R_i$，$\dfrac1{R_{\text{并}}}=\sum\dfrac1{R_i}$ | |

**列方程的标准流程**：标出每个支路电流的正方向 → 对 $n-1$ 个独立节点写节点规则 → 对独立回路写回路规则 → 解线性方程组 → **负号表示实际方向与假设相反**，大小不变。

### 4.2 RC 电路

| 过程 | 电荷 | 电流 | 时间常数 |
|---|---|---|---|
| 充电（$V$ 恒定） | $q=C\varepsilon\left(1-e^{-t/RC}\right)$ | $i=\dfrac{\varepsilon}{R}e^{-t/RC}$ | $\tau=RC$ |
| 放电 | $q=q_0e^{-t/RC}$ | $i=-\dfrac{q_0}{RC}e^{-t/RC}$ | $\tau=RC$ |

- 充电到一半电压/一半电荷：$t=\tau\ln2\approx0.693RC$。
- $t=\tau$ 时完成 $63\%$；$t=5\tau$ 基本结束。
- **能量账**：充电过程电源做功 $q_0\varepsilon$，电容储能 $\frac12q_0\varepsilon$，电阻耗散 $\frac12q_0\varepsilon$——"一半能量"与 $R$ 大小无关。

---

## 5. 磁场与磁力（Chap.29）

### 5.1 洛伦兹力

$$\vec F=q\vec v\times\vec B,\qquad F=qvB\sin\theta$$

- 磁场力**永不做功**（$\vec F\perp\vec v$），只改变方向不改变速率。
- 方向用右手定则；$q<0$ 时整体反向。

### 5.2 圆周运动与螺旋运动

| 内容 | 公式 |
|:-:|:-:|
| 圆周半径 | $r=\dfrac{mv}{\lvert q\rvert B}$ |
| 回旋角频率 | $\omega=\dfrac{\lvert q\rvert B}{m}$（**与速率无关**） |
| 周期 | $T=\dfrac{2\pi m}{\lvert q\rvert B}$ |
| 频率 | $f=\dfrac{\lvert q\rvert B}{2\pi m}$ |
| 螺距（$\vec v$ 与 $\vec B$ 夹角 $\phi$） | $p=v_\parallel T=\dfrac{2\pi mv\cos\phi}{\lvert q\rvert B}$ |

### 5.3 交叉场、速度选择器、霍尔效应

| 装置 | 关系 |
|:-:|:-:|
| 速度选择器（$E\perp B$） | $v=\dfrac{E}{B}$（只有这个速率能直线通过） |
| 质谱仪 | $m=\dfrac{qB^2r^2}{2\Delta V}$ |
| 霍尔电压 | $V_H=\dfrac{iB}{nqd}$（$d$ 为沿 $B$ 方向的厚度） |
| 由霍尔效应求载流子密度 | $n=\dfrac{iB}{V_Hqd}$ |

**霍尔电压的符号**判载流子类型：正载流子与负载流子的霍尔电压极性相反。

### 5.4 载流导线的磁力与磁力矩

| 内容 | 公式 |
|---|---|
| 安培力（微元） | $d\vec F=i\,d\vec l\times\vec B$ |
| 直导线 | $\vec F=i\vec L\times\vec B$，$F=iLB\sin\theta$ |
| **等效弦定理** | 匀强场中任意形状导线：$\vec F=i\,\Delta\vec l\times\vec B$（只由起止点决定） |
| 闭合回路合力 | $\vec F=0$（匀强场中） |
| 平行长直导线间的作用力 | $\dfrac FL=\dfrac{\mu_0i_1i_2}{2\pi d}$（同向相吸、反向相斥） |

### 5.5 磁偶极子

| 内容 | 公式 |
|---|---|
| 磁矩 | $\vec\mu=iA\hat n$（右手定则定 $\hat n$） |
| 力矩 | $\vec\tau=\vec\mu\times\vec B$，$\tau=\mu B\sin\theta$ |
| 势能 | $U=-\vec\mu\cdot\vec B=-\mu B\cos\theta$ |
| 非均匀场中的力 | $F_z=\mu\dfrac{\partial B_z}{\partial z}$ |
| 转动电荷的磁矩 | $\mu=\dfrac{q\omega R^2}{2}=\dfrac{q}{2m}L$ |
| 旋转圆盘 / 球体 | $\mu=\dfrac{q\omega R^2}{4}$ / $\mu=\dfrac{q\omega R^2}{5}$ |
| 玻尔磁子 | $\mu_B=\dfrac{e\hbar}{2m_e}=9.27\times10^{-24}\ \mathrm{J/T}$ |

**电偶极 vs 磁偶极**：$\vec\tau=\vec p\times\vec E$ / $\vec\tau=\vec\mu\times\vec B$；$U=-\vec p\cdot\vec E$ / $U=-\vec\mu\cdot\vec B$。形式完全一致，把 $p\to\mu$、$E\to B$ 即可互换。

---

## 6. 电流产生的磁场（Chap.30）

### 6.1 毕奥–萨伐尔定律

$$d\vec B=\frac{\mu_0}{4\pi}\frac{i\,d\vec l\times\hat r}{r^2}\qquad B=\frac{\mu_0}{4\pi}\frac{i\,dl\sin\theta}{r^2}$$

方向：$d\vec l\times\hat r$（右手定则）。**只对"一段电流元"成立**，求整根导线要做矢量积分。

### 6.2 必背结果表

| 几何 | $B$ | 条件 |
|---|---|---|
| 无限长直导线 | $\dfrac{\mu_0i}{2\pi r}$ | 距导线 $r$ |
| 半无限长直导线（端点截面） | $\dfrac{\mu_0i}{4\pi r}$ | 无限长的一半 |
| 有限长直导线（两端张角 $\theta_1,\theta_2$） | $\dfrac{\mu_0i}{4\pi r}(\sin\theta_1+\sin\theta_2)$ | $\theta$ 从垂线量起 |
| 圆环圆心 | $\dfrac{\mu_0i}{2R}$ | $\varphi=2\pi$ |
| 圆弧圆心（张角 $\varphi$） | $\dfrac{\mu_0i\varphi}{4\pi R}$ | 弧度制 |
| 圆环轴线（距圆心 $z$） | $\dfrac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$ | $z\gg R$ 时 $\propto1/z^3$ |
| 长螺线管内部 | $\mu_0ni$ | $n$ 单位长度匝数 |
| 半无限长螺线管端口 | $\dfrac12\mu_0ni$ | 端面处是内部值的一半 |
| 螺绕环内部 | $\dfrac{\mu_0Ni}{2\pi r}$ | 环外为零 |
| 无限大均匀电流面（面电流密度 $K$） | $\dfrac{\mu_0K}{2}$ | 与距离无关 |
| 宽 $a$ 的薄带中垂线上（距 $R$） | $\dfrac{\mu_0i}{\pi a}\arctan\dfrac{a}{2R}$ | $a\ll R$ 回到细线，$R\to0$ 回到电流面 |

### 6.3 安培环路定理

$$\oint\vec B\cdot d\vec l=\mu_0i_{\text{包围}}\qquad\Longleftrightarrow\qquad\nabla\times\vec B=\mu_0\vec j$$

| 电流分布 | $B$ |
|---|---|
| 无限长直导线 | $\dfrac{\mu_0i}{2\pi r}$ |
| 长直圆柱导体**内部**（均匀电流，半径 $R$） | $\dfrac{\mu_0ir}{2\pi R^2}$（$\propto r$） |
| 长直圆柱导体**外部** | $\dfrac{\mu_0i}{2\pi r}$ |
| 螺绕环内部 | $\dfrac{\mu_0Ni}{2\pi r}$ |
| 长螺线管内部 / 外部 | $\mu_0ni$ / $\approx0$ |

**用安培环路定理的三步**：由对称性定 $\vec B$ 的方向与依赖变量 → 选回路（让 $\vec B$ 平行于 $d\vec l$ 且大小恒定，或垂直使积分为零）→ 数清**被回路包围**的电流（外部的电流不进入右边）。

---

## 7. 电磁感应、电感与磁能（Chap.31-1、31-2）

### 7.1 磁通量与法拉第定律

$$\Phi_B=\int_S\vec B\cdot d\vec A\qquad\varepsilon=-N\frac{d\Phi_B}{dt}$$

- 楞次定律：感应电流的磁场总是**反抗**磁通量的变化。做题时先定"$\Phi$ 增还是减"，再定感应电流方向。
- 闭合回路电阻为 $R$ 时 $i=\dfrac{\varepsilon}{R}=-\dfrac{N}{R}\dfrac{d\Phi_B}{dt}$。

### 7.2 电动势的三种来源

| 类型 | 公式 | 什么时候出现 |
|---|---|---|
| 磁场变化 | $\varepsilon=-N\dfrac{d\Phi_B}{dt}$ | 静止回路 + $B(t)$ 变化 |
| 面积变化（动生） | $\varepsilon=\oint(\vec v\times\vec B)\cdot d\vec l$，直棒 $\varepsilon=Blv$ | 导体在磁场中运动 |
| 角度变化 | $\varepsilon=-N\dfrac{d}{dt}(BA\cos\omega t)=NBA\omega\sin\omega t$ | 线圈转动（发电机） |

**通量变化的三种途径**：$\Phi=BA\cos\theta$ 里 $B$、$A$、$\theta$ 任一个随时间变都会产生电动势——这是判题的第一刀。

### 7.3 动生电动势的标准结果

| 情形 | 电动势 |
|---|---|
| 长 $l$ 的棒以 $v$ 垂直切割磁感线 | $\varepsilon=Blv$ |
| 棒绕一端以 $\omega$ 转动 | $\varepsilon=\dfrac12B\omega l^2$（$d\varepsilon=B\omega r\,dr$ 积分） |
| 棒绕中点转动 | 两端之间 $\varepsilon=0$（两半反向抵消）；一端到中点之间为 $\dfrac12B\omega\left(\dfrac l2\right)^2$ |
| 导轨上的棒（电阻 $R$） | $i=\dfrac{Blv}{R}$，安培力 $F=\dfrac{B^2l^2v}{R}$（阻力） |
| 棒自由下落进入磁场 | 终极速度 $v_t=\dfrac{mgR}{B^2l^2}$ |

**动生电动势的方向**：用右手定则判 $\vec v\times\vec B$，正电荷被推向的那一端电势高（该段相当于电源的正极）。

### 7.4 感生电场

$$\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

| 位置 | 感生电场大小 |
|---|---|
| 半径 $R$ 的均匀磁场区内（$r<R$） | $E=\dfrac{r}{2}\left\lvert\dfrac{dB}{dt}\right\rvert$ |
| 区外（$r>R$） | $E=\dfrac{R^2}{2r}\left\lvert\dfrac{dB}{dt}\right\rvert$ |
| 区界（$r=R$） | 峰值 $\dfrac{R}{2}\left\lvert\dfrac{dB}{dt}\right\rvert$ |

- 感生电场是**涡旋场**（$\oint\vec E\cdot d\vec l\ne0$），不能定义电势。
- $B=0$ 的地方 $E$ 也可以不为零（区外仍有感生电场）。

### 7.5 自感、互感与 RL 电路

| 内容 | 公式 |
|---|---|
| 自感定义 | $L=\dfrac{N\Phi_B}{i}$，$\varepsilon_L=-L\dfrac{di}{dt}$ |
| 互感定义 | $M=\dfrac{N_2\Phi_{12}}{i_1}$，$\varepsilon_2=-M\dfrac{di_1}{dt}$ |
| 互感与自感 | $M=K\sqrt{L_1L_2}$，$0\le K\le1$（$K=1$ 称理想耦合） |
| RL 充电 | $i=\dfrac{\varepsilon}{R}\left(1-e^{-Rt/L}\right)$，$\tau=\dfrac LR$ |
| RL 放电 | $i=i_0e^{-Rt/L}$ |
| 磁场能量 | $U_B=\dfrac12Li^2$ |
| 磁能密度 | $u_B=\dfrac{B^2}{2\mu_0}$，$U_B=\int\dfrac{B^2}{2\mu_0}dV$ |
| LC 振荡 | $\omega=\dfrac{1}{\sqrt{LC}}$，$T=2\pi\sqrt{LC}$，$q=q_0\cos(\omega t+\varphi)$ |

### 7.6 电感的几何公式

| 几何 | 自感 |
|---|---|
| 长螺线管（$n$ 单位长度匝数，体积 $V=lS$） | $L=\mu_0n^2lS=\mu_0n^2V$ |
| 螺绕环（内 $a$、外 $b$、高 $h$、$N$ 匝） | $L=\dfrac{\mu_0N^2h}{2\pi}\ln\dfrac ba$ |
| 同轴电缆（内 $R_1$、外 $R_2$、长 $l$） | $L=\dfrac{\mu_0l}{2\pi}\ln\dfrac{R_2}{R_1}$ |
| 平行双导线（半径 $a$、间距 $d$、长 $l$） | $L=\dfrac{\mu_0l}{\pi}\ln\dfrac{d-a}{a}\xrightarrow{a\ll d}\dfrac{\mu_0l}{\pi}\ln\dfrac da$ |

### 7.7 电容–电感对偶表

| 电场 | 磁场 |
|---|---|
| $C=\dfrac{q}{\Delta V}$ | $L=\dfrac{N\Phi_B}{i}$ |
| $U_E=\dfrac{q^2}{2C}=\dfrac12CV^2$ | $U_B=\dfrac12Li^2$ |
| $u_E=\dfrac12\varepsilon_0E^2$ | $u_B=\dfrac{B^2}{2\mu_0}$ |
| $i=C\dfrac{dV}{dt}$（电容电流） | $\varepsilon_L=-L\dfrac{di}{dt}$ |
| $\tau=RC$ | $\tau=\dfrac LR$ |
| $\omega=\dfrac{1}{\sqrt{LC}}$（共用） | |

---

## 8. 磁性材料（Chap.31-3）

### 8.1 三个场量

| 量 | 定义 | 由谁决定 |
|---|---|---|
| $\vec B$（T） | 真实作用于运动电荷的场 | 自由电流 **+** 磁化电流 |
| $\vec H$（A/m） | $\vec H=\dfrac{\vec B}{\mu_0}-\vec M$ | **只**由自由电流 |
| $\vec M$（A/m） | 单位体积磁矩 | 材料被磁化的程度 |

$$\vec B=\mu_0(\vec H+\vec M),\qquad\vec M=\chi_m\vec H,\qquad\mu_r=1+\chi_m,\qquad\vec B=\mu_0\mu_r\vec H$$

$$\oint\vec H\cdot d\vec l=i_{\text{自由}}\qquad(\text{介质中的安培环路定理})$$

### 8.2 解题标准流程

1. 由**自由电流**求 $H$（螺线管 $H=nI$；螺绕环 $H=nI$；长直导线 $H=\dfrac{I}{2\pi r}$）；
2. 乘 $\mu=\mu_0\mu_r$ 得 $B$；
3. 由 $M=\dfrac{B}{\mu_0}-H=(\mu_r-1)H$ 得磁化强度；
4. 磁化面电流密度 $j_m=M$（方向 $\vec M\times\hat n$）。

### 8.3 三类磁性

| 类型 | $\chi_m$ | $\mu_r$ | 特征 |
|---|---|---|---|
| 抗磁（diamagnetic） | 很小负数 $\sim-10^{-5}$ | 略 $<1$ | 所有材料都有；超导是完美抗磁 |
| 顺磁（paramagnetic） | 很小正数 $\sim10^{-5}$ | 略 $>1$ | 磁矩热运动杂乱，外场下部分取向 |
| 铁磁（ferromagnetic） | $\gg1$ | $10^2$–$10^5$ | 有磁畴、饱和、磁滞、居里温度 |

### 8.4 常见工程数

| 情形 | 计算 |
|---|---|
| 螺线管（$N$ 匝、长 $L$、电流 $I$） | $B_0=\mu_0nI$，$n=N/L$ |
| 插入铁芯后 | $B=\mu_rB_0$，$\mu_r=B/B_0$ |
| 无铁芯要达到同样 $B$ | $I=\dfrac{B}{\mu_0n}$（往往大到不可实现） |
| 螺绕环 | $H=nI$，$\mu_r=\dfrac{B}{\mu_0nI}$，$M=(\mu_r-1)nI$ |

---

## 9. 电磁波（Chap.32）

### 9.1 位移电流

$$i_d=\varepsilon_0\frac{d\Phi_E}{dt}\qquad \vec j_d=\varepsilon_0\frac{\partial\vec E}{\partial t}$$

$$\oint\vec B\cdot d\vec l=\mu_0\left(i+\varepsilon_0\frac{d\Phi_E}{dt}\right)$$

**位移电流不是电流**：它来自变化的电场，没有电荷移动，但和传导电流一样在周围产生磁场。

### 9.2 麦克斯韦方程组

| | 积分形式 | 微分形式 |
|---|---|---|
| 电的高斯定理 | $\oint_S\vec E\cdot d\vec A=\dfrac{q}{\varepsilon_0}$ | $\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$ |
| 磁的高斯定理 | $\oint_S\vec B\cdot d\vec A=0$ | $\nabla\cdot\vec B=0$ |
| 法拉第定律 | $\oint\vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}$ | $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$ |
| 安培–麦克斯韦 | $\oint\vec B\cdot d\vec l=\mu_0i+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}$ | $\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t}$ |

### 9.3 平面电磁波

| 内容 | 公式 |
|---|---|
| 波速 | $c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=2.998\times10^{8}\ \mathrm{m/s}$（介质中 $v=\dfrac{1}{\sqrt{\mu\varepsilon}}=\dfrac{c}{n}$） |
| 波动方程 | $\nabla^2\vec E=\mu_0\varepsilon_0\dfrac{\partial^2\vec E}{\partial t^2}$（$\vec B$ 同） |
| 平面波写法 | $E=E_0\cos(kx-\omega t)$，$k=\dfrac{2\pi}{\lambda}$，$\omega=ck$ |
| 振幅关系 | $E=cB$，$E_0=cB_0$ |
| 几何关系 | $\vec E\perp\vec B\perp\vec k$，$\vec E\times\vec B$ 指向传播方向 |
| 能量均分 | $u_E=u_B$（瞬时值相等），故 $u=\varepsilon_0E^2$ |

### 9.4 坡印廷矢量与辐射压

$$\vec S=\frac{1}{\mu_0}\vec E\times\vec B\qquad
S=\frac{EB}{\mu_0}=\frac{E^2}{\mu_0c}=\varepsilon_0cE^2$$

| 内容 | 公式 |
|---|---|
| 平均强度（正弦波） | $I=\langle S\rangle=\dfrac12\varepsilon_0cE_0^2=\dfrac{E_{\text{rms}}^2}{\mu_0c}$ |
| 平均能量密度 | $\langle u\rangle=\dfrac{I}{c}=\dfrac12\varepsilon_0E_0^2$ |
| 辐射压（完全吸收） | $p=\dfrac{I}{c}$ |
| 辐射压（完全反射） | $p=\dfrac{2I}{c}$ |
| 功率 | $P=IA$（垂直照射） |

**坡印廷矢量的三个经典应用**（用来验证"能量由场搬运"）：

| 情形 | 结果 |
|---|---|
| 电阻丝（半径 $R$、长 $L$、电流 $i$、电阻率 $\rho$） | $S=\dfrac{\rho i^2}{2\pi^2R^3}$，$P=\oint S\,dA=i^2R_{\text{阻}}$（能量从侧面流入） |
| 充电的电容器（极板间 $r$ 处） | $S=\dfrac{qir}{2\varepsilon_0\pi^2R^4}$（能量沿径向流入极板间） |
| 同轴电缆（内 $r_1$、外 $r_2$、电动势 $\varepsilon$、负载 $R$） | $S=\dfrac{\varepsilon^2}{2\pi^2r^2R\ln(r_2/r_1)}$，$\displaystyle\int S\,2\pi r\,dr=\frac{\varepsilon^2}{R}$ |

**理想导线内部 $E=0\Rightarrow S=0$**——导线不传输能量，能量走导线外面的场。

---

## 10. 求导速查表

> 用法：先在第 10.2 节按"式子的长相"找到你的函数，直接抄导数；再用第 10.3 节看能不能一步读出极值位置。
> 表中 $a,\omega,\tau,n$ 一律当常数。

### 10.1 基本导数

| $f(x)$ | $f'(x)$ | 备注 |
|---|---|---|
| $C$ | $0$ | |
| $x^n$ | $nx^{n-1}$ | $n$ 可为负、可为分数 |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | |
| $\dfrac1x$ | $-\dfrac{1}{x^2}$ | |
| $e^{ax}$ | $ae^{ax}$ | |
| $a^{x}$ | $a^x\ln a$ | |
| $\ln x$ | $\dfrac1x$ | |
| $\ln(ax+b)$ | $\dfrac{a}{ax+b}$ | |
| $\sin ax$ | $a\cos ax$ | |
| $\cos ax$ | $-a\sin ax$ | |
| $\tan ax$ | $a\sec^2ax=\dfrac{a}{\cos^2ax}$ | |
| $\cot ax$ | $-a\csc^2ax$ | |
| $\sec ax$ | $a\sec ax\tan ax$ | |
| $\csc ax$ | $-a\csc ax\cot ax$ | |
| $\arcsin\dfrac xa$ | $\dfrac{1}{\sqrt{a^2-x^2}}$ | |
| $\arccos\dfrac xa$ | $-\dfrac{1}{\sqrt{a^2-x^2}}$ | |
| $\arctan\dfrac xa$ | $\dfrac{a}{a^2+x^2}$ | 极常用 |
| $\sinh ax$ | $a\cosh ax$ | |
| $\cosh ax$ | $a\sinh ax$ | |

**四则与链式**：

$$(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}\qquad\frac{d}{dx}f(g(x))=f'(g)\cdot g'(x)$$

### 10.2 物理题里真正会遇到的复合式

这一节是本表的重点。左边是"题目里出现的样子"，右边是导数，可直接使用。

| $f(x)$ | $f'(x)$ | 典型出处 |
|---|---|---|
| $\sqrt{x^2+a^2}$ | $\dfrac{x}{\sqrt{x^2+a^2}}$ | 距离 $r$ 对坐标求导 |
| $\dfrac{1}{\sqrt{x^2+a^2}}$ | $-\dfrac{x}{(x^2+a^2)^{3/2}}$ | 点电荷电势、库仑场 |
| $(x^2+a^2)^n$ | $2nx(x^2+a^2)^{n-1}$ | 通用 |
| $\dfrac{1}{x^2+a^2}$ | $-\dfrac{2x}{(x^2+a^2)^2}$ | |
| $\dfrac{1}{(x^2+a^2)^{3/2}}$ | $-\dfrac{3x}{(x^2+a^2)^{5/2}}$ | |
| $\dfrac{x}{\sqrt{x^2+a^2}}$ | $\dfrac{a^2}{(x^2+a^2)^{3/2}}$ | 有限长线的场 |
| $\dfrac{x}{(x^2+a^2)^{3/2}}$ | $\dfrac{a^2-2x^2}{(x^2+a^2)^{5/2}}$ | **圆环/偶极子轴上的场** |
| $\dfrac{x^2}{(x^2+a^2)^{3/2}}$ | $\dfrac{x(2a^2-x^2)}{(x^2+a^2)^{5/2}}$ | |
| $\dfrac{x}{(x^2+a^2)^{5/2}}$ | $\dfrac{a^2-4x^2}{(x^2+a^2)^{7/2}}$ | |
| $\dfrac{x}{x^2+a^2}$ | $\dfrac{a^2-x^2}{(x^2+a^2)^2}$ | |
| $\dfrac{x^2}{x^2+a^2}$ | $\dfrac{2a^2x}{(x^2+a^2)^2}$ | |
| $1-\dfrac{x}{\sqrt{x^2+a^2}}$ | $-\dfrac{a^2}{(x^2+a^2)^{3/2}}$ | **圆盘轴上的场** |
| $\sqrt{x^2+a^2}-x$ | $\dfrac{x}{\sqrt{x^2+a^2}}-1$ | 圆盘轴上的电势 |
| $\ln\left(x+\sqrt{x^2+a^2}\right)$ | $\dfrac{1}{\sqrt{x^2+a^2}}$ | 有限长线的电势 |
| $\ln\dfrac{x-a}{x+a}$ | $\dfrac{2a}{x^2-a^2}$ | |
| $\arctan\dfrac xa$ | $\dfrac{a}{x^2+a^2}$ | 薄带/螺线管的角度换元 |
| $e^{-x/a}$ | $-\dfrac1a e^{-x/a}$ | 玻尔兹曼、RC |
| $x\,e^{-x/a}$ | $\left(1-\dfrac xa\right)e^{-x/a}$ | 最概然速率一类 |
| $x^2e^{-x/a}$ | $x\left(2-\dfrac xa\right)e^{-x/a}$ | |
| $1-e^{-t/\tau}$ | $\dfrac1\tau e^{-t/\tau}$ | **RC 充电** |
| $e^{-t/\tau}$ | $-\dfrac1\tau e^{-t/\tau}$ | **RC/RL 放电** |
| $t\,e^{-t/\tau}$ | $\left(1-\dfrac t\tau\right)e^{-t/\tau}$ | |
| $\sin\omega t$ | $\omega\cos\omega t$ | |
| $\cos\omega t$ | $-\omega\sin\omega t$ | **法拉第定律** |
| $\sin^2\omega t$ | $\omega\sin2\omega t$ | 平均功率 |
| $\cos^2\omega t$ | $-\omega\sin2\omega t$ | |
| $\sin\omega t\cos\omega t$ | $\omega\cos2\omega t$ | |

**口诀**：凡是 $\left(x^2+a^2\right)^{n}$ 这一族，先做**对数求导**最快：

$$\frac{d}{dx}\ln f=\frac{f'}{f}\ \Longrightarrow\ f'=f\cdot\frac{d}{dx}\ln f$$

例如 $f=(x^2+a^2)^{-3/2}$：$\ln f=-\tfrac32\ln(x^2+a^2)$，故 $\dfrac{f'}{f}=-\dfrac{3x}{x^2+a^2}$，立刻得到 $f'=-\dfrac{3x}{(x^2+a^2)^{5/2}}$。

### 10.3 三步查表：函数 → 导数 → 极值位置

做"求极大值/极小值"的题时，直接查这张表，比每次重做一遍求导快得多。

| $f(x)$ | $f'(x)=0$ 的解 | 极值 |
|---|---|---|
| $\dfrac{x}{(x^2+a^2)^{3/2}}$ | $x=\dfrac{a}{\sqrt2}$ | 极大 $\dfrac{2}{3\sqrt3\,a^2}$ |
| $\dfrac{x^2}{(x^2+a^2)^{3/2}}$ | $x=\sqrt2\,a$ | 极大 $\dfrac{2}{3\sqrt3\,a}$ |
| $\dfrac{x}{(x^2+a^2)^{5/2}}$ | $x=\dfrac a2$ | 极大 $\dfrac{16}{25\sqrt5\,a^4}$ |
| $\dfrac{x^2}{(x^2+a^2)^{5/2}}$ | $x=a\sqrt{\dfrac23}$ | 极大 |
| $\dfrac{x}{x^2+a^2}$ | $x=a$ | 极大 $\dfrac{1}{2a}$ |
| $\dfrac{x}{(x^2+a^2)^{1/2}}$ | 无（单调增） | 上界 $1$ |
| $1-\dfrac{x}{\sqrt{x^2+a^2}}$ | 无（单调增） | 上界 $1$ |
| $x\,e^{-x/a}$ | $x=a$ | 极大 $\dfrac{a}{e}$ |
| $x^2e^{-x/a}$ | $x=2a$ | 极大 $\dfrac{4a^2}{e^2}$ |
| $x^ne^{-x/a}$ | $x=na$ | 极大 $\left(\dfrac{na}{e}\right)^n$ |
| $\dfrac{1}{x^2+a^2}$ | $x=0$ | 极大 $\dfrac{1}{a^2}$ |
| $\dfrac{x^2}{x^2+a^2}$ | $x=0$ | 极小 $0$（其余单调增，上界 $1$） |

**两条判据别忘了**：
- 二阶导 $f''<0$ 是极大、$f''>0$ 是极小；
- 端点与奇点要单独检查（例如 $z\to0$、$z\to\infty$ 时场可能是零，极值只可能在中间）。

### 10.4 由求导得到的三个"物理结论"

这三条在本课程的题里反复出现，可以直接背结论：

1. **圆环轴上的场在哪里最大**：$E(z)=\dfrac{kqz}{(R^2+z^2)^{3/2}}$，由 $\dfrac{dE}{dz}=0$ 得 $R^2-2z^2=0$，即

$$z=\frac{R}{\sqrt2},\qquad E_{\max}=\frac{2kq}{3\sqrt3\,R^2}$$

2. **两个同号电荷之间的场强为零点**（也是"合力为零"的位置）：解 $E_1=E_2$，等价于

$$\frac{q_1}{r_1^2}=\frac{q_2}{r_2^2}\ \Longrightarrow\ \frac{r_1}{r_2}=\sqrt{\frac{q_1}{q_2}}$$

3. **电偶极子在轴线上的场取极值**：$E\propto\dfrac{z}{(z^2+a^2)^{3/2}}$ 型，答案同第 1 条，$z=\dfrac{a}{\sqrt2}$。

### 10.5 二阶导与简谐判据

$$\text{若 }F=-k_{\text{eff}}\,z\quad\Longrightarrow\quad \omega=\sqrt{\frac{k_{\text{eff}}}{m}},\qquad T=\frac{2\pi}{\omega}$$

标准做法：在平衡点附近把力展开到**一阶**，只保留线性项。

| 系统 | 恢复力 | 角频率 |
|---|---|---|
| 弹簧 | $-kz$ | $\sqrt{k/m}$ |
| LC 回路 | $-\dfrac{q}{C}$（对电荷） | $\dfrac{1}{\sqrt{LC}}$ |
| 电子在带电环轴线上（$z\ll R$） | $-\dfrac{eQ}{4\pi\varepsilon_0R^3}z$ | $\sqrt{\dfrac{eQ}{4\pi\varepsilon_0mR^3}}$ |
| 小角度摆 | $-mg\theta$ | $\sqrt{g/L}$ |

推导时用到的近似（**必须写出来**）：

$$(R^2+z^2)^{-3/2}\approx R^{-3}\left(1-\frac{3z^2}{2R^2}\right)\approx R^{-3}\qquad(z\ll R)$$

$$\sin\theta\approx\theta,\qquad\cos\theta\approx1-\frac{\theta^2}{2},\qquad(1+u)^n\approx1+nu\quad(|u|\ll1)$$

### 10.6 偏导与矢量微分算子

| 内容 | 公式 |
|---|---|
| 距离的偏导 | $\dfrac{\partial r}{\partial x}=\dfrac xr$，$r=\sqrt{x^2+y^2+z^2}$ |
| 点电荷电势的偏导 | $\dfrac{\partial}{\partial x}\dfrac1r=-\dfrac{x}{r^3}$ |
| 梯度 | $\vec E=-\nabla V$（三坐标写法见 1.7 节） |
| 散度 | $\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$；$\nabla\cdot\vec B=0$ |
| 旋度 | $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$；$\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t}$ |
| 球对称的拉普拉斯 | $\nabla^2V=\dfrac{1}{r^2}\dfrac{d}{dr}\left(r^2\dfrac{dV}{dr}\right)$ |
| 柱对称的拉普拉斯 | $\nabla^2V=\dfrac1r\dfrac{d}{dr}\left(r\dfrac{dV}{dr}\right)$ |

### 10.7 时间导数（法拉第、位移电流、RC/RL/LC）

| 物理量 | 对时间求导的结果 |
|---|---|
| 磁通量 $\Phi=BA\cos\theta$ | $\dfrac{d\Phi}{dt}=A\dfrac{dB}{dt}$（面积固定）｜$B\dfrac{dA}{dt}$（磁场固定）｜$-BA\omega\sin\omega t$（转动） |
| 线圈转动 | $\varepsilon=NBA\omega\sin\omega t$，$\varepsilon_{\max}=NBA\omega$ |
| 电通量（电容器极板） | $\Phi_E=\dfrac{q}{\varepsilon_0}$ ⟹ $i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}=\dfrac{dq}{dt}=i$ |
| RC 充电 | $q=C\varepsilon(1-e^{-t/RC})\Rightarrow i=\dfrac{\varepsilon}{R}e^{-t/RC}$ |
| RL 充电 | $i=\dfrac{\varepsilon}{R}(1-e^{-Rt/L})\Rightarrow\dfrac{di}{dt}=\dfrac{\varepsilon}{L}e^{-Rt/L}$ |
| LC 振荡 | $q=q_0\cos(\omega t+\varphi)\Rightarrow i=-q_0\omega\sin(\omega t+\varphi)$ |
| 正弦波的场 | $E=E_0\cos(kx-\omega t)\Rightarrow\dfrac{\partial E}{\partial t}=\omega E_0\sin(kx-\omega t)$，$\dfrac{\partial E}{\partial x}=-kE_0\sin(kx-\omega t)$ |

**波动方程的关键一步**：$\dfrac{\partial^2E}{\partial x^2}=k^2E$、$\dfrac{\partial^2E}{\partial t^2}=\omega^2E$，两式相比得 $\omega/k=1/\sqrt{\mu_0\varepsilon_0}=c$。

### 10.8 求导时的五个坑

| 坑 | 症状 | 正确做法 |
|---|---|---|
| ① 漏链式因子 | 对 $\dfrac{1}{(x^2+a^2)^{3/2}}$ 求导出错 | 先把 $u=x^2+a^2$ 写出 $du=2x\,dx$，再套 $u^{-3/2}$ |
| ② 把变量当常数 | 求 $"dE/dy"$ 时把 $y$ 当常数提出去 | 积分变量与求导变量必须分开：$y$ 是观察点坐标（常数）、$z$ 是电荷元坐标（积分变量） |
| ③ 极值只求导不看端点 | $f'=0$ 的解不在区间内 | 端点、奇点、$\pm\infty$ 都要单独检查 |
| ④ 没判极大极小 | 求出驻点就当最大值 | 看 $f''$ 符号，或看两端行为（两端为零、中间为正 ⟹ 驻点即最大） |
| ⑤ 坐标变换漏因子 | $\nabla V$、散度写错 | 柱坐标/球坐标的梯度、散度都带 $1/r$、$1/(r\sin\theta)$，见 1.7 与 10.6 节 |

**一个实用判据**：若 $f$ 在区间两端都趋于 $0$、内部处处为正，则唯一的驻点自动是**最大值**——这类"两端为零"的物理量（场、力矩、功率）几乎都这样，不必再算二阶导。

---

## 11. 配套积分速查

> 求导和积分是同一件事的两个方向。物理题里真正要算的积分只有十来种，全部列在这里；
> 每一行都对应第 10 节里的某个导数。

### 11.1 基本积分

| $\displaystyle\int f\,dx$ | 结果 | 对应导数 |
|---|---|---|
| $\displaystyle\int x^n dx$ | $\dfrac{x^{n+1}}{n+1}$（$n\ne-1$） | $x^n$ |
| $\displaystyle\int\frac{dx}{x}$ | $\ln\lvert x\rvert$ | $1/x$ |
| $\displaystyle\int e^{ax}dx$ | $\dfrac{e^{ax}}{a}$ | $e^{ax}$ |
| $\displaystyle\int\frac{dx}{a^2+x^2}$ | $\dfrac1a\arctan\dfrac xa$ | $\arctan(x/a)$ |
| $\displaystyle\int\frac{dx}{(x^2+a^2)^{3/2}}$ | $\dfrac{x}{a^2\sqrt{x^2+a^2}}$ | $1/\sqrt{x^2+a^2}$ |
| $\displaystyle\int\frac{x\,dx}{(x^2+a^2)^{3/2}}$ | $-\dfrac{1}{\sqrt{x^2+a^2}}$ | $(x^2+a^2)^{-3/2}$ |
| $\displaystyle\int\frac{dx}{\sqrt{x^2+a^2}}$ | $\ln\left(x+\sqrt{x^2+a^2}\right)$ | $1/\sqrt{x^2+a^2}$ |
| $\displaystyle\int\frac{x\,dx}{\sqrt{x^2+a^2}}$ | $\sqrt{x^2+a^2}$ | $x/\sqrt{x^2+a^2}$ |
| $\displaystyle\int\frac{x^2dx}{(x^2+a^2)^{3/2}}$ | $\ln\left(x+\sqrt{x^2+a^2}\right)-\dfrac{x}{\sqrt{x^2+a^2}}$ | |
| $\displaystyle\int\frac{dx}{(x^2+a^2)^2}$ | $\dfrac{x}{2a^2(x^2+a^2)}+\dfrac{1}{2a^3}\arctan\dfrac xa$ | |
| $\displaystyle\int\frac{dx}{x^2-a^2}$ | $\dfrac{1}{2a}\ln\left\lvert\dfrac{x-a}{x+a}\right\rvert$ | $\ln\frac{x-a}{x+a}$ |
| $\displaystyle\int\sec^2\theta\,d\theta$ | $\tan\theta$ | $\tan\theta$ |
| $\displaystyle\int\sec\theta\,d\theta$ | $\ln\lvert\sec\theta+\tan\theta\rvert$ | $\sec\theta$ |

### 11.2 三角函数积分（求场时的角积分）

| 积分 | 结果 |
|---|---|
| $\displaystyle\int\sin\theta\,d\theta$ | $-\cos\theta$ |
| $\displaystyle\int\cos\theta\,d\theta$ | $\sin\theta$ |
| $\displaystyle\int\sin^2\theta\,d\theta$ | $\dfrac{\theta}{2}-\dfrac{\sin2\theta}{4}$ |
| $\displaystyle\int\cos^2\theta\,d\theta$ | $\dfrac{\theta}{2}+\dfrac{\sin2\theta}{4}$ |
| $\displaystyle\int\theta\sin\theta\,d\theta$ | $\sin\theta-\theta\cos\theta$ |
| $\displaystyle\int\theta\cos\theta\,d\theta$ | $\cos\theta+\theta\sin\theta$ |
| $\displaystyle\int_0^{\pi}\sin\theta\,d\theta$ | $2$ |
| $\displaystyle\int_0^{\pi}\sin^3\theta\,d\theta$ | $\dfrac43$ |
| $\displaystyle\int_0^{\pi}\sin^5\theta\,d\theta$ | $\dfrac{16}{15}$ |
| $\displaystyle\int_0^{\pi}\cos\theta\,d\theta$ | $0$ |
| $\displaystyle\int_0^{2\pi}d\theta$ | $2\pi$ |

**用对称性省一半的活**：被积函数是偶函数且区间对称时 $\int_{-a}^{a}=2\int_0^{a}$；是奇函数时直接为零。求带电直线的场时，$z$ 分量之所以不用算，靠的就是这一条。

### 11.3 几何元（写 $dq$、$d\Phi$、$dE$ 时先查这里）

| 对象 | 元 |
|---|---|
| 弧长 | $dl=R\,d\theta$ |
| 平面面元 | $dA=dx\,dy$ |
| 圆柱侧面积 | $dA=2\pi r\,dz$ |
| 圆环带（半径 $r$、宽 $dr$） | $dA=2\pi r\,dr$ |
| 球面（极角 $\theta$、宽 $d\theta$） | $dA=2\pi R^2\sin\theta\,d\theta$ |
| 球坐标面元 | $dA=r^2\sin\theta\,d\theta\,d\varphi$ |
| 圆柱壳体积 | $dV=2\pi rL\,dr$ |
| 球壳体积 | $dV=4\pi r^2dr$ |
| 球坐标体元 | $dV=r^2\sin\theta\,dr\,d\theta\,d\varphi$ |
| 立体角 | $d\Omega=\sin\theta\,d\theta\,d\varphi$，全空间 $4\pi$ |
| 球面积 / 球体积 | $4\pi R^2$ / $\dfrac43\pi R^3$ |

---

## 12. 换元与代数技巧速查

| 遇到 | 换元 | 结果 |
|---|---|---|
| $\sqrt{x^2+a^2}$ | $x=a\tan\theta$ | $\sqrt{x^2+a^2}=a\sec\theta$，$dx=a\sec^2\theta\,d\theta$ |
| $\sqrt{a^2-x^2}$ | $x=a\sin\theta$ | $\sqrt{a^2-x^2}=a\cos\theta$，$dx=a\cos\theta\,d\theta$ |
| $x^2+a^2$ 型整式 | $u=x^2+a^2$ | $du=2x\,dx$ |
| 薄带/螺线管的角度积分 | $x=R\tan\theta$ | $\dfrac{dx}{d}\cos\theta=d\theta$（被积函数变常数） |
| 旋转体 | 切成薄圆盘/薄圆柱壳 | 球体 $\mu=\frac15q\omega R^2$、圆盘 $\frac14$ |

**四条"结构性"技巧**（比任何公式都值钱）：

1. **对称性消元**：观察点在中垂面/轴线上时，某个分量成对抵消，只剩一个分量。
2. **补全法**：缺口圆环 $=$ 整环 $-$ 小段；带孔平面 $=$ 完整平面 $+$ 带负电圆盘；空腔球 $=$ 实心球 $-$ 小球。
3. **叠加代替积分**：把面拆成线、把体拆成面，借用已有结果。
4. **量纲与极限先跑一遍**：写出结果后立刻代 $r\to\infty$、$a\to0$、$\kappa\to1$、$t\to0$、$t\to\infty$ 各一次，能抓住 80% 的符号与因子错误。

**常用近似**（只在括号条件成立时可用）：

$$(1+u)^n\approx1+nu\ (|u|\ll1)\qquad
\sin\theta\approx\theta,\quad\cos\theta\approx1-\frac{\theta^2}{2},\quad\tan\theta\approx\theta$$

$$\sqrt{a^2+x^2}\approx\begin{cases}a,&x\ll a\\ x,&x\gg a\end{cases}
\qquad
\ln(1+u)\approx u-\frac{u^2}{2}\ (|u|\ll1)$$

---

## 13. 自检清单与高频错误

### 13.1 拿到答案后必做的四件事

| 检查 | 怎么做 | 抓什么错 |
|---|---|---|
| ① 量纲 | 把单位代进去，看是否落在 $\mathrm{V/m}$、$\mathrm F$、$\Omega$、$\mathrm T$、$\mathrm H$ | 漏 $\mu_0$、漏 $\varepsilon_0$、多乘一个长度 |
| ② 极限 | 令某个几何量 $\to0$ 或 $\to\infty$ | 因子 2 丢失、对数上下颠倒 |
| ③ 对称性 | $x\to-x$ 时该不该反号？$Q=0$ 时场该不该为零？ | 方向错、符号错 |
| ④ 数量级 | 与常见值比：$E\sim10^5\ \mathrm{V/m}$、$B\sim10^{-3}\ \mathrm T$、$v_d\sim10^{-4}\ \mathrm{m/s}$ | 单位换算（cm/mm、pC/μC） |

### 13.2 按章列出的高频错误

| 章 | 最容易错的地方 |
|---|---|
| 22 电场 | 把 $\dfrac{\sigma}{2\varepsilon_0}$（绝缘板）与 $\dfrac{\sigma}{\varepsilon_0}$（导体表面）混用；有限长线当成无限长；积分限取 $0\to L$ 而不是 $-L/2\to L/2$ |
| 23 高斯 | 球内写 $q_{\text{内}}=q$；"面内电荷为零"直接推出 $E=0$（没有对称性不行）；高斯面不闭合 |
| 24 电势 | $V$ 与 $U$ 混用；$W=-q\Delta V$ 符号；零点选择不统一；球内电势写成 $kq/r$ |
| 25 导体 | 空腔内表面电荷当成 $+q$；接地后仍认为外表面有电荷；四面板的 $\sigma$ 因子 2 |
| 26 电容 | 串联/并联判据弄反；有介质时仍用 $\varepsilon_0$；能量变化时没区分"恒压"与"恒电荷"；"一半能量"漏掉 |
| 27 电流 | 直径当半径；$v_d$ 与信号传播速度混淆；$j$ 不均匀时把 $j$ 提出积分号 |
| 28 电路 | 回路方向与符号；含内阻电源的端电压；RC 时间常数写成 $R/C$ |
| 29 磁力 | $q<0$ 时方向忘反；圆周半径用错速率分量；磁矩方向（右手定则） |
| 30 磁场 | 安培环路定理用了不包围的电流；螺线管外部场当成内部；有限长导线的 $\sin\theta_1+\sin\theta_2$ 角度起点 |
| 31 感应 | 楞次定律方向；$\varepsilon=-N\dfrac{d\Phi}{dt}$ 漏 $N$；动生电动势哪端电势高；自感 $L=\frac{N\Phi}{i}$ 漏 $N$ |
| 31 磁性 | $H$ 与 $B$ 混用；$\mu_r$ 单位当 $\mathrm H$；磁化面电流方向 |
| 32 电磁波 | $E=cB$ 写成 $B=cE$；$S$ 的平均值漏 $\frac12$；辐射压"吸收 $I/c$、反射 $2I/c$" |

### 13.3 一张"该用哪个公式"的决策表

| 题目特征 | 首选工具 |
|---|---|
| 求场，几何高度对称（球/柱/面） | 高斯定理 |
| 求场，几何不对称或有限大 | 库仑定律积分 / 毕奥–萨伐尔积分 |
| 求场，可拆成已知结果 | 叠加法（补全法） |
| 求电势，电荷分布已知 | $V=\sum kq_i/r_i$ 或 $V=\int k\,dq/r$（标量，优先） |
| 求场，电势已求出 | $\vec E=-\nabla V$ |
| 求电容 | 设 $\pm q\to E\to\Delta V\to q/\Delta V$ |
| 求电阻（非常规几何） | 切等势面 → $dR=\rho\,dl/A$ → 积分 |
| 求磁场，对称 | 安培环路定理 |
| 求磁场，不对称 | 毕奥–萨伐尔 |
| 求电动势，$B$ 变 | 法拉第定律 $-\dfrac{d\Phi}{dt}$ |
| 求电动势，导体动 | $\oint(\vec v\times\vec B)\cdot d\vec l$ |
| 求能量 | 电场用 $\frac12CV^2$ 或 $\frac12\varepsilon_0E^2$；磁场用 $\frac12Li^2$ 或 $\frac{B^2}{2\mu_0}$ |
| 求功率/能流 | 坡印廷矢量 $\vec S=\frac1{\mu_0}\vec E\times\vec B$ |

---

> **使用建议**：考前只看第 10.3 节（极值表）、第 11 节（积分表）、第 13.3 节（决策表）这三张表，
> 分别对应"求极值""算积分""选方法"三类最耗时的动作。做题时若卡住，先回第 13.3 节确认方法选对了，
> 再回第 10.2 节找导数、第 11 节找积分。
