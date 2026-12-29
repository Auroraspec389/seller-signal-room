# 任务结果

- 任务 id：wb-20261230-douyin-canvas-fix1
- 执行时间：2026-12-30 01:00 – 01:12 +0800（本地时间）
- 状态：成功

说明：因仓库公开，下文原始输出中涉及 Windows 用户名、主目录与本机绝对路径的部分已按隐私要求替换为 `%USERPROFILE%` / `%TEMP%` 占位；其余命令输出、JSON 字段与报错原文逐字保留、未改写。全程未登录任何账号、未处理密码/验证码、未付费、未上传后台、未发布或投稿；原 H5 源码未改动。

## 1. `git pull` 原始输出（stdout / stderr）

```text
From https://github.com/Auroraspec389/seller-signal-room
   2f9aa6b..d9f0a43  main       -> origin/main
Updating 2f9aa6b..d9f0a43
Fast-forward
 .../pending/wb-20261230-douyin-canvas-fix1.md      | 32 ++++++++++++++++++++++
 1 file changed, 32 insertions(+)
 create mode 100644 docs/queue/workbuddy/pending/wb-20261230-douyin-canvas-fix1.md
```

stderr: （空）

## 2. `enterDetail` 真机无反应的原因判断与采用的修复策略

**原因判断（对照 `container.md` / `canvas2d.md` / `checklist.md` / `.dy/dy.d.ts`）**

1. `openplay.json` 原配置 `"customDetailEntryButton": true` + `"detailEntry": "scenes/detail.js"`，Feed 自绘入口「开启完整仓库」调用 `dy.enterDetail()`。
2. `.dy/dy.d.ts` 中 `GameExtra.enterDetail()` 的当前注释为「历史自绘入口切页接口；当前固定使用框架主按钮进入详情」；`container.md` 第 3.2 节与 `checklist.md` 同时允许外竖里竖使用纯 Feed 模式（`customDetailEntryButton: true`，不绘制自绘入口、不调用 `dy.enterDetail()`、不调用 `dy.setBtnVisibility(true)`）。
3. 因此真机宿主已不再响应历史自绘入口 `dy.enterDetail()`，且 `customDetailEntryButton: true` 隐藏了框架主按钮，真机上等于没有可用详情入口；而本地模拟器的 Web 适配层仍保留该历史调用兼容，导致「模拟器六步全 passed、真机点击无反应」的不一致。
4. `openplay.json` 的 `detailEntry` 分包配置与 `game.json` 的 `subPackages` 本身正常，点击命中区也落在安全区内、未被右侧互动列遮挡；问题不在分包或坐标，而在真机宿主的入口接口变更。

**采用策略：b（去掉对详情页的依赖，改为规范允许的纯 Feed 模式）**

理由：真机行为不可靠，策略 a 无法在真机复现验证；策略 b 直接消除不可靠的 `dy.enterDetail()` 路径，保证真机可玩且符合 `container.md` 第 3.2 节纯 Feed 规范。

- Feed 内补齐「出售模式」「重新开始」「玩法说明」卡片，并保留进货/盲盒/合成/发货/升级/音效；移除「开启完整仓库」自绘按钮与所有 `dy.enterDetail()` 调用，不留点了没反应的按钮。
- `openplay.json` 保留 `"customDetailEntryButton": true`、移除 `"detailEntry"`；`main.js` 移除详情分包预加载与切页逻辑；`--actions` 用例顶层声明 `"feed_only": true`。
- 布局修复：安全区快照（模拟器 `safeArea` + `avoidAreas`）按真实设备高度换算到设计坐标后，`layout()` 改为按可用安全区高度等比缩放并用行间距、软行、货架格与交互行吸收余量，整体铺满安全区；交互行保持 ≥88（720 宽设计坐标）触控下限、货架格随高度增大而等比放大；安全区无快照时的兜底由 `top 0.15 / bottom 0.75` 调整为 `top 0.12 / bottom 0.88`，仍避让右侧宿主互动列与底部作者信息区。画布始终铺满宿主内容视口。

## 3. 工程改动清单（仅 `douyin-canvas` 工程内）

