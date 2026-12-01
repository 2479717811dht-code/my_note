---
title: "大学物理（H）II · 中英术语与词汇对照表"
outline: [2, 3]
---

# 大学物理（H）II · 中英术语与词汇对照表

> 整理自本地课程资料，原稿更新于 2026-11-19。文中的测试结果、实验读数均沿用原稿。


> 覆盖本课程全部材料：Chap.22–32（静电场 → 稳恒电流 → 直流电路 → 磁场 → 电磁感应 → 磁介质 → 电磁波）。
> 全表分四块：**第 1–14 节** 按章的概念术语（英 → 中，带符号与一句话定义，含易错点）；
> **第 15 节** 常用词（解题动词、几何描述、数量限定、逻辑连接，附作业题英文原句的实测词频）；
> **第 16 节** 题干句型；**第 17–19 节** 易混辨析、读音、英中反查索引（A–Z）。

**取材与口径**（英文形式一律以课程原件为准，不另造词）：

| 材料 | 位置 | 本表取用 |
|---|---|---|
| 教材英文原书（Halliday / Resnick / Krane） | `tmp/question-extraction/book.txt` | 术语的标准英文写法、章节名 |
| 课件英文原件（14 讲，506 页幻灯片） | `lesson/_build/txt/Chap.*.txt` | 课件特有拼写与缩写（如 *Lentz' Law*） |
| 中文笔记（15 部分，6719 行） | note/note.md（见本地原资料） | 中文译名口径、符号约定 |
| 练习题解答（169 题；其中作业题 83 道附英文原句） | questions/（见本地原资料） | 题干句型、常用词词频 |
| 公式总表 | [公式总表与求导速查.md](formulas.md) | 符号与单位（两表符号完全一致） |

**怎么用**

- 读英文教材／课件卡住时：先在 **第 19 节反查索引** 按首字母定位，再回第 1–14 节看定义和符号。
- 写英文解答时：第 15 节的动词表（*find / calculate / show / neglect*）和第 16 节句型可以直接套。
- 标 **★** 的是最容易写反、最容易混的术语（考试踩坑率最高）；标 **⚠** 的是中英对应容易错位的地方。
- 每节表格下面是“两句必须记的话”式的提示块；拼写／用词与课件不同处（如 *Lentz' Law* = *Lenz's law*）已在行内注明，读原件时不必怀疑自己。

---

## 目录

| 节 | 内容 | 对应材料 |
|---|---|---|
| 0 | 缩写、单位与符号约定 | 全课 |
| 1 | 数学与场论工具箱 | 导言 §1.5 |
| 2 | Chap.22 电荷与静电场 | `lesson/Chap.22`、`hw/Chap.22` |
| 3 | Chap.23 高斯定理 | `lesson/Chap.23`、`hw/Chap.23` |
| 4 | Chap.24 电势 | `lesson/Chap.24`、`hw/Chap.24` |
| 5 | Chap.25 导体与静电平衡 | `lesson/Chap.25`、`hw/Chap.25` |
| 6 | Chap.26 电容、电介质与极化 | `lesson/Chap.26-1/26-2`、`hw/Chap.26` |
| 7 | Chap.27 电流、电阻与欧姆定律 | `lesson/Chap.27`、`hw/Chap.27` |
| 8 | Chap.28 直流电路 | `lesson/Chap.28`、`hw/Chap.28` |
| 9 | Chap.29 磁场与磁力 | `lesson/Chap.29`、`hw/Chap.29` |
| 10 | Chap.30 电流产生的磁场 | `lesson/Chap.30`、`hw/Chap.30` |
| 11 | Chap.31-1 电磁感应 | `lesson/Chap.31-1`、`hw/Chap.31` |
| 12 | Chap.31-2 电感、磁场能量与振荡 | `lesson/Chap.31-2`、`hw/Chap.31` |
| 13 | Chap.31-3 材料的磁性质 | `lesson/Chap.31-3`、`hw/Chap.31` |
| 14 | Chap.32 电磁波 | `lesson/Chap.32` |
| 15 | 常用词：动词、几何、数量、逻辑 | 83 道作业题英文原句 |
| 16 | 题干句型：英文原句 → 中文 | `hw/Chap.22–31` |
| 17 | 易混术语辨析 | 全课 |
| 18 | 最容易读错的术语 | 全课 |
| 19 | 英中反查索引（A–Z） | 全课 |

---

## 0. 缩写、单位与符号约定

### 0.1 缩写

| 缩写 | 全称 | 中文 | 出现处 |
|---|---|---|---|
| EMF / emf | electromotive force | 电动势 | Chap.28 起；注意它不是力，见 §17 |
| DC | direct current | 直流 | Chap.28 |
| AC | alternating current | 交流 | Chap.28（只作对比） |
| RC / LR / LC / RLC | 电阻-电容 / 电感-电阻 / 电感-电容 / 三者 | RC 电路、LR 电路、LC 振荡、RLC 振荡 | Chap.28、31-2 |
| SI | Système International d'Unités | 国际单位制 | 全课 |
| QED | quantum electrodynamics | 量子电动力学 | 导言 §1.2 |
| BCS | Bardeen–Cooper–Schrieffer theory | BCS 超导理论 | Chap.27 拓展 |
| rms | root mean square | 方均根（有效值） | 波强、功率换算 |
| T / Wb / F / H | tesla / weber / farad / henry | 特斯拉 / 韦伯 / 法拉 / 亨利 | Chap.26 起 |

### 0.2 符号（与公式总表同一套）

| 英文名 | 中文 | 符号 | 单位 | 备注 |
|---|---|---|---|---|
| electric field | 电场强度 | $\vec E$ | $\mathrm{N/C}=\mathrm{V/m}$ | 矢量；中文口语的“场强”即此 |
| electric flux | 电通量 | $\Phi_E$ | $\mathrm{N\cdot m^2/C}=\mathrm{V\cdot m}$ | 标量，穿出为正 |
| electric potential | 电势 | $V$ | $\mathrm V=\mathrm{J/C}$ | 与试探电荷无关 |
| electric potential energy | 电势能 | $U$ | $\mathrm J$ | $U=qV$，属于“电荷+场”这个系统 |
| charge density | 电荷密度（体 / 面 / 线） | $\rho,\ \sigma,\ \lambda$ | $\mathrm{C/m^3,\ C/m^2,\ C/m}$ | ⚠ $\rho$ 在 Chap.27 变成电阻率 |
| capacitance | 电容 | $C$ | $\mathrm F$ | 只由几何与介质决定 |
| permittivity | 介电常量（电容率） | $\varepsilon=\varepsilon_0\kappa_e$ | $\mathrm{F/m}$ | 真空值 $\varepsilon_0$ |
| relative permittivity | 相对介电常数 | $\kappa_e$（也写 $\varepsilon_r$） | 无量纲 | 课件常简写 $\kappa$，本表统一用 $\kappa_e$ |
| electric displacement | 电位移（矢量） | $\vec D$ | $\mathrm{C/m^2}$ | 只由自由电荷定通量 |
| polarization | 极化强度 | $\vec P$ | $\mathrm{C/m^2}$ | 与 $\vec D$ 同量纲，意义不同 |
| current density | 电流密度 | $\vec j$ | $\mathrm{A/m^2}$ | 矢量 |
| resistivity / conductivity | 电阻率 / 电导率 | $\rho$ / $\sigma$ | $\Omega\cdot\mathrm m$ / $\mathrm{S/m}$ | ⚠ $\sigma$ 同时是面电荷密度 |
| magnetic field | 磁感应强度（磁通密度） | $\vec B$ | $\mathrm T=\mathrm{Wb/m^2}$ | 决定受力 $F=qvB$ |
| magnetic field strength | 磁场强度 | $\vec H$ | $\mathrm{A/m}$ | 只由自由电流定环流 |
| magnetization | 磁化强度 | $\vec M$ | $\mathrm{A/m}$ | $B=\mu_0(H+M)$ |
| magnetic flux | 磁通量 | $\Phi_B$ | $\mathrm{Wb}=\mathrm{T\cdot m^2}$ | 闭合面上总通量恒为 0（无磁单极子） |
| flux linkage | 磁通链 | $\Psi_B=N\Phi_B$ | $\mathrm{Wb}$ | 多匝线圈必须乘 $N$ |
| inductance / mutual inductance | 自感 / 互感 | $L$ / $M$ | $\mathrm H$ | 电感体现“电流变化的惯性”，互感体现线圈之间的耦合 |
| magnetic dipole moment | 磁偶极矩 | $\vec\mu$ | $\mathrm{A\cdot m^2}=\mathrm{J/T}$ | 力矩 $\vec\tau=\vec\mu\times\vec B$ |
| emf | 电动势 | $\varepsilon$ | $\mathrm V$ | ⚠ 与介电常量同一字母，靠上下文区分 |
| energy density | 能量密度 | $u$ | $\mathrm{J/m^3}$ | 电场 $\frac12\varepsilon_0E^2$、磁场 $\frac{B^2}{2\mu_0}$ |
| Poynting vector | 坡印廷矢量 | $\vec S$ | $\mathrm{W/m^2}$ | 能流密度＝强度 |
| radiation pressure | 辐射压 | $p_{\text{rad}}$ | $\mathrm{Pa}$ | 完全吸收 $S/c$，全反射 $2S/c$ |

> **三个字母撞车**必须记牢：$\rho$（体电荷密度／电阻率）、$\sigma$（面电荷密度／电导率）、$\varepsilon$（电动势／介电常量）。
> 判断只看上下文量纲：$\mathrm{C/m^3}$ 或 $\Omega\cdot\mathrm m$、$\mathrm{C/m^2}$ 或 $\mathrm{S/m}$、$\mathrm V$ 或 $\mathrm{F/m}$。

### 0.3 章名对照（课件／笔记里的英文标题）

| 章 | 英文 | 中文 |
|---|---|---|
| 导言 §1 | The Map of Physics；Decoupling of Static Fields | 物理学全景图；静电场与静磁场的解耦 |
| 22 | Coulomb's Law & Electric Field | 库仑定律与静电场 |
| 23 | Gauss' Law | 高斯定理 |
| 24 | Finding the Electric Potential | 寻找电势 |
| 25 | Conductors & Electrostatic Equilibrium | 导体与静电平衡 |
| 26-1 | Capacitors & Capacitance | 电容器与电容 |
| 26-2 | A Dielectric in an Electric Field | 电场中的电介质 |
| 27 | Ohm's Law & Steady Current | 欧姆定律与稳恒电流 |
| 28 | DC Circuits | 直流电路 |
| 29 | Magnetic Force | 磁场与磁力 |
| 30 | Current-Produced Magnetic Fields | 电流产生的磁场 |
| 31-1 | Electromagnetic Induction | 电磁感应 |
| 31-2 | Inductance & Electromagnetic Oscillations | 电感、磁场能量与电磁振荡 |
| 31-3 | Magnetic Properties of Materials | 材料的磁性质 |
| 32 | Nature of Electromagnetic Waves | 电磁波的本质 |

> 注意 Chap.32 的课件内部章节号沿用教材第 **33** 章（§33.1–§33.4），所以课件里看到 “33.1” 不必奇怪：讲的是同一章内容。

## 1. 数学与场论工具箱

> 对应笔记 §1.5（初学者数学工具箱）与公式总表第 10–13 节。这一节的词几乎每章都会出现，但很少被单独解释，先一次性解决。

