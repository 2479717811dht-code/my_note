---
title: "Chapter 4 Part 2 | 流水线：数据通路、控制与冒险"
outline: [2, 3]
---

# Chapter 4 Part 2 | 流水线：数据通路、控制与冒险

> 整理自本地课程资料，原稿更新于 2026-11-10。文中的测试结果、实验读数均沿用原稿。


> 依据 `lesson/Orga_Ch4_Risc-v_Part2_v1.1.pdf`（114 页，赵莎老师，4.5–4.14）。页码均为原始课件物理页码。编号 C5-xx 与第 1–4 章 Part 1 的 C1/C2/C3/C4 卡片配套使用；题目给定优先于本手册默认值。

## C5-01 | 为什么流水线：单周期的时间账与五级划分

Tags: #C5 #pipeline #single-cycle #five-stage #IF #ID #EX #MEM #WB #为什么流水线 #五级

来源：C4P2 p2-6、p9。

**单周期的病根**：一条指令必须在一个周期内走完最长的组合路径（ld），于是时钟周期被最慢指令锁死。课件给的级延迟是“寄存器读/写 100ps，其余每级 200ps”，单周期总时间：

| 指令 | IF | ID(读寄存器) | EX(ALU) | MEM | WB | 合计 |
|---|---|---|---|---|---|---|
| ld | 200 | 100 | 200 | 200 | 100 | **800ps** |
| sd | 200 | 100 | 200 | 200 | — | 700ps |
| R 型 | 200 | 100 | 200 | — | 100 | 600ps |
| beq | 200 | 100 | 200 | — | — | 500ps |

关键路径 = ld：`IMem → RegFile → ALU → DMem → RegFile`。时钟周期取 800ps，于是 add 浪费 200ps、beq 浪费 300ps；而且同一时刻只有一个部件在工作。课件 p5 的两句话：`Longest delay determines clock period`；`Violates design principle: making the common case fast`。

**流水线做法**：把一条指令的执行切成五个阶段，每个阶段一个周期；不同指令在同一时刻处于不同阶段，部件并行工作。

| 阶段 | 名称 | 做什么 | 主要部件 |
|---|---|---|---|
| 1 | IF | 取指，PC+4 | Instruction memory、Adder |
| 2 | ID | 译码、读寄存器、生成立即数 | Register file、ImmGen、Control |
| 3 | EX | ALU 运算 / 算地址 / 比较 | ALU、ALU control |
| 4 | MEM | 读或写数据存储器 | Data memory |
| 5 | WB | 写回寄存器 | Register file |

**收益与代价**：吞吐率提高（单位时间完成的指令数），单条指令的**延迟不变甚至略增**（要过流水线寄存器）。理想情况 `CPI=1`，时钟周期取最长一级 200ps；相对单周期 800ps 的极限加速是 4 倍（若五级完全平衡为 160ps，才是 5 倍）。

**一句话**：`Pipelining improves throughput, not latency.`

## C5-02 | 流水线性能模型：加速比、填充开销、洗衣店类比

Tags: #C5 #speedup #throughput #latency #CPI #fill #drain #洗衣店 #加速比 #吞吐

来源：C4P2 p7、p9-12。

**洗衣店类比**（p7）：一批衣服分 wash/dry/fold 三步，每步 30 min。4 批衣服串行 4×90=360 min；流水 90+3×30=180 min，加速 2；若源源不断，`(2n)/(0.5n+1.5) ≈ 4`，等于阶段数。要点：流水线只有在“连续不断有任务”时才接近阶段数倍加速。

**通用公式**（k 级、每级一个周期 Tc、n 条指令，理想无冒险）：

$$
\begin{aligned}
T_{\text{pipe}} &= (k+n-1)\,T_c\\
T_{\text{seq}}  &= n\,k\,T_c\\
S &= \frac{nk}{k+n-1}\\
\mathrm{TP} &= \frac{n}{T_{\text{pipe}}} \approx \frac{1}{T_c}\quad(n\ \text{很大时})
\end{aligned}
$$

- n 很大时 `S → k`；n 很小时填充（fill）占主导：n=1 时 S=1。
- k=5、n=4：S=20/8=2.5；n=1000：S=5000/1004≈4.98。
- 若各级不等长，Tc 取**最慢一级**，加速比小于 k。课件数字：单周期 800ps、流水 200ps，n 很大时约 4 倍。

**CPI 与 IPC**：理想 `CPI=1`、`IPC=1`；有停顿 `CPI = 1 + 每指令平均停顿周期`；`IPC = 1/CPI`。多发射时 CPI<1，改用 IPC。

**易错**：①把“加速 5 倍”当成必然——只有五级完全平衡且无冒险才是 5；按课件 200ps 一级是 4。②把流水线说成降低单条指令延迟——延迟不变，吞吐提高。③忘记填充周期：n 小的时候不能用 nk/(n+k-1) 之外的近似。

## C5-03 | 五级流水线寄存器：名字、字段与位宽

Tags: #C5 #pipeline-register #IF/ID #ID/EX #EX/MEM #MEM/WB #位宽 #流水寄存器

来源：C4P2 p26-29、p42-44。

**为什么需要流水线寄存器**：每个周期结束时，要把“本周期算出的、下周还要用的”全部锁存下来，否则下一周期组合逻辑的输入就丢了。四个寄存器把五级隔开：

```text
IF → [IF/ID] → ID → [ID/EX] → EX → [EX/MEM] → MEM → [MEM/WB] → WB
```

**字段表**（RV64，控制信号位宽按本课程 2 位 MemtoReg 计）：

| 寄存器 | 数据字段 | 控制字段 | 说明 |
|---|---|---|---|
| IF/ID | PC+4(64)、Instruction(32) | — | 指令要一直带到 ID 译码；PC+4 供 jal 链接 |
| ID/EX | PC+4(64)、ReadData1(64)、ReadData2(64)、Imm(64)、rs1(5)、rs2(5)、rd(5) | RegWrite、MemtoReg(2)、MemRead、MemWrite、ALUSrc、ALUOp(2)、Branch、Jump | 读出的寄存器值、立即数、目标寄存器号都要带下去 |
| EX/MEM | ALUResult(64)、ReadData2(64)、rd(5)、PC+4(64) | RegWrite、MemtoReg(2)、MemRead、MemWrite、Branch、Jump | ReadData2 是 store 的写数据；Branch/Jump 在 MEM 才用 |
| MEM/WB | ALUResult(64)、ReadData(64)、PC+4(64)、rd(5) | RegWrite、MemtoReg(2) | 写回三选一：ALU / 存储器 / PC+4 |

**三个“为什么要带”**：①**rd 必须一路带到 WB**——WB 时 IF/ID 里早已是后来的指令，直接用 inst[11:7] 会写错寄存器（p34 的 `Wrong register number`，p35 修正）。②**ReadData2 要带到 MEM**——store 的数据在 MEM 才写入。③**PC+4 要带到 WB**——jal 的链接值。

**位宽例题**（假设控制位：RegWrite1、MemtoReg2、MemRead1、MemWrite1、ALUSrc1、ALUOp2、Branch1、Jump1=10 位）：ID/EX = 64×4 + 5×3 + 10 = **281 位**。题目若给 32 位机器，把 64 换成 32 重算。