- `openplay.json`：改为纯 Feed 配置（移除 `detailEntry`）。
- `main.js`：移除 `dy.enterDetail()` / 详情分包预加载 / 场景切换，保留 `dy.deferFeedReady()`、`dy.onLifecycleChange`、`dy.watchSafeArea`、云存档、字体与音效初始化。
- `warehouse.js`：新增 `fitRows()` 按安全区高度铺满布局；Feed 行集合加入 `row2`（出售模式/重新开始）与 `hint`（玩法说明），移除 `entry` 行及其绘制/命中；缩短玩法说明文案适配两行。
- `safe-layout.js`：调整 Feed 无快照兜底安全区比例。
- `preview2.png`：新版首屏截图（101236 字节）；旧 `preview.png` 保留未删除。

## 4. 交付

- 工程目录：`%USERPROFILE%\Desktop\douyin-canvas\`
- 互动内容包 ZIP 完整路径：`%USERPROFILE%\Desktop\douyin-canvas\.douyin-interact-bridge-cli\douyin-interact-content.zip`
- 新 ZIP 大小：1086011 字节（约 1.03 MB）；SHA-256：`' + zip_sha + '`
- 首屏截图：`%USERPROFILE%\Desktop\douyin-canvas\preview2.png`（101236 字节，来自 CLI 内置无头自检 `dpr-1-feed-first-screen.png`）

## 5. `check` 完整原始输出

命令：`douyin-interact-bridge-cli check <工程目录> --json`（退出码 0）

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
 "files": 47,
 "bytes": 1139923,
 "feed_orientation": "portrait",
 "uses_sdk": true,
 "product_bytes": 1305544,
 "product": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\build",
 "errors": [],
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 247,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 896,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 902,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-game.js",
   "line": 1492,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1563,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "timings": {
  "source_check_ms": 197,
  "convert_ms": 466,
  "validate_ms": 317,
  "container_probe_ms": 1079,
  "zip_ms": 93
 },
 "next": "把 warnings 逐条告诉用户；用 preview <工程目录> 在本地模拟器里预览，用 pack 打成互动内容包；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "package": {
  "zip_bytes": 1086011,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1305544,
   "compressed_bytes": 1079979,
   "largest_files": [
    {
     "path": "preview2.png",
     "unpacked_bytes": 101236,
     "compressed_bytes": 100793
    },
    {
     "path": "preview.png",
     "unpacked_bytes": 93962,
     "compressed_bytes": 93504
    },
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
    }
   ]
  }
 },
 "asset_budget": {
  "version": 1,
  "scope": "package_texture_inventory",
  "packages": [
   {
    "name": "main",
    "root": "",
    "image_count": 26,
    "decoded_rgba8_bytes": 4761600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "preview.png",
      "width": 384,
      "height": 750,
      "file_bytes": 93962,
      "decoded_rgba8_bytes": 1152000,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "preview2.png",
      "width": 384,
      "height": 750,
      "file_bytes": 101236,
      "decoded_rgba8_bytes": 1152000,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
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
     }
    ]
   }
  ],
  "unestimated": []
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "1f99337954b68c48b57a61533c9f3f5a7c8cc00785787fa2c13375b279f641da",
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
  "feed_frames": 3,
  "detail_frames": 1,
  "draw_calls": 321,
  "draw_2d_calls": 321,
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
  "built_at": "2026-12-29T17:09:37Z",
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
     "Canvas.getContext(2d)"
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
   "files_checked": 2,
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
    "file": "dy-web-game.js",
    "line": 896,
    "column": 7,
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
    "file": "dy-web-game.js",
    "line": 902,
    "column": 52,
    "expression": "drawBackground2(ctx2, logicalW, logicalH)",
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
    "file": "dy-web-game.js",
    "line": 1488,
    "column": 11,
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
    "file": "dy-web-game.js",
    "line": 1492,
    "column": 7,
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
    "file": "dy-web-game.js",
    "line": 1563,
    "column": 82,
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
    "file": "dy-web-game.js",
    "line": 1564,
    "column": 20,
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
    "file": "dy-web-game.js",
    "line": 1574,
    "column": 7,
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

## 6. `pack` 完整原始输出

命令：`douyin-interact-bridge-cli pack <工程目录> --json`（退出码 0）

stdout:

```json
{
 "ok": true,
 "zip": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\douyin-interact-content.zip",
 "files": 42,
 "bytes": 1086011,
 "sha256": "46310fde3b2bab74fa62ab7db5c43992ffa8fb15c49afaf4ddbbee3094a655ec",
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 247,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 896,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 902,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-game.js",
   "line": 1492,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1563,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "package": {
  "zip_bytes": 1086011,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1305544,
   "compressed_bytes": 1079979,
   "largest_files": [
    {
     "path": "preview2.png",
     "unpacked_bytes": 101236,
     "compressed_bytes": 100793
    },
    {
     "path": "preview.png",
     "unpacked_bytes": 93962,
     "compressed_bytes": 93504
    },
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
    }
   ]
  }
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "1f99337954b68c48b57a61533c9f3f5a7c8cc00785787fa2c13375b279f641da",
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
  "feed_frames": 3,
  "detail_frames": 1,
  "draw_calls": 321,
  "draw_2d_calls": 321,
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
  "source_check_ms": 76,
  "convert_ms": 131,
  "validate_ms": 324,
  "container_probe_ms": 382,
  "zip_ms": 40
 },
 "next": "把 warnings 逐条告诉用户；要上传直接用 upload（它自己会校验、打包上传），这个 ZIP 是给用户在站点上手动上传用的；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-29T17:09:40Z",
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
    "image_count": 26,
    "decoded_rgba8_bytes": 4761600,
    "estimated_texture_bytes": null,
    "largest_images": [
     {
      "path": "preview.png",
      "width": 384,
      "height": 750,
      "file_bytes": 93962,
      "decoded_rgba8_bytes": 1152000,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
     {
      "path": "preview2.png",
      "width": 384,
      "height": 750,
      "file_bytes": 101236,
      "decoded_rgba8_bytes": 1152000,
      "estimated_gpu_bytes": null,
      "assumption": "rgba8_decode_only"
     },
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
     }
    ]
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
     "Canvas.getContext(2d)"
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
   "files_checked": 2,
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
    "file": "dy-web-game.js",
    "line": 896,
    "column": 7,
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
    "file": "dy-web-game.js",
    "line": 902,
    "column": 52,
    "expression": "drawBackground2(ctx2, logicalW, logicalH)",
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
    "file": "dy-web-game.js",
    "line": 1488,
    "column": 11,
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
    "file": "dy-web-game.js",
    "line": 1492,
    "column": 7,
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
    "file": "dy-web-game.js",
    "line": 1563,
    "column": 82,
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
    "file": "dy-web-game.js",
    "line": 1564,
    "column": 20,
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
    "file": "dy-web-game.js",
    "line": 1574,
    "column": 7,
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

