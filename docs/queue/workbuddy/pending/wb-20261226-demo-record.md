# Task: Record real-page demo video (silent screen capture)

Record the live site https://seller-signal-room.amplify.app in a maximized
Chrome window at 1920x1080 (or highest available), English UI, sample data
only. No login, no real files, no credentials, no publishing/submitting.
Silent capture is fine (voiceover added later). Hide bookmarks bar and any
personal tabs/notifications before recording; use a clean window/profile if
possible. Cursor should be visible and move smoothly; pause on each view so
the segment durations below are roughly matched (total ~2:20, must stay
under 3:00). Use ffmpeg gdigrab, OBS, or Windows Game Bar — whatever works.

Segment plan (durations from the finished voiceover):
1. (17s) Hero landing page, slow scroll to board preview and back.
2. (23s) Click "Try the sample store"; board renders; hover/zoom Fix now
   card (Durability & Hardware 264.9).
3. (15s) Expand "Why this score?" on the top card; toggle Fulfillment
   FBA -> Seller-fulfilled -> FBA.
4. (24s) Scroll to Amplify lane, then Ad action plan: negative tiers table,
   copy-negative-list button, Scale up table.
5. (14s) Drag Money weight slider to 0 and back to 1 (scores re-rank);
   scroll to 7-day sprint, check one item, click Save snapshot.
6. (28s) Import section: click "Fill with sample CSVs to test", then
   "Analyze my signals"; show field-mapping table and rebuilt board.
7. (11s) Click Export report (PDF) (close print dialog), show export buttons.
8. (6s) Back to hero, hold still.

Save as seller-signal-room-demo-raw.mp4. If the file is under 50 MB, push it
to video/raw/ in this repo and move this task to done/ with a result file
naming the path, duration, resolution, and recorder used. If larger, keep it
local, still write the result file with the local path and size, and do not
push the video. Report any segment you could not perform.