## C5-04 | load 的五周期逐段执行与“写错寄存器”修正

Tags: #C5 #load #ld #datapath #trace #WB #写回 #逐周期

来源：C4P2 p30-35。

以 `ld x6, 16(x10)` 为例，逐周期看数据在哪：

| 周期 | 阶段 | 做什么 | 关键值/去向 |
|---|---|---|---|
| 1 | IF | 从 IMem 取指令，PC+4 | 指令进 IF/ID |
| 2 | ID | 译码，读 x10 得基址，ImmGen 得 16，读 x6 的旧值（无用） | 基址、16、rd=6 进 ID/EX |
| 3 | EX | ALU 算地址 | 地址 = x10+16 进 EX/MEM |
| 4 | MEM | 用地址读 DMem | 读出数据进 MEM/WB；地址也进 MEM/WB |
| 5 | WB | 把 DMem 数据写回 rd | 写 x6 |

**课件特意展示的 bug（p34）**：如果 WB 阶段用 IF/ID 里的 `inst[11:7]` 当写地址，此时 IF/ID 装的是**后面第 4 条指令**，会写错寄存器。修正（p35）：把 rd 从 ID/EX → EX/MEM → MEM/WB 一路带下来，WB 用 `MEM/WB.rd`。同样，rs1/rs2 也要在 ID/EX 中保留，供转发比较。

**看图要点**：①EX 阶段 ALU 的 B 口来自 ImmGen（ALUSrc=1）；②MEM 阶段地址来自 EX/MEM 的 ALU 结果；③WB 阶段 MemtoReg 选 DMem 输出；④整条 ld 仍然占 5 个周期，只是与其他指令重叠。

**易错**：把“WB 写 x6”画在 MEM 周期；或者以为 load 的写回值来自 ALU。

## C5-05 | store 的五周期：没有 WB，数据从 ID 一路带到 MEM

Tags: #C5 #store #sd #MemWrite #WB #store-data

来源：C4P2 p36-38。

`sd x7, 8(x10)` 的五级：

| 周期 | 阶段 | 做什么 |
|---|---|---|
| 1 | IF | 取指 |
| 2 | ID | 读 x10（基址）和 x7（写数据）；Imm=8 |
| 3 | EX | ALU 算地址 x10+8 |
| 4 | MEM | 把 ReadData2（x7）写入该地址，MemWrite=1 |
| 5 | WB | **什么也不做**（RegWrite=0，控制信号全 0 即可） |

**为什么 store 的数据不走 ALU**：要写存储器的值就是 rs2 的读出值，从 ID/EX 的 ReadData2 直接送到 DMem 的 Write data；ALU 只负责算地址。EX/MEM 必须把 ReadData2 继续带到 MEM。

**转发对 store 的意义**：若 store 的数据刚由前一条 ALU 指令算出，可把 ALU 结果转发到 store 的写数据端（在 MEM 用）；若前一条是 load，则仍需 1 拍停顿（数据在 load 的 MEM 末尾才到）。

**易错**：给 store 画 WB 阶段并写寄存器；或把 MemtoReg 当成 store 的有效信号（RegWrite=0，MemtoReg 是 X）。

## C5-06 | 时空图画法：多周期图、单周期快照、资源占用

Tags: #C5 #pipeline-diagram #timing-diagram #multi-cycle #single-cycle #时空图 #画图

来源：C4P2 p39-41。

考试常要求“画流水线时空图/多周期图”。两种画法：

**多周期图（multi-clock-cycle diagram，p39-40）**：横轴周期，纵轴指令，每行用五个格子标 IF/ID/EX/MEM/WB。相邻指令依次右移一格。判断冲突看同一列是否出现两个需要同一部件的格子。

| 指令 | CC1 | CC2 | CC3 | CC4 | CC5 | CC6 | CC7 |
|---|---|---|---|---|---|---|---|
| i | IF | ID | EX | MEM | WB | | |
| i+1 | | IF | ID | EX | MEM | WB | |
| i+2 | | | IF | ID | EX | MEM | WB |

**单周期快照（single-clock-cycle diagram，p41）**：画某一周期内五级各放了哪条指令、哪些部件被点亮。课件的 ld/sd 分阶段图就是快照。

**画图规则**：①一条指令严格占连续 5 格；②同一指令不能同时占两个阶段；③遇到 stall，把该指令及其后的阶段整体右移，或在图中插入 bubble；④flush 时把错误路径指令的格子画成“气泡/作废”；⑤标出分支在哪个阶段解析，因为它决定要 flush 几格。

**数周期通用式**：无冒险 n 条指令 = `n+4` 个周期；有 s 个停顿周期 = `n+4+s`；有分支误预测 b 次、每次惩罚 p = `n+4+s+b·p`。

## C5-07 | 流水线控制：控制信号跟着指令走

Tags: #C5 #control #pipeline-control #ID/EX #EX/MEM #MEM/WB #PCSrc #Branch

来源：C4P2 p42-44。

**核心思想**：控制信号在 ID 阶段由主控制器一次产生，然后**与本条指令一起**经过 ID/EX、EX/MEM、MEM/WB 逐级传递；每一级只用本级的控制位。这样不同指令在同一周期可以有不同的控制值（单周期做不到）。

| 控制信号 | 产生 | 使用阶段 | 传递路径 |
|---|---|---|---|
| RegWrite | ID | WB | ID/EX→EX/MEM→MEM/WB |
| MemtoReg(2) | ID | WB | 同上 |
| MemRead | ID | MEM | ID/EX→EX/MEM |
| MemWrite | ID | MEM | ID/EX→EX/MEM |
| ALUSrc | ID | EX | ID/EX |
| ALUOp(2) | ID | EX（ALU control 再用 funct） | ID/EX |
| Branch | ID | MEM（与 Zero 相与） | ID/EX→EX/MEM |
| Jump | ID | ID/EX→EX/MEM（PC 选择） | 同 Branch |
| PCSrc | MEM | 本周期 | `Branch AND Zero` |

**逐指令控制表**（与 C4-08 的单周期表一致，只是“何时生效”不同）：

| 指令 | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | Jump | ALUOp |
|---|---|---|---|---|---|---|---|---|
| R | 0 | 00 | 1 | 0 | 0 | 0 | 0 | 10 |
| I-ALU | 1 | 00 | 1 | 0 | 0 | 0 | 0 | 11 |
| ld | 1 | 01 | 1 | 1 | 0 | 0 | 0 | 00 |
| sd | 1 | X | 0 | 0 | 1 | 0 | 0 | 00 |
| beq | 0 | X | 0 | 0 | 0 | 1 | 0 | 01 |
| jal | X | 10 | 1 | 0 | 0 | 0 | 1 | X |

**基本流水线中分支在 MEM 解析**（p60）：EX 算 Zero，Zero 随 EX/MEM 到 MEM，与 EX/MEM 里的 Branch 相与得 PCSrc，选择 PC。若把比较器和目标加法器提前到 ID（p61-63），分支在 ID 解析，惩罚从 3 拍降到 1 拍。

