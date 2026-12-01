---
title: "Project 5：Shopping With Coupons"
outline: [2, 3]
---

# Project 5: Shopping With Coupons

> 整理自本地课程资料，原稿更新于 2026-11-14。文中的测试结果、实验读数均沿用原稿。


## 第1章 问题描述

### 1.1 任务与输入输出

Shopping With Coupons 给定 N 种商品、N 种优惠券以及预算 D。商品和优惠券可以重复参与购买，但同一个带下标的商品与优惠券配对只能使用一次。每次只使用一张券，实付费用为商品价格减去券值。要求先使购买件数最多，再在这一件数下使剩余预算最多。

本报告依据本目录 Question.txt 的配对购买规则建立模型。购买机会由商品下标和优惠券下标共同确定；没有额外加入不限次数的无券原价购买操作。不同输入位置即使数值相同，也必须保留为不同商品或优惠券。

| 参数 | 范围或保证 |
| --- | --- |
| N | 1 至 100000 |
| D | 1 至 1000000 |
| 价格 p、券值 c | 正整数，最大 1000000000 |
| 正费用保证 | 最大券值严格小于最低商品价格 |
| 输入 / 输出 | 单个测试案例 / 最大件数与最大余款 |

题目文件中的指数因纯文本换行而拆开，本项目将其还原为 N≤10⁵、D≤10⁶、价格与券值≤10⁹。程序只从标准输入读取数据，成功时标准输出只有两个整数，不附菜单、计时信息或解释文字。

### 1.2 数学模型

令 xᵢⱼ 表示是否购买商品 i 与优惠券 j 的组合。每个变量只能取 0 或 1；不同配对之间没有商品总量或优惠券总量约束。先最大化所有 xᵢⱼ 的和，再在其最优值下最小化总费用。这个独立性是后续贪心成立的前提。

$$
w_{ij}=p_i-c_j>0,\qquad x_{ij}\in\{0,1\},\qquad \sum_{i=1}^{N}\sum_{j=1}^{N}w_{ij}x_{ij}\le D.
$$

例如价格 [5,5]、优惠券 [4,4] 对应四个费用为 1 的购买机会，而不是一个。另一方面，N=1 时只有一个合法配对；即使剩余预算充足，也不能再次使用这一对。

### 1.3 样例解释

```text
Input
4 30
12 20 15 10
9 6 8 7

Output
8 2
```

把样例的 16 个费用排序，前八项为 1、2、3、3、4、4、5、6，总费用 28。第九项仍是 6，剩下的 2 元无法承担，因此最大件数为 8，最大余款为 2。两种费用同为 6 的配对可以任选一个，件数和余款均不受影响。

| 价格 / 券值 | 9 | 8 | 7 | 6 |
| --- | --- | --- | --- | --- |
| 10 | 1 | 2 | 3 | 4 |
| 12 | 3 | 4 | 5 | 6 |
| 15 | 6 | 7 | 8 | 9 |
| 20 | 11 | 12 | 13 | 14 |

## 第2章 算法设计与分析

### 2.1 从全量排序到惰性多路归并

直接生成 N² 个配对费用并排序，最容易理解，也适合作为小规模测试基准。但 N=100000 时有 10¹⁰ 个配对；仅以每项 8 字节存储就约需 80 GB（约 74.5 GiB），尚未计排序开销。正式程序必须避免生成完整矩阵。

本项目先用原地堆排序把商品价格排成非降序。对固定优惠券 j，依次访问排序后的商品，费用 p₁−cⱼ、p₂−cⱼ、…、pₙ−cⱼ 也非降。这样问题成为 N 条有序序列的归并。最小堆为每条有效序列保存一个头部，堆顶就是所有尚未处理配对中的最小费用。优惠券本身无需排序。

| 方案 | 时间 | 空间 | 用途 |
| --- | --- | --- | --- |
| 全配对排序 | O(N² log(N²)) | O(N²) | 小规模 oracle |
| 每次扫描全部头部 | O(N log N + KN) | O(N) | 堆的朴素替代 |
| 最小堆多路归并 | O(N log N + K log N) | O(N) | 正式实现 |