| 英文术语 | 中文 | 符号 / 写法 | 说明与易错点 |
|---|---|---|---|
| field | 场 | — | 客观存在的物质形态，不是“力的传递中介”这种旧说法 |
| field theory | 场论 | — | 与“超距作用”相对 |
| action at a distance | 超距作用 | — | 库仑定律的原始表述方式，现已由场观点取代 |
| scalar field | 标量场 | $V(\vec r)$ | 每点给一个数：电势、温度 |
| vector field | 矢量场 | $\vec E(\vec r)$ | 每点给一个矢量：电场、磁场、流速 |
| nabla operator | 那勃拉算子（$\nabla$ 算子） | $\nabla=\hat i\partial_x+\hat j\partial_y+\hat k\partial_z$ | 只对**右边**的对象作用；读作 “del” |
| gradient | 梯度 | $\nabla V=\operatorname{grad}V$ | 标量 → 矢量；指向 $V$ 增长最快方向，大小＝最大变化率 ★ |
| divergence | 散度 | $\nabla\cdot\vec E=\operatorname{div}\vec E$ | 矢量 → 标量；正＝源、负＝汇（水龙头／地漏） |
| curl | 旋度 | $\nabla\times\vec E=\operatorname{curl}\vec E$ | 矢量 → 矢量；描述“打不打旋” |
| flux | 通量 | $\Phi=\int\vec F\cdot d\vec A$ | 必须先取法线方向，才有正负 |
| circulation | 环流 | $\oint\vec E\cdot d\vec l$ | 沿闭合路径的线积分；静电场恒为 0 |
| line integral | 线积分 | $\int_a^b\vec E\cdot d\vec l$ | 与路径无关 ⇔ 保守场 |
| surface integral | 面积分 | $\int\vec E\cdot d\vec A$ | $d\vec A=\hat n\,dA$，法线方向决定符号 |
| volume integral | 体积分 | $\int\rho\,dV$ | 球坐标 $dV=r^2\sin\theta\,dr\,d\theta\,d\varphi$ |
| unit vector | 单位矢量 | $\hat r,\ \hat n,\ \hat i,\hat j,\hat k$ | $\hat r$ 是“源 → 场点”的径向单位矢量，写反就错号 |
| solid angle | 立体角 | $\Omega=\int dA\cos\theta/r^2$ | 球面总共 $4\pi$；高斯定理几何证明用它 |
| superposition | 叠加原理 | $\vec E=\sum_i\vec E_i$ | 电荷标量相加、场矢量相加——**顺序不能反** |
| symmetry | 对称性 | 球 / 柱 / 平面 | 高斯定理前必须先判对称性，否则面选不出来 |
| spherical symmetry | 球对称 | — | 球、球壳、均匀球体 |
| cylindrical symmetry | 柱对称 | — | 无限长直线、圆柱、同轴电缆 |
| planar symmetry | 平面对称 | — | 无限大带电面、板、薄板 |
| divergence theorem | 散度定理（高斯–奥斯特洛格拉茨基定理） | $\oint_S\vec F\cdot d\vec A=\int_V\nabla\cdot\vec F\,dV$ | 把“闭合面积分”换成“体积分”；笔记写作 Gauss–Ostrogradsky theorem |
| Stokes' theorem | 斯托克斯定理 | $\oint_L\vec F\cdot d\vec l=\int_S(\nabla\times\vec F)\cdot d\vec A$ | 把“闭合线积分”换成“曲面积分”；与旋度配套 |
| integral form | 积分形式 | $\oint\vec E\cdot d\vec A=q/\varepsilon_0$ | 讲“整体”，适合对称求解 |
| differential form | 微分形式 | $\nabla\cdot\vec E=\rho/\varepsilon_0$ | 讲“每一点”，适合证明与场方程 |
| boundary condition | 边界条件 | — | 分界面上切向连续／法向跳变，见 §6 |
| source / sink | 源 / 汇 | — | 正电荷是源、负电荷是汇；这是“有源性”的物理读法 |

三个算符的读法一句话版本（考试解释题可以直接用）：

| 算符 | 读作 | 一句话 |
|---|---|---|
| $\nabla V$ | 梯度 | “往哪儿走，$V$ 涨得最快” |
| $\nabla\cdot\vec E$ | 散度 | “这一点是源还是汇” |
| $\nabla\times\vec E$ | 旋度 | “这一点有没有涡旋” |

## 2. Chap.22 电荷与静电场

> 材料：`lesson/Chap.22`（12 道例题）、`hw/Chap.22`（10 题）、笔记 §2。英文来源：教材 Chapter 22 + 课件。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| electric charge | 电荷 | $q$、$Q$ | 物质的基本属性；单位 C |
| positive / negative charge | 正电荷 / 负电荷 | $+,-$ | 富兰克林命名；同号斥、异号吸 |
| charge quantization | 电荷量子化 | $q=Ne$ | 任何电荷都是 $e$ 的整数倍 ★ |
| elementary charge | 元电荷 | $e=1.602\times10^{-19}\ \mathrm C$ | 电子带电 $-e$、质子 $+e$ |
| conservation of charge | 电荷守恒定律 | $\sum q=\text{const}$ | 对孤立系统严格成立；核反应、湮灭都遵守 |
| Lorentz invariant | 洛伦兹不变量 | — | 电荷量与参考系无关（速度再快也不变） |
| point charge | 点电荷 | — | 理想模型：尺寸 $\ll$ 距离；不是“很小的电荷” |
| Coulomb's law | 库仑定律 | $\vec F=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}\hat r$ | 只对点电荷；$\hat r$ 由源指向受力者 |
| Coulomb constant | 库仑常量 | $k=\dfrac{1}{4\pi\varepsilon_0}=8.99\times10^9$ | 单位 $\mathrm{N\cdot m^2/C^2}$ |
| vacuum permittivity | 真空介电常量（真空电容率） | $\varepsilon_0=8.854\times10^{-12}\ \mathrm{F/m}$ | 课件写 “Vacuum Permittivity Constant” |
| torsion balance | 扭秤 | — | 卡文迪什／库仑的实验装置名，读英文题时会出现 |
| electric field | 电场强度（常简称“场强”） | $\vec E=\dfrac{\vec F}{q_0}$ | 单位 $\mathrm{N/C}=\mathrm{V/m}$；由源电荷决定，与试探电荷无关 |
| test charge | 试探电荷 | $q_0$ | 必须“足够小”，否则会扰动源电荷分布 |
| electric field line | 电场线 | — | 起于正电荷、止于负电荷；**永不闭合、永不相交** ★ |
| principle of superposition | 叠加原理 | $\vec E=\sum\vec E_i$ | 电荷可任意拆分（割补法的依据） |
| electric dipole | 电偶极子 | $\vec p=q\vec d$ | 等量异号、相距很近的一对电荷 |
| dipole moment | （电）偶极矩 | $\vec p$ | 方向**由负指向正** ★（与电场线同向） |
| dipole field | 偶极子场 | $E\propto\dfrac{p}{r^3}$ | 比点电荷多掉一个 $1/r$；中垂面与轴线方向相反 |
| continuous charge distribution | 连续电荷分布 | $dq=\lambda\,dl=\sigma\,dA=\rho\,dV$ | 取微元时最容易错的就是这三个式子 |
| linear charge density | 线电荷密度 | $\lambda$ | $\mathrm{C/m}$；细棒、细环 |
| surface charge density | 面电荷密度 | $\sigma$ | $\mathrm{C/m^2}$；薄板、导体表面 |
| volume charge density | 体电荷密度 | $\rho$ | $\mathrm{C/m^3}$；实心球、厚板 |
| uniformly charged | 均匀带电 | — | 题干最高频的限定词之一（作业题中出现 8 次） |
| nonconducting (insulating) | 不导电的（绝缘的） | — | 电荷被“冻住”不动 → 可用 $\dfrac{\sigma}{2\varepsilon_0}$ |
| conductor | 导体 | — | 电荷可自由移动 → 表面附近 $\dfrac{\sigma}{\varepsilon_0}$（见 §5） |
| shell theorem | 球壳定理 | — | 均匀球壳：内部场为 0，外部等效为球心点电荷 ★ |
| net force | 合力 | $\vec F_{\text{net}}$ | 矢量求和，先分解再合成 |
| free space (vacuum) | 自由空间（真空） | — | 题干 “in free space”＝介质按 $\varepsilon_0$ 算 |
| ring on axis | 圆环轴线场 | $E=\dfrac{qz}{4\pi\varepsilon_0(R^2+z^2)^{3/2}}$ | $z=0$ 处为零，$z\gg R$ 退回点电荷 |
| disk on axis | 圆盘轴线场 | $E=\dfrac{\sigma}{2\varepsilon_0}\Big(1-\dfrac{z}{\sqrt{R^2+z^2}}\Big)$ | $z\ll R$ 回到无限大面，$z\gg R$ 回到点电荷 |

> ⚠ **中英错位**：英文 *electric field* 指“场”本身（$\vec E$），中文口语“电场强度”也是它；
> 但英文 *field strength* 有时只指**大小**。题干若问 “magnitude of the electric field”，只要求 $E$ 的绝对值。

---

## 3. Chap.23 高斯定理

> 材料：`lesson/Chap.23`（5 道例题）、`hw/Chap.23`（6 题）、笔记 §3。核心是把“面积分”变成“数电荷”。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| electric flux | 电通量 | $\Phi_E=\oint\vec E\cdot d\vec A$ | 穿出为正、穿入为负；单位 $\mathrm{N\cdot m^2/C}$ |
| flux of a vector field | 矢量场的通量 | $\Phi=\int\vec F\cdot d\vec A$ | 先讲质量通量、体积通量，再类比到电场 |
| Gaussian surface | 高斯面 | $S$ | **人为画**的闭合曲面，不是真实物质面 ★ |
| enclosed charge | 包围电荷（净电荷） | $q_{\text{enc}}$ | 只数**面内**电荷的代数和，面外电荷不贡献净通量 |
| Gauss' law | 高斯定理 | $\oint\vec E\cdot d\vec A=\dfrac{q_{\text{enc}}}{\varepsilon_0}$ | 对任意闭合面成立；求场则要求对称性 ★ |
| net flux | 净通量 | — | 面外电荷进出相抵，净贡献恰为 0 |
| pillbox | 高斯药丸盒（圆柱形高斯面） | — | 跨过带电面／导体表面的薄盒，用于求 $\sigma$ 与 $E$ 的关系 |
| symmetry argument | 对称性论证 | — | 先说明场的方向与大小只依赖哪个坐标，才能把 $E$ 提出积分号 |
| differential form | 微分形式 | $\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$ | 与积分形式等价（散度定理） |
| infinite line of charge | 无限长带电直线 | $E=\dfrac{\lambda}{2\pi\varepsilon_0 r}$ | 用同轴圆柱面；$L\gg r$ |
| infinite sheet of charge | 无限大带电面 | $E=\dfrac{\sigma}{2\varepsilon_0}$ | 与距离无关；两侧对称穿出 |
| conducting slab / surface | 导体板／导体表面 | $E=\dfrac{\sigma}{\varepsilon_0}$ | 单侧穿出，比绝缘板大一倍 ★ |
| slab (nonconducting) | 厚板（绝缘） | $E=\dfrac{\rho x}{\varepsilon_0}$（板内） | 用对称盒，$x$ 从板心量起 |
| coaxial cylindrical shell | 同轴圆柱壳 | — | 内外层分别套高斯面，逐区求 $E$ |
| jump of E across a sheet | 跨过带电面 E 的跳变 | $\Delta E=\dfrac{\sigma}{\varepsilon_0}$ | 板两侧场反向，跨过时突变 |
| spherically symmetric distribution | 球对称分布 | — | 球壳／实心球：先积分求 $q_{\text{enc}}(r)$ 再套公式 |
| flux through one face | 某个面分到的通量 | $\Phi_{\text{face}}=\dfrac{1}{6}\dfrac{q}{\varepsilon_0}$ | 电荷在立方体**中心**时的一个面；位置变了就不再是 $1/6$ ★ |

> ★ **最常考的一句辨析**：高斯定理**永远成立**，但“$E=\dfrac{q_{\text{enc}}}{4\pi\varepsilon_0 r^2}$”只在球对称下成立。
> 题目给你立方体、偏心空腔时，只能算**通量**，不能反推某点的场强。

## 4. Chap.24 电势

> 材料：`lesson/Chap.24`（13 道例题）、`hw/Chap.24`（7 题）、笔记 §4。这一章是“矢量场 → 标量场”的降维，英文题干里 *potential* 一词**从不指“潜力”**。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| work done by an electrostatic force | 静电力做的功 | $W=\int_a^b\vec F\cdot d\vec l$ | 与路径无关，只看首末位置 |
| path independence | 路径无关性 | — | 保守场的标志；同一对点任意两条路径做功相同 |
| conservative field | 保守场 | $\nabla\times\vec E=0$ | 静电场是保守场；感生电场**不是** ★ |
| irrotational | 无旋的 | — | 与“保守”在此课中等价 |
| electric potential energy | 电势能 | $U=qV$ | 属于“电荷 + 场”这个**系统**，不属于电荷自己 ★ |
| electric potential | 电势 | $V=\dfrac{U}{q_0}$ | 场本身的性质，与放什么电荷无关 |
| potential difference | 电势差 | $\Delta V=V_b-V_a=-\int_a^b\vec E\cdot d\vec l$ | 题干 “the potential difference between A and B” 一律指 $V_A-V_B$ 或 $V_B-V_A$，看原文顺序 |
| voltage | 电压 | — | 电路里的口语说法，本质就是电势差 |
| reference point (zero of potential) | 参考点（零电势点） | 常取 $V(\infty)=0$ | 无限长线／无限大面**不能**取无穷远为零，否则发散 ★ |
| volt | 伏特 | $\mathrm V=\mathrm{J/C}$ | 单位符号 V 与电势符号 $V$ 同形，靠位置区分 |
| electron volt | 电子伏 | $1\ \mathrm{eV}=1.602\times10^{-19}\ \mathrm J$ | 粒子能量常用单位 |
| equipotential surface | 等势面 | — | 电场线处处与它**正交**；等势面密处场强 |
| equipotential body | 等势体 | — | 导体内部与表面同电势 |
| potential gradient | 电势梯度 | $\vec E=-\nabla V$ | 负号是“场指向电势降低方向”，丢号即错 ★ |
| electrostatic energy | 静电（势）能 | $U=\dfrac12\sum_i q_iV_i$ | 求和要乘 $1/2$（双计数），这是最容易漏的因子 |
| self-energy | 自能 | — | 把电荷“组装”起来所需的能量，含相互作用 |
| assembly method | 组装法 | $W=\int V\,dq$ | 从无穷远一个一个搬过来，末态求和 |
| dipole potential | 偶极子电势 | $V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$ | 比点电荷多掉一个 $1/r$ |
| quadrupole | 电四极子 | — | 两个偶极子反对称叠放；远场 $\propto1/r^3$ |
| multipole expansion | 多极矩展开 | $V=V_{\text{mono}}+V_{\text{dip}}+V_{\text{quad}}+\cdots$ | 远场看最低非零项 |
| zero-potential surface | 零电势面 | — | 两个点电荷的零势面是阿波罗尼奥斯球面（Apollonian sphere） |
| potential of a continuous distribution | 连续分布的电势 | $V=\int\dfrac{dq}{4\pi\varepsilon_0r}$ | 标量积分，不用管方向，比求 $\vec E$ 省一半力 |