**易错**：把 Branch 信号直接接到 PCSrc（少了 Zero）；把控制信号只放在 ID 级而没有随流水寄存器传递；忘记 jal 的 Jump 也要传到 MEM。

## C5-08 | 结构冒险：单存储器冲突与“分离 I/D”

Tags: #C5 #structural-hazard #memory #I-cache #D-cache #结构冒险 #资源冲突

来源：C4P2 p14-15。

**定义**：多条指令在同一周期争用同一硬件资源，导致本周期无法发射。

**五级流水线的经典冲突**：只有**一个存储器**时，第 4 级的 load/store 要访问数据存储器，而第 1 级的取指也要访问指令存储器——同一周期冲突，取指必须停，形成气泡。

**解决**：①分离的指令存储器与数据存储器（或分离 I-cache / D-cache）；②统一 cache 但加双端口/多体；③让 IF 在冲突时停一拍（性能差，考试常问“为什么实际 CPU 不这样做”）。

**寄存器堆为什么不是结构冒险**：寄存器堆设计成“两个读口 + 一个写口”，ID 同时读 rs1/rs2，WB 同时写 rd；同一周期读旧值、写新值由内部时序保证（写在前半周期、读在后半周期，或读旧值），所以五级流水线不需要为寄存器堆加结构冒险检测。

**其他潜在冲突**：多条指令同时要 ALU（多发射时才出现）；同时要写寄存器堆（多发射 WB 端口不够）。单发射五级流水线在“分离存储器 + 双读单写寄存器堆”下无结构冒险。

**英文答法**：`A structural hazard occurs when two instructions need the same resource in the same cycle. With a single memory, the load in MEM and the fetch in IF collide, so we use separate instruction and data memories.`

## C5-09 | 数据冒险：RAW、WAR、WAW 与五级读写时序

Tags: #C5 #data-hazard #RAW #WAR #WAW #dependence #数据冒险 #相关

来源：C4P2 p16、p45-46。

**定义**：后一条指令要用前一条指令还没写回的结果。三种名依赖：

| 类型 | 形式 | 五级单发射是否真冒险 | 说明 |
|---|---|---|---|
| RAW（真依赖） | i 写 R，j 读 R（j 在后） | **是** | 需要转发或停顿 |
| WAR（反依赖） | i 读 R，j 写 R | 否（按序读写） | 乱序/多发射时改名解决 |
| WAW（输出依赖） | i 写 R，j 写 R | 否（按序写回） | 乱序时需要 ROB/改名 |

**五级时序**（每条指令的 ID 读寄存器在周期初，WB 写在周期末）：

| 指令 | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| i（生产者） | 1 | 2 | 3 | 4 | 5 |
| i+1（消费者） | 2 | 3 | 4 | 5 | 6 |

- i 的 ALU 结果在 **EX 末（周期 3 末）** 就有；i+1 的 EX 在周期 4，所以可直接转发，**0 停顿**。
- i 是 load 时，数据在 **MEM 末（周期 4 末）** 才有；i+1 的 EX 在周期 4 开始，来不及，**必须停 1 拍**。
- 隔 2 条以上（i+2 的 EX 在周期 5）时，load 数据已可从 MEM/WB 转发，**0 停顿**。

**典型序列**（p45）：`sub x2,x1,x3; and x12,x2,x5; or x13,x6,x2; add x14,x2,x2; sd x15,100(x2)`。其中 and、or、add、sd 都要 x2；前三个可转发，sd 的数据在 MEM 用也可转发；若把 load 插在 sub 位置就要停。

**易错**：把“寄存器堆同一周期可读可写”误当成“消费者能读到刚写的值”——实际读口读到的是旧值，必须靠转发/停顿。

## C5-10 | 转发（bypassing）：两条路径与“不能倒流时间”

Tags: #C5 #forwarding #bypassing #EX/MEM #MEM/WB #ALU #转发

来源：C4P2 p17-18、p46、p49、p54。

**原理**：结果一算出来就送到需要它的地方，不等 WB 写回。数据通路要加两条额外通路和一个三选一 MUX（每个 ALU 输入各一个）：

```text
EX/MEM.ALUResult ──► (10) ─┐
MEM/WB.结果       ──► (01) ─┼─► MUX ─► ALU 的 A 或 B
ID/EX 原值        ──► (00) ─┘
```

- **EX/MEM → EX**：前一条指令的 ALU 结果，正好赶上下一条的 EX。优先级最高（最近的结果）。
- **MEM/WB → EX**：前前一条指令的结果（ALU 或 load 数据），隔一条时用。

**能转发什么**：ALU 结果、load 从存储器读出的数据（MEM/WB 里）、jal 的 PC+4。**不能转发什么**：load 在 EX 阶段还没有的数据（`Can't forward backward in time`）；存储器里的值还没读出来时。

**为什么 store 也能受益**：store 的写数据在 MEM 用，前一条 ALU 的结果到 MEM 时早已可用；但 load→store 紧邻仍需 1 拍。

**转发不能解决的情况**：load-use（p18）；分支条件依赖 load（要等 load 的 MEM）；浮点长延迟（本课程不涉及）。

**英文**：`Forwarding supplies the result from a pipeline register directly to the ALU input, instead of waiting for the register-file write.`

## C5-11 | 转发检测：ForwardA/ForwardB 的完整条件

Tags: #C5 #forwarding-condition #ForwardA #ForwardB #hazard-detection #转发条件 #比较器

来源：C4P2 p47-50。

**要比较的编号**：EX 阶段的两个源寄存器号来自 `ID/EX.rs1`、`ID/EX.rs2`；可能的生产者是 `EX/MEM.rd`（上一条）和 `MEM/WB.rd`（上上条）。

**EX 冒险（最近的结果，优先级 10）**：

```text
if (EX/MEM.RegWrite and EX/MEM.rd ≠ 0 and EX/MEM.rd = ID/EX.rs1) ForwardA = 10
if (EX/MEM.RegWrite and EX/MEM.rd ≠ 0 and EX/MEM.rd = ID/EX.rs2) ForwardB = 10
```

**MEM 冒险（较早的结果，优先级 01）**：

```text
if (MEM/WB.RegWrite and MEM/WB.rd ≠ 0 and MEM/WB.rd = ID/EX.rs1) ForwardA = 01
if (MEM/WB.RegWrite and MEM/WB.rd ≠ 0 and MEM/WB.rd = ID/EX.rs2) ForwardB = 01
```

**三个必要条件缺一不可**：①生产者确实写寄存器（RegWrite=1）；②目标不是 x0（x0 永远为 0，不能把别的值转发进来）；③编号相等。

**编码表（p50）**：

| ForwardA/B | 来源 | 含义 |
|---|---|---|
| 00 | ID/EX | 用寄存器堆读出的原值 |
| 10 | EX/MEM | 用上一条的 ALU 结果 |
| 01 | MEM/WB | 用上上条的结果（ALU 或 load 数据） |

**易错**：只比较编号不检查 RegWrite，会把 sd/beq（不写寄存器）误当成生产者；忘记 rd≠0；把 10 和 01 记反（10 更近）。