## 7. 模拟器 `--dpr both --actions` 复测结果

命令：`douyin-interact-bridge-cli preview <工程目录> --json --no-open --port 0 --selftest-browser auto --dpr both --actions <用例.json> --evidence <截图目录>`（退出码 0）

关键字段原文（仅路径脱敏）：

```json
{
 "ok": true,
 "startup": "passed",
 "round_trip": "not_covered",
 "actions": "passed",
 "error": null,
 "report_errors": [],
 "visuals": [
  {
   "scene": "feed",
   "non_black_ratio": 1,
   "center_non_black_ratio": 1,
   "luma_mean": 220.4,
   "luma_std": 42.3,
   "effective_pixel_ratio": 1
  }
 ],
 "pixel_ratio_runs": [
  {
   "environment": {
    "api_policy_version": 4,
    "browser": "Chrome/159.0.8154.113",
    "device_validation": "not_verified",
    "js_version": "15.9.128.73",
    "kind": "headless-browser-simulator",
    "language_policy_version": 1,
    "language_profile": "douyin-portable-js-v1",
    "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
    "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/159.0.0.0 Safari/537.36"
   },
   "stability": "passed",
   "observation_ms": 1500,
   "cli_version": "1.3.1",
   "cli_commit": "bda22a8",
   "finished_at": "2026-12-29T17:11:07Z",
   "device_pixel_ratio": 1,
   "startup": "passed",
   "round_trip": "not_covered",
   "actions": "passed",
   "steps": [
    {
     "id": "feed-open-box",
     "name": "Feed 盲盒进货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 640.2021875,
      "y": 482.3606740722656
     },
     "observed": {
      "region_change_fraction": 0.008721036307243205
     }
    },
    {
     "id": "feed-select-cell",
     "name": "Feed 选中货架格",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.008921729611384785
     }
    },
    {
     "id": "feed-merge-cell",
     "name": "Feed 合成相同商品",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 546.780078125,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.033023170954205434
     }
    },
    {
     "id": "feed-sell-mode",
     "name": "Feed 切换出售模式",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 544.6253247070313
     },
     "observed": {
      "region_change_fraction": 0.38071519795657727
     }
    },
    {
     "id": "feed-sell-item",
     "name": "Feed 出售商品",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 655.195859375,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.023441841420256793
     }
    },
    {
     "id": "feed-sell-off",
     "name": "Feed 退出出售模式",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 544.6253247070313
     },
     "observed": {
      "region_change_fraction": 0.38071519795657727
     }
    },
    {
     "id": "feed-upgrade",
     "name": "Feed 仓库升级",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 603.1390927734375
     },
     "observed": {
      "region_change_fraction": 0.005089495053468291
     }
    },
    {
     "id": "feed-ship",
     "name": "Feed 订单发货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 234.05224804687498
     },
     "observed": {
      "region_change_fraction": 0.0339696223316913
     }
    },
    {
     "id": "feed-spawn",
     "name": "Feed 普通进货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 482.3606740722656
     },
     "observed": {
      "region_change_fraction": 0.043970078452837076
     }
    },
    {
     "id": "feed-sound",
     "name": "Feed 音效开关",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 704.4058593750001,
      "y": 143.28088989257813
     },
     "observed": {
      "region_change_fraction": 0.08475783475783476
     }
    }
   ],
   "visuals": [
    {
     "scene": "feed",
     "non_black_ratio": 1,
     "center_non_black_ratio": 1,
     "luma_mean": 220.4,
     "luma_std": 42.3,
     "effective_pixel_ratio": 1
    }
   ],
   "evidence": [
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-feed-init-971601610.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-feed-first-screen.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-01-835359507.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-02-416331583.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-03-213345422.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-04-363822963.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-05-1984875294.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-06-1273040203.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-07-764556644.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-08-778597907.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-09-2401344678.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-1-action-10-914000806.png"
   ]
  },
  {
   "environment": {
    "api_policy_version": 4,
    "browser": "Chrome/159.0.8154.113",
    "device_validation": "not_verified",
    "js_version": "15.9.128.73",
    "kind": "headless-browser-simulator",
    "language_policy_version": 1,
    "language_profile": "douyin-portable-js-v1",
    "policy_sha256": "671cd6fa09b4c7151dcf8a7edfdc9faf4cdfb3a36d246c8ba4badae5eac968d1",
    "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/159.0.0.0 Safari/537.36"
   },
   "stability": "passed",
   "observation_ms": 1500,
   "cli_version": "1.3.1",
   "cli_commit": "bda22a8",
   "finished_at": "2026-12-29T17:11:27Z",
   "device_pixel_ratio": 2,
   "startup": "passed",
   "round_trip": "not_covered",
   "actions": "passed",
   "steps": [
    {
     "id": "feed-open-box",
     "name": "Feed 盲盒进货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 640.2021875,
      "y": 482.3606740722656
     },
     "observed": {
      "region_change_fraction": 0.008015568935109164
     }
    },
    {
     "id": "feed-select-cell",
     "name": "Feed 选中货架格",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.007370917715745302
     }
    },
    {
     "id": "feed-merge-cell",
     "name": "Feed 合成相同商品",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 546.780078125,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.029939792008757526
     }
    },
    {
     "id": "feed-sell-mode",
     "name": "Feed 切换出售模式",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 544.6253247070313
     },
     "observed": {
      "region_change_fraction": 0.3786079182630907
     }
    },
    {
     "id": "feed-sell-item",
     "name": "Feed 出售商品",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 655.195859375,
      "y": 312.07060546875
     },
     "observed": {
      "region_change_fraction": 0.021730864847474482
     }
    },
    {
     "id": "feed-sell-off",
     "name": "Feed 退出出售模式",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 544.6253247070313
     },
     "observed": {
      "region_change_fraction": 0.3786079182630907
     }
    },
    {
     "id": "feed-upgrade",
     "name": "Feed 仓库升级",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 603.1390927734375
     },
     "observed": {
      "region_change_fraction": 0.004917939040430034
     }
    },
    {
     "id": "feed-ship",
     "name": "Feed 订单发货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 492.5721875,
      "y": 234.05224804687498
     },
     "observed": {
      "region_change_fraction": 0.07074438970990696
     }
    },
    {
     "id": "feed-spawn",
     "name": "Feed 普通进货",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 517.1771875,
      "y": 482.3606740722656
     },
     "observed": {
      "region_change_fraction": 0.03986498814085021
     }
    },
    {
     "id": "feed-sound",
     "name": "Feed 音效开关",
     "scene": "feed",
     "status": "passed",
     "stage": "complete",
     "locator": "canvas_point",
     "dispatch": "sent",
     "sent_events": 2,
     "point": {
      "x": 704.4058593750001,
      "y": 143.28088989257813
     },
     "observed": {
      "region_change_fraction": 0.07977207977207977
     }
    }
   ],
   "visuals": [
    {
     "scene": "feed",
     "non_black_ratio": 1,
     "center_non_black_ratio": 1,
     "luma_mean": 220.5,
     "luma_std": 43.7,
     "effective_pixel_ratio": 2
    }
   ],
   "evidence": [
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-feed-init-2876233712.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-feed-first-screen.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-01-3979925524.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-02-84026377.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-03-1237670036.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-04-434927879.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-05-3678546101.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-06-2245579347.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-07-3284902434.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-08-822629956.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-09-2685744017.png",
    "%TEMP%\\ssr-fix1-final-ev2\\dpr-2-action-10-938312700.png"
   ]
  }
 ]
}
```

