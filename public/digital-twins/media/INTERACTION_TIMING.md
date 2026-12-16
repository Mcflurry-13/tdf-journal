# Interaction timing update — 2026-12-02

- Results board: automatically opens 1.2 seconds after reaching camp (previously 8.5 seconds). View results becomes available at 0.3 seconds.
- JUMP tag: only next immediate target, based on current travel speed; no early 34-unit marker. Hidden while airborne, while any acorn is reachable, after jumping for the indicated target, and after a maximum 1.1-second display. A nearer low acorn prevents a farther high-acorn jump prompt.
- Clap cooldown: 0.35 → 0.20 seconds, with hands-apart rearming retained. The recognized close gesture still triggers immediately; there is no hold duration requirement.
- Ground grab window: 0.55 → 0.35 seconds, giving earlier MISS feedback. Existing airborne grab remains active until landing.
- Reach: lateral half-width 1.05 → 1.30 (2.6 total), forward 3.0 → 3.4, back 1.2 → 1.4. Vertical tolerance remains 0.9 so high acorns continue to require jumping. Alternating side lanes retained.
- Scene, controller defaults and route rebake values agree. StreamingAssets settings and manifest revision updated together.
- Editor checks passed: distant/slow-target cue suppressed, near target cue shown, airborne/reachable cues hidden; clap fires immediately, held hands do not repeat, next separated clap succeeds at 0.21 seconds.

Full simulated-input run passed: measured results delay 1.20 seconds; 12 acorns, 5 cleared obstacles, 2 misses, intended collision covered; replay reset passed. Live three-person gesture feel still requires user playtest.
