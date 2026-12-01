# Gaoge Han 个人学术主页

双击 index.html 即可本地预览。所有文本使用 UTF-8 编码。

## 在 GitHub 更新

- News：编辑 news.js，复制一条记录到数组开头，修改日期和正文。前三条默认显示，其余自动归入 Earlier news。
- 论文：编辑 publications.js，复制一条记录，修改标题、作者、会议和资源链接。留空的链接会自动隐藏。可用 GitHub 的 Add file → Upload files 上传论文配图或 PDF 到 assets，再填写 assets/文件名。
- 简介、研究方向、经历和联系信息：编辑 index.html。更新简历可替换 assets/curriculum_vitae.pdf。
- 发布：将本目录内的文件放在 GitHub Pages 的发布目录，保留 assets 目录结构。如果使用 main 分支根目录发布，在 Settings → Pages 选择 Deploy from a branch、main 和 /(root)。保留原有自定义域名的 CNAME。以后提交到发布分支即可更新。

论文的 topic 决定筛选分类，conference_short 决定会议或期刊计数（末尾年份会自动去除）。ccfA 为 true 表示该论文属于 CCF A。一作总数由作者提供，在 render.js 的 count 文案中更新。仅在 News 中提及的成果不会重复加入论文统计。