K 为实际购买次数。预算最多 10⁶ 且每次费用至少 1，因此最多只需要处理一百万次购买；这使按需展开的归并适合本题。若预算上限大幅放宽，则可以进一步研究阈值计数与费用求和方案，但本次实现不依赖此类更复杂方法。

### 2.2 堆节点、初始化与更新

Head 节点保存当前商品在有序价格数组中的位置 item、对应券值 coupon，以及 64 位费用 cost。每一张优惠券分别建立一条序列；相同券值的节点不会去重。商品位置只会向后推进，所以同一配对不会再次入堆，不需要 N² 的 visited 数组。

初始化时读取全部价格并排序，然后逐张读入优惠券。如果最低价格减去该券值已超过初始预算，则这条序列完全不可负担，可以直接略去。其余节点写入数组后，自底向上建最小堆，建堆总时间为 O(N)。

每次取堆顶购买，先扣除费用并增加件数，再推进这条序列。如果后继商品存在且费用不超过新余款，就用后继替换堆顶；否则用末尾节点替换堆顶并缩小堆。两种替换都只需向下调整。因为后继费用不小于旧头部，而堆顶原本没有父节点，向上调整没有必要。

### 2.3 伪代码

```text
sort prices in nondecreasing order
heap = []
for each indexed coupon c:
    if prices[0] - c <= D:
        append Head(item=0, coupon=c, cost=prices[0]-c)
heapify(heap)
remaining = D; bought = 0
while heap is not empty and heap.min.cost <= remaining:
    h = heap.min
    remaining -= h.cost; bought += 1
    h.item += 1
    if h.item < N and prices[h.item] - h.coupon <= remaining:
        replace root with the next head of this list
    else:
        replace root with the last head and shrink heap
    sift root down if heap is not empty
print bought, remaining
```

### 2.4 正确性证明

引理一：购买恰好 k 件时，费用最少的方案由全体配对中最便宜的 k 项构成。设一个 k 项方案选中了更贵的配对，却漏掉了某个更便宜的配对。用较便宜者替换较贵者，不改变件数，也不破坏其他配对的合法性，并且不会增加费用。反复交换即可得到最便宜的 k 项；费用相同的配对可以任意排列。

引理二：堆顶是所有仍可能负担的未处理配对中的最小者。初始化为每条有序序列放入第一个元素。归纳地，序列的其余元素均不小于其当前头部；在全部头部中取最小者，也就取到了所有候选元素中的最小者。购买后只推进对应序列，其他序列的头部仍然正确。

引理三：丢弃不可负担的序列后缀不会改变答案。若某个当前头部的费用大于余款 R，其后继费用只会更大；之后余款又只会减少，因此这条序列的所有剩余元素永远无法购买。初始化时的过滤是同一结论在 R=D 时的应用。

定理：算法输出题目要求的最大件数和最大余款。由引理二、三，每次购买都选择尚可购买配对中的最小费用，因此所买 k 项具有引理一中的最小总费用。设停止时已买 K 件：若所有序列耗尽，则不存在更多合法配对；若下一最便宜配对也超过余款，则连最便宜的 K+1 项都超过预算，其他 K+1 项更不可能可行。故 K 最大。又因为 K 项的费用最少，所以 D 减去该费用得到的余款也最大。

终止性：每次循环完成一笔正整数费用的购买，余款至少减少 1，并且推进一个此前未用过的配对。循环次数同时受 D 与 N² 限制，所以必定终止。

### 2.5 复杂度与整数范围

$$
K\le \min\!\left(N^2,\left\lfloor\frac{D}{p_{\min}-c_{\max}}\right\rfloor\right)\le D\le 10^6.
$$

原地堆排序耗时 O(N log N)，读取与建堆为 O(N)，每次购买更新堆为 O(log N)，总时间为 O(N log N+K log N)，N=1 时相应单次操作取常数。空间由 N 个价格和最多 N 个 Head 组成，为 O(N)；不存在依赖 N² 的分配，也没有递归调用。