> ⚠ **一句口诀**：*potential* = 电势（$\mathrm V$），*potential energy* = 电势能（$\mathrm J$）。
> 中文也常把“电势差”说成“电压”，但英文题干里 *voltage* 只出现在电路题，静电题一律用 *potential difference*。

---

## 5. Chap.25 导体与静电平衡

> 材料：`lesson/Chap.25`（6 道例题）、`hw/Chap.25`（6 题）、笔记 §5。核心问题只有一个：**电荷在导体上怎么分布**。

| 英文术语 | 中文 | 符号 / 结论 | 说明与易错点 |
|---|---|---|---|
| conductor | 导体 | — | 有大量自由电子，可宏观移动 |
| free electron | 自由电子 | — | 金属中脱离原子束缚的价电子 |
| electrostatic induction | 静电感应 | — | 外场使导体内部电荷重新分布 |
| induced charge | 感应电荷 | — | 只是重新分布，**总电荷守恒** |
| electrostatic equilibrium | 静电平衡 | $\vec E_{\text{内}}=0$ | 达到平衡的判据；过程需要时间 |
| properties in equilibrium | 静电平衡四大特征 | — | ① 内部 $E=0$ ② 整体等势 ③ 净电荷只在表面 ④ 表面外 $E\perp$ 表面 |
| equipotential body | 等势体 | $V$ 处处相同 | 导体是等势体，不是“等电荷体” |
| surface charge | 表面电荷 | $\sigma$ | 内部净电荷为零（高斯面套内部即可证） |
| field just outside a conductor | 导体表面外邻近场 | $E=\dfrac{\sigma}{\varepsilon_0}$ | 比绝缘薄板大**一倍** ★（见 §17 辨析） |
| sharp point | 尖端 | — | 曲率大处 $\sigma$ 大，$\sigma\propto1/R$ 定性 |
| corona discharge | 尖端放电（电晕放电） | — | 强场电离空气；课件写 Corona Discharge |
| electric wind | 电风 | — | 离子流带动空气，尖端放电的宏观现象 |
| lightning rod | 避雷针 | — | 尖端放电的工程应用（引雷入地） |
| Van de Graaff generator | 范德格拉夫起电机 | — | 电荷靠传送带不断送到球壳外表面 |
| cavity | 空腔 | — | 腔内无电荷时腔内 $E=0$；有电荷时内表面感应等量异号 |
| electrostatic shielding | 静电屏蔽 | — | 双重含义：外场进不去；腔内电荷不影响外部（需接地才彻底）★ |
| grounded | 接地 | $V=0$ | 与大地连通，可无限取放电荷 |
| isolated conductor | 孤立导体 | $q$ 不变 | 与“接地”相对；解题先判是哪种 |
| hollow conductor | 空心导体 | — | 内表面电荷由腔内电荷唯一确定：$q_{\text{inner}}=-q_{\text{cavity}}$ |
| charge redistribution | 电荷重新分布 | — | 两导体用导线连接后：等势、电荷按半径分配 |
| connected by a thin wire | 用细导线连接 | — | 隐含“等势 + 电荷守恒”两个条件，缺一不可 |
| charge sharing between spheres | 两球间的电荷分配 | $q\propto R$，$\sigma\propto1/R$ | 大球分到的电荷多，但面密度反而小 ★ |

## 6. Chap.26 电容、电介质与极化

> 材料：`lesson/Chap.26-1`（电容、串并联、储能）、`lesson/Chap.26-2`（电介质、$\vec P$、$\vec D$、边界条件）、`hw/Chap.26`（10 题）、笔记 §6。
> 这章术语最密，也最容易把 **$C$、$\kappa_e$、$\varepsilon$、$\chi_e$** 四个符号搅在一起。

### 6.1 电容器与电容

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| capacitor | 电容器 | — | 储存电荷与电场能的元件；课件复数写 *Capacitors* |
| capacitance | 电容 | $C=\dfrac{q}{\Delta V}$ | 只由几何 + 介质决定，与带多少电无关 ★ |
| plate | 极板 | — | 平行板的两块导体板 |
| plate area | 极板面积 | $A$ | 平行板公式 $C=\dfrac{\varepsilon_0A}{d}$ |
| plate separation | 板间距 | $d$ | 与 $C$ 成反比 |
| parallel-plate capacitor | 平行板电容器 | $C=\dfrac{\varepsilon A}{d}$ | 需忽略边缘效应 |
| cylindrical capacitor | 圆柱形电容器 | $C=\dfrac{2\pi\varepsilon L}{\ln(b/a)}$ | 出现对数，检查内外半径有没有写反 |
| spherical capacitor | 球形电容器 | $C=\dfrac{4\pi\varepsilon ab}{b-a}$ | 内球半径 $a$、外球壳内半径 $b$ |
| in series | 串联 | $\dfrac1{C_{\text{eq}}}=\sum\dfrac1{C_i}$ | 电荷相同、电压相加 ★ |
| in parallel | 并联 | $C_{\text{eq}}=\sum C_i$ | 电压相同、电荷相加 ★ |
| equivalent capacitance | 等效电容 | $C_{\text{eq}}$ | 与电阻串并联规则**相反**，别记混 |
| stored energy | 储存的能量 | $U=\dfrac{q^2}{2C}=\dfrac12C(\Delta V)^2$ | 三个式子等价，看题目给哪两个量 |
| energy density | 能量密度 | $u=\dfrac12\varepsilon E^2$ | 真空时 $\varepsilon=\varepsilon_0$；总能量 $U=\int u\,dV$ |
| energy method | 能量法 | $U=\int u\,dV$ | 求 $C$ 或 $L$ 的第二条独立路线，用来互验 |

### 6.2 电介质与极化

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| dielectric | 电介质 | — | 绝缘体；外场下极化而非导通 |
| dielectric slab | 介质板 | — | 半填充／分层是经典题型 |
| dielectric constant | 介电常数（相对） | $\kappa$（也写 $\kappa_e$、$\varepsilon_r$） | 无量纲；空气 $\approx1$，水 $\approx80$ ★ |
| relative permittivity | 相对介电常数 | $\varepsilon_r$ | 与 $\kappa_e$ 同义，教材两种写法都有 |
| absolute permittivity | 绝对介电常量 | $\varepsilon=\varepsilon_0\kappa_e$ | 有单位 $\mathrm{F/m}$，别与 $\kappa_e$ 混 ★ |
| dielectric strength | 介电强度 | $\mathrm{kV/mm}$ | 击穿前能承受的最大场强；$\kappa$ 大 ≠ 耐压高 |
| breakdown | 击穿 | — | 场太强，介质变导体 |
| polarization | 极化（强度） | $\vec P=\varepsilon_0\chi_e\vec E$ | 单位 $\mathrm{C/m^2}$；既是现象名也是物理量名 ⚠ |
| polar molecule | 极性分子 | — | 本身有永久电偶极矩（水） |
| nonpolar molecule | 非极性分子 | — | 外场诱导出偶极矩（$\mathrm{CO_2}$） |
| orientation polarization | 取向极化 | — | 极性分子转向；升温会削弱 |
| displacement polarization | 位移极化 | — | 正负电荷中心相对错开 |
| bound charge | 束缚电荷 | $\sigma'=\vec P\cdot\hat n$ | 介质表面出现，不能自由移动 ★ |
| free charge | 自由电荷 | $q_{\text{free}}$ | 极板上的真实电荷；$\vec D$ 只认它 |
| depolarizing field | 退极化场 | $\vec E'$ | 束缚电荷产生的反向场，只能削弱、压不到零 |
| electric susceptibility | 电极化率 | $\chi_e$ | $\kappa_e=1+\chi_e$；线性介质才有 |
| electric displacement | 电位移（矢量） | $\vec D=\varepsilon_0\vec E+\vec P=\varepsilon\vec E$ | 通量只由自由电荷决定，高斯定理极好用 |
| Gauss' law for dielectrics | 介质中的高斯定理 | $\oint\vec D\cdot d\vec A=q_{\text{free}}$ | 面内**只数自由电荷**，再算束缚电荷就多数一遍 ★ |
| boundary conditions | 边界条件 | — | 切向 $E$ 连续；法向 $D$ 按自由面电荷跳变 |
| tangential component | 切向分量 | $E_{1t}=E_{2t}$ | 由环流为零推出 |
| normal component | 法向分量 | $D_{1n}-D_{2n}=\sigma_{\text{free}}$ | 由高斯盒推出 |
| fringing field | 边缘场（边缘效应） | — | 平行板两端场线外扩；题干 “neglect fringing” 就是允许用理想公式 ★ |
| ferroelectric | 铁电体 | — | 有自发极化与电畴，$P$–$E$ 呈电滞回线；“铁电”与铁无关 |
| piezoelectric | 压电的 | — | 力 ⇄ 电的耦合；石英、$\mathrm{BaTiO_3}$ |
| electric hysteresis loop | 电滞回线 | — | 回线面积＝每循环单位体积耗散能 |
| remanent polarization | 剩余极化 | $P_R$ | 撤去外场后仍保留的极化 |
| coercive field | 矫顽场 | $E_C$ | 使极化归零所需的反向场 |

> **两句必须背的辨析**
> 1. $\kappa_e$ 外面套 $\varepsilon_0$ 才是 $\varepsilon$：$E_{\text{介质}}=\dfrac{E_0}{\kappa_e}$，但 $\varepsilon$ 有单位、$\kappa_e$ 没有。
> 2. “断开电源”⇔ $q$ 不变；“接着电源”⇔ $\Delta V$ 不变。题干这两个说法决定后面每一个量怎么变 ★

---

## 7. Chap.27 电流、电阻与欧姆定律

> 材料：`lesson/Chap.27`（8 道习题）、`hw/Chap.27`（5 题）、笔记 §7。这章开始“场”与“路”两套语言并用。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| electric current | 电流 | $i=\dfrac{dq}{dt}$ | 单位 A；标量，方向靠约定 |
| conventional current | 约定电流方向 | — | 正电荷流动方向，与电子实际漂移方向**相反** ★ |
| current density | 电流密度 | $\vec j=\dfrac{i}{A}\hat n$（一般 $\vec j=nq\vec v_d$） | 矢量，$\mathrm{A/m^2}$；$i=\int\vec j\cdot d\vec A$ |
| drift speed | 漂移速度 | $v_d=\dfrac{j}{nq}$ | 极慢（mm/s 级）；与“电场传播近光速”不是一回事 ★ |
| charge carrier | 载流子 | $q$ | 金属是电子，半导体有电子与空穴 |
| number density | 数密度 | $n$ | 单位体积载流子数，铜 $\approx8.5\times10^{28}\ \mathrm{m^{-3}}$ |
| steady current | 稳恒电流 | $\nabla\cdot\vec j=0$ | 流线闭合；电荷分布不随时间变 |
| resistivity | 电阻率 | $\rho$ | $\Omega\cdot\mathrm m$；材料的属性 ⚠ 与体电荷密度同符号 |
| conductivity | 电导率 | $\sigma=\dfrac1\rho$ | $\mathrm{S/m}$；⚠ 与面电荷密度同符号 |
| resistance | 电阻 | $R=\dfrac{\rho L}{A}$ | 元件的属性；与电阻率是两回事 ★ |
| Ohm's law | 欧姆定律 | $\Delta V=iR$ | 宏观形式；“欧姆材料”才线性 |
| local form of Ohm's law | 欧姆定律微分形式（局域形式） | $\vec j=\sigma\vec E$ | 场语言，逐点成立 |
| ohmic material | 欧姆材料 | — | $\rho$ 与 $E$ 无关；二极管等属非欧姆 |
| resistance per unit length | 单位长度电阻 | $\mathrm{\Omega/m}$ | 题干常给 $\Omega/\mathrm{km}$，换算别漏 $10^3$ |
| cross-sectional area | 横截面积 | $A$ | 与电流密度、电阻都直接相关 |
| Joule heating | 焦耳热 | $P=i^2R=\dfrac{(\Delta V)^2}{R}$ | 电能→内能；功率三式等价 |
| power | 功率 | $P=i\Delta V$ | 单位 W |
| rate of energy transfer | 能量转移速率 | $P$ | 题干常用 “at the rate of 200 W” |
| Drude model | 德鲁德模型 | $\rho=\dfrac{m}{ne^2\tau}$ | 微观图像：电子被电场加速、被晶格散射 |
| superconductor | 超导体 | $\rho=0$ | 低温下零电阻 + 完全抗磁 |
| critical temperature | 临界温度 | $T_c$ | 进入超导态的温度 |
| Cooper pair | 库珀对 | — | 两个电子配对，BCS 理论的核心 |
| Meissner effect | 迈斯纳效应 | $B_{\text{in}}=0$ | 超导体把磁场完全排出（理想抗磁） |

