# 任务结果

- 任务 id：wb-20261229-douyin-canvas-port
- 执行时间：2026-12-29 23:55 – 2026-12-30 00:00 +0800（本地时间）
- 状态：成功

说明：因仓库公开，下文原始输出中涉及 Windows 用户名、主目录与本机绝对路径的部分已按隐私要求替换为 `%USERPROFILE%` / `%TEMP%` 占位；其余命令输出、JSON 字段与报错原文逐字保留、未改写。全程未登录任何新账号、未处理密码/验证码、未付费、未上传后台、未发布或投稿；原 H5 源码目录仅只读参考。

## 交付

- 工程目录：`%USERPROFILE%\Desktop\douyin-canvas\`（Canvas 2D，竖屏 720×1560，Feed/详情双场景文件 + 共享 `warehouse.js`）
- 互动内容包 ZIP：`%USERPROFILE%\Desktop\douyin-canvas\.douyin-interact-bridge-cli\douyin-interact-content.zip`
- ZIP 大小：896889 字节（876 KiB，约 0.88 MB）；SHA-256：`f9e9e7dfd668c2ab87bbe5703dee699bb52919db5fd95132947e6f3118c238cb`
- 首屏截图：`%USERPROFILE%\Desktop\douyin-canvas\preview.png`（来自 CLI 内置无头自检 `dpr-1-feed-first-screen.png`，93962 字节）

## 实现要点

1. 完整读取 Skill 主规范与 `container.md`、`canvas2d.md`、`dy.md`、`dom-to-canvas.md`、`resources.md`、`checklist.md`、`preview-selftest.md`、`canvas2d/fast-track.md`，并用 `template` 生成 Canvas 2D 参考模板。
2. 竖屏首屏即玩：Feed 安全区内提供金币、3 个订单发货、12 格货架合成/点选、普通进货、盲盒进货、4 项升级（紧凑行）、音效开关与主题化自绘详情入口「开启完整仓库」（调用 `dy.enterDetail()`）；详情页保留完整布局并增加出售模式、重新开始与玩法说明。数值与中文文案沿用原 `index.html`。
3. 复用原版全部 24 张图片与 8 个 `tone-*.mp3`；音频仅通过 `new Audio()` 播放包内 MP3，无 `createOscillator` 等运行时合成。
4. 同步初始化用 `dy.deferFeedReady()` 上报首屏就绪（模拟器 `scene_7001_mode: explicit`，`first_playable_frame_ms: 89`），通过 `dy.onLifecycleChange` 管生命周期、`dy.watchSafeArea` 与安全区居中避让布局、模板 `cloud-progress.js`（`dy.loadArchive` / `dy.saveArchive`）保存完整进度。
5. 演示/自动游玩模式按任务允许去掉：Feed 首屏本身即完整可玩，不是静态图。

## 自检结论与未解决问题清单

- `check`：0 errors、5 warnings（均为模板带来的静态提示：`perf.three-lifecycle-pause-no-resume` 1 条、`api.escape` 3 条、`api.ignored` 1 条；详见下文原始输出）。
- `pack`：成功，ZIP 896889 字节。
- CLI 内置无头自检（`--dpr both --actions`）：DPR 1 与 DPR 2 六步操作（Feed 开盲盒、选中与合成、点击自绘入口进详情、详情切换出售模式、返回 Feed 再进详情）全部 `passed`，`startup/round_trip/actions` 均 `passed`，`report.errors: []`，`selftest.error: null`；独立详情冷启动 `passed`。
- 首屏看图自检：奶油底色（`#fff6ea`）铺满、低饱和、24 张原版图片均正常显示无方框/乱码；订单、货架、进货、升级与详情入口文字清晰不挤压；按钮完整落在安全区内，与右侧宿主互动列无重叠；DPR 1/DPR 2 构图一致。
- 未解决的问题：
  1. 5 条 check/pack warnings 按任务要求仅记录（`perf.three-lifecycle-pause-no-resume` 来自模板 `main.js` 的静态扫描；其余为 SDK/适配层 `api.*` 静态待核项，模拟器运行无报错）。
  2. 未做真机验证与平台上传/投稿（任务限制，由 Muse 经 Yang 确认后操作）；模拟器与抖音真机能力尚未完全对齐，实际效果以真机为准。
  3. 音效仅在模拟器验证初始化与触发无报错，听感与真机播放未验证。

## 1. `git pull` 原始输出（stdout / stderr）

```text
From https://github.com/Auroraspec389/seller-signal-room
   b8d8b49..6b87cdc  main       -> origin/main
Updating b8d8b49..6b87cdc
Fast-forward
 .../pending/wb-20261229-douyin-canvas-port.md      | 45 ++++++++++++++++++++++
 1 file changed, 45 insertions(+)
 create mode 100644 docs/queue/workbuddy/pending/wb-20261229-douyin-canvas-port.md
```

## 2. `template` 原始输出（stdout）

