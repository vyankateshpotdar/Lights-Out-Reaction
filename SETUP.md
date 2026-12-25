# Lights Out Reaction Test - Lens Studio Setup

Lenses are built in **Lens Studio** (`lensstudio.snapchat.com`). Since `.lsproj` is a binary project format, use this guide with `F1ReactionGame.js` (about 5 minutes).

## 1. Create project
- Lens Studio -> New Project -> **Orthographic / Blank** (or **Face Effects** if you want mouth-open start).

## 2. Build the UI inside Safe Render (Policy-Compliant Layout)
Under a **Screen Region** set to **Safe Render** (so Snapchat's top bar, capture button, and Lens carousel never cover your UI):
1. **Gantry background**: Screen Image, dark rectangle near the top, wide.
2. **5 red lights**: 5 Screen Images (red circles) in a row inside the gantry. Name them `Light1`...`Light5` (these are the "ON" objects; optionally place 5 dark grey circles behind them).
3. **Texts** (Screen Text): `Title`, `Time` (large, center), `Rating`, `Best`, `Streak`, and `Hint` (bottom of Safe Render).

## 3. Add the script & inputs
- Resources panel -> `+` -> **Script** -> import/paste `F1ReactionGame.js`.
- Objects panel -> `+` -> **Scene Object** (`GameController`) -> Add Component -> **Script** -> select `F1ReactionGame.js`.
- Link `Lights On` (`Light1`..`Light5`), `Title Text`, `Time Text`, `Rating Text`, `Best Text`, `Streak Text`, and `Hint Text`.

## 4. Friends Leaderboard (Native Snap Compliance)
- Do **not** use external servers, links, or custom username inputs inside a Lens.
- Open **Asset Library** in Lens Studio and import **Leaderboard Core** and **Leaderboard Info**.
- Set Leaderboard **Sort Order** to **Ascending** (lowest `ms` ranks #1).
- Drag the **Leaderboard Core** script component into `Leaderboard Core` on `GameController`—the script automatically calls `submitScore(ms)`.

## 5. Policy & Submission Checklist
- **No third-party trademarks:** Avoid `"F1"` or `"Formula 1"` in Lens name, icon, description, or on-screen text (the script uses `"LIGHTS OUT TEST"` and `"POLE POSITION!"`).
- **No Snap branding:** Do not use `"Snap"`, `"Snapchat"`, `"Bitmoji"`, or the Ghost logo in your custom UI/name.
- **Safe Render tested:** Use Lens Studio's Preview device dropdown to verify layout across multiple phone aspect ratios before clicking **Publish Lens**.