## 8. Chap.28 直流电路

> 材料：`lesson/Chap.28`（7 道例题）、`hw/Chap.28`（5 题）、笔记 §8。
> 这章的英文题干几乎都是 “In Fig. 28-xx … what is the current in …”，先认元件再套规则。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| circuit | 电路 | — | 由电源、导线、元件构成的闭合路径 |
| emf (electromotive force) | 电动势 | $\varepsilon$ | **不是力**，是单位电荷获得的非静电力做功 ★ |
| ideal battery | 理想电池 | $\Delta V=\varepsilon$ | 内阻为零的模型 |
| real battery | 真实电池 | $\Delta V=\varepsilon-ir$ | 内阻 $r$ 使端电压随电流下降 |
| internal resistance | 内阻 | $r$ | 与电动势串联在模型里 |
| terminal voltage | 端电压 | $V_{\text{ab}}=\varepsilon-ir$ | 开路时等于 $\varepsilon$ |
| Kirchhoff's rules | 基尔霍夫定律 | — | 两条：节点 + 回路 |
| junction rule | 节点定律 | $\sum i_{\text{in}}=\sum i_{\text{out}}$ | 本质是电荷守恒 |
| loop rule | 回路定律 | $\sum\Delta V=0$（沿闭合回路） | 本质是静电场保守（环流为零） |
| branch | 支路 | — | 两节点之间的一段；支路电流是未知量 |
| node | 节点 | — | 三条以上导线交汇处 |
| assumed current direction | 假设的电流方向 | — | 可任设；算出负值就说明实际方向相反，**不必重算** ★ |
| sign convention | 符号约定 | — | 沿绕行方向：过电源 $-$ 到 $+$ 取 $+\varepsilon$，过电阻取 $-iR$ |
| potential drop | 电势降落 | $\Delta V=iR$ | 沿电流方向电势降低 |
| equivalent resistance | 等效电阻 | $R_{\text{eq}}$ | 串联相加，并联倒数和 |
| in series (resistors) | 串联 | $R_{\text{eq}}=\sum R_i$ | 电流相同 |
| in parallel (resistors) | 并联 | $\dfrac1{R_{\text{eq}}}=\sum\dfrac1{R_i}$ | 电压相同 |
| RC circuit | RC 电路 | — | 含电容的充放电过程，非稳态 |
| time constant | 时间常数 | $\tau=RC$ | 充到 $63\%$／放到 $37\%$ 所用时间；单位必为 s |
| charging | 充电 | $q=C\varepsilon(1-e^{-t/\tau})$ | 初始 $q=0$，末态 $q=C\varepsilon$ |
| discharging | 放电 | $q=q_0e^{-t/\tau}$ | 电容通过电阻放电 |
| capacitor current | 电容电流 | $i=C\dfrac{d\Delta V}{dt}$ | 电容“阻断直流、通过变化” |
| energy supplied by battery | 电源提供的能量 | $\varepsilon i\,t$ | 一半储进电容、一半变焦耳热（RC 充电的著名结论） |
| power dissipation | 功率耗散 | $P=i^2R$ | 电阻把电能转成内能的速率 |
| maximum power transfer | 最大功率传输 | $R=r$ 时 $P_{\max}=\dfrac{\varepsilon^2}{4r}$ | 匹配条件，与外电阻等于内阻对应 |
| short circuit | 短路 | $R\to0$ | 电流被外电路限制不了，危险 |
| open circuit | 开路 | $i=0$ | 端电压＝电动势 |
| fuse | 保险丝 | — | 电流超限即熔断；题干 “the fuse blows” |
| ammeter | 电流表 | — | 串联、理想内阻为零 |
| voltmeter | 电压表 | — | 并联、理想内阻无穷大 |

---

## 9. Chap.29 磁场与磁力

> 材料：`lesson/Chap.29`（2 道例题 + 全章方法主线）、`hw/Chap.29`（11 题）、笔记 §9。
> 这章的英文题干高频出现 *magnitude and direction*（大小与方向），两问都要答。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| magnetic field | 磁（感应）场、磁感应强度 | $\vec B$ | 单位 $\mathrm T$；由运动电荷或电流产生 |
| tesla | 特斯拉 | $\mathrm T=\mathrm{N/(A\cdot m)}$ | SI 单位 |
| gauss | 高斯（CGS 单位） | $1\ \mathrm{G}=10^{-4}\ \mathrm T$ | 老教材/实验里仍用 |
| magnetic force | 磁力 | $\vec F=q\vec v\times\vec B$ | 永远垂直于 $\vec v$，**不做功** ★ |
| Lorentz force | 洛伦兹力 | $\vec F=q(\vec E+\vec v\times\vec B)$ | 电场力 + 磁场力的合力 |
| right-hand rule | 右手定则 | — | $\vec v\times\vec B$ 方向；负电荷结果反向，只需翻一次 ★ |
| current-carrying wire in a field | 载流导线在磁场中 | $\vec F=i\vec L\times\vec B$ | $\vec L$ 沿电流方向 |
| magnetic monopole | 磁单极子 | — | 至今未发现；所以 $\nabla\cdot\vec B=0$ |
| Gauss' law for magnetism | 磁高斯定理 | $\oint\vec B\cdot d\vec A=0$ | 磁感线无起点无终点，永远闭合 |
| circular motion | 圆周运动 | $r=\dfrac{mv}{qB}$ | 速度与场垂直时；回旋半径 |
| cyclotron frequency | 回旋频率 | $\omega_c=\dfrac{qB}{m}$ | 与速度无关，这是回旋加速器的原理 |
| helical path | 螺旋线路径 | 螺距 $p=v_\parallel T$ | 有平行分量时；平行分量不变 |
| pitch | 螺距 | $p=\dfrac{2\pi mv_\parallel}{qB}$ | 一个周期沿场方向前进的距离 |
| velocity selector | 速度选择器 | $v=\dfrac{E}{B}$ | 交叉场，与 $q$、$m$ 无关 ★ |
| crossed fields | 交叉电磁场 | $\vec E\perp\vec B$ | 汤姆孙测电子荷质比的装置 |
| Thomson's e/m experiment | 汤姆孙荷质比实验 | — | 交叉场 + 偏转，1897 |
| Hall effect | 霍尔效应 | $V_H=\dfrac{IB}{nqd}$ | 载流导体在磁场中横向出现电压 |
| Hall voltage | 霍尔电压 | $V_H$ | 正负号可判载流子类型 |
| Hall coefficient | 霍尔系数 | $R_H=\dfrac{1}{nq}$ | 由 $V_H$ 反推载流子数密度 |
| magnetic dipole moment | 磁偶极矩 | $\vec\mu=Ni\vec A$ | 单位 $\mathrm{A\cdot m^2}$；线圈的“磁身份” |
| magnetic dipole | 磁偶极子 | — | 小电流环与条形磁铁在远处等效 |
| torque on a current loop | 载流线圈所受磁力矩 | $\vec\tau=\vec\mu\times\vec B$ | 大小 $\mu B\sin\theta$；使 $\vec\mu$ 转向 $\vec B$ |
| magnetic potential energy | 磁偶极子势能 | $U=-\vec\mu\cdot\vec B$ | 取向平行时最低；反平行时最高 |
| magnetic mirror | 磁镜 | — | 非均匀场把粒子“反射”回去 |
| magnetic confinement | 磁约束 | — | 托卡马克用磁场关住等离子体 |
| current loop | 载流回路 | — | 磁矩、力矩题的几何对象 |

## 10. Chap.30 电流产生的磁场

> 材料：`lesson/Chap.30`（1 道例题 + 全章方法主线）、`hw/Chap.30`（10 题）、笔记 §10。
> 这章的全部题目只有两条路：**毕奥–萨伐尔积分**（一般形状）与**安培环路定理**（高对称）。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| Biot–Savart law | 毕奥–萨伐尔定律 | $d\vec B=\dfrac{\mu_0i}{4\pi}\dfrac{d\vec l\times\hat r}{r^2}$ | 逐段积分的一般工具；叉乘顺序不能反 ★ |
| current element | 电流元 | $i\,d\vec l$ | 不是真实存在的“一段电荷”，是数学微元 |
| permeability | 磁导率 | $\mu_0=4\pi\times10^{-7}\ \mathrm{H/m}$ | 真空值；介质中 $\mu=\mu_0\mu_r$ |
| straight wire | 长直导线 | $B=\dfrac{\mu_0i}{2\pi r}$ | 无限长极限；有限长要乘 $\dfrac{\sin\theta_1+\sin\theta_2}{2}$ |
| circular arc | 圆弧电流 | $B=\dfrac{\mu_0i}{4\pi R}\theta$ | 圆心处；整圆 $\theta=2\pi$ |
| loop at its center | 圆环中心场 | $B=\dfrac{\mu_0i}{2R}$ | 圆环轴线上 $B=\dfrac{\mu_0iR^2}{2(R^2+z^2)^{3/2}}$ |
| solenoid | 螺线管 | $B=\mu_0ni$（管内） | $n=N/l$ 为单位长度匝数，不是总匝数 ★ |
| toroid | 螺绕环（环形螺线管） | $B=\dfrac{\mu_0Ni}{2\pi r}$ | 管内非均匀，$\propto1/r$；会出对数 |
| Ampere's law | 安培环路定理 | $\oint\vec B\cdot d\vec l=\mu_0i_{\text{enc}}$ | 只对**稳恒**电流严格成立；对称才有用 ★ |
| Amperian loop | 安培环（安培回路） | — | 人为选的闭合路径，取对称形状 |
| enclosed current | 包围电流 | $i_{\text{enc}}$ | 只数穿过回路所围面的电流，方向按右手判正负 |
| sign of enclosed current | 包围电流的正负 | — | 右手四指绕回路方向，拇指指电流为正 |
| surface current density | 面电流密度 | $K=\dfrac{i}{w}$，$\mathrm{A/m}$ | 薄带、薄片问题用 |
| turns per unit length | 单位长度匝数 | $n=\dfrac{N}{l}$ | 题干 “10.0 turns/cm” 要换算成 $\mathrm{m^{-1}}$ |
| force between parallel currents | 平行电流间的作用力 | $\dfrac{F}{L}=\dfrac{\mu_0i_1i_2}{2\pi d}$ | 同向相吸、反向相斥 ★ |
| definition of the ampere | 安培（旧）定义 | — | 由平行导线受力定义，现已改由元电荷定义 |
| Helmholtz coil | 亥姆霍兹线圈 | — | 两个同轴线圈，中间区域场近似均匀 |
| superposition of fields | 场的叠加 | $\vec B=\sum\vec B_i$ | 带孔导体、半圆管都靠“补全 − 挖去” |
| hollow conductor with a hole | 带圆柱孔的导体 | — | 用完整柱体场减去孔的场（叠加法） |
| magnetic field of a moving charge | 运动电荷的磁场 | $\vec B=\dfrac{\mu_0}{4\pi}\dfrac{q\vec v\times\hat r}{r^2}$ | 与毕奥–萨伐尔同源 |

> **两条路怎么选**：题目里有无限长直导线、无限大平面、螺线管、螺绕环 → 安培环路定理；
> 有圆弧、有限长线段、任意形状回路 → 毕奥–萨伐尔逐段积分（直线段的贡献常为零，注意别漏）。

---

## 11. Chap.31-1 电磁感应

