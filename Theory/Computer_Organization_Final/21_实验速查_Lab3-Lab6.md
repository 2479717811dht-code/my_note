---
title: "实验速查 | Lab3–Lab6 与 Verilog 实现"
outline: [2, 3]
---

# 实验速查 | Lab3–Lab6 与 Verilog 实现

> 整理自本地课程资料，原稿更新于 2026-11-11。文中的测试结果、实验读数均沿用原稿。


> 依据 `lab/lab3–lab6/docs/report/*_report.md` 与 `lab/README.md` 整理。实验不是理论课的替代，但考试若出现“Verilog 怎么写、流水线寄存器怎么接、stall 怎么产生、cache 状态机怎么走”，这几张卡可直接查。默认 RV32I、课程 SoC 接口。

## L01 | 实验地图：每个 lab 做什么、代码在哪

Tags: #lab #L #实验 #lab3 #lab4 #lab5 #lab6 #Verilog

| Lab | 内容 | 关键工程/文件 |
|---|---|---|
| lab1 | ALU/Regfile/FSM 入门 | `ALU_behavioral/structural`、`Regfile`、`Seq_moore` |
| lab2 | CPU 调试环境 IP2SOC | `OExp02-IP2SOC`，`CSSTE.v` |
| lab3 | 32 位乘、除、浮点加 | `OExp03-mul32/div32/float_add` |
| lab4 | 单周期 CPU | `OExp04-IP2CPU/DataPath/SCPU/ExtSCPU/IntSCPU` |
| lab5 | 流水线 CPU | `OExp05-Pipeline_CPU/IFID/Pipeline/Stall` |
| lab6 | 两路组相联 cache | `OExp06-Cache` |

**报告**：`labN/docs/report/labN_report.md`（含测试表、波形图、思考题）。**仿真**：在 `labN/work` 下 `python run_sims.py`；比特流 lab4/lab5 用 `python build_all.py`。**工具**：`lab/tools/rv32.py` 汇编/反汇编/参考模型，`xsim.py` 仿真封装，`cpusim.py`/`pipesim.py` 逐周期比对。

## L02 | Lab3 乘法器：32 位移位加

Tags: #lab #L #乘法器 #mul32 #Verilog #移位加

**结构**（`mul32.v`）：

| 信号 | 作用 |
|---|---|
| `mcand[31:0]` | 被乘数 |
| `product[63:0]` | 高 32 位部分积，低 32 位初始为乘数 |
| `sum[32:0]` | 33 位加法器，保留进位 |
| `cnt[5:0]` | 步数，`cnt==32` 空闲 |

**流程**：`start=1` 时 `product<={32'b0,multiplier}`、`mcand<=multiplicand`、`cnt<=0`；之后每拍：若 `product[0]=1` 则高半加 `mcand`，然后整体右移 `product<={sum,product[31:1]}`；32 拍后 `finish=1`。

**易错**：①加法要保留第 33 位进位，右移时进入 `product[63]`；②右移是整 64 位，不是只移低半；③`start` 同步/异步复位要与 testbench 对齐。

## L03 | Lab3 除法器：恢复余数、33 位比较

Tags: #lab #L #除法器 #div32 #恢复余数 #Verilog

**结构**：`rq[63:0]={remainder,quotient}`，低半初始为被除数；每拍左移一位，取 `hi=rq[63:31]`（33 位）。

- `hi >= divisor`：`rq <= {hi-divisor, rq[30:0], 1'b1}`；
- 否则：`rq <= {hi, rq[30:0], 1'b0}`。

32 拍完成。**为什么用 33 位**：除数 ≥ 2³¹ 时左移会溢出 32 位，33 位比较才正确。

**除 0**：商 `0xFFFFFFFF`、余数=被除数（与 RISC-V `divu/remu` 一致）。**启动**：`start` 上升沿，或 `start=1` 期间操作数变化（课程“连续 start”激励）。

**易错**：①余数/商共用寄存器时移位方向；②比较用 33 位；③`finish` 只亮一拍或保持到下次 start，按验收要求。

## L04 | Lab3 浮点加法器：六状态机

Tags: #lab #L #浮点 #float_add #状态机 #IEEE754

| 状态 | 动作 |
|---|---|
| LOAD/IDLE | 拆 S/E/F，处理 NaN/∞/0；比较阶码决定是否交换，使 A 为大数 |
| ALIGN | 小阶尾数右移对阶，保留 G/R/S |
| ADD | 同号加、异号减 |
| NORM | 进位右移 1；前导零左移规格化（考虑次正规下限） |
| ROUND | 就近偶数；进位后再规格化；阶码溢出输出 ∞ |
| DONE | 输出 `result`，`fin=1` 一拍 |