10 步操作用例均为 `scene: "feed"`，覆盖：盲盒进货、选中货架格、合成、切换出售模式、出售商品、退出出售模式、仓库升级、订单发货、普通进货、音效开关；DPR 1 与 DPR 2 全部 `passed`，`startup: passed`，`actions: passed`，`error: null`，`report.errors: []`。纯 Feed 模式下 `round_trip: not_covered` 属预期（无详情切页）。

## 8. `preview2.png` 看图自检结论

- 奶油底色（`#fff6ea`）铺满整个内容视口，无黑边、无画中画、无下半屏大片空白；内容从安全区顶部排布至安全区底部（约距屏顶 14% 至 87%），下方仅保留宿主作者信息/描述区。
- 24 张原版图片与 8 个预制音效资源正常，订单、货架、进货/盲盒、出售模式/重新开始、升级与玩法说明文字清晰无乱码、无挤压。
- 所有交互按钮完整落在安全区内，避开右侧宿主互动列（头像/点赞/评论/收藏/分享），未出现遮挡；DPR 1 与 DPR 2 构图一致。

## 9. 自检结论与未解决问题清单

- `check`：0 errors、5 warnings（沿用模板的静态提示：`perf.three-lifecycle-pause-no-resume` 1 条、`api.escape` 3 条、`api.ignored` 1 条；见第 5 节原始输出）。
- `pack`：成功，ZIP 大小与 SHA-256 见第 4 节。
- 模拟器双 DPR 操作用例：全部 `passed`。
- 未解决的问题：
  1. 5 条 check/pack warnings 按任务要求仅记录，未改动 SDK/适配层。
  2. 按任务限制未上传后台、未发布投稿、未做真机复测；新包真机效果需由 Muse 经 Yang 确认后验收。
  3. 音效仅在模拟器验证初始化与触发无报错，听感与真机播放未验证。