> 材料：`lesson/Chap.31-1`（6 道例题，§31.1–§31.7）、`hw/Chap.31` 前 7 题（5、12、17、23、27、34、37）、笔记 §11。
> 关键词只有一个：**磁通量变不变**。不变就没有感应电动势。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| magnetic flux | 磁通量 | $\Phi_B=\int\vec B\cdot d\vec A=BA\cos\theta$ | 必须先定法线方向；穿过的“面”是开口面 ★ |
| area vector | 面法线（面积矢量） | $d\vec A=\hat n\,dA$ | 法线翻向 → 通量变号 → 电动势变号 |
| flux linkage | 磁通链 | $\Psi_B=N\Phi_B$ | 多匝线圈必须乘 $N$，这一步最常被漏 ★ |
| Faraday's law | 法拉第定律 | $\varepsilon=-\dfrac{d\Phi_B}{dt}$ | 负号是楞次定律的数学表达 |
| induced emf | 感应电动势 | $\varepsilon$ | 单位 V；电动势存在不代表一定有电流 |
| Lenz's law | 楞次定律 | — | 感应电流的磁场总在**阻碍**磁通量变化 ★（课件写作 *Lentz' Law*，是拼写笔误） |
| rate of change of flux | 磁通量变化率 | $\dfrac{d\Phi}{dt}$ | 单位 $\mathrm{Wb/s}=\mathrm V$ |
| motional emf | 动生电动势 | $\varepsilon=Blv$ | 导体在磁场中运动产生；由洛伦兹力解释 |
| induced electric field | 感生电场（涡旋电场） | $\oint\vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}$ | 无导线也存在；场线闭合、**非保守** ★ |
| nonconservative field | 非保守场 | $\nabla\times\vec E\neq0$ | 感生电场的判据；不能定义电势 ★ |
| sliding rod on rails | 导轨上的滑动杆 | $\varepsilon=Blv$ | 经典模型；注意有效长度是垂直于 $v$ 的投影 |
| rotating loop | 转动线圈 | $\varepsilon=NBA\omega\sin\omega t$ | 交流发电机原理；峰值 $NBA\omega$ |
| terminal speed | 终端速度（收尾速度） | $v_t$ | 磁阻尼 + 重力平衡时的匀速；题干 “terminal speed” |
| eddy current | 涡流 | — | 块状导体中感生的环流；用于磁制动 |
| skin effect | 趋肤效应 | — | 高频时电流挤向表面，有效截面变小 |
| betatron | 电子感应加速器 | — | 感生电场加速 + 磁场约束转弯 |
| energy conversion | 能量转换 | — | 机械能 → 电能；外力做功 = 焦耳热 + 动能变化 |
| relativity of fields | 场的相对性 | — | 电场与磁场不是两种绝对对象，换参考系会互相转化 |
| electromagnetic induction | 电磁感应 | — | 本章总名；法拉第 1831 年发现 |

> ⚠ **两种“磁通量解法”差一倍的陷阱**（课件 Slides 32–33 专门辨析）：
> 杆在动、回路面积也在变时，$\varepsilon=-\dfrac{d\Phi}{dt}$ 必须对**整条回路**用；
> 若只算杆上那一段的动生电动势，就不能同时把面积变化再算一遍。

## 12. Chap.31-2 电感、磁场能量与振荡

> 材料：`lesson/Chap.31-2`（6 道例题，§31.8–§31.13）、`hw/Chap.31` 后 6 题（42、45、51、61、66、72）、笔记 §12。
> 这一章与第 26 章（电容）**逐条对称**，最好的记法是把两章并排看。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| inductance | 电感 | $L=\dfrac{N\Phi_B}{i}$ | 单位 H；由几何 + 介质（磁芯）决定 |
| self-inductance | 自感（系数） | $L$ | “电流自己的磁场反过来影响自己” |
| mutual inductance | 互感（系数） | $M=\dfrac{N_2\Phi_{21}}{i_1}$ | 线圈 1 的电流在 2 中产生的磁通链 ÷ $i_1$ |
| inductor | 电感器（电感元件） | — | 电路符号是一个线圈；储存磁场能 |
| henry | 亨利 | $\mathrm H=\mathrm{Wb/A}=\mathrm{V\cdot s/A}$ | 1 H：电流每秒变 1 A 时产生 1 V 的自感电动势 |
| back emf | 自感电动势（反电动势） | $\varepsilon_L=-L\dfrac{di}{dt}$ | 负号表示“阻碍电流变化”，与楞次定律一致 ★ |
| LR circuit | LR 电路 | $i=\dfrac{\varepsilon}{R}(1-e^{-t/\tau})$ | 电流建立；断电源后 $i=i_0e^{-t/\tau}$ |
| time constant | 时间常数 | $\tau=\dfrac LR$ | 与 RC 的 $\tau=RC$ 形式对称，但物理不同 |
| magnetic energy | 磁场能量 | $U_B=\dfrac12Li^2$ | 与 $\dfrac12CV^2$ 对称 |
| magnetic energy density | 磁场能量密度 | $u_B=\dfrac{B^2}{2\mu_0}$ | 与 $\dfrac12\varepsilon_0E^2$ 对称 ★ |
| energy method | 能量法 | $U=\int u_B\,dV$ | 反求 $L$ 的第二条路线，必用来互验 |
| coupling coefficient | 耦合系数 | $M=K\sqrt{L_1L_2}$ | $0\le K\le1$；无漏磁时 $K=1$ |
| equivalent inductance | 等效电感 | 串联 $L_1+L_2+2M$，并联按互感修正 | 只有“相距很远（$M\approx0$）”才等于简单串并联 ★ |
| LC oscillation | LC 自由振荡 | $\omega=\dfrac{1}{\sqrt{LC}}$ | 电场能 ⇄ 磁场能往返，总能量守恒 |
| angular frequency | 角频率 | $\omega=2\pi f$ | 单位 $\mathrm{rad/s}$；与频率 $f$ 差 $2\pi$ |
| period | 周期 | $T=2\pi\sqrt{LC}$ | 与角频率的关系 $T=2\pi/\omega$ |
| damped oscillation | 阻尼振荡 | RLC，$\omega'=\sqrt{\omega_0^2-(R/2L)^2}$ | 电阻耗能，振幅指数衰减；能量衰减比振幅快一倍 |
| RLC circuit | RLC 电路 | — | 电阻 + 电感 + 电容，二阶系统 |
| forced oscillation | 受迫振荡 | — | 外加交变电源驱动 |
| resonance | 谐振（共振） | $\omega=\omega_0=\dfrac{1}{\sqrt{LC}}$ | 驱动频率等于固有频率时振幅最大 |
| coaxial cable | 同轴电缆 | — | 用场能反求 $C$ 与 $L$ 的经典几何 |

> **一张表记住对称性**：$C\leftrightarrow L$，$\Delta V\leftrightarrow i$，$q\leftrightarrow\Phi_B$，$\dfrac12CV^2\leftrightarrow\dfrac12Li^2$，$\tau=RC\leftrightarrow\tau=L/R$。

---

## 13. Chap.31-3 材料的磁性质

> 材料：`lesson/Chap.31-3`（5 道例题，§31.14–§31.18）、`hw/Chap.31` 中的磁介质题、笔记 §13。
> 这章符号最多：$B$、$H$、$M$、$\chi_m$、$\mu_r$ 五个量其实是同一条链上的不同环节，务必按本节的链条推，不要跳步。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| magnetic dipole | 磁偶极子 | $\vec\mu$ | 原子电流环、小磁针、条形磁铁都可看作它 |
| orbital magnetic moment | 轨道磁矩 | $\vec\mu_{\text{orb}}=-\dfrac{e}{2m_e}\vec L$ | 与轨道角动量**反向**（电子带负电）★ |
| spin magnetic moment | 自旋磁矩 | $\mu_{s,z}=\pm\mu_B$ | 只能取两个方向，斯特恩–格拉赫实验 |
| Bohr magneton | 玻尔磁子 | $\mu_B=\dfrac{e\hbar}{2m_e}=9.27\times10^{-24}\ \mathrm{J/T}$ | 原子磁矩的自然单位 |
| diamagnetism | 抗磁性 | $\chi_m<0$，$\mu_r<1$ | 感生磁矩反向，所有材料都有，通常很弱 |
| paramagnetism | 顺磁性 | $\chi_m>0$，$\mu_r>1$ | 永久磁矩部分沿场取向；升温会削弱 |
| ferromagnetism | 铁磁性 | $\chi_m\gg1$，非线性 | 磁畴协同，可剩磁；铁、钴、镍 |
| magnetization | 磁化强度 | $\vec M=\dfrac{\sum\vec\mu}{V}$ | 单位 $\mathrm{A/m}$；宏观描述磁化程度 |
| magnetization current | 磁化电流（束缚电流） | — | 材料表面等效的面电流，与自由电流不同 ★ |
| magnetic field strength | 磁场强度 | $\vec H=\dfrac{\vec B}{\mu_0}-\vec M$ | 单位 $\mathrm{A/m}$；环流只由**自由电流**决定 ★ |
| Ampere's law for H | 磁介质中的安培环路定理 | $\oint\vec H\cdot d\vec l=i_{\text{free}}$ | 先求 $H$，再求 $B$、$M$——顺序不能反 |
| magnetic susceptibility | 磁化率 | $\chi_m$，$\vec M=\chi_m\vec H$ | 无量纲；可正可负，通常很小 |
| relative permeability | 相对磁导率 | $\mu_r=1+\chi_m$（课件也写 $\kappa_m$） | 与 $\chi_m$ 差 1，这两个最容易互换 ★ |
| permeability | 磁导率 | $\mu=\mu_0\mu_r$ | 单位 $\mathrm{H/m}$ |
| magnetic domains | 磁畴 | — | 铁磁体内部自发磁化的小区域 |
| domain wall | 畴壁 | — | 相邻磁畴的过渡层；外场下畴壁移动 |
| hysteresis | 磁滞 | — | $B$ 滞后于 $H$ 的现象 |
| hysteresis loop | 磁滞回线 | — | 回线面积＝每循环单位体积的磁滞损耗 |
| remanence | 剩磁 | $B_r$ | 撤去外场（$H=0$）后仍保留的磁感应强度 |
| coercive field | 矫顽场（矫顽力） | $H_c$ | 使 $B$ 归零所需的反向场强 |
| saturation | 饱和（磁化） | $M_{\max}$ | 磁畴全部转向后的上限 |
| Curie law | 居里定律 | $\chi_m=\dfrac{C}{T}$ | 顺磁磁化率与温度成反比 |
| Curie temperature | 居里温度 | $T_C$ | 高于它铁磁性消失，变顺磁 |
| soft magnetic material | 软磁材料 | 窄回线、小 $H_c$ | 变压器铁芯：易磁化易退磁，损耗小 |
| hard magnetic material | 硬磁材料（永磁） | 宽回线、大 $B_r$、大 $H_c$ | 永磁体：要剩磁大、矫顽场大，充磁后不易退磁 |
| Meissner effect | 迈斯纳效应 | $B_{\text{in}}=0$ | 超导体理想抗磁；与“$\mu_r=0$”的理想描述对应 |

> **符号链条（背这一行就够）**：自由电流 → $\vec H$ → $\vec M=\chi_m\vec H$ → $\vec B=\mu_0(\vec H+\vec M)=\mu_0\mu_r\vec H$。
> 其中 $\mu_r=1+\chi_m$；抗磁 $\chi_m<0$ 但 $\mu_r$ 仍略小于 1（不是负数）★

---

## 14. Chap.32 电磁波

> 材料：`lesson/Chap.32`（6 道例题，§33.1–§33.4；课件章节号写作 33，对应教材第 33 章）、笔记 §14。
> 这一章把前 10 章的四条定律合成麦克斯韦方程组，再从中“解”出波。

| 英文术语 | 中文 | 符号 / 公式 | 说明与易错点 |
|---|---|---|---|
| displacement current | 位移电流 | $i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}$ | **不是**真实电荷的流动，是“变化的电场等效于电流” ★ |
| displacement current density | 位移电流密度 | $\vec j_d=\varepsilon_0\dfrac{\partial\vec E}{\partial t}$ | 补上安培环路定理缺失的一项 |
| Maxwell's equations | 麦克斯韦方程组 | 四条（见下） | 电磁学的全部基本规律 |
| Gauss' law for electricity | 电场高斯定理 | $\oint\vec E\cdot d\vec A=\dfrac{q}{\varepsilon_0}$ | 电荷是电场的源 |
| Faraday's law (Maxwell form) | 法拉第定律（场形式） | $\oint\vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}$ | 变化磁场产生涡旋电场 |
| Ampere–Maxwell law | 安培–麦克斯韦定律 | $\oint\vec B\cdot d\vec l=\mu_0i+\mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}$ | 电流和变化电场都产生磁场 |
| Gauss' law for magnetism | 磁高斯定理 | $\oint\vec B\cdot d\vec A=0$ | 无磁单极子 |
| electromagnetic wave | 电磁波 | — | 电场与磁场互相激发、在空间传播 |
| transverse wave | 横波 | — | $\vec E\perp\vec B\perp$ 传播方向 |
| speed of light | 光速 | $c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=2.998\times10^8\ \mathrm{m/s}$ | 由两个电磁常数算出，这是麦克斯韦的惊人之举 |
| wave equation | 波动方程 | $\dfrac{\partial^2E}{\partial x^2}=\dfrac{1}{c^2}\dfrac{\partial^2E}{\partial t^2}$ | 从场方程推出 |
| plane wave | 平面波 | $E=E_m\cos(kx-\omega t)$ | 波前是平面；本课的标准模型 |
| wave number | 波数 | $k=\dfrac{2\pi}{\lambda}$ | 与 $\omega$ 通过 $c=\omega/k$ 联系 |
| wavelength | 波长 | $\lambda$ | 真空 $\lambda=c/f$，介质中变短 |
| polarization (of EM wave) | 偏振 | — | ⚠ 与电介质的“极化”同词不同义 ★ |
| intensity | 强度（波强） | $I=\dfrac{E_mB_m}{2\mu_0}=\dfrac{E_m^2}{2\mu_0c}$ | 单位 $\mathrm{W/m^2}$；$\mathrm{W/m^2}$ |
| Poynting vector | 坡印廷矢量 | $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B$ | 能流密度；方向＝能量流动方向 ★ |
| energy transport | 能量输运 | — | 电磁场本身携带能量，不必依赖导线 |
| radiation pressure | 辐射压 | $p_{\text{rad}}=\dfrac{I}{c}$（吸收） | 全反射时 $2I/c$；彗尾、太阳帆 |
| oscillating dipole | 振荡电偶极子 | — | 电磁波的最简单源；辐射强度 $\propto\omega^4$ |
| radiation | 辐射 | — | 能量以波的形式离开源 |
| radiation region | 辐射区（远场） | $r\gg\lambda$ | 远场近似：$E\propto1/r$ |
| momentum of EM wave | 电磁波的动量 | $p=\dfrac{U}{c}$ | 与辐射压同源 |

