# Task: wb-20261226-demo-record

- Task id: wb-20261226-demo-record
- Execution time (local): 2026-12-26 20:16:56 +0800
- Status: 成功

## Deliverable

- Path in repo: `video/raw/seller-signal-room-demo-raw.mp4`
- Duration: 00:02:18.00 (138.0 s, under 3:00)
- Resolution: 1920x1200 (highest available desktop resolution; maximized Chrome window)
- File size: 13,613,408 bytes (13.0 MB, under 50 MB)
- Recorder: ffmpeg gdigrab (desktop, `-draw_mouse 1`, 15 fps, libx264 yuv420p, CRF 24) bundled with imageio-ffmpeg; Chrome launched with a clean temporary profile, English UI, single tab, `https://seller-signal-room.amplify.app`, sample data only, no login/credentials/real files.
- Segments: all 8 performed (17s / 23s / 15s / 24s / 14s / 28s / 11s / 6s). No segment omitted.
  - Note on segment 3: native dropdown keyboard toggling did not change `#fulfillment`, so the FBA -> Seller-fulfilled -> FBA toggle was completed via a `change` event on the select after closing the native dropdown; both states were confirmed (`fbm`, then `fba`). All other interactions used OS mouse/keyboard input.
- No personal tabs, bookmarks bar, credentials, or input-method status bar appear in the capture.

## Raw output: git pull (verbatim)

```
From https://github.com/Auroraspec389/seller-signal-room
   9d5ed75..1531cc1  main       -> origin/main
Updating 9d5ed75..1531cc1
Fast-forward
 README.md                                          | 11 +++++++-
 .../workbuddy/pending/wb-20261226-demo-record.md   | 31 ++++++++++++++++++++++
 index.html                                         | 18 ++++++++++---
 styles.css                                         |  8 ++++++
 4 files changed, 64 insertions(+), 4 deletions(-)
 create mode 100644 docs/queue/workbuddy/pending/wb-20261226-demo-record.md
```

Stderr: (empty)
Exit Code: 0

## Raw output: recorder (verbatim)

```
[20:13:29] IME status bar already hidden, pixel (145, 193, 239)
[20:13:29] URL: https://seller-signal-room.amplify.app/ viewport: [1922, 1055]
[20:13:29] ffmpeg start: -y -hide_banner -loglevel error -f gdigrab -framerate 15
[20:13:33] S1 scrollY 300
[20:13:37] S1 back scrollY 0
[20:13:46] segment done at 17.0 s S1 hero
[20:13:49] S2 sample clicked, appHidden: False
[20:13:51] S2 top card: {'x': 404.5, 'y': 614.703125, 'w': 332.65625, 'h': 306.796875, 'absY': 1504.703125, 'text': 'Durability & Hardware264.9\n    \n      7 reviews\n      29 returns · $723.55\n     '}
[20:13:56] S2 zoom 110%, page scale: 1.100000023841858
[20:14:09] segment done at 40.0 s S2 sample+card
[20:14:11] S3 summary: {'x': 419.5, 'y': 784.171875, 'w': 302.65625, 'h': 22.328125, 'absY': 1774.171875, 'text': 'Why this score?'}
[20:14:13] S3 details open: True
[20:14:16] S3 fulfillment fallback -> fbm
[20:14:20] S3 fulfillment fallback -> fba
[20:14:21] S3 fulfillment final: fba
[20:14:24] segment done at 55.0 s S3 details+fulfillment
[20:14:30] S4 amplify at 2690
[20:14:33] S4 copyNeg: {'x': 387.5, 'y': 494.171875, 'w': 322.5, 'h': 34, 'absY': 3684.171875, 'text': 'Copy Tier A+B negative-exact list (3 terms)'}
[20:14:35] S4 copyNeg text: Copied 3 terms
[20:14:35] S4 scale heading: {'absY': 3736.890625, 'x': 387.5, 'y': 546.890625, 'w': 1132, 'h': 29}
[20:14:48] segment done at 79.0 s S4 amplify+adplan
[20:14:50] S5 slider: {'x': 862.515625, 'y': 518.296875, 'w': 129, 'h': 16, 'absY': 1408.296875, 'text': ''}
[20:14:53] S5 wMoney at 0: 0
[20:14:54] S5 wMoney back: 1
[20:14:58] S5 first sprint checked: True
[20:15:00] S5 snapshot note: Snapshot 2026-12-26 · NorthLoop TrailFlask 750 — card scores show ▲▼ vs snapshot. 
[20:15:02] segment done at 93.0 s S5 slider+sprint
[20:15:09] S6 fillSample msg: Sample CSVs loaded (NorthLoop TrailFlask 750). Now click Analyze my signals — you should get the same board as the sample store.
[20:15:11] S6 runImport msg: Building board...
[20:15:17] S6 importStats len: 613
[20:15:24] S6 rebuilt board visible, scrollY 1366
[20:15:30] segment done at 121.0 s S6 import+rebuild
[20:15:32] S7 exportPdf: {'x': 670.515625, 'y': 322.46875, 'w': 163.609375, 'h': 35, 'absY': 888.46875, 'text': 'Export report (PDF)'}
[20:15:35] S7 print dialog opened, pressing Escape then Ctrl+W
[20:15:37] S7 back on: https://seller-signal-room.amplify.app/
[20:15:41] segment done at 132.0 s S7 export pdf
[20:15:43] S8 final scrollY 0
[20:15:47] segment done at 138.0 s S8 hero hold
[20:15:48] ffmpeg rc 0 stderr: 
[20:15:48] output size 13613408
```

Stderr: (empty)

## Raw output: ffmpeg media info (verbatim)

```
Input #0, mov,mp4,m4a,3gp,3g2,mj2, from 'video/raw/seller-signal-room-demo-raw.mp4':
  Metadata:
    major_brand     : isom
    minor_version   : 512
    compatible_brands: isomiso2avc1mp41
    encoder         : Lavf63.1.102
  Duration: 00:02:18.00, start: 0.000000, bitrate: 789 kb/s
  Stream #0:0[0x1](und): Video: h264 (High) (avc1 / 0x31637661), yuv420p(progressive), 1920x1200, 787 kb/s, 15 fps, 15 tbr, 15360 tbn (default)
    Metadata:
      handler_name    : VideoHandler
      encoder         : Lavc63.1.102 libx264
At least one output file must be specified
```