## C5-12 | 双重冒险与优先级：三条 add 的经典例子

Tags: #C5 #double-hazard #priority #MEM/WB #EX/MEM #双重冒险 #优先级

来源：C4P2 p52-54。

**序列**：`add x1,x1,x2; add x1,x1,x3; add x1,x1,x4`。第三条 add 在 EX 时，第一条的结果在 MEM/WB，第二条的结果在 EX/MEM，两个都匹配 x1——**必须选最近的第二条**。

**修正后的 MEM 条件**（加上“EX 冒险不成立”的排除项）：

```text
if (MEM/WB.RegWrite and MEM/WB.rd ≠ 0
    and not (EX/MEM.RegWrite and EX/MEM.rd ≠ 0 and EX/MEM.rd = ID/EX.rs1)
    and MEM/WB.rd = ID/EX.rs1) ForwardA = 01
```

对 rs2 同理。等价说法：**先判 EX/MEM，命中就用 10；否则再判 MEM/WB，命中用 01；都不中 00**。这就是一个优先级选择器。

**为什么不能用“两个都转发再相加”**：ALU 的每个输入只有一个 MUX，只能选一个来源；选错就用了旧值。

**转发单元的输出**：`ForwardA/ForwardB` 两个 2 位信号控制两个三选一 MUX；它们只影响 EX 阶段，不影响 MEM/WB 的写回。

**英文**：`When both the EX/MEM and MEM/WB stages match, the younger result in EX/MEM must win, because it is the most recent value of the register.`

## C5-13 | load-use 冒险：为什么必须停一拍

Tags: #C5 #load-use #stall #bubble #hazard-detection #load-use冒险 #停顿

来源：C4P2 p18、p55-58。

**时序账**：`ld x1,0(x2); add x3,x1,x4`。

| 周期 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| ld | IF | ID | EX | MEM | WB | |
| add（不停） | | IF | ID | EX | MEM | WB |

add 的 EX 在周期 4 开始，而 ld 的数据要到周期 4 末（MEM 读完）才可用——转发也无米下锅。**必须让 add 的 EX 推迟到周期 5**，即停 1 拍。

**检测条件（在 ID 阶段判）**：

```text
if (ID/EX.MemRead and
    ((ID/EX.rd = IF/ID.rs1) or (ID/EX.rd = IF/ID.rs2)))
    stall one cycle and insert a bubble
```

注意比较的是 **ID/EX**（正在 EX 的 load）与 **IF/ID**（正在 ID 的消费者）的寄存器号；不是 EX/MEM。

**停顿后的时序**：

| 周期 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|
| ld | EX | MEM | WB | |
| add | ID（重复） | **stall** | EX | MEM |

停 1 拍后，load 的数据在 MEM/WB，可转发给 add 的 EX（Forward=01）。

**性能**：每条 load-use 冒险 +1 周期；若程序中 load 后有 x% 紧邻使用，CPI ≈ 1 + 0.0x。

**易错**：以为“有转发就永远不用停”；把检测条件写成 EX/MEM.MemRead（应该是 ID/EX）；忘记 x0 不会产生 load-use（rd=0 时不必停，但按简单实现停了也不会错，只是浪费）。

## C5-14 | 停顿的实现：清控制、冻结 PC 与 IF/ID

Tags: #C5 #stall-implementation #bubble #freeze #control-zero #停顿实现 #气泡

来源：C4P2 p56-58。

检测到 load-use 后，一个周期内要同时做三件事：

1. **把 ID/EX 的控制信号全部清 0**：EX、MEM、WB 三段都变成 nop（不写寄存器、不写存储器、不跳转），这个“空指令”就是 bubble。
2. **保持 PC 不变**：下周期重新取同一条消费者指令（它还没真正执行）。
3. **保持 IF/ID 不变**：消费者指令仍在 ID，重新译码；它后面那条也重新取。

**为什么不能只清 ID/EX**：PC 若继续 +4，消费者会被跳过，取到再后面一条，程序就错了。**为什么不能只冻结 PC**：ID/EX 里的 load 控制会继续往下走，但消费者会在下一周期用旧值执行，结果错。

**气泡的可见效果**：时空图上多一个空列；`CPI` 增加 1/指令数；`n` 条指令的周期数 = n+4+stalls。

**Verilog 骨架**：

```verilog
assign lw_stall = ID_EX_MemRead &&
                  ((ID_EX_rd == IF_ID_rs1) || (ID_EX_rd == IF_ID_rs2));
always @(posedge clk) begin
  if (lw_stall) begin
    ID_EX_control <= 0;          // 插入 bubble
    // PC 与 IF/ID 不更新
  end else begin
    // 正常推进
  end
end
```

**易错**：把 bubble 插在 IF/ID 而不是 ID/EX；清了数据通路但没清控制；忘了 PC 冻结导致重复取指错位。

## C5-15 | 编译器调度：13 拍到 11 拍

Tags: #C5 #scheduling #code-motion #load-delay #编译器调度 #重排

来源：C4P2 p19-20、p59。

**原始代码**（`a=b+e; c=b+f`，b、e、f 在 0/8/16(x0)，a、c 在 24/32(x0)）：

```asm
ld  x1,0(x0)
ld  x2,8(x0)
add x3,x1,x2
sd  x3,24(x0)
ld  x4,16(x0)
add x5,x1,x4
sd  x5,32(x0)
```

第二条 ld 后紧接 add 用了 x1/x2，各需停顿；共 **13 拍**（含两次 load-use 停顿与填充）。

**重排后**：把第三条 ld 提前到两条 ld 之后、add 之前：

```asm
ld  x1,0(x0)
ld  x2,8(x0)
ld  x4,16(x0)
add x3,x1,x2
sd  x3,24(x0)
add x5,x1,x4
sd  x5,32(x0)
```

三条 load 连续，彼此无依赖；add 等到 x1/x2 已在 MEM/WB，可直接转发——**11 拍**，省 2 拍。

**调度规则**：①不要把“使用 load 结果”的指令紧放在 load 后；②在 load 的延迟槽里插入**无关指令**（另一条 load、store、独立 ALU）；③不能跨越有依赖的指令重排；④注意 store 与后续 load 的地址别名（编译器要保守）；⑤分支会限制移动范围。

**英文**：`The compiler schedules independent instructions into the load-delay slot so that the pipeline does not have to stall.`

## C5-16 | 控制冒险与冲刷：分支在 MEM 解析要丢 3 条

Tags: #C5 #control-hazard #branch #flush #penalty #控制冒险 #冲刷

来源：C4P2 p21-22、p60。

**问题**：取指时还不知道分支跳不跳；流水线按 PC+4 继续取，若分支 taken，后面取进的指令是错的。

**基本五级（分支在 MEM 解析）**：beq 在周期 4 的 MEM 才算出 PCSrc，此时：

- 周期 4：beq 在 MEM；i+1 在 EX；i+2 在 ID；i+3 在 IF。
- 这 3 条都在错误路径上，必须 **flush**（把控制信号清 0，不让它们改状态）。
- 周期 5 才能取目标地址的指令。