> **最容易丢分的一处**：坡印廷矢量 $\vec S=\frac1{\mu_0}\vec E\times\vec B$ 里的方向要用**右手叉乘**现判，
> 不要凭“图感”记；在电路题里，能量是从**导体之间的空间**流进负载的，不是沿导线“流”进去的。

## 15. 常用词：动词、几何、数量限定、逻辑连接

> 这一节解决“每个概念都认识、整句却读不顺”的问题。词频取自本课 **83 道作业题的英文原句**（教材原文摘录，共 30172 个字符），
> 即 `hw/Chap.22–31.md` 里每道题下的“原文关键句”。数字＝出现次数，没有数字的是课件／教材常见但作业题未出现的词。

### 15.1 解题动词（题干指令）

| 英文 | 中文 | 题干里的典型搭配 |
|---|---|---|
| find (23) | 求 | *Find the electric field at …* |
| show (23) | 证明；说明 | *Show that the force can cause it to oscillate …*（要给推导，不是只写结论） |
| calculate (8) | 计算 | *Calculate the magnitude of the torque …* |
| determine (3) | 确定；求出 | *Determine the strength of the magnetic field …* |
| plot (3) / graph (2) | 作图（曲线图） | *Plot … versus …*；横纵轴都要标注 |
| sketch (2) | 草图（示意） | *Sketch a graph of E versus r*；不要求精确比例 |
| assume (2) | 假设 | *Assume that the current is uniformly distributed …*（假设就是允许你用简化公式） |
| neglect (2) / ignoring | 忽略；不计 | *Neglect fringing*、*Ignoring air drag*（忽略什么，后面那个量就可以不写） |
| consider (3) | 考虑；设 | *Consider a point charge q = …*（引入模型，不是让你“思考”） |
| express … in terms of | 用…表示 | *Express the answer in terms of m, e, B …*（答案里只许出现这些符号） |
| derive | 推导 | *Derive the expression for …* |
| verify | 验证 | *Verify that …* |
| justify / explain | 说明理由；解释 | 需要一句物理论证，不是算式 |
| compare / rank | 比较；排序 | *Rank the magnitudes …*（要给出大小顺序） |
| estimate | 估算 | 只要数量级，允许粗算 |
| evaluate | 计算（求值） | 与 calculate 同义，偏“代入数值算出来” |
| state | 陈述（不要求推导） | *State the direction of …* |
| discuss | 讨论 | 常接特例：*Discuss the two special cases b = 0 and d = 0* |

### 15.2 几何与形状（题目里的“对象名”）

| 英文 | 中文 | 备注 |
|---|---|---|
| rod (16) | 杆（细棒） | 与 wire 的区别：rod 强调“直杆”，wire 强调“导线” |
| wire (35) | 导线 | *long straight wire*＝无限长直导线 |
| loop (16) | 回路（单匝） | 与 coil（多匝）区分 |
| coil (12) | 线圈（多匝） | *N turns of wire* |
| turn (4) | 匝 | *the coil has 31.0 closely wound turns* |
| plate (48) | 板（极板） | 平行板电容器、平行金属板 |
| slab (11) | 厚板（块） | *a slab of copper of thickness b* |
| sheet (7) | 薄面（带电面） | *infinite planar sheet* |
| shell (8) | 壳（球壳、柱壳） | *spherical conducting shell*，注意 inner/outer radius |
| sphere (20) | 球 | *solid sphere*＝实心球；*spherical shell*＝球壳 |
| cylinder (5) / cylindrical (6) | 圆柱（体）／圆柱形的 | 实心柱内 $E\propto r$，薄壳外 $E\propto1/r$，别混 |
| disk (5) | 圆盘 | *uniformly charged disk* |
| ring (12) | 圆环 | *ring of charge* |
| cavity (6) | 空腔 | *spherical cavity in a chunk of metal* |
| gap (4) | 间隙 | 电容板间、磁极之间 |
| cross section (10) | 截面（横截面） | *circular cross section*；题干常给截面图 |
| central axis (8) / axis (19) | 中心轴／轴 | *on the central axis of the ring* |
| plane (11) | 平面 | *in the xy plane* |
| edge (4) / corner / vertex | 边／角／顶点 | 正方形、立方体题的定位词 |
| midway | 中点处 | *exactly halfway between the plates* |
| coaxial (1) | 同轴的 | *coaxial cable* |
| concentric (1) | 同心的 | *concentric with …* |
| parallel (21) / perpendicular (8) | 平行的／垂直的 | *perpendicular to the plane of the figure* |
| thin (8) / thick (1) | 薄的／厚的 | *thin-walled shell*＝薄壁壳 |
| hollow / solid (5) | 空心的／实心的 | 这两个词决定积分区间 |
| infinite (3) / semi-infinite / finite | 无限长／半无限长／有限长 | 极限模型；题干说 infinite 才能用 $\lambda/2\pi\varepsilon_0r$ |
| planar (1) / flat (3) | 平面的／平的 | *flat, nonconducting surface* |
| rectangular (3) / square | 矩形的／正方形的 | 常见 *a square of side a*（边长 $a$ 的正方形） |

### 15.3 数量、程度与状态

| 英文 | 中文 | 用法要点 |
|---|---|---|
| uniform (27) / uniformly (8) | 均匀的／均匀地 | *uniform charge density*、*uniformly charged*：这是能用对称公式的前提 |
| nonuniform (2) | 非均匀的 | *nonuniform charge distribution*：必须积分 |
| magnitude (38) | 大小（绝对值） | 题干问 *magnitude of …* 时**只答正数**，方向另问 ★ |
| direction (14) | 方向 | 常与 magnitude 成对出现：*magnitude and direction* |
| net (15) | 净的；合 | *net charge*（净电荷）、*net force*（合力）：是矢量/代数和 |
| total (7) | 总的 | *total charge*、*total surface area*：通常指整体的量 |
| constant (13) | 恒定的；常量 | *at constant speed*、*dielectric constant*（术语里的“常数”＝介电常数） |
| steady (1) | 稳恒的 | *steady current*、*steady state* |
| static (—) | 静态的 | *electrostatic* 的构成词 |
| initially (4) | 初始时 | *initially uncharged*＝初始不带电 |
| at rest / released from rest (8) | 静止／从静止释放 | 隐含初速度为零，动能初始为 0 |
| terminal (1) | 终端的；收尾的 | *terminal speed*（收尾速度）、*terminal voltage*（端电压） |
| maximum (3) / minimum | 最大／最小 | *maximum capacitance* |
| average (2) | 平均 | *average rate of 1500 protons per second* |
| instantaneous | 瞬时的 | *at a particular instant* |
| negligible (3) | 可忽略的 | *negligible resistance*：这一项直接删掉 |
| exactly (1) / approximately | 恰好／近似 | exactly 暗示有严格相等关系可用 |
| respectively (1) | 分别（地） | *Plots 2 and 3 are similar plots for capacitors 2 and 3, respectively* |
| ratio (5) / fraction (1) | 比值／分数 | *What is the ratio q1/q2?* 顺序不能颠倒 |
| per (7) / per unit length, area, volume | 每…／单位长度、面积、体积 | *resistance per unit length*、*charge per unit area* |
| proportional / inversely proportional | 正比／反比 | *E is proportional to 1/r²* |
| order of magnitude | 数量级 | 估算题只要求 $10^n$ |

### 15.4 高频实词频次表（前 40）

| 词 | 次数 | 词 | 次数 | 词 | 次数 | 词 | 次数 |
|---|---|---|---|---|---|---|---|
| field | 69 | current | 45 | distance | 23 | length | 19 |
| charge | 61 | magnetic | 42 | find | 23 | resistance | 18 |
| plate | 48 | electric | 39 | show | 23 | energy | 16 |
| magnitude | 38 | wire | 35 | parallel | 21 | loop | 16 |
| radius | 32 | potential | 27 | sphere | 20 | rod | 16 |
| uniform | 27 | surface | 25 | axis | 19 | section | 16 |
| difference | 15 | net | 15 | direction | 14 | area | 13 |
| constant | 13 | density | 13 | force | 13 | speed | 13 |
| coil | 12 | conducting | 12 | ring | 12 | emf | 11 |
| plane | 11 | slab | 11 | cross | 10 | dielectric | 9 |

> 读题时先抓这四类词：**对象**（plate / wire / sphere）、**限定**（uniform / infinite / negligible）、
> **问法**（magnitude / direction / ratio）、**条件**（in series / at rest / initially uncharged）。

### 15.5 逻辑与连接词

| 英文 | 中文 | 说明 |
|---|---|---|
| thus / hence / therefore | 因此 | 结论句开头，写解答时很好用 |
| so that / such that | 使得 | *so that the plane of the coil is parallel to …* |
| given that | 已知 | 引入已知条件 |
| whereas / while | 而；同时 | 对比两种情况（介质内 vs 介质外） |
| in the limit | 在…极限下 | *in the limit z ≫ R*，退化为点电荷 |
| to first order | 一阶近似 | 小量展开只保留一次项 |
| small-angle approximation | 小角近似 | $\sin\theta\approx\theta$ |
| in terms of | 用…表示 | 见 15.1 |
| i.e. / e.g. | 即／例如 | 读文献常见，题干偶尔出现 |
| provided that | 只要（满足） | 条件从句 |

### 15.6 单位与量级的读法

| 写法 | 读法 | 中文 |
|---|---|---|
| $\mu\mathrm C$、$\mathrm{nC}$、$\mathrm{pC}$、$\mathrm{fC}$ | micro / nano / pico / femto coulomb | 微库、纳库、皮库、飞库 |
| $\mathrm{pF}$、$\mu\mathrm F$ | pico / micro farad | 皮法、微法 |
| $\mathrm{mT}$、$\mu\mathrm T$ | milli / micro tesla | 毫特、微特 |
| $\mathrm{mH}$、$\mathrm{H}$ | milli henry, henry | 毫亨、亨 |
| $\Omega/\mathrm{km}$、$\mathrm{turns/cm}$、$\mathrm{rev/s}$ | ohm per kilometre, turns per centimetre, revolutions per second | 换算成 SI 再算 ★ |
| $\mathrm{eV}$、$\mathrm{MeV}$、$\mathrm{keV}$ | electron volt | 电子伏 |
| $\mathrm{kV/mm}$ | kilovolt per millimetre | 介电强度常用 |
| $\mathrm{W/m^2}$、$\mathrm{J/m^3}$ | watt per square metre, joule per cubic metre | 强度、能量密度 |
| $\mathrm{N/C}$ 与 $\mathrm{V/m}$ | newton per coulomb ＝ volt per metre | 场强的两种等价单位 |

### 15.7 中文解题惯用语 → 英文

> 中文笔记里这些“动作词”出现频率很高（割补、镜像、量纲、自检……），写英文解答时找不到对应说法就会卡住。

| 中文说法 | 英文表达 |
|---|---|
| 取微元 | take an element (of length / area / volume) |
| 对称性分析 | symmetry argument；*by symmetry* |
| 分区讨论 | consider each region separately |
| 割补法（等效补偿） | superposition by adding and subtracting (compensation) |
| 镜像法 | method of images |
| 联立求解 | solve the equations simultaneously |
| 回代验证 | substitute back to check |
| 量纲检查 | dimensional check；*check the units* |
| 极限自检 | limiting-case check；*let $a\to0$ / $r\to\infty$* |
| 数量级估算 | order-of-magnitude estimate |
| 右手定则判方向 | determine the direction by the right-hand rule |
| 选高斯面 | choose a Gaussian surface |
| 选安培环 | choose an Amperian loop |
| 先判串并联 | first decide series or parallel |
| 能量对账 | check energy conservation (balance the energy) |
| 边界条件匹配 | match the boundary conditions |
| 结果退化回已知模型 | the result reduces to the known case when … |

## 16. 题干句型：英文原句 → 中文

> 全部摘自本课作业题的“原文关键句”（教材原文），是最贴近考试的英文。看句型，不要逐词背。

