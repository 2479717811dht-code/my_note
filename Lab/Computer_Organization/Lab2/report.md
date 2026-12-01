---
title: "Lab02 CPU 调试测试环境（IP2SOC）实验报告（草稿）"
outline: [2, 3]
---

# Lab02 CPU 调试测试环境（IP2SOC）实验报告（草稿）

> 整理自本地课程资料，原稿更新于 2026-11-02。文中的测试结果、实验读数均沿用原稿。


> 工程：`lab/lab2/work/OExp02-IP2SOC`（构建与上板步骤见该目录 `README.md`，构建记录见 `output/VERIFICATION.md`）
> 课程说明本实验不要求提交报告，本文件作为记录备用。
> 整机仿真：`python lab/lab4/work/run_sims.py lab2_imem`（课程 `SCPU.edf` 由 `lab/tools/edf2funcsim.tcl` 导出为功能仿真模型，ROM/RAM 用行为模型）。
> 波形截图由仿真 VCD 自动渲染（`img/`）；上板照片需另行补充。

## 一、实验目的

1. 熟悉 SoC 的组成：CPU、指令 ROM、数据 RAM、总线、数码管、LED、开关按键、计数器、VGA。
2. 用课程提供的 IP 网表与 IP 核搭建 CPU 调试测试环境 `CSSTE`，为 Lab4 替换自己的 CPU 做准备。

## 二、顶层结构（`rtl/CSSTE.v`，按 `CSSTE.pdf`）

| 实例 | 模块 | 功能 / 连接要点 |
| --- | --- | --- |
| U1 | SCPU（课程网表） | Lab4 在此替换为自己的 CPU |
| U2 | ROM_D（Distributed Memory Generator，1024×32，异步读） | 字节地址 PC → `PC_out[11:2]` |
| U3 | RAM_B | 时钟 `~clk_100mhz`，在 CPU 周期内完成读 |
| U4 | MIO_BUS | CPU / RAM / 外设数据通路，时钟 `~Clk_CPU` |
| U5 | Multi_8CH32 | `SW[7:5]` 选择 8 路数码管显示内容 |
| U6 | Seg7_Dev_0（IP Catalog 封装） | `clkdiv[18:16]` 扫描 |
| U7 | SPIO | LED、计数器通道 |
| U8 | clk_div | CPU 时钟模式：`SW[8]/SW[2]` 全速 / 慢速；`SW[10]`（去抖后）手动单步 |
| U9 | SAnti_jitter | 按键、开关去抖，低有效 RSTN → rst |
| U10 | Counter_x | 三路计数器 |
| U11 | VGA | 25 MHz 像素时钟，显示 PC、指令、ALU 结果、访存信号 |

对课程资料的修正：VGA 字符显示把 ASCII 码减去行号的错误（第 2 行的 `0` 会显示成 `.`），以及 VGA 初始化文件的绝对路径。

## 三、验证

### 3.1 整机功能仿真（课程 CPU 网表）

| 仿真 | 内容 | 结果 |
| --- | --- | --- |
| lab2_imem | 课程 `SCPU.edf`（funcsim 模型）+ 行为 ROM/RAM + `I_mem.coe`，70 个 CPU 周期 | PASS：每周期 PC、指令、ALU 结果、访存与 RV32I 参考模型一致 |

网表没有寄存器堆输出，因此逐周期比较的是 PC、指令、ALU 结果（`Addr_out`）和存储写；参考模型独立维护寄存器，ALU 结果一致即说明寄存器内容一致。

### 3.2 测试记录表（`lab/lab4/work/build/lab2_imem/trace.csv`）

`I_mem.coe` 为 Fibonacci 递推程序：x1 = 1，x2 = slt(0 < 1) = 1，之后 `x(n) = x(n-1) + x(n-2)`，到 0x7C 的 `beq x0,x0` 回到 0。

| 周期 | PC | 指令 | 汇编 | ALU 结果 |
| --- | --- | --- | --- | --- |
| 0 | 00 | 00100093 | `addi x1, x0, 1` | 00000001 |
| 1 | 04 | 00102133 | `slt x2, x0, x1` | 00000001 |
| 2 | 08 | 002101B3 | `add x3, x2, x2` | 00000002 |
| 3 | 0C | 00218233 | `add x4, x3, x2` | 00000003 |
| 4 | 10 | 003202B3 | `add x5, x4, x3` | 00000005 |
| … | … | … | … | … |
| 14 | 38 | 00D707B3 | `add x15, x14, x13` | 00000262 |
| 15 | 3C | 00E78833 | `add x16, x15, x14` | 000003DB |
| 16 | 40 | 00F808B3 | `add x17, x16, x15` | 0000063D |
| 17 | 44 | 01088933 | `add x18, x17, x16` | 00000A18 |
| … | … | … | … | … |
| 29 | 74 | 01CE8F33 | `add x30, x29, x28` | 000CB228 |
| 30 | 78 | 01DF0FB3 | `add x31, x30, x29` | 00148ADD |
| 31 | 7C | F80002E3 | `beq x0, x0, -124` | 00000000（跳回 0） |
| 32 | 00 | 00100093 | `addi x1, x0, 1` | 00000001 |

课程资料中的参考结果从 0x3C 之后有数值错误（`README.md` 已记录）；课程 CPU 网表的实际仿真结果与上表（独立递推计算）一致：`0x40 → 0000063D`、`0x44 → 00000A18`、`0x78 → 00148ADD`。

![lab2 cycles 0-15](/semester-2026/9e4ce63f4c78e563.png)
![lab2 cycles 16-31](/semester-2026/103b014ea263d60a.png)

### 3.3 其它检查

- `tests/check_sources.py`：11 个实例的端口连接、8 组 EDF 依赖、Seg7 封装文件、68 个板级引脚。
- `tests/tb_vga.sv`：VGA 字符寻址与写入回归（修正前在 1 ns 失败，修正后通过）。

## 四、构建结果

| 项目 | 结果 |
| --- | --- |
| 比特流 | `output/CSSTE.bit` |
| 时序 | WNS = +0.534 ns，TNS = 0，WHS = +0.243 ns（仅约束 100 MHz 主时钟；分频 / 手动时钟与外部 IO 未约束） |
| DRC | 0 Error |

## 五、上板验收步骤（未实测）

1. 下载 `output/CSSTE.bit`，接 VGA 显示器；`SW[8]=1, SW[2]=0, SW[10]=0`，按 RESET。
2. `SW[7:5]=111` 数码管显示 PC（复位后 `00000000`），`010` 显示指令（`00100093`），`100` 显示 ALU 结果（`00000001`）。
3. `SW[10]` 每拨动一次（0→1）执行一条指令，PC 按 4 递增，到 `0000007C` 后回到 0；对照上表核对 ALU 结果。
4. `SW[8]=0, SW[2]=1` 自动慢速运行；VGA 同步显示 PC、指令、ALU 结果。