**惩罚 = 3 个周期**（每错一次分支）。若分支指令占 15%、其中 60% taken，且预测“不跳”，则 `CPI = 1 + 0.15×0.6×3 = 1.27`。

**flush 的实现**：把 IF/ID、ID/EX、EX/MEM 的控制位清 0（数据可保留），PC 改为目标地址。已在 MEM/WB 的更老指令必须完成，不能 flush。

**易错**：把 beq 自己 flush 掉（它不写状态，但 PC 要更新）；flush 4 条（实际只有 3 条年轻指令在流水线里）；把“分支预测错误”与“分支本身”惩罚混为一谈。

## C5-17 | 把分支提前到 ID：硬件、1 拍惩罚与 40→72 实例

Tags: #C5 #branch-in-ID #comparator #target-adder #IF.Flush #分支提前 #1拍

来源：C4P2 p61-63。

**要加什么**：①ID 阶段的目标地址加法器（PC + 立即数<<1）；②ID 阶段的寄存器比较器（相等/小于等）；③把 Branch 判定提前，产生 `IF.Flush`；④仍需把 Jump/Branch 传到后面以选择 PC。

**实例**（p61）：`40: beq x1,x3,32`，目标 `40+32=72`；`44: and`、`48: or`、`52: add`、`56: sub`、`72: ld`。

- 分支在 ID（周期 2）解析，此时 i+1 在 IF；flush 1 条（i+1），周期 3 取 72。
- 惩罚 = **1 拍**（未预测时）。
- 若同时用“预测不跳”，只有 taken 且预测错才付 1 拍。

**课件 p62 的图**：Clock 3 时 beq 在 ID，比较器 `=` 得 0（x1≠x3），Shift left 1 + Add 得 72，`IF.Flush` 清掉 44 的指令，PC MUX 选 72。

**代价**：ID 阶段组合路径变长（比较器 + 加法器），可能拉长时钟周期；需要额外的转发/冒险处理（分支条件可能依赖前一条 ALU 或 load）。

**英文**：`Moving the branch comparison and target calculation into ID reduces the misprediction penalty from three cycles to one.`

## C5-18 | 静态分支预测、延迟槽与预测准确率

Tags: #C5 #static-prediction #branch-penalty #delay-slot #静态预测 #延迟槽

来源：C4P2 p23-24。

**静态预测**（编译时/设计时固定）：

| 策略 | 规则 | 适用 |
|---|---|---|
| 预测不跳（predict not taken） | 继续取 PC+4 | 简单；if 语句常见 |
| 预测跳（predict taken） | 立即取目标 | 循环回边常见 |
| 后向跳转 taken、前向不 taken | 按偏移符号 | 循环 + if 的混合，命中率较高 |
| 延迟槽（delayed branch） | 分支后固定执行 1 条槽指令 | 早期 MIPS/RISC-V 教材；编译器填 |

**惩罚公式**：`CPI = 1 + f_branch × (mispredict_rate × penalty)`。若 penalty=3、f=0.2、准确率 80%，则 `CPI=1+0.2×0.2×3=1.12`。

**延迟槽**：分支指令后那条**总是执行**（无论跳不跳），编译器把有用指令填进去；填不了就填 nop。它把“控制冒险”变成“编译器责任”，但增加 ISA 复杂度，现代处理器一般不用。

**易错**：把“预测 taken”与“分支一定跳”混同；忘记预测错误时还要 flush 目标路径上已取的指令。

## C5-19 | 动态分支预测：1 位、2 位与 BTB

Tags: #C5 #dynamic-prediction #BHT #2-bit #BTB #动态预测 #分支历史表

来源：C4P2 p64-67。

**BHT（分支历史表/预测缓冲）**：用分支指令地址的低位索引，存 1 位或 2 位历史；取指时查表，按预测方向取指；执行后更新；预测错则 flush 并翻转。

**1 位预测器**：记录“上次跳不跳”。内层循环的典型问题：最后一次迭代（跳出不跳）错一次；下一轮第一次（继续循环却预测不跳）再错一次——**每轮错 2 次**。

**2 位预测器**（饱和计数器）：状态 `11 强跳 / 10 弱跳 / 01 弱不跳 / 00 强不跳`；**连续两次预测错才翻转**。循环回边只在最后一次错一次，下一轮第一次仍预测跳，正确。

| 当前状态 | 实际跳 | 实际不跳 |
|---|---|---|
| 11 | 11 | 10 |
| 10 | 11 | 01 |
| 01 | 10 | 00 |
| 00 | 01 | 00 |

**BTB（分支目标缓冲）**：按 PC 索引，存“目标地址 + 是否分支 + 预测方向”；命中且预测 taken 时，取指阶段直接用目标地址，省掉计算目标的 1 拍。BHT 解决“跳不跳”，BTB 解决“跳到哪”。

**计算**：2 位预测器在“循环执行 100 次”的内层分支上，错 1 次（最后一次）；1 位错 2 次。若每次惩罚 3 拍，2 位省 3 拍/轮。

**英文**：`A 2-bit predictor changes its prediction only after two consecutive mispredictions, which avoids the double miss at loop entry and exit.`

## C5-20 | 异常与中断：SEPC、SCAUSE、cause code 与向量

Tags: #C5 #exception #interrupt #SEPC #SCAUSE #cause #vector #异常 #中断

来源：C4P2 p68-71。

**术语**：`Exception` 来自 CPU 内部（未定义指令、syscall、溢出、缺页）；`Interrupt` 来自外部 I/O（键盘、磁盘、定时器）。RISC-V 统一用 trap 机制处理。

**必须保存的两样东西**：

1. **出错指令的 PC**：RISC-V 的 `SEPC`（Supervisor Exception Program Counter）。
2. **原因**：`SCAUSE`（Supervisor Exception Cause Register，64 位，多数位未用）；cause code 例：**2 = undefined opcode**，**12 = hardware malfunction**。

**处理器动作**：保存 SEPC/SCAUSE → 跳到 handler。课件假设 handler 在 `0x0000_0000_1C09_0000`。

**向量中断（vectored interrupts）**：handler 地址 = 向量表基址 + 原因偏移；例：undefined opcode 偏移 `00 0100 0000₂ = 0x40`，hardware malfunction `01 1000 0000₂ = 0x180`。好处是不用软件再分支；坏处是表大。

**handler 做什么**：读 cause → 判断能否恢复 → 能则修正后用 SEPC 返回（`sret`）；不能则终止程序并报告 SEPC/SCAUSE。

**易错**：SEPC 存的是**出错指令**的 PC（不是 PC+4）；中断是外部事件；SCAUSE 与 SEPC 的名字不要写成 M 模式的 MEPC/MCAUSE（题目若给 S 模式用 S 系列）。

## C5-21 | 流水线中的异常：精确异常、flush 范围与 0x4c 实例

Tags: #C5 #exception-in-pipeline #precise #flush #SEPC #精确异常

来源：C4P2 p72-77。

**两条硬要求**：①**出错指令之前**的指令必须全部完成（它们已经改了状态）；②**出错指令及其之后**的指令必须不改变状态（flush）。这样 handler 返回后可以重新执行出错指令，得到**精确异常**。

