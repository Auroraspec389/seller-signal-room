# 任务结果

- 任务 id：wb-20261230-douyin-canvas-fix2
- 执行时间：2026-12-30 20:57 – 21:09 +0800（本地时间）
- 状态：成功

说明：因仓库公开，下文原始输出中涉及 Windows 用户名、主目录与本机绝对路径的部分已按隐私要求替换为 `%USERPROFILE%` / `%TEMP%` 占位；其余命令输出、JSON 字段与报错原文逐字保留、未改写。全程未登录任何账号、未处理密码/验证码/银行卡、未付费、未上传后台、未发布或投稿；原 H5 源码未改动。

## 1. `git pull` 原始输出（stdout / stderr）

```text
From https://github.com/Auroraspec389/seller-signal-room
   7f56a4d..e7f82ab  main       -> origin/main
Updating 7f56a4d..e7f82ab
Fast-forward
 .../pending/wb-20261230-douyin-canvas-fix2.md      | 29 ++++++++++++++++++++++
 1 file changed, 29 insertions(+)
 create mode 100644 docs/queue/workbuddy/pending/wb-20261230-douyin-canvas-fix2.md
```

stderr: （空）

## 2. 合成图鉴实现方式与解锁数据来源

- **入口按钮**：Feed 内与「出售模式」「重新开始」同排新增「合成图鉴」紫色描边按钮（`row2` 三等分，触控区约 172×94 设计坐标，高于 88×88 下限）；不依赖详情页。
- **弹层展示**：点击后在 Feed 安全区内展开图鉴面板（`rects.atlasPanel`，奶油底 + 紫色描边），标题「合成图鉴 · 12 级商品链」、进度「已解锁 X / 12」，3 列 × 4 行展示 Lv.1–Lv.12 全部商品；已解锁显示原图 `assets/itemN.png`、名称与 `Lv.N`，未解锁灰显「?」+「未解锁」+ `Lv.N`。右上角「关闭」按钮（`rects.atlasClose`，约 90×90 设计坐标）明确关闭；图鉴打开时 `hitTest` 仅响应关闭按钮，其他命中返回 null。
- **解锁数据来源**：在 `warehouse.js` 的存档状态 `S` 中新增 `unlocked` 数组（1–12 级已获得/合成等级），并由 `markUnlocked()` 在 `addItem()`（进货/盲盒）与 `doCell()`（合成）时写入；`resetGame()` 重置为 `[1, 2]`。
- **云存档兼容**：`cloud-progress.js` 快照函数 `() => S` 自动把 `S.unlocked` 写入云存档；`makeState()` 读取旧档时若没有 `unlocked` 字段，则依据现有 `S.maxItem` 派生 1..maxItem 并合并存档中已有 `unlocked`，完成后随 `changed()` 写回云存档，实现平滑迁移。

## 3. 布局铺满安全区底部

- `main.js` 的 `app` 新增 `avoids` getter，供 `layout()` 读取当前安全区避让快照。
- `warehouse.js` 的 `layout()` 纵向目标从 `safeBox` 底沿改为 `safeArea.bottom`；只有底部**中心轴**被宿主作者信息/描述避让区遮挡时才收至其上方（避让 6px），侧边避让仍由逐行 `placeCenteredHitbox` 独立处理，同时避开右侧互动列。
- `avail` 去掉原先固定 20px 缩量；`fitRows()` 先用行间距、货架格与柔性行吸收余量，再以行间距精确补齐 `avail`；若玩法说明行下方仍有残差，在不与 `avoidAreas` 相交的前提下把说明卡片延伸至布局底沿。货架格与行间距吸收余量，交互行仍保持 ≥88（720 宽设计坐标）触控下限。
- 玩法数值、订单/合成/盲盒/升级/出售/音效逻辑均未改动，奶油低饱和配色保持一致，文字经 `drawFittedText` 自适应无挤压。

## 4. 交付

