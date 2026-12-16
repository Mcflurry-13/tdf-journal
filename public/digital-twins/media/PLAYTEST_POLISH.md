# Playtest polish — 2026-12-02

- Working scene only: Mammoth_UI_Design.unity.
- Cave ice: dark blue-grey matte material, smoothness 0.12, no specular highlights or glossy reflections. Cave surface overlays and chute share this material; original art scene materials untouched.
- Intro demonstration: starts at baked distance 115, clear corridor through 131, slow 1.2 units/s, eased targets ±1.3 instead of pushing all the way to road edges. Race/tutorial resets remain at the original start.
- 16 active acorns, alternating left/right; target lane ±2.7, actual placement avoids obstacle bounds. Along-route spacing approximately 30, minimum 24. Reach lateral reduced to 1.05 so centered players cannot catch side-lane acorns; clap window extended from 0.3 to 0.55 seconds and forward reach from 2.4 to 3.0.
- BGM.mp3 loops, lower during menus and pause; Jump.mp3 on actual controller jump; Acorn.mp3 on successful collection only. Imported from user's Downloads. Full supplied sound clips retained.
- Ranking compares acorn count descending, then completion time ascending. Stored local entries are re-sorted on load; exact ties keep prior entry before new entry. Existing saved records retained. Previously discarded runs cannot be recovered from the old top-five storage.
- Historical scores came from a different acorn layout and remain visible. No automatic score deletion.
- Editor check validates active count, spacing, side alternation, comparator cases and all three imported audio clips.

Full normal-speed simulated-input run passed: 47.17 seconds, 12 collected, 1 intended collision, 5 cleared obstacles, 2 misses; maximum grounded root/surface error 0.0000. Intro had no collisions. No test scores persisted. Camera permission was denied in this Hub-launched automated run; live three-person testing not claimed.
