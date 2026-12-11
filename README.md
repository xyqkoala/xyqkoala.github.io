# Koala Xu的随笔

Hexo + 自定义极简主题。站点地址：<https://xyqkoala.github.io/>

界面为单栏排版：只保留文章列表、文章页、归档和关于页；不加载评论、搜索、标签云或第三方脚本。主题文件位于 `themes/minimal/`，样式在 `themes/minimal/source/css/style.css`。

文章全部放在 `source/_posts/`，推送 Markdown 到 `master` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages，无需在本地运行命令。

## 新增文章

1. 在 `source/_posts/` 下新建 Markdown 文件，例如：

   ```text
   source/_posts/my-first-post.md
   ```

   文件名（不含 `.md`）会决定文章 URL，建议用英文小写和短横线；标题可以在 front-matter 里写中文。

2. 在文件开头添加 front-matter，例如：

   ```markdown
   ---
   title: 我的第一篇文章
   date: 2026-12-12 10:00:00
   tags:
     - Hexo
     - 博客
   categories:
     - 杂记
   ---

   这里是正文。

   <!-- more -->

   “more” 之后的内容只会在文章详情页显示。
   ```

   字段说明：
   - `title`：文章标题，必填。
   - `date`：发布时间，决定文章排序和 URL 中的日期，建议必填。
   - `tags`：标签，可以写多个。
   - `categories`：分类，可以写多个；写成列表可以实现多级分类。

3. 提交并推送到 `master`：

   ```bash
   git add source/_posts/my-first-post.md
   git commit -m "post: 我的第一篇文章"
   git push origin master
   ```

4. 在仓库的 **Actions** 页面等待 `Deploy Hexo site to GitHub Pages` 跑完，刷新 <https://xyqkoala.github.io/> 即可看到新文章。

也可以使用脚手架命令生成文章（需要本地已安装 Node.js 20.19+ 和依赖）：

```bash
npm install
npm run new -- "我的第一篇文章"
```

## 文章图片

已开启 Hexo 的文章资源文件夹（`post_asset_folder: true`）。在 Markdown 文件旁边建一个同名文件夹放图片：

```text
source/_posts/my-first-post.md
source/_posts/my-first-post/picture.png
```

正文中用相对路径引用：

```markdown
![图片说明](picture.png)
```

也可以直接使用外链图片，例如 `https://example.com/picture.png`。如果只需要发布纯文字文章，只放一个 `.md` 文件即可。

## 本地预览（可选）

```bash
npm install
npm run server
```

打开 <http://localhost:4000>。只写文章并推送的话，可以完全跳过这一步。

## 目录结构

```text
_config.yml           Hexo 站点配置
package.json          依赖与脚本
scaffolds/            新建文章的模板
source/_posts/        文章（Markdown）
source/about/         关于页
themes/minimal/       自定义单栏极简主题
.github/workflows/    GitHub Actions 自动构建发布
```

`node_modules/`、`public/`、`db.json` 等构建产物已在 `.gitignore` 中忽略，不需要提交。

## 部署说明

- 推送到 `master` 会触发 `.github/workflows/pages.yml`。
- 工作流使用 Hexo 8 + `themes/minimal` 自定义主题，构建后通过 GitHub Pages 官方 Actions 发布。
- 仓库 **Settings → Pages → Build and deployment → Source** 需要设为 **GitHub Actions**。
- 首次部署或手动重跑可以在 Actions 页面选择 `Deploy Hexo site to GitHub Pages` → `Run workflow`。

## 回退

重建前的旧版生成站点保存在 `backup-before-rebuild` tag 中：

```bash
git show backup-before-rebuild:index.html
git checkout backup-before-rebuild
```

该 tag 指向重建前的最后一次提交，仅用于应急回退，不要把它当作日常发布分支。