**五级中的时机**：异常可能在 IF（取指缺页）、ID（未定义指令）、EX（溢出/地址错）、MEM（访存错）检测到。检测到后：

- 把该指令的 PC（随流水寄存器带来的 PC）写入 SEPC；
- 把 cause 写入 SCAUSE；
- flush 该指令及所有更年轻的指令；
- PC 置为 handler 地址。

**实例（p75-77）**：指令序列 `40 sub / 44 and / 48 orr / 4c add x1,x2,x1 / 50 sub / 54 ld`，add 在 EX 溢出。

| 周期 | 4c add | 50 sub | 54 ld | 更老指令 |
|---|---|---|---|---|
| 异常时 | EX（出错） | ID | IF | 40/44/48 在 MEM/WB 或已完成 |

处理：40/44/48 完成；**flush 4c、50、54**；SEPC=0x4c；SCAUSE=overflow；PC=0x1C090000。handler 执行 `sd x26,1000(x10)` 等保存现场，最后 `sret` 返回 0x4c 重新执行 add。

**优先级**：多条指令同时异常时，处理**最早（最老）**的一条，flush 其余；这样保证精确。

**英文**：`A precise exception leaves the state as if the faulting instruction and all younger instructions had not executed.`

## C5-22 | 多重异常、不精确异常与“先停再查”

Tags: #C5 #imprecise #multiple-exception #precise #不精确异常

来源：C4P2 p78-79。

**多重异常**：流水线重叠多条指令，可能同一周期有几条都出错（如 load 缺页 + 后续除零）。简单做法：**只处理最老的一条**，flush 年轻的；老的处理完返回后，年轻的会重新执行并再次异常。这就是精确异常。

**不精确异常**：流水线太复杂（多发射、乱序完成）时，硬件只做“停流水线 + 保存现场（含 cause）”，让 handler 自己判断哪些指令完成、哪些要重做。硬件简单，软件复杂；对复杂乱序多发射不可行。

**精确 vs 不精确对比**：

| | 精确 | 不精确 |
|---|---|---|
| 状态 | 出错指令前完成、其后未执行 | 可能部分年轻指令已改状态 |
| 硬件 | 复杂（要跟踪、flush） | 简单 |
| 软件 | 简单（直接返回重试） | 复杂（要修复） |
| 适用 | 五级、按序 | 早期/特殊 |

**考试问法**：“Why is maintaining precise exceptions difficult in a multiple-issue out-of-order pipeline?” 答：多条指令同时在飞、完成顺序与程序顺序不同，必须用 ROB 按序提交，异常要等到该指令成为最老时才处理。

## C5-23 | 控制冒险家族总表：分支、跳转、异常、预测

Tags: #C5 #control-hazard #branch #jump #exception #summary #控制冒险总结

来源：C4P2 p21-24、p60-79 综合。

| 事件 | 何时知道方向/目标 | 默认动作 | 错了怎么办 | 惩罚 |
|---|---|---|---|---|
| beq/bne | MEM（基本）或 ID（优化） | 取 PC+4 | flush 年轻指令 | 3 或 1 |
| jal | ID（目标 = PC+imm） | 取 PC+4 | flush 1 条 | 1 |
| jalr | EX（要读寄存器） | 取 PC+4 | flush 2 条 | 2 |
| 预测 taken | IF 用 BTB | 取目标 | flush + 改预测 | 取决于预测器 |
| 异常 | IF/ID/EX/MEM | 继续 | flush 出错及之后 | 清空流水线 |

**jalr 为什么更晚**：目标 = `rs1 + imm`，要等寄存器读出（ID 末）甚至 EX；若在 EX 算，惩罚 2 拍。

**减少惩罚的手段**：提前解析（ID）、预测（静态/动态）、BTB、延迟槽、循环展开。

**易错**：把 jal 的目标当成 PC+4（那是链接值）；把 jalr 的 bit0 清零忘了（目标最低位恒 0）。

## C5-24 | ILP 与多发射：CPI<1、IPC、VLIW、发射槽

Tags: #C5 #ILP #multiple-issue #superscalar #VLIW #IPC #多发射

来源：C4P2 p80-86。

**ILP（指令级并行）**：让多条指令同时执行。两条路：加深流水线（每级更短）或**多发射**（每周期启动多条）。

**多发射指标**：`CPI = 1/issue_width`（理想）；`IPC = issue_width`。例：4GHz、4-way → 峰值 16 BIPS，`CPI=0.25`、`IPC=4`；实际因依赖远低于峰值。

**静态多发射**：编译器把指令打包成“发射包”（issue packet），包内无依赖，包间可以有；硬件按包发射。极端形式 **VLIW**（超长指令字）：一条超长指令显式指定多个并行操作。

**动态多发射**：CPU 每周期自己决定发射 0/1/2/… 条（superscalar），硬件检测冒险；编译器可帮忙重排，但不保证。

**推测（speculation）**：先猜（分支方向、load 值）并执行，猜错回滚。静态推测靠编译器加 fix-up 代码；动态推测靠硬件缓冲结果、清空。

**推测与异常**：推测指令若异常，不能立刻报——静态可加“延迟异常”指令，动态可把异常缓存在 ROB，直到该指令确定提交。

**易错**：把 IPC 与 CPI 混（IPC=1/CPI）；认为多发射一定线性提升（依赖、结构、带宽限制）。

## C5-25 | 静态双发射 RISC-V：包格式、64 位对齐与 nop

Tags: #C5 #dual-issue #static #packet #alignment #nop #双发射

来源：C4P2 p87-88。

**规则**（课件设定）：一个包 = 一条 **ALU/branch** + 一条 **load/store**，共 64 位、**64 位对齐**；ALU/branch 在前（低地址），load/store 在后。没有配对的指令用 **nop** 填充。

| 地址 | 类型 | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|---|
| n | ALU/branch | 1 | 2 | 3 | 4 | 5 |
| n+4 | load/store | 1 | 2 | 3 | 4 | 5 |
| n+8 | ALU/branch | 2 | 3 | 4 | 5 | 6 |
| n+12 | load/store | 2 | 3 | 4 | 5 | 6 |

**硬件**：取指一次取 64 位；两条指令同时译码、同时读寄存器（寄存器堆要 4 读 2 写）；两个 ALU、两个存储器端口。

**限制**：包内不能有依赖（ALU 结果不能给同包 load/store 用）；load-use 仍是 1 拍，但“两条一起”使调度更难；分支与 load 同包时，分支可能依赖 load。

**英文**：`Each 64-bit packet contains one ALU/branch instruction and one load/store instruction, padded with nop when necessary.`

## C5-26 | 双发射调度实例：5 条指令 4 个周期，IPC=1.25

Tags: #C5 #dual-issue #scheduling #IPC #example #调度实例

来源：C4P2 p89-90。

**循环**：

```asm
Loop: ld   x31,0(x20)
      add  x31,x31,x21
      sd   x31,0(x20)
      addi x20,x20,-8
      blt  x22,x20,Loop
```

**调度结果**：

| 周期 | ALU/branch | Load/store |
|---|---|---|
| 1 | nop | ld x31,0(x20) |
| 2 | addi x20,x20,-8 | nop |
| 3 | add x31,x31,x21 | nop |
| 4 | blt x22,x20,Loop | sd x31,8(x20) |

