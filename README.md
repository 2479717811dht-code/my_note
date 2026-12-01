# My Note

lz 是 ZJU 25 级混计的小登。这里放上课记的笔记、实验报告，以及复习时整理的一些东西。

笔记站：**[2479717811dht-code.github.io/my_note](https://2479717811dht-code.github.io/my_note/)**

这学期新整理的内容在 [2026 秋冬](Guide/semester.md)：计组期末资料和实验、概率统计题库、ADS 讨论题，还有普物 II 的公式和实验记录。

## 放在哪

- `Theory/`：课程笔记和复习资料。
- `Lab/`：实验与课程作业。
- `Guide/`：课程导航。
- `Break/`：杂七杂八。

有些笔记整理时用了 AI，里面可能有错，别照单全收。发现问题可以提 issue 或直接改。

## 本地看

需要 Node.js 20 或更高版本。

```sh
npm ci
npm run docs:dev
```

构建用 `npm run docs:build`。推送到 `main` 后，GitHub Actions 会更新站点。

校验课程筛选用 `npm test`；完整构建与新增页面检查用 `npm run test:build`。
检查本学期页面的链接、图片、公式及主题编译用 `npm run test:content`。