当前 Windows x64 ABI 中，int 为 4 字节，Head 为 16 字节，两个数组在最大 N 时的有效载荷合计 2000000 字节，约 1.91 MiB。这是数组载荷的理论大小，未包含分配器、标准输入缓冲区、运行库和进程开销，不能当作实测峰值内存。

虽然本题单项差值和最终件数均能落在 32 位有符号整数范围内，程序仍将费用、件数和余款保存为 int64_t，并在减法前转换价格类型。N² 可能达到 10¹⁰，程序不将其存入 int，也不会尝试计算全部配对总费用。输入函数逐位检查上界，避免超大数字在转换阶段溢出。

## 第3章 测试报告

### 3.1 环境与执行方法

| 项目 | 本次实测环境 |
| --- | --- |
| 系统 | Windows-11-10.0.26200-SP0 |
| CPU | 运行时未提供型号（未推断） |
| 编译器 | clang version 23.1.4 (https://github.com/llvm/llvm-project 7a941dfb2877a0b8cf30323fefa85ad019e0b0f5) |
| 编译选项 | -std=c11 -O2 -Wall -Wextra -Wpedantic -Werror |
| Python | 3.13.17 (main, Oct 23 2026, 16:13:12) [MSC v.1944 64 bit (AMD64)] |
| 测试随机种子 | 20261114 |
| 记录时间（UTC） | 2026-11-14T08:41:13 |
| clang.exe 验证状态 | 984 / 984 通过，失败 0 |
| gcc.exe 兼容验证 | 984 / 984 通过，失败 0 |

性能记录对应 clang version 23.1.4，主测试记录对应 clang.exe，兼容性复测记录对应 gcc.exe。本项目同时验证了用户现有的 tdm64 GCC 4.9.2。旧版 MinGW 默认采用旧式 MSVCRT 的格式宏，源码在该平台启用 ANSI 标准输出实现，确保 inttypes.h 的格式符与 C11 严格检查一致。主测试与兼容性复测分别保留记录，性能表只引用上表所列编译器的实测数据。

测试使用 Python 标准库启动真实的编译后二进制，检查退出码、标准输出和标准错误。Windows 的 CRLF 与 LF 在比较时统一，其余输出格式仍须完全匹配。固定数据保存在 data 中，随机与极限数据由脚本确定性生成，逐项结果保存在 results/test_summary.json。

### 3.2 固定测试用例

| 用例文件（.in/.out） | 预算 | 预期输出 | 检查目的 |
| --- | --- | --- | --- |
| sample | 30 | 8 2 | 题目样例 |
| single_unaffordable | 7 | 0 7 | 一件也买不起 |
| single_exact | 8 | 1 0 | 预算恰好用完 |
| single_exhausted | 100 | 1 92 | 配对用尽仍有余款 |
| duplicate_identities | 10 | 4 6 | 重复数值保留身份 |
| duplicate_partial | 3 | 3 0 | 重复数值部分购买 |
| leftover_tiebreak | 6 | 2 2 | 同件数最大余款 |
| same_item_multiple_coupons | 3 | 2 0 | 同商品可用不同券 |
| same_coupon_multiple_items | 3 | 2 0 | 同券可用于不同商品 |
| unsorted | 12 | 4 3 | 输入未排序 |
| expensive | 1000000 | 0 1000000 | 大数且全部不可负担 |
| large_values_small_difference | 3 | 3 0 | 接近 10⁹ 的小差值 |

固定用例的字面预期值先由完整配对排序核对；N≤3 的用例再用子集穷举核对，避免测试数据本身的算术错误。每组完整输入与输出都能直接取用，不依赖报告中被省略的价格列表。

### 3.3 独立参考算法与覆盖范围

子集 oracle 逐个配对展开“选或不选”的全部状态，直接比较 (购买件数, 剩余预算) 的字典序，完全不依赖贪心或堆。在 N=1、2 时，穷尽价格字母表 {3,4}、券值字母表 {1,2} 的所有多重集合以及预算 1 至 16，共 208 例；另有 40 个 N=3 的随机案例，每例枚举 2⁹ 个选择。

全配对 oracle 列出并用 Python 内置排序排列所有费用，再求可负担前缀。600 个随机案例的 N 介于 1 与 40，包含重复值以及接近 10⁹ 的价格。此 oracle 与正式实现共享“便宜优先”的数学模型，但不共享堆、推进指针或 C 排序代码；子集 oracle 进一步独立验证贪心模型。

变形测试检查三种关系：分别打乱价格与券值时答案不变；给两者同时加相同常数时答案不变；把价格、券值和预算同时乘 2 时件数不变且余款翻倍。只有变形后仍满足题目数值上限的数据才执行，因此总变形数由固定种子和范围检查共同确定。

| 测试分组 | 通过数量 |
| --- | --- |
| all_pairs_random | 600 |
| fixed | 12 |
| invalid_input | 14 |
| limits | 5 |
| metamorphic | 101 |
| parsing | 2 |
| structured_histogram | 2 |
| subset_exhaustive | 208 |
| subset_random | 40 |

极限用例包括 N=100000、D=1000000 且每次费用为 1（输出 1000000 0），全部不可负担（输出 0 1000000），单价为 2 的余数检查，以及 N=999 时全部 998001 个配对买完后仍剩 1999。另加入 N=1000 与 100000 的阶梯费用，用三角形频数分布直接计算答案；两者在预算一百万时均输出 10400 40。

输入检查覆盖 EOF 结尾、制表符、CRLF、前后空白，以及 14 组空输入、越界 N/D、缺少券值、券值不小于最低价、负数、越界价格、额外 token、混入字母与极长数字等非法情况。非法输入检查属于实现健壮性补充，不把它们计作题目规定的合法案例。

### 3.4 验证范围与限制

本次所有测试均在本机通过。测试并不构成对全部输入空间的穷举；正确性证明负责覆盖一般情况，子集与随机对照负责暴露实现偏差。尚未提交课程或 PAT 在线评测，也未在其他操作系统实际运行，因此不宣称官方 AC 或跨平台实测通过。

## 第4章 实验结果与讨论

### 4.1 测量协议

每个性能案例先做 1 次不计入统计的预热，再独立启动进程测量 7 次。计时使用 Python perf_counter_ns，起点在启动子进程之前，终点在获取输出之后，包含进程创建、输入传输、解析、排序、堆操作与输出。表中给出中位数及最小值、最大值，不将其解释为纯算法内核耗时。

构造输入的 Python 时间不计入测量。每一次预热与正式测量都核对返回答案。unit 家族费用全为 1，答案由 min(N²,D) 直接给出；stair 家族价格为 N+2 至 2N+1、券值为 2 至 N+1，费用 t 的出现次数为 min(t,2N−t)，参考答案由频数求和得到；unaffordable 全部买不起；budget 家族固定 N 改变预算。

| 案例 | N | K | 中位/ms | 最小/ms | 最大/ms |
| --- | --- | --- | --- | --- | --- |
| unit_100 | 100 | 10000 | 12.608 | 11.322 | 67.696 |
| unit_1000 | 1000 | 1000000 | 24.042 | 23.227 | 25.705 |
| unit_10000 | 10000 | 1000000 | 26.083 | 24.846 | 26.620 |
| unit_50000 | 50000 | 1000000 | 32.535 | 32.432 | 36.242 |
| unit_100000 | 100000 | 1000000 | 40.541 | 38.204 | 42.464 |
| stair_1000 | 1000 | 10400 | 14.258 | 12.523 | 15.920 |
| stair_10000 | 10000 | 10400 | 17.806 | 17.067 | 19.243 |
| stair_50000 | 50000 | 10400 | 37.182 | 35.834 | 38.809 |
| stair_100000 | 100000 | 10400 | 69.208 | 63.526 | 75.898 |
| unaffordable_100000 | 100000 | 0 | 58.129 | 56.347 | 60.570 |
| budget_1000 | 100000 | 1000 | 28.447 | 27.238 | 29.731 |
| budget_10000 | 100000 | 10000 | 29.458 | 27.094 | 29.890 |
| budget_100000 | 100000 | 100000 | 29.291 | 28.189 | 30.704 |

### 4.2 结果分析

unit_100000 在 N=100000、K=1000000 下的中位耗时为 40.541 ms；stair_100000 的中位耗时为 69.208 ms。两者虽然购买次数差异较大，时间并不与 K 简单成比例：相同费用下，堆的向下调整常在比较后立即停止；阶梯输入则包含更多不同费用与价格排序工作。

unaffordable 用例虽然 K=0，仍必须读取全部数据并排序价格，且输入中每个价格有十位数字。它与 unit 家族的差异同时包含输入长度与排序行为，不能仅归因于堆。固定 N 的 budget 家族也受到进程启动、输入处理和调度噪声影响；这些时间只能用于描述本机在当前构造下的实际延迟。

本实验未尝试从少量墙钟时间拟合并“证明”渐进复杂度，也没有报告跨机器加速比、实测峰值 RSS 或在线评测时间。理论分析给出最坏上界，实验记录展示特定数据下的实现行为。全部逐次数据保留在 benchmark_raw.csv，可用于重新计算统计量。

### 4.3 边界设计带来的收益

首先，正费用使预算本身成为输出敏感的循环上界；不需要遍历大量永远买不起的配对。其次，每条券序列只保存一个头部，把空间从平方级降低到线性级。再次，用根替换而不是先弹出再插入，使每次循环只做一次向下调整。最后，在余款不足时立即丢弃该序列，使后续堆规模可能进一步缩小。以上优化都保留了清晰的正确性不变式。

## 第5章 总结与复现

本项目把优惠券购物形式化为独立配对的双目标选择问题，用交换论证确定“最便宜前缀”的最优性，再以最小堆惰性归并实现。程序避免构造 N² 价格矩阵，在题目预算限制下将实际购买次数控制在一百万以内。重复价格与券值、配对耗尽和最大余款均在模型与实现中得到明确处理。

验证采用子集穷举、全配对排序、结构化频数与变形关系的互补组合。报告中的通过数量和时间表来自当前项目的 JSON/CSV 记录；生成脚本读取这些记录，避免手工转抄实验数字。

```text
powershell -File scripts/build.ps1
python tests/test_solver.py
python scripts/benchmark.py --repeats 7
python scripts/make_report.py
python scripts/verify_pdf.py
python scripts/package.py
```

原始依据为 Question.txt。目录组织与 PDF 版式参考同课程 Project 3、Project 4；未复用其测试结果或算法结论。源码、数据、脚本、报告及结果随提交包一并提供，未制作 PPT。

## 附录：完整 C 源码

```c
/* Shopping With Coupons - C11, standard input/output, no external libraries.
 * Each indexed (item, coupon) pair is a distinct, single-use opportunity.
 * Sorting prices gives one nondecreasing list per coupon. A min-heap merges
 * these lists lazily; an exchange argument proves the cheapest prefix optimal.
 */
/* Older MinGW defaults to the legacy MSVCRT printf dialect. Select its ANSI
 * implementation so inttypes.h uses standard C99/C11 format specifiers.
 */
#if defined(__MINGW32__) && !defined(__USE_MINGW_ANSI_STDIO)
#define __USE_MINGW_ANSI_STDIO 1
#endif
#include <ctype.h>
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

enum { MAX_N = 100000, MAX_D = 1000000, MAX_VALUE = 1000000000 };

typedef struct {
    int item;                 /* current position in the sorted price array */
    int coupon;               /* value of this list's indexed coupon */
    int64_t cost;
} Head;

/* Reject missing, malformed, negative, or oversized integers without overflow.
 * scanf("%d") alone cannot reliably reject oversized numeric input.
 */
static int read_positive(int limit, int *out)
{
    int ch, value = 0;
    do {
        ch = getchar();
    } while (ch != EOF && isspace((unsigned char)ch));
    if (ch < '0' || ch > '9') return 0;
    do {
        int digit = ch - '0';
        if (value > (limit - digit) / 10) return 0;
        value = value * 10 + digit;
        ch = getchar();
    } while (ch >= '0' && ch <= '9');
    if (ch != EOF && !isspace((unsigned char)ch)) return 0;
    if (value < 1 || value > limit) return 0;
    *out = value;
    return 1;
}

/* In-place heapsort gives a guaranteed O(N log N) bound, even for duplicates
 * or already sorted input. The max-heap places largest values at the end.
 */
static void price_sift_down(int *prices, int size, int root)
{
    int value = prices[root];
    while (root * 2 + 1 < size) {
        int child = root * 2 + 1;
        if (child + 1 < size && prices[child + 1] > prices[child]) ++child;
        if (prices[child] <= value) break;
        prices[root] = prices[child];
        root = child;
    }
    prices[root] = value;
}

static void sort_prices(int *prices, int n)
{
    int i;
    for (i = n / 2; i > 0; --i) price_sift_down(prices, n, i - 1);
    for (i = n - 1; i > 0; --i) {
        int temp = prices[0];
        prices[0] = prices[i];
        prices[i] = temp;
        price_sift_down(prices, i, 0);
    }
}

/* All changes replace/remove the root. A new head in the same coupon list
 * never costs less, so only sift-down is needed (including equal costs).
 */
static void head_sift_down(Head *heap, int size, int root)
{
    Head value = heap[root];
    while (root * 2 + 1 < size) {
        int child = root * 2 + 1;
        if (child + 1 < size && heap[child + 1].cost < heap[child].cost) ++child;
        if (heap[child].cost >= value.cost) break;
        heap[root] = heap[child];
        root = child;
    }
    heap[root] = value;
}

int main(void)
{
    int n, budget, i, size = 0, ok = 0;
    int *prices = NULL;
    Head *heap = NULL;
    int64_t remaining, bought = 0;

    if (!read_positive(MAX_N, &n) || !read_positive(MAX_D, &budget)) goto done;
    prices = (int *)malloc((size_t)n * sizeof(*prices));
    heap = (Head *)malloc((size_t)n * sizeof(*heap));
    if (prices == NULL || heap == NULL) goto done;
    for (i = 0; i < n; ++i) {
        if (!read_positive(MAX_VALUE, &prices[i])) goto done;
    }
    sort_prices(prices, n);
    for (i = 0; i < n; ++i) {
        int coupon;
        int64_t cost;
        if (!read_positive(MAX_VALUE, &coupon) || coupon >= prices[0]) goto done;
        cost = (int64_t)prices[0] - coupon;
        /* Unaffordable now implies unaffordable forever. Keep one head for
         * EVERY affordable coupon entry, even if its numeric value repeats.
         */
        if (cost <= budget) {
            heap[size].item = 0;
            heap[size].coupon = coupon;
            heap[size].cost = cost;
            ++size;
        }
    }
    /* The input contract is one case, so reject extra non-whitespace tokens. */
    do {
        i = getchar();
    } while (i != EOF && isspace((unsigned char)i));
    if (i != EOF || ferror(stdin)) goto done;

    for (i = size / 2; i > 0; --i) head_sift_down(heap, size, i - 1);
    remaining = budget;
    while (size > 0 && heap[0].cost <= remaining) {
        Head next = heap[0];
        remaining -= next.cost;
        ++bought;
        ++next.item;
        if (next.item < n) {
            next.cost = (int64_t)prices[next.item] - next.coupon;
        }
        if (next.item < n && next.cost <= remaining) {
            heap[0] = next;
        } else {
            /* The list is exhausted or its entire suffix is unaffordable. */
            --size;
            if (size > 0) heap[0] = heap[size];
        }
        if (size > 0) head_sift_down(heap, size, 0);
    }
    printf("%" PRId64 " %" PRId64 "\n", bought, remaining);
    ok = 1;
done:
    free(heap);
    free(prices);
    if (!ok) fputs("Invalid input or insufficient memory.\n", stderr);
    return ok ? EXIT_SUCCESS : EXIT_FAILURE;
}

```
