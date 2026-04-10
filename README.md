# Minecraft: Trading Era Landing Page

这是一个纯静态 landing page，适合课堂展示、本地预览和 GitHub Pages 部署。

## 文件结构

```text
.
├─ assets/
│  └─ screens/
├─ doc.pdf
├─ index.html
├─ script.js
├─ styles.css
└─ .nojekyll
```

## 本地运行

在项目根目录执行：

```bash
python -m http.server 4173
```

然后访问：

```text
http://localhost:4173
```

## GitHub Pages 部署

这个项目不需要 GitHub Actions。

因为它是纯静态站，最稳的方式是直接从分支发布：

1. 把项目推送到 GitHub 仓库。
2. 进入仓库 `Settings -> Pages`。
3. 在 `Build and deployment` 中选择 `Deploy from a branch`。
4. 分支选择 `main`，目录选择 `/ (root)`。
5. 保存后等待 GitHub Pages 发布。

仓库根目录已经包含 `.nojekyll`，会跳过 Jekyll 处理，直接按静态文件发布。

## 内容来源

- 页面文案基于 `doc.pdf` 中的项目说明、竞争分析和用户研究整理。
- 页面截图来自 `figs/`，已复制到 `assets/screens/` 并统一为 ASCII 文件名，便于本地和线上部署。