```json
{
 "ok": true,
 "template": "%TEMP%\dy-canvas-ref-20261229",
 "files": [
  "index.html",
  "openplay.json",
  "main.js",
  "cloud-progress.js",
  "layer-cache.js",
  "scenes/feed.js",
  "scenes/detail.js",
  "detail/assets/",
  "douyin-interact-bridge-sdk.js",
  ".dy/dy.d.ts",
  "fonts/",
  ".gitignore",
  "pointer-coordinates.js",
  "safe-layout.js"
 ],
 "engine": "Canvas 2D",
 "name": "阿省仓库大亨",
 "orientation": "portrait",
 "scenes": [
  "feed",
  "detail"
 ],
 "detail_entry_mode": "self-drawn",
 "next": "这是参考模板，不是用户的工程：照它在用户的工程目录里建互动内容。main.js 管场景切换、安全区布局和 Ready（dy.deferFeedReady），Feed 玩法写在 scenes/feed.js（只用点按），详情玩法写在 scenes/detail.js，详情专属素材放 detail/assets/，openplay.json 的 detailEntry 开启分包。用 preview 查切页，加 --scene detail 模拟详情冷启动。 Feed 模板提供可运行的自绘详情入口示例。生成作品时请按游戏主题自由设计更有吸引力的按钮外观与行动号召文案（不要照抄模板矩形与「进入详情」占位字），并用操作用例实际点击它。"
}
```

## 3. `check` 完整原始输出

### 3.1 首版 `douyin-interact-bridge-cli check <工程目录> --json`（退出码 0）

stdout:

```json
{
 "ok": true,
 "project": "%USERPROFILE%\\Desktop\\douyin-canvas",
 "kind": "h5",
 "engine": "Canvas 2D",
 "name": "阿省仓库大亨",
 "orientation": "portrait",
 "width": 720,
 "height": 1560,
 "files": 45,
 "bytes": 948697,
 "feed_orientation": "portrait",
 "uses_sdk": true,
 "product_bytes": 1118333,
 "product": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\build",
 "errors": [],
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 363,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 66,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 72,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-chunks/index.js",
   "line": 670,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 837,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "timings": {
  "source_check_ms": 99,
  "convert_ms": 132,
  "validate_ms": 382,
  "container_probe_ms": 399,
  "zip_ms": 22
 },
 "next": "把 warnings 逐条告诉用户；用 preview <工程目录> 在本地模拟器里预览，用 pack 打成互动内容包；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "package": {
  "zip_bytes": 896891,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1114671,
   "compressed_bytes": 888989,
   "largest_files": [
    {
     "path": "fonts/NotoSansSC-Subset.ttf",
     "unpacked_bytes": 103880,
     "compressed_bytes": 70103
    },
    {
     "path": "game.js",
     "unpacked_bytes": 206189,
     "compressed_bytes": 69787
    },
    {
     "path": "assets/item12.png",
     "unpacked_bytes": 41139,
     "compressed_bytes": 41159
    },
    {
     "path": "assets/char0.png",
     "unpacked_bytes": 37534,
     "compressed_bytes": 37509
    },
    {
     "path": "assets/char10.png",
     "unpacked_bytes": 37017,
     "compressed_bytes": 37022
    }
   ]
  },
  "subpackages": [
   {
    "name": "detail",
    "root": "detail/",
    "unpacked_bytes": 3662,
    "compressed_bytes": 1484,
    "largest_files": [
     {
      "path": "detail/dy-web-chunks/detail-QHNZXPOB.js",
      "unpacked_bytes": 3428,
      "compressed_bytes": 1270
     },
     {
      "path": "detail/game.js",
      "unpacked_bytes": 234,
      "compressed_bytes": 214
     }
    ]
   }
  ]
 },
 "asset_budget": {
  "version": 1,
  "scope": "package_texture_inventory",
  "packages": [
   {
    "name": "main",
    "root": "",
    "image_count": 24,
    "decoded_rgba8_bytes": 2457600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "assets/char0.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37534,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char1.png",
      "width": 160,
      "height": 160,
      "file_bytes": 28543,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char10.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37017,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char11.png",
      "width": 160,
      "height": 160,
      "file_bytes": 21111,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char2.png",
      "width": 160,
      "height": 160,
      "file_bytes": 27293,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char3.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26401,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char4.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29220,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char5.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29215,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char6.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26066,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char7.png",
      "width": 160,
      "height": 160,
      "file_bytes": 35447,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     }
    ]
   },
   {
    "name": "detail",
    "root": "detail/",
    "image_count": 0,
    "decoded_rgba8_bytes": 0,
    "estimated_texture_bytes": null,
    "largest_images": []
   }
  ],
  "unestimated": []
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "ea3bee8db1c4c302e5e76b2ad5f5037c3d7c4abce6473fa66ff67ca29361db23",
  "device_validation": "not_verified",
  "limitations": [
   "动态参数及间接调用不能由静态检查完全确定",
   "带 catch 的构造器调用仅标记待验证，不证明降级有效",
   "仅检查已登记的语言差异，不替代真机验收"
  ],
  "findings": []
 },
 "container": {
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "status": "passed",
  "environment": "node-vm",
  "device_validation": "not_verified",
  "node_version": "v22.23.4",
  "v8_version": "12.4.254.21-node.57",
  "language_policy_version": 1,
  "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据",
  "booted": true,
  "ready_7001": true,
  "feed_frames": 2,
  "detail_frames": 1,
  "draw_calls": 356,
  "draw_2d_calls": 356,
  "canvas_churn": {
   "feed": {
    "sampled_frames": 40,
    "simulated_ms": 660,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "detail": {
    "sampled_frames": 39,
    "simulated_ms": 656,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "interaction_coverage": "not_driven"
  },
  "platform_ready": true,
  "leaked_blob_files": 0,
  "detail_triggered": true
 },
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-29T15:57:40Z",
  "kind": "h5",
  "engine": "h5-canvas",
  "cli_version": "1.3.1",
  "cli_channel": "release",
  "cli_commit": "bda22a8",
  "sdk_version": "3.0.0",
  "sdk_sha256": "4df1d1d96708",
  "h5_adapter_version": "0.1.0",
  "h5_adapter_sha256": "4fbbedee762d",
  "skill_version": "1.3.1",
  "check_rules_version": 1,
  "language_policy_version": 1
 },
 "canvas2d": {
  "profile": "api-policy-v4",
  "mapping": "references/canvas2d/canvas2d-compat.md",
  "summary": "扫描 4 个 Canvas 2D 文件，发现 0 个错误、0 条提醒",
  "apis": [],
  "files": [
   {
    "file": "layer-cache.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "main.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "safe-layout.js",
    "uses": [
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.measureText"
    ]
   },
   {
    "file": "warehouse.js",
    "uses": [
     "CanvasRenderingContext2D.drawImage",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.setTransform"
    ]
   }
  ]
 },
 "api_compatibility": {
  "status": "requires_review",
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "evidence_snapshot": "2026-12-03",
  "profile": "h5",
  "target": "mobile",
  "device_validation": "not_verified",
  "static": {
   "status": "requires_review",
   "files_checked": 6,
   "files_excluded": 1
  },
  "runtime": {
   "status": "passed",
   "environment": "node-vm",
   "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据"
  },
  "findings": [
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 66,
    "column": 5,
    "expression": "screenCtx.drawImage(canvas2, left, top, right - left, bottom - top, left, top, right - left, bottom - top)",
    "path": "document.createElement()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 72,
    "column": 49,
    "expression": "drawBackground(ctx2, logicalW, logicalH)",
    "path": "document.createElement().getContext()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 666,
    "column": 9,
    "expression": "typeof __douyinInteractBridgeWin.dy.vibrateShort",
    "path": "dy.vibrateShort",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.ignored",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 670,
    "column": 5,
    "expression": "__douyinInteractBridgeWin.dy.vibrateShort({})",
    "path": "dy.vibrateShort",
    "operation": "call",
    "message": "预览空实现不代表真机支持",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 837,
    "column": 80,
    "expression": "_a.call(__douyinInteractBridgeWin.dy, path)",
    "path": "dy",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 838,
    "column": 18,
    "expression": "typeof __douyinInteractBridgeWin.FontFace",
    "path": "window.FontFace",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 848,
    "column": 5,
    "expression": "typeof __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond",
    "path": "dy.setPreferredFramesPerSecond",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   }
  ],
  "total_findings": 7,
  "limitations": [
   "未执行代码分支、跨模块类型流、参数数值与移动真机环境未经验证",
   "静态扫描不推导完整 DOM 合同；启动采样不代表全流程玩法或设备出画"
  ]
 },
 "device_validation": "not_verified"
}
```

stderr:

```text
转换成互动内容产物…
```

### 3.2 修复订单未初始化后的最终版 `check`（退出码 0）

stdout:

```json
{
 "ok": true,
 "project": "%USERPROFILE%\\Desktop\\douyin-canvas",
 "kind": "h5",
 "engine": "Canvas 2D",
 "name": "阿省仓库大亨",
 "orientation": "portrait",
 "width": 720,
 "height": 1560,
 "files": 45,
 "bytes": 948713,
 "feed_orientation": "portrait",
 "uses_sdk": true,
 "product_bytes": 1118349,
 "product": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\build",
 "errors": [],
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 363,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 66,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 72,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-chunks/index.js",
   "line": 670,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 837,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "timings": {
  "source_check_ms": 100,
  "convert_ms": 136,
  "validate_ms": 325,
  "container_probe_ms": 397,
  "zip_ms": 22
 },
 "next": "把 warnings 逐条告诉用户；用 preview <工程目录> 在本地模拟器里预览，用 pack 打成互动内容包；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "package": {
  "zip_bytes": 896889,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1114687,
   "compressed_bytes": 888988,
   "largest_files": [
    {
     "path": "fonts/NotoSansSC-Subset.ttf",
     "unpacked_bytes": 103880,
     "compressed_bytes": 70103
    },
    {
     "path": "game.js",
     "unpacked_bytes": 206189,
     "compressed_bytes": 69787
    },
    {
     "path": "assets/item12.png",
     "unpacked_bytes": 41139,
     "compressed_bytes": 41159
    },
    {
     "path": "assets/char0.png",
     "unpacked_bytes": 37534,
     "compressed_bytes": 37509
    },
    {
     "path": "assets/char10.png",
     "unpacked_bytes": 37017,
     "compressed_bytes": 37022
    }
   ]
  },
  "subpackages": [
   {
    "name": "detail",
    "root": "detail/",
    "unpacked_bytes": 3662,
    "compressed_bytes": 1483,
    "largest_files": [
     {
      "path": "detail/dy-web-chunks/detail-JHSA2T4W.js",
      "unpacked_bytes": 3428,
      "compressed_bytes": 1269
     },
     {
      "path": "detail/game.js",
      "unpacked_bytes": 234,
      "compressed_bytes": 214
     }
    ]
   }
  ]
 },
 "asset_budget": {
  "version": 1,
  "scope": "package_texture_inventory",
  "packages": [
   {
    "name": "main",
    "root": "",
    "image_count": 24,
    "decoded_rgba8_bytes": 2457600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "assets/char0.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37534,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char1.png",
      "width": 160,
      "height": 160,
      "file_bytes": 28543,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char10.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37017,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char11.png",
      "width": 160,
      "height": 160,
      "file_bytes": 21111,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char2.png",
      "width": 160,
      "height": 160,
      "file_bytes": 27293,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char3.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26401,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char4.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29220,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char5.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29215,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char6.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26066,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char7.png",
      "width": 160,
      "height": 160,
      "file_bytes": 35447,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     }
    ]
   },
   {
    "name": "detail",
    "root": "detail/",
    "image_count": 0,
    "decoded_rgba8_bytes": 0,
    "estimated_texture_bytes": null,
    "largest_images": []
   }
  ],
  "unestimated": []
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "79384f1f688d5c7f23a653c1ac1562e5fe6b743ecdb8909b9b1b594173cc35e3",
  "device_validation": "not_verified",
  "limitations": [
   "动态参数及间接调用不能由静态检查完全确定",
   "带 catch 的构造器调用仅标记待验证，不证明降级有效",
   "仅检查已登记的语言差异，不替代真机验收"
  ],
  "findings": []
 },
 "container": {
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "status": "passed",
  "environment": "node-vm",
  "device_validation": "not_verified",
  "node_version": "v22.23.4",
  "v8_version": "12.4.254.21-node.57",
  "language_policy_version": 1,
  "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据",
  "booted": true,
  "ready_7001": true,
  "feed_frames": 2,
  "detail_frames": 1,
  "draw_calls": 413,
  "draw_2d_calls": 413,
  "canvas_churn": {
   "feed": {
    "sampled_frames": 40,
    "simulated_ms": 660,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "detail": {
    "sampled_frames": 39,
    "simulated_ms": 656,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "interaction_coverage": "not_driven"
  },
  "platform_ready": true,
  "leaked_blob_files": 0,
  "detail_triggered": true
 },
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-29T15:58:33Z",
  "kind": "h5",
  "engine": "h5-canvas",
  "cli_version": "1.3.1",
  "cli_channel": "release",
  "cli_commit": "bda22a8",
  "sdk_version": "3.0.0",
  "sdk_sha256": "4df1d1d96708",
  "h5_adapter_version": "0.1.0",
  "h5_adapter_sha256": "4fbbedee762d",
  "skill_version": "1.3.1",
  "check_rules_version": 1,
  "language_policy_version": 1
 },
 "canvas2d": {
  "profile": "api-policy-v4",
  "mapping": "references/canvas2d/canvas2d-compat.md",
  "summary": "扫描 4 个 Canvas 2D 文件，发现 0 个错误、0 条提醒",
  "apis": [],
  "files": [
   {
    "file": "layer-cache.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "main.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "safe-layout.js",
    "uses": [
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.measureText"
    ]
   },
   {
    "file": "warehouse.js",
    "uses": [
     "CanvasRenderingContext2D.drawImage",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.setTransform"
    ]
   }
  ]
 },
 "api_compatibility": {
  "status": "requires_review",
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "evidence_snapshot": "2026-12-03",
  "profile": "h5",
  "target": "mobile",
  "device_validation": "not_verified",
  "static": {
   "status": "requires_review",
   "files_checked": 6,
   "files_excluded": 1
  },
  "runtime": {
   "status": "passed",
   "environment": "node-vm",
   "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据"
  },
  "findings": [
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 66,
    "column": 5,
    "expression": "screenCtx.drawImage(canvas2, left, top, right - left, bottom - top, left, top, right - left, bottom - top)",
    "path": "document.createElement()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 72,
    "column": 49,
    "expression": "drawBackground(ctx2, logicalW, logicalH)",
    "path": "document.createElement().getContext()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 666,
    "column": 9,
    "expression": "typeof __douyinInteractBridgeWin.dy.vibrateShort",
    "path": "dy.vibrateShort",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.ignored",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 670,
    "column": 5,
    "expression": "__douyinInteractBridgeWin.dy.vibrateShort({})",
    "path": "dy.vibrateShort",
    "operation": "call",
    "message": "预览空实现不代表真机支持",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 837,
    "column": 80,
    "expression": "_a.call(__douyinInteractBridgeWin.dy, path)",
    "path": "dy",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 838,
    "column": 18,
    "expression": "typeof __douyinInteractBridgeWin.FontFace",
    "path": "window.FontFace",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 848,
    "column": 5,
    "expression": "typeof __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond",
    "path": "dy.setPreferredFramesPerSecond",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   }
  ],
  "total_findings": 7,
  "limitations": [
   "未执行代码分支、跨模块类型流、参数数值与移动真机环境未经验证",
   "静态扫描不推导完整 DOM 合同；启动采样不代表全流程玩法或设备出画"
  ]
 },
 "device_validation": "not_verified"
}
```