**为什么 sd 的偏移变成 8**：addi 在第 2 周期已把 x20 减 8，sd 在第 4 周期执行，原地址 0(x20) 现在对应 8(x20)——**地址补偿**。这是双发射调度最容易被扣分的细节。

**IPC = 5/4 = 1.25**（峰值 2）。4 个周期里发了 5 条指令（含 2 个 nop，不计入指令数）；若把 nop 也算“槽”，利用率 5/8。

**冒险分析**：ld→add 有 load-use，但 add 在第 3 周期才 EX，ld 数据在第 2 周期末已到，靠转发解决；sd 的数据 x31 由 add 在第 3 周期末算出，第 4 周期 MEM 用，可转发。

**易错**：忘记地址补偿；把 IPC 算成 5/8；把 nop 当指令计入。

## C5-27 | 循环展开与寄存器重命名：IPC 1.75

Tags: #C5 #loop-unrolling #register-renaming #anti-dependence #IPC #循环展开

来源：C4P2 p91-93。

**目的**：展开循环体，暴露更多可并行指令，减少循环控制开销。**关键**：每次复制用**不同寄存器**（register renaming），否则会出现 WAR/反依赖（`sd` 后接 `ld` 同名寄存器）。

**展开 4 次后的调度**（p93）：

| 周期 | ALU/branch | Load/store |
|---|---|---|
| 1 | addi x20,x20,-32 | ld x28,0(x20) |
| 2 | nop | ld x29,24(x20) |
| 3 | add x28,x28,x21 | ld x30,16(x20) |
| 4 | add x29,x29,x21 | ld x31,8(x20) |
| 5 | add x30,x30,x21 | sd x28,32(x20) |
| 6 | add x31,x31,x21 | sd x29,24(x20) |
| 7 | nop | sd x30,16(x20) |
| 8 | blt x22,x20,Loop | sd x31,8(x20) |

**IPC = 14/8 = 1.75**（14 条实际指令，8 个周期）。代价：寄存器用量增加、代码体积增大；收益接近峰值 2。

**地址补偿**：指针一次减 32，四条 load 的偏移 0/24/16/8，store 偏移 32/24/16/8 对应原位置。

**英文**：`Unrolling replicates the loop body and renames registers, removing anti-dependencies and giving the scheduler more independent instructions.`

## C5-28 | 动态调度：乱序执行、顺序提交、保留站、ROB

Tags: #C5 #dynamic-scheduling #out-of-order #ROB #reservation-station #register-renaming #动态调度

来源：C4P2 p94-99。

**超标量（superscalar）**：CPU 每周期决定发射几条；硬件检测结构/数据冒险，不依赖编译器排程。

**动态流水线调度**：允许指令**乱序执行**（谁的操作数先齐谁先做），但**按程序顺序提交**（in-order commit），保证精确异常和正确状态。

**三件套**：

1. **保留站（reservation station）**：指令发射后在此等操作数；操作数齐了送给功能单元。
2. **重排序缓冲（ROB）**：按程序顺序记录结果，到头部才写寄存器/存储器（提交）。
3. **寄存器重命名**：保留站/ROB 给每个结果一个新“物理寄存器”，消除 WAR/WAW；操作数没就绪时由功能单元广播结果。

**例子**：`ld x31,20(x21); add x1,x31,x2; sub x23,x23,x3; andi x5,x23,20`。add 等 load，sub 可先执行；结果按序提交。

**推测**：分支预测后继续发射，不提交直到方向确定；load 可预测地址/值、绕过未完成 store；猜错清空 ROB。

**为什么不用编译器调度**：cache miss 不可预测、分支方向动态、不同实现的延迟不同。

**英文**：`Dynamic scheduling executes instructions out of order but commits them in order through the reorder buffer, preserving precise exceptions.`

## C5-29 | 多发射的极限与功耗墙

Tags: #C5 #ILP-limit #power-wall #window #aliasing #功耗墙

来源：C4P2 p100-101。

**为什么多发射没有想象中快**：①程序有真依赖（RAW），限制 ILP；②指针别名让编译器不敢重排；③发射窗口有限，找不到足够独立的指令；④存储器延迟/带宽把流水线拖空；⑤推测猜错要回滚。

**功耗表**（p101）：

| 处理器 | 年份 | 频率 | 级数 | 发射宽度 | 乱序/推测 | 核数 | 功耗 |
|---|---|---|---|---|---|---|---|
| i486 | 1989 | 25MHz | 5 | 1 | No | 1 | 5W |
| Pentium | 1993 | 66MHz | 5 | 2 | No | 1 | 10W |
| Pentium Pro | 1997 | 200MHz | 10 | 3 | Yes | 1 | 29W |
| P4 Willamette | 2001 | 2000MHz | 22 | 3 | Yes | 1 | 75W |
| P4 Prescott | 2004 | 3600MHz | 31 | 3 | Yes | 1 | 103W |
| Core | 2006 | 2930MHz | 14 | 4 | Yes | 2 | 75W |
| UltraSparc III | 2003 | 1950MHz | 14 | 4 | No | 1 | 90W |
| UltraSparc T1 | 2005 | 1200MHz | 6 | 1 | No | 8 | 70W |

**结论**：复杂度（乱序+推测）耗电，频率提升遇到功耗墙；多核/简单核 + 并行成为出路。`Power is the limiting factor.`

## C5-30 | 真实处理器：Cortex-A53 与 Core i7 对照

Tags: #C5 #A53 #i7 #real-processor #pipeline-depth #真实处理器

来源：C4P2 p102-106。

| 项目 | ARM Cortex-A53 | Intel Core i7 920 |
|---|---|---|
| 市场 | 移动/嵌入式 | 服务器/桌面 |
| TDP | 100mW（1 核@1GHz） | 130W |
| 频率 | 1.5GHz | 2.66GHz |
| 核数 | 4（可配） | 4 |
| 浮点 | 有 | 有 |
| 多发射 | 动态（2-way） | 动态（4-way） |
| 峰值 IPC | 2 | 4 |
| 流水级数 | 8 | 14 |
| 调度 | 静态按序 | 动态乱序+推测 |
| 分支预测 | 混合 | 两级 |
| L1 | 16-64KiB I/D | 32KiB I/D |
| L2 | 128KiB-2MiB/核 | 256KiB/核 |
| L3 | 平台相关 | 2-8MB 共享 |

**读表要点**：i7 流水更深、发射更宽、乱序推测，单核性能强但功耗高；A53 浅流水、按序、低功耗，靠多核。**流水越深，分支/load 惩罚越大**，所以 i7 需要更强的预测与推测。

## C5-31 | 矩阵乘与 SIMD：数据级并行一瞥

Tags: #C5 #SIMD #matrix-multiply #AVX #数据级并行

来源：C4P2 p107-109。

**C 代码**（4×4 展开 + AVX intrinsic）：`_mm256_load_pd`、`_mm256_mul_pd`、`_mm256_add_pd`、`_mm256_store_pd`，一次处理 4 个 double（256 位）。

