# Task wb-20261230-douyin-canvas-fix1

## 背景（Yang 已确认此任务）
画布版已上传抖音小站后台并扫码真机试玩（账号「抹茶」），结果：
- Feed 首屏正常显示，开盲盒可玩（盲盒开出潮流T恤，金币/订单/货架正常）
- 问题1：点击「开启完整仓库」按钮（dy.enterDetail 自绘入口）真机无反应，
  模拟器六步操作却全部 passed —— 真机与模拟器行为不一致
- 问题2：界面只占屏幕上半部分，下半部分大片空白，布局没有铺满

## 任务（工程目录 %USERPROFILE%\Desktop\douyin-canvas\）
1. 排查 enterDetail 真机无反应：对照 Skill 规范（container.md / canvas2d.md /
   checklist.md）核对详情入口的正确接法（自绘入口 vs 宿主按钮、detailEntry 分包
   配置、openplay.json、点击命中区是否被宿主互动列/安全区遮挡）。
2. 修复策略二选一，优先保证真机可玩：
   a. 若能按规范修好详情入口且模拟器 actions 复测通过，保留详情页；
   b. 若真机行为不可靠，去掉对详情页的依赖：Feed 内补齐出售模式、重新开始、
      玩法说明，按钮改为 Feed 内功能或直接移除，不留点了没反应的按钮。
   无论哪种，Feed 内必须能完整玩：进货/盲盒/合成/发货/升级/出售/音效。
3. 修复布局空白：按真实设备高度（安全区）缩放/居中布局，内容铺满可用区域，
   不出现下半屏大片空白；右侧宿主互动列仍避让。
4. 重新运行 check（0 errors）与 pack，模拟器 --dpr both --actions 复测，
   首屏截图保存 preview2.png 并看图自检（铺满、无挤压、无遮挡）。

## 交付（写进 result 文件）
- enterDetail 无反应的原因判断与采用的修复策略
- 新 ZIP 完整路径、大小、SHA-256
- check/pack 原始输出、模拟器 actions 结果、preview2.png 路径与自检结论

## 限制
- 不发布、不提交投稿、不上传后台（Muse 经 Yang 确认后操作）
- 不登录新账号、不处理密码/验证码、不付费
- 只改 douyin-canvas 工程，不动原 H5 源码