stderr:

```text
转换成互动内容产物…
```

## 4. `pack` 完整原始输出

### 4.1 首版 `douyin-interact-bridge-cli pack <工程目录> --json`（退出码 0）

stdout:

```json
{
 "ok": true,
 "zip": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\douyin-interact-content.zip",
 "files": 44,
 "bytes": 896891,
 "sha256": "e5fd38e47bf50f9c65271ea48e561c537a6c537e9d36e607e61a0accaae61c30",
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 363,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 66,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 72,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-chunks/index.js",
   "line": 670,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 837,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "package": {
  "zip_bytes": 896891,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1114671,
   "compressed_bytes": 888989,
   "largest_files": [
    {
     "path": "fonts/NotoSansSC-Subset.ttf",
     "unpacked_bytes": 103880,
     "compressed_bytes": 70103
    },
    {
     "path": "game.js",
     "unpacked_bytes": 206189,
     "compressed_bytes": 69787
    },
    {
     "path": "assets/item12.png",
     "unpacked_bytes": 41139,
     "compressed_bytes": 41159
    },
    {
     "path": "assets/char0.png",
     "unpacked_bytes": 37534,
     "compressed_bytes": 37509
    },
    {
     "path": "assets/char10.png",
     "unpacked_bytes": 37017,
     "compressed_bytes": 37022
    }
   ]
  },
  "subpackages": [
   {
    "name": "detail",
    "root": "detail/",
    "unpacked_bytes": 3662,
    "compressed_bytes": 1484,
    "largest_files": [
     {
      "path": "detail/dy-web-chunks/detail-QHNZXPOB.js",
      "unpacked_bytes": 3428,
      "compressed_bytes": 1270
     },
     {
      "path": "detail/game.js",
      "unpacked_bytes": 234,
      "compressed_bytes": 214
     }
    ]
   }
  ]
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "ea3bee8db1c4c302e5e76b2ad5f5037c3d7c4abce6473fa66ff67ca29361db23",
  "device_validation": "not_verified",
  "limitations": [
   "动态参数及间接调用不能由静态检查完全确定",
   "带 catch 的构造器调用仅标记待验证，不证明降级有效",
   "仅检查已登记的语言差异，不替代真机验收"
  ],
  "findings": []
 },
 "container": {
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "status": "passed",
  "environment": "node-vm",
  "device_validation": "not_verified",
  "node_version": "v22.23.4",
  "v8_version": "12.4.254.21-node.57",
  "language_policy_version": 1,
  "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据",
  "booted": true,
  "ready_7001": true,
  "feed_frames": 2,
  "detail_frames": 1,
  "draw_calls": 356,
  "draw_2d_calls": 356,
  "canvas_churn": {
   "feed": {
    "sampled_frames": 40,
    "simulated_ms": 660,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "detail": {
    "sampled_frames": 39,
    "simulated_ms": 656,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "interaction_coverage": "not_driven"
  },
  "platform_ready": true,
  "leaked_blob_files": 0,
  "detail_triggered": true
 },
 "timings": {
  "source_check_ms": 77,
  "convert_ms": 129,
  "validate_ms": 267,
  "container_probe_ms": 417,
  "zip_ms": 27
 },
 "next": "把 warnings 逐条告诉用户；要上传直接用 upload（它自己会校验、打包上传），这个 ZIP 是给用户在站点上手动上传用的；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-29T15:57:45Z",
  "kind": "h5",
  "engine": "h5-canvas",
  "cli_version": "1.3.1",
  "cli_channel": "release",
  "cli_commit": "bda22a8",
  "sdk_version": "3.0.0",
  "sdk_sha256": "4df1d1d96708",
  "h5_adapter_version": "0.1.0",
  "h5_adapter_sha256": "4fbbedee762d",
  "skill_version": "1.3.1",
  "check_rules_version": 1,
  "language_policy_version": 1
 },
 "asset_budget": {
  "version": 1,
  "scope": "package_texture_inventory",
  "packages": [
   {
    "name": "main",
    "root": "",
    "image_count": 24,
    "decoded_rgba8_bytes": 2457600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "assets/char0.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37534,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char1.png",
      "width": 160,
      "height": 160,
      "file_bytes": 28543,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char10.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37017,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char11.png",
      "width": 160,
      "height": 160,
      "file_bytes": 21111,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char2.png",
      "width": 160,
      "height": 160,
      "file_bytes": 27293,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char3.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26401,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char4.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29220,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char5.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29215,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char6.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26066,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char7.png",
      "width": 160,
      "height": 160,
      "file_bytes": 35447,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     }
    ]
   },
   {
    "name": "detail",
    "root": "detail/",
    "image_count": 0,
    "decoded_rgba8_bytes": 0,
    "estimated_texture_bytes": null,
    "largest_images": []
   }
  ],
  "unestimated": []
 },
 "canvas2d": {
  "profile": "api-policy-v4",
  "mapping": "references/canvas2d/canvas2d-compat.md",
  "summary": "扫描 4 个 Canvas 2D 文件，发现 0 个错误、0 条提醒",
  "apis": [],
  "files": [
   {
    "file": "layer-cache.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "main.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "safe-layout.js",
    "uses": [
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.measureText"
    ]
   },
   {
    "file": "warehouse.js",
    "uses": [
     "CanvasRenderingContext2D.drawImage",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.setTransform"
    ]
   }
  ]
 },
 "api_compatibility": {
  "status": "requires_review",
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "evidence_snapshot": "2026-12-03",
  "profile": "h5",
  "target": "mobile",
  "device_validation": "not_verified",
  "static": {
   "status": "requires_review",
   "files_checked": 6,
   "files_excluded": 1
  },
  "runtime": {
   "status": "passed",
   "environment": "node-vm",
   "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据"
  },
  "findings": [
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 66,
    "column": 5,
    "expression": "screenCtx.drawImage(canvas2, left, top, right - left, bottom - top, left, top, right - left, bottom - top)",
    "path": "document.createElement()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 72,
    "column": 49,
    "expression": "drawBackground(ctx2, logicalW, logicalH)",
    "path": "document.createElement().getContext()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 666,
    "column": 9,
    "expression": "typeof __douyinInteractBridgeWin.dy.vibrateShort",
    "path": "dy.vibrateShort",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.ignored",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 670,
    "column": 5,
    "expression": "__douyinInteractBridgeWin.dy.vibrateShort({})",
    "path": "dy.vibrateShort",
    "operation": "call",
    "message": "预览空实现不代表真机支持",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 837,
    "column": 80,
    "expression": "_a.call(__douyinInteractBridgeWin.dy, path)",
    "path": "dy",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 838,
    "column": 18,
    "expression": "typeof __douyinInteractBridgeWin.FontFace",
    "path": "window.FontFace",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 848,
    "column": 5,
    "expression": "typeof __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond",
    "path": "dy.setPreferredFramesPerSecond",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   }
  ],
  "total_findings": 7,
  "limitations": [
   "未执行代码分支、跨模块类型流、参数数值与移动真机环境未经验证",
   "静态扫描不推导完整 DOM 合同；启动采样不代表全流程玩法或设备出画"
  ]
 },
 "device_validation": "not_verified"
}
```

