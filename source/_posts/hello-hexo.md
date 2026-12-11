---
title: 博客重建完成
date: 2026-12-11 19:30:00
tags:
  - 博客
categories:
  - 博客搭建
---
博客已经迁移为 Hexo 源码结构：以后只需要往 `source/_posts/` 里放 Markdown 文件，GitHub Actions 就会自动构建并发布到 GitHub Pages。

<!-- more -->

## 如何新增文章

1. 在 `source/_posts/` 下新建一个 `.md` 文件，文件名会成为文章 URL 的一部分，建议使用英文短横线命名，例如 `hexo-writing-guide.md`。
2. 在文件开头写好 front-matter（标题、日期、标签、分类）。
3. 提交并推送到 `master` 分支，等待 Actions 完成，站点会自动更新。

这篇是示例文章，确认发布流程正常后可以直接删除。

## 这篇文章的源码

```markdown
---
title: 博客重建完成
date: 2026-12-11 19:30:00
tags:
  - 博客
categories:
  - 博客搭建
---
```
