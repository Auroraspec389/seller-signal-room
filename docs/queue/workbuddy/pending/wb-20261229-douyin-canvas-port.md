# Task wb-20261229-douyin-canvas-port

## 背景（Yang 已确认此任务）
《阿省仓库大亨》抖音小站投稿：H5 DOM 版已用官方 CLI 打包上传后台并扫码真机预览，
结果黑屏（只有「进入详情」按钮），DOM 内容在小站画布容器里不显示。
需要把游戏移植为抖音小站画布版，在 Yang 的 Windows 本机完成并打包验证。
首期扶持窗口 2026-12-30 截止，优先完成可玩的完整闭环。

## 本机已有资源
- 源码（H5 DOM 版，勿覆盖）：`%USERPROFILE%\Desktop\cat-warehouse-source-v3\douyin-v3\`
  - `index.html`：完整游戏逻辑（开盲盒/合成/订单发货/升级/存档/演示模式）
  - `assets\`：item1-12.png、char0-11.png、tone-*.mp3（预制音效，禁止运行时合成音频）
- 抖音小站 CLI 已安装并已授权登录（douyin-interact-bridge-cli，v1.3.1）
- 抖音小站 Skill 已随 CLI 安装（在 %USERPROFILE%\.agents\skills\ 或 .claude\skills\ 下的
  douyin-interact-bridge-skill），先完整读取其 SKILL.md 及引用文档，按其规范开发

## 任务
1. 读取 douyin-interact-bridge-skill 全部规范；需要模板时运行
   `douyin-interact-bridge-cli template <空目录> --json` 生成 Canvas 2D 参考模板。
2. 新建工程目录 `%USERPROFILE%\Desktop\douyin-canvas\`，把游戏移植为画布版：
   - 竖屏，首屏即玩（Feed 安全区内单击可操作），按 Skill 规范上报首屏就绪
     （dy.deferFeedReady 回调或 dy.reportFirstSceneReady）
   - 保留玩法闭环：金币、货架格子（12 格）、进货、开盲盒、点选合成、订单发货、
     升级（叉车/打包/供货/推广）、音效开关；数值与文案以 index.html 为准
   - 复用 assets 图片与 tone-*.mp3；禁止 createOscillator 等运行时音频生成
   - 视觉：奶油底色、低饱和、物品图清晰，文字不挤压；参考原版布局
   - 存档按 Skill 规范（dy 云存档或其推荐方式）；演示/自动游玩模式如规范支持则保留，
     不支持可去掉，但首屏不能是静态图
3. 运行 `douyin-interact-bridge-cli check <工程目录> --json`，按 errors 逐项修复，
   直到 check 通过（warnings 记录即可）。
4. 运行 `douyin-interact-bridge-cli pack <工程目录> --json` 打包成功。
5. 如 CLI 有模拟器预览（preview），运行并截图保存到工程目录 preview.png；
   截图检查首屏画面完整、文字可见、按钮可点区域合理。

## 交付（写进 result 文件）
- 工程目录、打包 ZIP 的完整路径与大小
- check/pack 的完整原始输出（报错原文不要改写）
- preview 截图路径（如有）及你对首屏的自检结论
- 未解决的问题清单

## 限制
- 不发布、不提交投稿、不上传后台（上传和发布由 Muse 经 Yang 确认后操作）
- 不登录任何新账号、不处理密码/验证码、不付费
- 不修改任务范围外的文件；原 H5 源码目录只读参考，不要覆盖
- 遇到需要 Yang 本人操作的步骤，停下记录，不要绕过