stderr:

```text
转换成互动内容产物…
```

### 4.2 最终版 `pack`（退出码 0）

stdout:

```json
{
 "ok": true,
 "zip": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\douyin-interact-content.zip",
 "files": 44,
 "bytes": 896889,
 "sha256": "f9e9e7dfd668c2ab87bbe5703dee699bb52919db5fd95132947e6f3118c238cb",
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 363,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 66,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 72,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-chunks/index.js",
   "line": 670,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-chunks/index.js",
   "line": 837,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "package": {
  "zip_bytes": 896889,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1114687,
   "compressed_bytes": 888988,
   "largest_files": [
    {
     "path": "fonts/NotoSansSC-Subset.ttf",
     "unpacked_bytes": 103880,
     "compressed_bytes": 70103
    },
    {
     "path": "game.js",
     "unpacked_bytes": 206189,
     "compressed_bytes": 69787
    },
    {
     "path": "assets/item12.png",
     "unpacked_bytes": 41139,
     "compressed_bytes": 41159
    },
    {
     "path": "assets/char0.png",
     "unpacked_bytes": 37534,
     "compressed_bytes": 37509
    },
    {
     "path": "assets/char10.png",
     "unpacked_bytes": 37017,
     "compressed_bytes": 37022
    }
   ]
  },
  "subpackages": [
   {
    "name": "detail",
    "root": "detail/",
    "unpacked_bytes": 3662,
    "compressed_bytes": 1483,
    "largest_files": [
     {
      "path": "detail/dy-web-chunks/detail-JHSA2T4W.js",
      "unpacked_bytes": 3428,
      "compressed_bytes": 1269
     },
     {
      "path": "detail/game.js",
      "unpacked_bytes": 234,
      "compressed_bytes": 214
     }
    ]
   }
  ]
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "79384f1f688d5c7f23a653c1ac1562e5fe6b743ecdb8909b9b1b594173cc35e3",
  "device_validation": "not_verified",
  "limitations": [
   "动态参数及间接调用不能由静态检查完全确定",
   "带 catch 的构造器调用仅标记待验证，不证明降级有效",
   "仅检查已登记的语言差异，不替代真机验收"
  ],
  "findings": []
 },
 "container": {
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "status": "passed",
  "environment": "node-vm",
  "device_validation": "not_verified",
  "node_version": "v22.23.4",
  "v8_version": "12.4.254.21-node.57",
  "language_policy_version": 1,
  "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据",
  "booted": true,
  "ready_7001": true,
  "feed_frames": 2,
  "detail_frames": 1,
  "draw_calls": 413,
  "draw_2d_calls": 413,
  "canvas_churn": {
   "feed": {
    "sampled_frames": 40,
    "simulated_ms": 660,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "detail": {
    "sampled_frames": 39,
    "simulated_ms": 656,
    "limit_reason": "idle",
    "created": 0,
    "zeroed": 0,
    "creation_frames": 0,
    "peak_created_per_frame": 0
   },
   "interaction_coverage": "not_driven"
  },
  "platform_ready": true,
  "leaked_blob_files": 0,
  "detail_triggered": true
 },
 "timings": {
  "source_check_ms": 80,
  "convert_ms": 149,
  "validate_ms": 312,
  "container_probe_ms": 344,
  "zip_ms": 27
 },
 "next": "把 warnings 逐条告诉用户；要上传直接用 upload（它自己会校验、打包上传），这个 ZIP 是给用户在站点上手动上传用的；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-29T15:58:35Z",
  "kind": "h5",
  "engine": "h5-canvas",
  "cli_version": "1.3.1",
  "cli_channel": "release",
  "cli_commit": "bda22a8",
  "sdk_version": "3.0.0",
  "sdk_sha256": "4df1d1d96708",
  "h5_adapter_version": "0.1.0",
  "h5_adapter_sha256": "4fbbedee762d",
  "skill_version": "1.3.1",
  "check_rules_version": 1,
  "language_policy_version": 1
 },
 "asset_budget": {
  "version": 1,
  "scope": "package_texture_inventory",
  "packages": [
   {
    "name": "main",
    "root": "",
    "image_count": 24,
    "decoded_rgba8_bytes": 2457600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "assets/char0.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37534,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char1.png",
      "width": 160,
      "height": 160,
      "file_bytes": 28543,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char10.png",
      "width": 160,
      "height": 160,
      "file_bytes": 37017,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char11.png",
      "width": 160,
      "height": 160,
      "file_bytes": 21111,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char2.png",
      "width": 160,
      "height": 160,
      "file_bytes": 27293,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char3.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26401,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char4.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29220,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char5.png",
      "width": 160,
      "height": 160,
      "file_bytes": 29215,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char6.png",
      "width": 160,
      "height": 160,
      "file_bytes": 26066,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "assets/char7.png",
      "width": 160,
      "height": 160,
      "file_bytes": 35447,
      "decoded_rgba8_bytes": 102400,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     }
    ]
   },
   {
    "name": "detail",
    "root": "detail/",
    "image_count": 0,
    "decoded_rgba8_bytes": 0,
    "estimated_texture_bytes": null,
    "largest_images": []
   }
  ],
  "unestimated": []
 },
 "canvas2d": {
  "profile": "api-policy-v4",
  "mapping": "references/canvas2d/canvas2d-compat.md",
  "summary": "扫描 4 个 Canvas 2D 文件，发现 0 个错误、0 条提醒",
  "apis": [],
  "files": [
   {
    "file": "layer-cache.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "main.js",
    "uses": [
     "Canvas.getContext(2d)",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.setTransform"
    ]
   },
   {
    "file": "safe-layout.js",
    "uses": [
     "CanvasRenderingContext2D.fillText",
     "CanvasRenderingContext2D.measureText"
    ]
   },
   {
    "file": "warehouse.js",
    "uses": [
     "CanvasRenderingContext2D.drawImage",
     "CanvasRenderingContext2D.fillRect",
     "CanvasRenderingContext2D.setTransform"
    ]
   }
  ]
 },
 "api_compatibility": {
  "status": "requires_review",
  "api_policy_version": 4,
  "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
  "evidence_snapshot": "2026-12-03",
  "profile": "h5",
  "target": "mobile",
  "device_validation": "not_verified",
  "static": {
   "status": "requires_review",
   "files_checked": 6,
   "files_excluded": 1
  },
  "runtime": {
   "status": "passed",
   "environment": "node-vm",
   "coverage": "H5/JavaScript 模拟宿主启动、4 帧 Feed/3 帧详情；Canvas 分场景独立采样最多约 21 秒模拟时间，未驱动交互；帧回调和绘制调用不是设备出画证据"
  },
  "findings": [
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 66,
    "column": 5,
    "expression": "screenCtx.drawImage(canvas2, left, top, right - left, bottom - top, left, top, right - left, bottom - top)",
    "path": "document.createElement()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 72,
    "column": 49,
    "expression": "drawBackground(ctx2, logicalW, logicalH)",
    "path": "document.createElement().getContext()",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 666,
    "column": 9,
    "expression": "typeof __douyinInteractBridgeWin.dy.vibrateShort",
    "path": "dy.vibrateShort",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.ignored",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 670,
    "column": 5,
    "expression": "__douyinInteractBridgeWin.dy.vibrateShort({})",
    "path": "dy.vibrateShort",
    "operation": "call",
    "message": "预览空实现不代表真机支持",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.escape",
    "severity": "warning",
    "decision": "requires_review",
    "file": "dy-web-chunks/index.js",
    "line": 837,
    "column": 80,
    "expression": "_a.call(__douyinInteractBridgeWin.dy, path)",
    "path": "dy",
    "operation": "argument",
    "message": "宿主对象跨函数传递，静态类型流未覆盖",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 838,
    "column": 18,
    "expression": "typeof __douyinInteractBridgeWin.FontFace",
    "path": "window.FontFace",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   },
   {
    "rule": "api.probe",
    "severity": "info",
    "decision": "informational",
    "file": "dy-web-chunks/index.js",
    "line": 848,
    "column": 5,
    "expression": "typeof __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond",
    "path": "dy.setPreferredFramesPerSecond",
    "operation": "get",
    "message": "仅探测能力存在性",
    "evidence": [
     "static"
    ]
   }
  ],
  "total_findings": 7,
  "limitations": [
   "未执行代码分支、跨模块类型流、参数数值与移动真机环境未经验证",
   "静态扫描不推导完整 DOM 合同；启动采样不代表全流程玩法或设备出画"
  ]
 },
 "device_validation": "not_verified"
}
```

