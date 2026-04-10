# Minecraft: Trading Era Landing Page

这是一个纯静态 landing page，适合课堂展示、本地预览和 GitHub Pages 部署。

## 文件结构

```text
.
├─ assets/
│  └─ screens/
├─ .github/
│  └─ workflows/
│     └─ deploy-pages.yml
├─ doc.pdf
├─ index.html
├─ script.js
└─ styles.css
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

1. 把整个项目上传到 GitHub 仓库。
2. 确保默认分支是 `main` 或 `master`。
3. 进入仓库 `Settings -> Pages`。
4. 在 `Source` 里选择 `GitHub Actions`。
5. 推送代码后，仓库内置的 `.github/workflows/deploy-pages.yml` 会自动部署。

## 内容来源

- 页面文案基于 `doc.pdf` 中的项目说明、竞争分析和用户研究整理。
- 页面截图来自 `figs/`，已复制到 `assets/screens/` 并统一为 ASCII 文件名，便于本地和线上部署。