`c=00` 加、`01` 减（B 取反符号）；`10/11` 乘除未实现，返回 quiet NaN。`en=1` 时完成后自动重新开始。

**易错**：①对阶右移要保留 G/R/S；②减法相消后要左规；③NaN/∞ 优先于普通运算。

## L05 | Lab4 单周期：DataPath 的接线

Tags: #lab #L #lab4 #单周期 #DataPath #Verilog

`DataPath.v` 的关键选择：

| 部件 | 实现 |
|---|---|
| PC | `PC+4`；`Branch & zero` 选 `PC+Imm`；`Jump` 选 `PC+Imm`（jal） |
| ImmGen | `ImmSel`：00 I / 01 S / 10 B / 11 J |
| 寄存器堆 | 读异步、写时钟沿；x0 恒 0；修 Lab1 的 `Rs2_data` 误用 `Rs1_addr` |
| ALU | 000 and / 001 or / 010 add / 011 xor / 100 nor / 101 srl / 110 sub / 111 slt（**有符号**） |
| 写回 | MemtoReg：0 ALU、1 `Data_in`、2 `PC+4`、3 Imm |

Lab4-1 比特流 = 自研 DataPath + 课程 `SCPU_ctrl.edf`。**易错**：slt 要有符号；写回第 4 路 Imm 是 Lab4-3 扩展才用。

## L06 | Lab4 控制器：两级译码真值表

Tags: #lab #L #lab4 #控制器 #真值表 #SCPU_ctrl

主译码 `OPcode → ALUop + 通路控制`，ALU 译码 `ALUop,Fun3,Fun7 → ALU_Control`。

| 指令 | ALUSrc_B | MemtoReg | RegWrite | MemRW | Branch | Jump | ImmSel | ALUop |
|---|---|---|---|---|---|---|---|---|
| R | 0 | 00 | 1 | 0 | 0 | 0 | xx | 10 |
| I 运算 | 1 | 00 | 1 | 0 | 0 | 0 | 00 | 11 |
| lw | 1 | 01 | 1 | 0 | 0 | 0 | 00 | 00 |
| sw | 1 | xx | 0 | 1 | 0 | 0 | 01 | 00 |
| beq | 0 | xx | 0 | 0 | 1 | 0 | 10 | 01 |
| jal | x | 10 | 1 | 0 | 0 | 1 | 11 | xx |

未知 opcode：不写寄存器、不写存储器。**易错**：MemRW 是 1 位读写共用；I 型 ALUOp 用 11，避免 bit30 当 funct7。

## L07 | Lab4 扩展：bne/jalr/lui/中断

Tags: #lab #L #lab4 #扩展指令 #中断 #mepc

- 控制器改一级译码 `{OPcode,Fun3,Fun7}`；`ImmSel` 3 位（加 U 型）；`Jump` 2 位（1 jal、2 jalr）。
- ALU 扩 4 位：加 `sltu/sra/sll`。
- 数据通路：`BranchN`（bne，zero=0 跳）；jalr 目标 `(rs1+Imm)&~1`；lui 经 `MemtoReg=3` 写 U 型立即数。
- 合法性：`inst[30]` 只在 R 型与移位中当 funct7；其他 I 型它是 imm[10]（`addi x1,x0,-1`）。
- 中断 `RV_Int.v`：非法指令→0x04、ecall→0x08、外部中断→0x0C；`mepc<=` 下一条指令；`mret→PC=mepc`。

**易错**：jalr 清 bit0；bne 用 `~zero`；lui 的写回源不是 ALU 结果。

## L08 | Lab5 流水线：模块与流水寄存器

Tags: #lab #L #lab5 #流水线 #Pipeline #IFID

| 模块 | 功能 |
|---|---|
| `Pipeline_IF` | PC 寄存器；`PCSrc=1` 装 MEM 给的跳转目标，否则 PC+4 |
| `IF_reg_ID` | 锁存 PC、指令；复位为 nop |
| `Pipeline_ID` | 控制、ImmGen、寄存器堆；**寄存器堆下降沿写**，同周期 WB 写/ID 读可得新值 |
| `ID_reg_Ex` | 锁存 PC、rd、rs1/rs2 数据、imm、全部控制 |
| `Pipeline_Ex` | ALU（B=rs2 或 imm）、跳转目标 PC+Imm、PC+4 |
| `Ex_reg_Mem` | 锁存目标、PC+4、ALU 结果、rs2、zero、控制 |
| `Pipeline_Mem` | `PCSrc=Jump | Branch&zero | BranchN&~zero` |
| `Mem_reg_WB` | 锁存 PC+4、ALU、读数据、rd、MemtoReg、RegWrite |
| `Pipeline_WB` | 写回三选一 |