stderr:

```text
转换成互动内容产物…
```

## 5. `preview` 无头自检结果

- `douyin-interact-bridge-cli preview <工程目录> --json --no-open --port 0 --selftest-browser auto --dpr both --actions <用例.json> --evidence <截图目录>`：退出码 0，顶层 `ok: true`，`report.errors: []`，`selftest.error: null`。
- `douyin-interact-bridge-cli preview <工程目录> --json --no-open --port 0 --selftest-browser auto --scene detail --dpr 1 --evidence <截图目录>`：退出码 0，顶层 `ok: true`。

关键字段原文（仅路径脱敏）：

```json
{
 "preview_actions": {
  "ok": true,
  "startup": "passed",
  "round_trip": "passed",
  "actions": "passed",
  "error": null,
  "report_errors": [],
  "visuals": [
   {
    "scene": "feed",
    "non_black_ratio": 1,
    "center_non_black_ratio": 1,
    "luma_mean": 216.6,
    "luma_std": 45.1,
    "effective_pixel_ratio": 1
   },
   {
    "scene": "detail",
    "non_black_ratio": 1,
    "center_non_black_ratio": 1,
    "luma_mean": 234.8,
    "luma_std": 35.5,
    "effective_pixel_ratio": 1
   },
   {
    "scene": "feed-return",
    "non_black_ratio": 1,
    "center_non_black_ratio": 1,
    "luma_mean": 216.8,
    "luma_std": 45.1,
    "effective_pixel_ratio": 1
   },
   {
    "scene": "reenter-detail",
    "non_black_ratio": 1,
    "center_non_black_ratio": 1,
    "luma_mean": 234.1,
    "luma_std": 35.6,
    "effective_pixel_ratio": 1
   }
  ],
  "pixel_ratio_runs": [
   {
    "device_pixel_ratio": 1,
    "startup": "passed",
    "round_trip": "passed",
    "actions": "passed",
    "error": null,
    "steps": [
     {
      "id": "feed-open-box",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-select-cell",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-merge-cell",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-enter-detail",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "detail-sell-toggle",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-return-reenter",
      "status": "passed",
      "error_code": null
     }
    ]
   },
   {
    "device_pixel_ratio": 2,
    "startup": "passed",
    "round_trip": "passed",
    "actions": "passed",
    "error": null,
    "steps": [
     {
      "id": "feed-open-box",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-select-cell",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-merge-cell",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-enter-detail",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "detail-sell-toggle",
      "status": "passed",
      "error_code": null
     },
     {
      "id": "feed-return-reenter",
      "status": "passed",
      "error_code": null
     }
    ]
   }
  ]
 },
 "preview_detail_cold_start": {
  "ok": true,
  "startup": "passed",
  "error": null,
  "visuals": [
   {
    "scene": "detail",
    "non_black_ratio": 1,
    "center_non_black_ratio": 1,
    "luma_mean": 234.6,
    "luma_std": 35.8,
    "effective_pixel_ratio": 1
   }
  ]
 }
}
```

注：首轮 `preview` 看图发现订单区空白（源码遗漏 `ensureOrders()` 初始调用），已在 `warehouse.js` 补上并重新执行 `check`、`pack`、双 DPR 操作自检与详情冷启动，最终版全部通过。