**汇编特征**：`vmulpd`/`vaddpd` 并行乘加；`vmovapd` 对齐 load/store；循环展开 + 指针增量。

**性能影响**：SIMD 把 4 个浮点运算塞进一条指令，显著提高 FLOPs；但受存储器带宽、对齐、依赖限制。本课程只需知道“数据级并行 = 一条指令处理多个数据”，与 ILP（指令级并行）区分。

**易错**：把 SIMD 与多发射混为一谈；忘记 AVX 需要 32 字节对齐。

## C5-32 | 谬误、陷阱与全章结论

Tags: #C5 #fallacy #pitfall #summary #谬误 #结论

来源：C4P2 p110-112。

**谬误（Fallacies）**：

1. “流水线很简单”——基本思想简单，细节（冒险检测、异常、转发）极难。
2. “流水线与工艺无关”——更深流水、更多晶体管才使高级技术可行；ISA 设计要考虑工艺趋势（如谓词指令）。

**陷阱（Pitfalls）**：

1. 糟糕的 ISA 让流水线难做（复杂指令集、复杂寻址、延迟分支）。
2. 流水线有显著开销（寄存器、冒险硬件、clock skew）。
3. IA-32 用 micro-op 把复杂指令拆成 RISC 微操作；复杂寻址/隐式更新增加难度。

**结论**：ISA 影响数据通路与控制，数据通路与控制反过来影响 ISA；流水线提高吞吐不降低延迟；三类冒险（结构/数据/控制）；多发射与动态调度受依赖限制，复杂度带来功耗墙。

**英文**：`Pipelining increases throughput, not latency; hazards and their detection are where the complexity lies.`

## C5-33 | 流水线公式总表与“看到关键词→卡片”路由

Tags: #C5 #formula #router #quick #公式 #索引

来源：全章综合。

| 要算什么 | 公式 | 卡片 |
|---|---|---|
| 流水线总周期 | `k + n - 1 + stalls` | C5-02/06 |
| 加速比 | `S = n·k/(k+n-1)`；不等长时 `S = T_seq/((k+n-1)Tc)` | C5-02 |
| 吞吐 | `TP ≈ 1/Tc`（满载） | C5-02 |
| CPI | `1 + 每指令停顿`；分支 `f×miss×p` | C5-15/18 |
| IPC | `1/CPI`；多发射峰值=宽度 | C5-24 |
| 分支惩罚 | MEM 解析 3；ID 解析 1；jal 1；jalr 2 | C5-16/17/23 |
| load-use | 1 拍/次 | C5-13 |
| 2 位预测器 | 连续两次错才翻转 | C5-19 |
| 双发射 IPC | 指令数/周期数（nop 不计） | C5-26 |
| 展开 IPC | 实际指令/实际周期 | C5-27 |

**关键词路由**：`forward`→C5-10/11；`load-use`→C5-13；`stall/bubble`→C5-14；`flush`→C5-16；`branch penalty`→C5-16/17；`predictor`→C5-18/19；`SEPC/SCAUSE`→C5-20；`precise`→C5-21；`dual issue`→C5-25/26；`unroll`→C5-27；`ROB`→C5-28；`IPC`→C5-24。

## C5-34 | 单周期 vs 流水线：全面对照表

Tags: #C5 #comparison #single-cycle #pipeline #对照

来源：C4P1 + C4P2 综合。

| 维度 | 单周期 | 五级流水线 |
|---|---|---|
| 时钟周期 | 最慢指令（ld）800ps | 最长一级 200ps |
| CPI | 1 | 1（理想），有冒险更大 |
| 单条延迟 | 500-800ps | 约 1000ps（含寄存器开销） |
| 吞吐 | 1/800ps | 1/200ps（理想） |
| 硬件 | 每类指令一套部件/多 MUX | 部件复用 + 4 个流水寄存器 + 冒险单元 |
| 控制 | 组合产生，立即用 | 随指令逐级传递 |
| 存储器 | 一个 IM 一个 DM 已分离 | 同样分离，否则结构冒险 |
| 分支 | 单周期内解析 | MEM 或 ID 解析，有惩罚 |
| 异常 | 简单 | 需精确 flush/SEPC |
| 设计难点 | 关键路径 | 冒险、控制、异常、时序 |

**答题模板**：先写“吞吐 vs 延迟”，再写“时钟周期由谁决定”，再写“代价（寄存器、冒险硬件、分支惩罚）”，最后给数字。

## C5-35 | 流水线寄存器位宽计算模板

Tags: #C5 #pipeline-register #width #calculation #位宽计算

来源：C5-03 的定量化。

**方法**：逐字段列“要带到下一级的东西”，乘位宽相加；控制位按题目给的信号表逐个数。RV64 下：地址/数据 64 位，寄存器号 5 位，指令 32 位。

**IF/ID**：`64 (PC+4) + 32 (instr) = 96`。

**ID/EX**：`64 PC+4 + 64 ReadData1 + 64 ReadData2 + 64 Imm + 5 rs1 + 5 rs2 + 5 rd + 控制位`。控制位（RegWrite1+MemtoReg2+MemRead1+MemWrite1+ALUSrc1+ALUOp2+Branch1+Jump1）=10 → **281**。

**EX/MEM**：`64 ALUResult + 64 ReadData2 + 64 PC+4 + 5 rd + (RegWrite1+MemtoReg2+MemRead1+MemWrite1+Branch1+Jump1=7)` = **204**。

**MEM/WB**：`64 ALUResult + 64 ReadData + 64 PC+4 + 5 rd + (RegWrite1+MemtoReg2=3)` = **200**。

**易错**：①忘了 PC+4（jal 要用）；②忘了 rd（WB 写回要用）；③把 MemtoReg 当 1 位（本课程 2 位）；④把 rs1/rs2 只留在 ID/EX（转发比较需要）；⑤题目若说“只支持 R/ld/sd”可删掉 Jump/PC+4 等，按题意精简。

## C5-36 | 五级流水线逐周期状态表模板（含 stall/flush）

Tags: #C5 #timing-table #template #stall #flush #逐周期

来源：C5-06/13/16 综合。

**画表步骤**：①列出指令（按程序顺序）；②每条从 IF 开始占 5 格；③遇 load-use，在消费者前插 1 个 stall，消费者及其后右移 1；④遇分支 taken 且未预测，flush 后 3 条（MEM 解析）或 1 条（ID 解析），从目标重新开始；⑤统计总周期、有效指令、CPI/IPC。

**示例**（`ld x1,0(x2); add x3,x1,x4; sd x3,8(x2)`，无分支）：

| 指令 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| ld | IF | ID | EX | MEM | WB | | | |
| add | | IF | ID | **stall** | EX | MEM | WB | |
| sd | | | IF | **IF** | ID | EX | MEM | WB |

总周期 8；无停顿应为 7；CPI=8/3≈2.67（短程序不能用渐进 CPI，考试要说明）。stall 那一列：add 停在 ID，sd 停在 IF（PC 冻结，下周期重新取同一条）。

**注意**：stall 期间 IF/ID 保持，PC 不更新；flush 期间把错误路径指令标“×”，控制清 0。