**易错**：①课程 `Pipeline_ID` 的 `Rd_addr_out_ID` 是 32 位，只取 `[4:0]`；②自研模块加 `p_` 前缀避免与课程网表内部单元重名；③无冒险时分支后 3 条会执行。

## L09 | Lab5 冒险检测：stall.v 的四个输出

Tags: #lab #L #lab5 #stall #冒险 #load-use

```text
Data_stall    = ID 级真正读的 rs1/rs2（排除 x0）== EX 或 MEM 将写回的 rd（RegWrite=1）
Control_stall = ID/EX/MEM 任一级是 beq/bne/jal
en_IF         = ~(Data_stall | Control_stall)
en_IFID       = ~Data_stall
NOP_IFID      = Control_stall
NOP_IDEx      = Data_stall
```

- WB 级下降沿写回，所以 WB 不需要停顿；load-use 或相邻相关最多停 2 拍。
- `Rs1_used`：R/I/load/store/branch；`Rs2_used`：R/store/branch；立即数指令、jal 不会误停。
- 控制冒险：PC 保持到分支在 MEM 决定；taken 装目标，否则 PC+4；每个分支/jal 固定 3 个气泡。
- 流水寄存器加 `NOP` 输入（装 `addi x0,x0,0` 并清写使能）与 valid 位；优先级：复位 > 保持 > NOP > 装入。

**易错**：①别把 x0 当相关；②load-use 停 2 拍（EX/MEM 与 MEM/WB 各一）；③控制冒险用 NOP，不是简单清 PC。

## L10 | Lab6 Cache：两路组相联、写回写分配

Tags: #lab #L #lab6 #cache #LRU #写回 #状态机

**参数**（按 PPT P27–P30）：4 KiB = 2 路 × 128 组 × 4 字 × 4 字节；块 4 字（128 位）；地址按**字地址**：Tag=A31–A9（23 位）、Index=A8–A2（7 位）、字偏移 A1–A0；每行 `{V,D,U,Tag}`；写回+写分配；LRU，优先无效路。

**状态机**：

```text
IDLE → COMPARE
  hit：读→data_cpu_read；写→改字并置 D；更新两路 U；回 IDLE
  miss：选牺牲路（无效路优先，否则 U=0）
    牺牲路 V=1 且 D=1 → WRITEBACK（写回 4 字）→ ALLOCATE（读 4 字）→ COMPARE
    否则 → ALLOCATE（读 4 字，写整行 V=1 D=0）→ COMPARE
```

CPU 侧 `rd_cpu/wr_cpu` 与地址保持到 `ready_cpu=1`；存储器侧每次传一个字，`ready_mem=1` 时完成。写缺失：ALLOCATE 先读整行，回 COMPARE 后按写命中处理并置 D。

**易错**：①Tag/Index 是**字地址**位段，不是字节地址；②写回要在 ALLOCATE 前；③LRU 的 U 位更新（命中路 1、另一路 0）。

## L11 | 实验通用坑：Verilog、testbench、仿真

Tags: #lab #L #Verilog #testbench #仿真 #调试

1. **组合逻辑用 `always @*`，时序用 `always @(posedge clk)`**；不要在时序块里写组合环路。
2. **复位**：所有状态寄存器都要复位；流水寄存器复位成 nop（`addi x0,x0,0`）。
3. **x0 恒 0**：寄存器堆写入时若 `rd==0` 不写；读 x0 返回 0。
4. **位宽**：32 位加法进位要 33 位；比较除数 ≥2³¹ 用 33 位；PC+4 与 PC+Imm 分清楚。
5. **testbench**：时钟周期 ≥ 组合路径延迟；`start` 至少保持一拍；比较用参考模型/逐周期 trace，不要只看最后结果。
6. **Vivado**：路径含空格时 Tcl 的 `add_files` 参数用 `[list ...]`；仿真只保留第一个 `$dumpvars`；`.cache/.runs` 可删。
7. **课程资料已知问题**：Lab5 课程网表 `slt` 为无符号、Lab4-3 为有符号；`p_mem.pdf/h_mem.pdf` 的 `andi x26` 结果 `0x200000FF` 是笔误（应为 0）。