| 英文原句（节选） | 中文 | 句型要点 |
|---|---|---|
| *Two small particles, each carrying 70 pC of charge, are released from rest on a frictionless, nonconducting surface.* | 两个各带 70 pC 电荷的小粒子，从静止释放在光滑不导电的水平面上。 | *each carrying …* 是独立主格，补充说明“各自带多少” |
| *What is the mass of the first particle?* | 第一个粒子的质量是多少？ | What is the + 名词 + of …：最标准的问法 |
| *What is the magnitude of the net electrostatic force exerted on the Cl⁻ ion by the eight Cs⁺ ions?* | 八个 Cs⁺ 对 Cl⁻ 施加的净静电力大小是多少？ | *force exerted on A by B*＝B 对 A 的力，别把 A、B 弄反 |
| *What is the electric flux through the square?* | 通过正方形的电通量是多少？ | *through* 后面是“被穿过的面” |
| *What is the magnitude E of the electric field at radial distances (a) r = 0, (b) r = a/2.00?* | 在径向距离 (a) r=0、(b) r=a/2.00 处的场强 E 是多大？ | *at radial distance*＝在径向距离处；分段问用 (a)(b) |
| *In unit-vector notation, what is the electric field at point P?* | 用单位矢量表示，P 点的电场是多少？ | *in unit-vector notation*＝答案写成 $\hat i,\hat j,\hat k$ 组合 ★ |
| *(Hint: Think of the square as one face of a cube with edge d.)* | （提示：把正方形看成边长 d 的立方体的一个面。） | Hint 是官方给的路子，优先照它做 |
| *Neglect the force of the particles on each other and find their distance from the positive plate when they pass each other.* | 忽略两粒子之间的作用力，求它们相遇时距正极板的距离。 | *when they pass each other*＝相遇时刻，是“同一时刻”的条件 |
| *Show that the electrostatic force can cause it to oscillate through the ring center with an angular frequency ω = …* | 证明该静电力能使其以角频率 ω=… 穿过环心振动。 | *show that* 后面是要证的结论，方向不要自己改 |
| *Does the speed of the particle increase, decrease, or remain the same?* | 粒子速率增大、减小还是不变？ | 三选一问法，必须明确选一个 |
| *Calculate the magnitude of the torque when the dipole moment is (a) parallel to, (b) perpendicular to, and (c) antiparallel to the electric field.* | 求偶极矩与电场 (a) 平行、(b) 垂直、(c) 反平行时的力矩大小。 | *antiparallel*＝反平行（差 $180^\circ$），不是“不平行” |
| *The battery is then removed.* | 随后断开电源。 | 电容题的“$q$ 不变”条件 |
| *… are then disconnected from the battery and pulled apart (without discharge) to a separation of 8.00 mm.* | 与电源断开后被拉开（不放电）到间距 8.00 mm。 | *without discharge*＝电荷保持不变 |
| *Switch S is closed at time t = 0, to begin charging an initially uncharged capacitor.* | 在 t=0 时闭合开关 S，开始给初始不带电的电容器充电。 | RC 题的起手式：$t=0$、初值为 0 |
| *What fraction of q ends up on sphere 1?* | q 的多大比例最终落在球 1 上？ | *end up on*＝最终分布到；*fraction* 答分数或百分数 |
| *What is the ratio σ₁/σ₂ of the surface charge densities?* | 两球面电荷密度之比 σ₁/σ₂ 是多少？ | *ratio A/B* 的分子分母顺序与题目一致，别倒 |
| *At what value of x > 0 is B_y maximum?* | 在 x>0 的何处 B_y 取最大值？ | *at what value of x*＝求位置，不是求最大值本身 |
| *Is the slab sucked in or must it be pushed in?* | 介质板是被吸入还是必须推入？ | 是非问句 + 物理判断（能量降低则被吸入） |
| *What is the least current i that keeps the cylinder from rolling down the plane?* | 使圆柱不下滑所需的最小电流是多少？ | *least … that keeps … from …*＝临界条件问法 |
| *Discuss the two special cases b = 0 and d = 0.* | 讨论 b=0 与 d=0 两个特例。 | 特例讨论＝把参数推到极限看物理意义 |

---

## 17. 易混术语辨析

### 17.1 英文近义、形近术语

| 易混组 | 关键差别 | 一句话判别 |
|---|---|---|
| electric potential / electric potential energy | 电势（$\mathrm V$）／电势能（$\mathrm J$） | 有没有“energy”这个词 ★ |
| potential difference / voltage / emf | 电势差／电压（＝电势差）／电动势（非静电力做功） | 电动势可以维持电路，电势差只是结果 ★ |
| electric field / field strength | 场（矢量 $\vec E$）／场的强度（常指大小） | 问 magnitude 时只答大小 |
| $\vec B$ / $\vec H$ | 磁感应强度／磁场强度 | $\vec B$ 由**全部**电流定，$\vec H$ 只由**自由**电流定 ★ |
| $\vec M$ / $\vec H$ | 磁化强度（材料的响应）／磁场强度（外加场的度量） | 同单位 $\mathrm{A/m}$、意义完全不同 |
| $\chi_m$ / $\mu_r$ | 磁化率／相对磁导率 | $\mu_r=1+\chi_m$；抗磁 $\chi_m<0$ 而 $\mu_r$ 仍 $>0$ ★ |
| $\kappa_e$ / $\varepsilon$ / $\chi_e$ | 相对介电常数／介电常量／电极化率 | 无量纲／有单位／$\kappa_e=1+\chi_e$ ★ |
| magnetic flux / magnetic flux density | 磁通量（$\mathrm{Wb}$）／磁通密度（＝$\vec B$，$\mathrm T$） | “density”一出现就是 $\vec B$ ★ |
| flux / flux linkage | 单匝通量／多匝磁通链 $\Psi=N\Phi$ | 差别就是那个 $N$ ★ |
| inductance / inductor / mutual inductance | 电感（物理量）／电感器（元件）／互感 | 后缀 -ance 是量，-or 是物 |
| resistance / resistivity / conductance | 电阻／电阻率／电导 | 单位 $\Omega$／$\Omega\cdot\mathrm m$／$\mathrm S$ |
| current / current density / drift speed | 电流／电流密度／漂移速度 | 单位 A／$\mathrm{A/m^2}$／$\mathrm{m/s}$ |
| induced charge / bound charge / free charge | 感应电荷（导体）／束缚电荷（介质）／自由电荷 | 导体、介质、极板三者分开记 ★ |
| polarization（电介质） / polarization（电磁波） | 极化／偏振 | 一个改电场大小，一个定振动方向 ★ |
| displacement current / displacement（位移） | 位移电流／位移（位矢变化） | 只有前者带 current |
| conductor / conducting / conduction | 导体（名词）／导电的（形容词）／传导（过程） | 题干 *conducting shell* 是“导体壳” |
| grounded / isolated | 接地（$V=0$）／孤立（$q$ 不变） | 决定用哪条守恒律 ★ |
| remanence / coercive field / saturation | 剩磁／矫顽场／饱和 | 磁滞回线上三个特殊点的坐标 |
| ferromagnetic / ferroelectric | 铁磁体／铁电体 | 一个响应磁场，一个响应电场；都与“含铁”无关 |
| shell / tube / pipe | 壳（有内外半径）／管／（半）圆管 | 决定要不要算内表面电荷 |

### 17.2 中文译名陷阱

| 中文 | 容易被误导的英文 | 本课正确对应 |
|---|---|---|
| 磁感应强度 | magnetic field strength ✗ | **magnetic field** / magnetic flux density（$\vec B$） |
| 磁场强度 | 与上一行看混 | **magnetic field strength**（$\vec H$）★ |
| 介电常数 | dielectric constant（只说相对值） | 绝对值＝**permittivity** $\varepsilon$；相对值＝$\kappa_e$／$\varepsilon_r$ |
| 电容率 | — | 就是 permittivity，等于“绝对介电常量” |
| 电量 / 电荷量 | quantity of electricity | **charge** $q$ |
| 场强 | — | **electric field**（$\vec E$），不是 field intensity |
| 电流强度 | current intensity | 直接用 **current** $i$ |
| 电动势 | electric motive force ✗ | **electromotive force (emf)** |
| 电路中的“地” | floor / earth wire | **ground**（接地） |
| 涡流 | vortex current | **eddy current** |
| 趋肤效应 | — | **skin effect**（对应“趋肤深度”是 skin depth） |
| 铁芯 / 磁芯 | iron heart ✗ | **iron core** / **magnetic core** |

### 17.3 字母与符号陷阱

| 符号 | 含义一 | 含义二 | 怎么分 |
|---|---|---|---|
| $\rho$ | 体电荷密度 $\mathrm{C/m^3}$ | 电阻率 $\Omega\cdot\mathrm m$ | 看章节：Chap.22–26 vs Chap.27–28 |
| $\sigma$ | 面电荷密度 $\mathrm{C/m^2}$ | 电导率 $\mathrm{S/m}$ | 同上 |
| $\varepsilon$ | 电动势 $\mathrm V$ | 介电常量 $\mathrm{F/m}$ | Chap.28 起多为电动势 |
| $C$ | 电容 $\mathrm F$ | 居里常数（Chap.31-3） | 上下文 |
| $E$ | 电场强度 | 能量、杨氏模量（本课不用） | 本课 $E$ 一律是场强 |
| $V$ | 电势 | 体积（$V=lS$） | 看是否带单位 $\mathrm V$ |
| $M$ | 互感 | 磁化强度 | 看单位 $\mathrm H$ 还是 $\mathrm{A/m}$ |
| $\mu$ | 磁导率 | 磁偶极矩 | 看单位 $\mathrm{H/m}$ 还是 $\mathrm{A\cdot m^2}$ |
| $p$ | 电偶极矩 | 压强、动量 | Chap.22–24 是偶极矩 |
| $k$ | 库仑常量 | 波数 | 出现 $2\pi/\lambda$ 时是波数 |

## 18. 最容易读错的术语

> 英文课听不懂、考试听写拼错，多半就栽在这些词上。IPA 采用英式/通用注音，重音符号 ˈ 后面的音节重读。

| 术语 | 注音 | 易错点 |
|---|---|---|
| Coulomb | /ˈkuːlɒm/ | 重音在**第一**音节，“库仑”不是 /kuːˈlʌmb/ |
| Ampère | /ˈæmpɪər/ | 词尾 -ère 读 /ɪər/，不读 /eə/ |
| Biot–Savart | /ˌbiːoʊ səˈvɑːr/ | 法语来源，词尾 t 不发音 |
| Faraday | /ˈfærədeɪ/ | 第二个 a 弱读，别读成 /færəˈdeɪ/ |
| Gauss | /ɡaʊs/ | 与 house 押韵，不读 /ɡɔːs/ |
| Lenz | /lɛnts/ | 词尾是 /ts/，不是 /z/ |
| Maxwell | /ˈmækswəl/ | 中间 w 轻读 |
| Ohm | /oʊm/ | h 不发音 |
| Poynting | /ˈpɔɪntɪŋ/ | 与 pointing 同音 |
| Tesla | /ˈtɛslə/ | 重音在第一音节 |
| Kirchhoff | /ˈkɜːrkhɔːf/ | ch 读 /k/，不是 /tʃ/ |
| Meissner | /ˈmaɪsnər/ | 德语来源，ei 读 /aɪ/ |
| hysteresis | /ˌhɪstəˈriːsɪs/ | 重音在 riː |
| dielectric | /ˌdaɪɪˈlektrɪk/ | die- 读 /daɪɪ/ 两个音节 |
| susceptibility | /səˌseptəˈbɪləti/ | 重音在 bi |
| equipotential | /ˌiːkwɪpəˈtenʃəl/ | “equi + potential”，重音在 ten |
| solenoid | /ˈsoʊlənɔɪd/ | 重音在第一音节 |
| toroid | /ˈtɔːrɔɪd/ | 与“环”同源，别读成 /təˈrɔɪd/ |
| cyclotron | /ˈsaɪklətrɒn/ | cy- 读 /saɪ/ |
| betatron | /ˈbeɪtətrɒn/ | be- 读 /beɪ/ |
| remanence | /ˈremənəns/ | 与 remnant 同源 |
| coercive | /koʊˈɜːsɪv/ | 重音在 ɜː |
| piezoelectric | /piˌeɪzoʊɪˈlektrɪk/ | 四个音节连读，重音在 lek |
| permittivity | /ˌpɜːmɪˈtɪvəti/ | 与 permission 不同源 |
| capacitance | /kəˈpæsɪtəns/ | 重音在 pa |
| inductance | /ɪnˈdʌktəns/ | 重音在 duk |
| Van de Graaff | /væn də ˈɡrɑːf/ | 词尾 ff 读 /f/ |
| Bohr magneton | /bɔːr ˈmæɡnətɒn/ | Bohr 读 /bɔːr/，不读 /bəʊər/ |

## 19. 英中反查索引（A–Z）

> 读英文材料时按首字母查这一节，再回到第 1–14 节看定义、符号与易错点。

共收录 **332** 条（同义词、单复数已合并）。按首字母排列，格式为 `英文 中文`。