- 工程目录：`%USERPROFILE%\Desktop\douyin-canvas\`
- 新 ZIP 完整路径：`%USERPROFILE%\Desktop\douyin-canvas\.douyin-interact-bridge-cli\douyin-interact-content.zip`
- 新 ZIP 大小：1190768 字节（约 1.14 MB）
- 新 ZIP SHA-256：fa070b49132f7ad0324f2abea6d941b216f49ba556dce4a8eac89c3df9d47bc2
- 首屏截图：`%USERPROFILE%\Desktop\douyin-canvas\preview3.png`（103717 字节，取自 CLI 内置无头自检 `dpr-1-feed-first-screen.png`）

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
 "files": 48,
 "bytes": 1248892,
 "feed_orientation": "portrait",
 "uses_sdk": true,
 "product_bytes": 1414629,
 "product": "%USERPROFILE%\\Desktop\\douyin-canvas\\.douyin-interact-bridge-cli\\build",
 "errors": [],
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 250,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1026,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1032,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-game.js",
   "line": 1625,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1696,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "timings": {
  "source_check_ms": 311,
  "convert_ms": 643,
  "validate_ms": 532,
  "container_probe_ms": 1001,
  "zip_ms": 78
 },
 "next": "把 warnings 逐条告诉用户；用 preview <工程目录> 在本地模拟器里预览，用 pack 打成互动内容包；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "package": {
  "zip_bytes": 1190768,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1414629,
   "compressed_bytes": 1184602,
   "largest_files": [
    {
     "path": "preview3.png",
     "unpacked_bytes": 103717,
     "compressed_bytes": 103260
    },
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
    "image_count": 27,
    "decoded_rgba8_bytes": 5913600,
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
      "path": "preview3.png",
      "width": 384,
      "height": 750,
      "file_bytes": 103717,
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
  "code_sha256": "4d2258e0e81fef9481fe841ac1122e83b0db146f7ba3c19f42e55478d4907e3a",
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
  "draw_calls": 330,
  "draw_2d_calls": 330,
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
  "built_at": "2026-12-30T13:07:03Z",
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
    "line": 1026,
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
    "line": 1032,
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
    "line": 1621,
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
    "line": 1625,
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
    "line": 1696,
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
    "line": 1697,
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
    "line": 1707,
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
 "files": 43,
 "bytes": 1190768,
 "sha256": "fa070b49132f7ad0324f2abea6d941b216f49ba556dce4a8eac89c3df9d47bc2",
 "warnings": [
  {
   "rule": "perf.three-lifecycle-pause-no-resume",
   "file": "main.js",
   "line": 250,
   "message": "静态扫描发现 onLifecycleChange 内设置了 paused 状态但回调块内未见重新启动帧循环（requestAnimationFrame / scheduleFrame 等）；真机切页往返或前后台恢复后可能停帧黑屏",
   "fix": ""
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1026,
   "message": "document.createElement()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1032,
   "message": "document.createElement().getContext()：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.ignored",
   "file": "dy-web-game.js",
   "line": 1625,
   "message": "dy.vibrateShort：预览空实现不代表真机支持",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  },
  {
   "rule": "api.escape",
   "file": "dy-web-game.js",
   "line": 1696,
   "message": "dy：宿主对象跨函数传递，静态类型流未覆盖",
   "fix": "按 sdk/policy/ 当前合同修改调用，保留能力探测与降级，并在目标设备验证"
  }
 ],
 "package": {
  "zip_bytes": 1190768,
  "ios_high_performance_mode": true,
  "ios_high_performance_mode_plus": true,
  "main": {
   "unpacked_bytes": 1414629,
   "compressed_bytes": 1184602,
   "largest_files": [
    {
     "path": "preview3.png",
     "unpacked_bytes": 103717,
     "compressed_bytes": 103260
    },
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
    }
   ]
  }
 },
 "language_compatibility": {
  "status": "passed",
  "profile": "douyin-portable-js-v1",
  "policy_version": 1,
  "code_sha256": "4d2258e0e81fef9481fe841ac1122e83b0db146f7ba3c19f42e55478d4907e3a",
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
  "draw_calls": 330,
  "draw_2d_calls": 330,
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
  "source_check_ms": 372,
  "convert_ms": 651,
  "validate_ms": 392,
  "container_probe_ms": 959,
  "zip_ms": 89
 },
 "next": "把 warnings 逐条告诉用户；要上传直接用 upload（它自己会校验、打包上传），这个 ZIP 是给用户在站点上手动上传用的；复核 api_compatibility 的覆盖缺口与不确定调用，再进行真机验收",
 "build_meta": {
  "schema": 1,
  "built_at": "2026-12-30T13:07:07Z",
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
    "image_count": 27,
    "decoded_rgba8_bytes": 5913600,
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
      "path": "preview3.png",
      "width": 384,
      "height": 750,
      "file_bytes": 103717,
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
    "line": 1026,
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
    "line": 1032,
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
    "line": 1621,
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
    "line": 1625,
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
    "line": 1696,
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
    "line": 1697,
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
    "line": 1707,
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

汇总字段原文（仅路径脱敏）：

```json
{
 "ok": true,
 "startup": "passed",
 "round_trip": "not_covered",
 "actions": "passed",
 "stability": "passed",
 "visuals": [
  {
   "scene": "feed",
   "non_black_ratio": 1,
   "center_non_black_ratio": 1,
   "luma_mean": 219.9,
   "luma_std": 42.5,
   "effective_pixel_ratio": 1
  }
 ],
 "dpr_visual_checks": [
  {
   "stage": "feed-init",
   "dpr1_image": "dpr-1-feed-init-2476475239.png",
   "dpr2_image": "dpr-2-feed-init-123865875.png",
   "mean_diff": 0.0016,
   "dpr_layout_mismatch": false
  }
 ],
 "report_errors": []
}
```

DPR 1：`startup: passed`，`actions: passed`，`stability: passed`，共 12 步全部 `passed`：

```json
[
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
   "region_change_fraction": 0.008866995073891626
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
   "region_change_fraction": 0.008465608465608466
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
   "region_change_fraction": 0.03324210910417807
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
   "x": 503.336875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.25268199233716476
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
   "region_change_fraction": 0.023646573659735017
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
   "x": 503.336875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.25268199233716476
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
   "region_change_fraction": 0.034003831417624523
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
   "region_change_fraction": 0.03229337712096333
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
 },
 {
  "id": "feed-open-atlas",
  "name": "打开合成图鉴",
  "scene": "feed",
  "status": "passed",
  "stage": "complete",
  "locator": "canvas_point",
  "dispatch": "sent",
  "sent_events": 2,
  "point": {
   "x": 590.9921875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.4720586257899691
  }
 },
 {
  "id": "feed-close-atlas",
  "name": "关闭合成图鉴",
  "scene": "feed",
  "status": "passed",
  "stage": "complete",
  "locator": "canvas_point",
  "dispatch": "sent",
  "sent_events": 2,
  "point": {
   "x": 699.40796875,
   "y": 150.78265502929688
  },
  "observed": {
   "region_change_fraction": 0.4720720720720721
  }
 }
]
```

DPR 2：`startup: passed`，`actions: passed`，`stability: passed`，共 12 步全部 `passed`：

```json
[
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
   "region_change_fraction": 0.013099799306695858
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
   "region_change_fraction": 0.008374384236453201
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
   "region_change_fraction": 0.03139937967524174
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
   "x": 503.336875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.24948914431673053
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
   "region_change_fraction": 0.029773917112690475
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
   "x": 503.336875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.24948914431673053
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
   "region_change_fraction": 0.005375421741865386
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
   "region_change_fraction": 0.04375342090859332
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
   "region_change_fraction": 0.030997993066958583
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
   "region_change_fraction": 0.08618233618233619
  }
 },
 {
  "id": "feed-open-atlas",
  "name": "打开合成图鉴",
  "scene": "feed",
  "status": "passed",
  "stage": "complete",
  "locator": "canvas_point",
  "dispatch": "sent",
  "sent_events": 2,
  "point": {
   "x": 590.9921875,
   "y": 544.6253247070313
  },
  "observed": {
   "region_change_fraction": 0.4611671372865403
  }
 },
 {
  "id": "feed-close-atlas",
  "name": "关闭合成图鉴",
  "scene": "feed",
  "status": "passed",
  "stage": "complete",
  "locator": "canvas_point",
  "dispatch": "sent",
  "sent_events": 2,
  "point": {
   "x": 699.40796875,
   "y": 150.78265502929688
  },
  "observed": {
   "region_change_fraction": 0.4611402447223343
  }
 }
]
```

12 步用例：前 10 步沿用盲盒进货、选中货架格、合成、切换出售模式、出售商品、退出出售模式、仓库升级、订单发货、普通进货、音效开关（出售模式坐标按三等分按钮调整）；新增 `feed-open-atlas`（打开合成图鉴，`region_change_fraction` 0.4721 / 0.4612）与 `feed-close-atlas`（关闭合成图鉴，`region_change_fraction` 0.4721 / 0.4611）。DPR 1 与 DPR 2 全部 `passed`，`report.errors: []`；纯 Feed 模式下 `round_trip: not_covered` 属预期。

## 8. `preview3.png` 路径与看图自检结论

- 路径：`%USERPROFILE%\Desktop\douyin-canvas\preview3.png`
- 结论：奶油底色铺满内容视口，无黑边/画中画；内容卡片自顶部标题一直排布到安全区底部（玩法说明卡片底沿紧贴「你的朋友」作者信息区上方），无明显空白段，未遮挡底部作者信息区与右侧互动列（头像/点赞/评论/收藏/分享）。
- 「合成图鉴」入口按钮在「出售模式」与「重新开始」同排中央清晰可见，紫色描边与奶油配色协调，文字不挤压。
- 图鉴展开态自检：面板居中落在安全区内，12 级商品链 3×4 排列，已解锁项（本轮 3/12：小包裹、幸运袜、潮流T恤）点亮显示图标与名称，未解锁项灰显「?」与「未解锁」，右上角「关闭」按钮清晰可点；点击关闭后正常返回主界面。
- 24 张原版图片与 8 个预制音效资源正常，DPR 1 / DPR 2 构图一致（`dpr_layout_mismatch: false`）。

## 9. 自检结论与未解决问题

- `check`：0 errors、5 warnings（与上一版相同的模板静态提示：`perf.three-lifecycle-pause-no-resume` 1 条、`api.escape` 3 条、`api.ignored` 1 条；见第 5 节原始输出）。
- `pack`：成功，ZIP 大小与 SHA-256 见第 4 节（均为实际值）。
- 模拟器双 DPR 12 步操作用例：全部 `passed`。
- 未解决的问题：
  1. 5 条 check/pack warnings 按任务要求仅记录，未改动 SDK/适配层。
  2. 按任务限制未上传后台、未发布投稿、未做真机复测；新包真机效果需由 Muse 经 Yang 确认后验收。
  3. 音效仅在模拟器验证初始化与触发无报错，听感与真机播放未验证。