- **A**　Absolute permittivity 绝对介电常量；Action at a distance 超距作用；Ammeter 电流表；Ampere's law 安培环路定理；Ampere's law for H 磁介质中的安培环路定理；Ampere–Maxwell law 安培–麦克斯韦定律；Amperian loop 安培环（安培回路）；Angular frequency 角频率；Area vector 面法线（面积矢量）；Assembly method 组装法；Assumed current direction 假设的电流方向
- **B**　Back emf 自感电动势（反电动势）；Betatron 电子感应加速器；Biot–Savart law 毕奥–萨伐尔定律；Bohr magneton 玻尔磁子；Bound charge 束缚电荷；Boundary condition 边界条件；Branch 支路；Breakdown 击穿
- **C**　Capacitance 电容；Capacitor 电容器；Capacitor current 电容电流；Cavity 空腔；Charge carrier 载流子；Charge quantization 电荷量子化；Charge redistribution 电荷重新分布；Charge sharing between spheres 两球间的电荷分配；Charging 充电；Circuit 电路；Circular arc 圆弧电流；Circular motion 圆周运动；Circulation 环流；Coaxial cable 同轴电缆；Coaxial cylindrical shell 同轴圆柱壳；Coercive field 矫顽场；Conducting slab / surface 导体板／导体表面；Conductivity 电导率；Conductor 导体；Connected by a thin wire 用细导线连接；Conservation of charge 电荷守恒定律；Conservative field 保守场；Continuous charge distribution 连续电荷分布；Conventional current 约定电流方向；Cooper pair 库珀对；Corona discharge 尖端放电（电晕放电）；Coulomb constant 库仑常量；Coulomb's law 库仑定律；Coupling coefficient 耦合系数；Critical temperature 临界温度；Cross-sectional area 横截面积；Crossed fields 交叉电磁场；Curie law 居里定律；Curie temperature 居里温度；Curl 旋度；Current density 电流密度；Current element 电流元；Current loop 载流回路；Current-carrying wire in a field 载流导线在磁场中；Cyclotron frequency 回旋频率；Cylindrical capacitor 圆柱形电容器；Cylindrical symmetry 柱对称
- **D**　Damped oscillation 阻尼振荡；Definition of the ampere 安培（旧）定义；Depolarizing field 退极化场；Diamagnetism 抗磁性；Dielectric 电介质；Dielectric constant 介电常数（相对）；Dielectric slab 介质板；Dielectric strength 介电强度；Differential form 微分形式；Dipole field 偶极子场；Dipole moment （电）偶极矩；Dipole potential 偶极子电势；Discharging 放电；Disk on axis 圆盘轴线场；Displacement current 位移电流；Displacement current density 位移电流密度；Displacement polarization 位移极化；Divergence 散度；Divergence theorem 散度定理（高斯–奥斯特洛格拉茨基定理）；Domain wall 畴壁；Drift speed 漂移速度；Drude model 德鲁德模型
- **E**　Eddy current 涡流；Electric charge 电荷；Electric current 电流；Electric dipole 电偶极子；Electric displacement 电位移（矢量）；Electric field 电场强度（常简称“场强”）；Electric field line 电场线；Electric flux 电通量；Electric hysteresis loop 电滞回线；Electric potential 电势；Electric potential energy 电势能；Electric susceptibility 电极化率；Electric wind 电风；Electromagnetic induction 电磁感应；Electromagnetic wave 电磁波；Electron volt 电子伏；Electrostatic energy 静电（势）能；Electrostatic equilibrium 静电平衡；Electrostatic induction 静电感应；Electrostatic shielding 静电屏蔽；Elementary charge 元电荷；Emf (electromotive force) 电动势；Enclosed charge 包围电荷（净电荷）；Enclosed current 包围电流；Energy conversion 能量转换；Energy density 能量密度；Energy method 能量法；Energy supplied by battery 电源提供的能量；Energy transport 能量输运；Equipotential body 等势体；Equipotential surface 等势面；Equivalent capacitance 等效电容；Equivalent inductance 等效电感；Equivalent resistance 等效电阻
- **F**　Faraday's law 法拉第定律；Ferroelectric 铁电体；Ferromagnetism 铁磁性；Field 场；Field just outside a conductor 导体表面外邻近场；Field theory 场论；Flux 通量；Flux linkage 磁通链；Flux of a vector field 矢量场的通量；Flux through one face 某个面分到的通量；Force between parallel currents 平行电流间的作用力；Forced oscillation 受迫振荡；Free charge 自由电荷；Free electron 自由电子；Free space (vacuum) 自由空间（真空）；Fringing field 边缘场（边缘效应）；Fuse 保险丝
- **G**　Gauss 高斯（CGS 单位）；Gauss' law 高斯定理；Gauss' law for dielectrics 介质中的高斯定理；Gauss' law for electricity 电场高斯定理；Gauss' law for magnetism 磁高斯定理；Gaussian surface 高斯面；Gradient 梯度；Grounded 接地
- **H**　Hall coefficient 霍尔系数；Hall effect 霍尔效应；Hall voltage 霍尔电压；Hard magnetic material 硬磁材料（永磁）；Helical path 螺旋线路径；Helmholtz coil 亥姆霍兹线圈；Henry 亨利；Hollow conductor 空心导体；Hollow conductor with a hole 带圆柱孔的导体；Hysteresis 磁滞；Hysteresis loop 磁滞回线
- **I**　Ideal battery 理想电池；In parallel 并联；In series 串联；Induced charge 感应电荷；Induced electric field 感生电场（涡旋电场）；Induced emf 感应电动势；Inductance 电感；Inductor 电感器（电感元件）；Infinite line of charge 无限长带电直线；Infinite sheet of charge 无限大带电面；Integral form 积分形式；Intensity 强度（波强）；Internal resistance 内阻；Irrotational 无旋的；Isolated conductor 孤立导体
- **J**　Joule heating 焦耳热；Jump of E across a sheet 跨过带电面 E 的跳变；Junction rule 节点定律
- **K**　Kirchhoff's rules 基尔霍夫定律
- **L**　LC oscillation LC 自由振荡；Lenz's law 楞次定律；Lightning rod 避雷针；Line integral 线积分；Linear charge density 线电荷密度；Local form of Ohm's law 欧姆定律微分形式（局域形式）；Loop at its center 圆环中心场；Loop rule 回路定律；Lorentz force 洛伦兹力；Lorentz invariant 洛伦兹不变量；LR circuit LR 电路
- **M**　Magnetic confinement 磁约束；Magnetic dipole 磁偶极子；Magnetic dipole moment 磁偶极矩；Magnetic domains 磁畴；Magnetic energy 磁场能量；Magnetic energy density 磁场能量密度；Magnetic field 磁（感应）场、磁感应强度；Magnetic field of a moving charge 运动电荷的磁场；Magnetic field strength 磁场强度；Magnetic flux 磁通量；Magnetic force 磁力；Magnetic mirror 磁镜；Magnetic monopole 磁单极子；Magnetic potential energy 磁偶极子势能；Magnetic susceptibility 磁化率；Magnetization 磁化强度；Magnetization current 磁化电流（束缚电流）；Maximum power transfer 最大功率传输；Maxwell's equations 麦克斯韦方程组；Meissner effect 迈斯纳效应；Momentum of EM wave 电磁波的动量；Motional emf 动生电动势；Multipole expansion 多极矩展开；Mutual inductance 互感（系数）
- **N**　Nabla operator 那勃拉算子（nabla 算子）；Net flux 净通量；Net force 合力；Node 节点；Nonconducting (insulating) 不导电的（绝缘的）；Nonconservative field 非保守场；Nonpolar molecule 非极性分子；Normal component 法向分量；Number density 数密度
- **O**　Ohm's law 欧姆定律；Ohmic material 欧姆材料；Open circuit 开路；Orbital magnetic moment 轨道磁矩；Orientation polarization 取向极化；Oscillating dipole 振荡电偶极子
- **P**　Parallel-plate capacitor 平行板电容器；Paramagnetism 顺磁性；Path independence 路径无关性；Period 周期；Permeability 磁导率；Piezoelectric 压电的；Pillbox 高斯药丸盒（圆柱形高斯面）；Pitch 螺距；Planar symmetry 平面对称；Plane wave 平面波；Plate 极板；Plate area 极板面积；Plate separation 板间距；Point charge 点电荷；Polar molecule 极性分子；Polarization 极化（强度）／偏振；Positive / negative charge 正电荷 / 负电荷；Potential difference 电势差；Potential drop 电势降落；Potential gradient 电势梯度；Potential of a continuous distribution 连续分布的电势；Power 功率；Power dissipation 功率耗散；Poynting vector 坡印廷矢量；Principle of superposition 叠加原理；Properties in equilibrium 静电平衡四大特征
- **Q**　Quadrupole 电四极子
- **R**　Radiation 辐射；Radiation pressure 辐射压；Radiation region 辐射区（远场）；Rate of change of flux 磁通量变化率；Rate of energy transfer 能量转移速率；RC circuit RC 电路；Real battery 真实电池；Reference point (zero of potential) 参考点（零电势点）；Relative permeability 相对磁导率；Relative permittivity 相对介电常数；Relativity of fields 场的相对性；Remanence 剩磁；Remanent polarization 剩余极化；Resistance 电阻；Resistance per unit length 单位长度电阻；Resistivity 电阻率；Resonance 谐振（共振）；Right-hand rule 右手定则；Ring on axis 圆环轴线场；RLC circuit RLC 电路；Rotating loop 转动线圈
- **S**　Saturation 饱和（磁化）；Scalar field 标量场；Self-energy 自能；Self-inductance 自感（系数）；Sharp point 尖端；Shell theorem 球壳定理；Short circuit 短路；Sign convention 符号约定；Sign of enclosed current 包围电流的正负；Skin effect 趋肤效应；Slab (nonconducting) 厚板（绝缘）；Sliding rod on rails 导轨上的滑动杆；Soft magnetic material 软磁材料；Solenoid 螺线管；Solid angle 立体角；Source / sink 源 / 汇；Speed of light 光速；Spherical capacitor 球形电容器；Spherical symmetry 球对称；Spherically symmetric distribution 球对称分布；Spin magnetic moment 自旋磁矩；Steady current 稳恒电流；Stokes' theorem 斯托克斯定理；Stored energy 储存的能量；Straight wire 长直导线；Superconductor 超导体；Superposition 叠加原理；Superposition of fields 场的叠加；Surface charge 表面电荷；Surface charge density 面电荷密度；Surface current density 面电流密度；Surface integral 面积分；Symmetry 对称性；Symmetry argument 对称性论证
- **T**　Tangential component 切向分量；Terminal speed 终端速度（收尾速度）；Terminal voltage 端电压；Tesla 特斯拉；Test charge 试探电荷；Thomson's e/m experiment 汤姆孙荷质比实验；Time constant 时间常数；Toroid 螺绕环（环形螺线管）；Torque on a current loop 载流线圈所受磁力矩；Torsion balance 扭秤；Transverse wave 横波；Turns per unit length 单位长度匝数
- **U**　Uniformly charged 均匀带电；Unit vector 单位矢量
- **V**　Vacuum permittivity 真空介电常量（真空电容率）；Van de Graaff generator 范德格拉夫起电机；Vector field 矢量场；Velocity selector 速度选择器；Volt 伏特；Voltage 电压；Voltmeter 电压表；Volume charge density 体电荷密度；Volume integral 体积分
- **W**　Wave equation 波动方程；Wave number 波数；Wavelength 波长；Work done by an electrostatic force 静电力做的功
- **Z**　Zero-potential surface 零电势面

---

## 收尾：这张表是怎么核对出来的

1. **英文形式有出处。** 全部候选词都用脚本在三套语料里检索过：教材扫描文本（`tmp/question-extraction/book.txt`）、14 讲课件英文原件（`lesson/_build/txt/`）、83 道作业题的英文原句。262 个候选词里 222 个能找到逐字匹配；另外 40 个的差异主要来自三类情况：① 复合词在材料中被拆行或改写成短语；② 拼写变体（课件把楞次定律写作 *Lentz' Law*，教材写作 *Lenz's law*）；③ 英文夹注只出现在中文笔记里（*electric susceptibility*、*remanence*、*coercive field*、*Drude model*、*pillbox*）。
2. **少数词按通用写法给出。** *magnetic susceptibility*、*Meissner effect* 这类术语在教材 OCR 文本与 14 讲课件里检索不到英文原文，按物理界通用写法补，并在条目说明里点明其“拓展／笔记层级”的身份。
3. **约 60 条是“情形描述型条目”。** 例如 *disk on axis*（圆盘轴线上的场）、*sliding rod on rails*（导轨上的滑动杆）、*sign of enclosed current*（包围电流的正负）。它们不是教材的固定词条，而是从材料里“均匀带电圆盘轴线上的场”这类几何描述归纳出来的；自己写英文时按具体几何改成完整短语即可。
4. **符号与单位**沿用 [公式总表与求导速查.md](formulas.md) 的约定，两表可以并排用；定义细节与推导过程见 note/note.md（见本地原资料）。
5. **词频数据**（§15）是对 83 道作业题“原文关键句”做的机械统计，可复现；统计前已剔除公式里的 LaTeX 记号，所以 `\times` 不会被算成 *time*。

**配套材料**

- 笔记全文（中文，含推导与例题）：note/note.md（见本地原资料）
- 169 道练习题解答（中英对照题干）：questions/README.md（见本地原资料）
- 公式总表与求导速查：[公式总表与求导速查.md](formulas.md)
