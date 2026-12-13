# 第4回 アナログ時計で表示する

残り時間を、SVGのアナログ時計（長針・秒針・残り時間のリング）で表示します。`requestAnimationFrame` で、針をなめらかに動かします。

## 実行方法

```bash
cd 04_analog-clock
npm install
npm run dev
```

## 第3回からの変更点

| ファイル | 変更 |
| --- | --- |
| `src/components/AnalogClock.jsx` | 新規。SVGで、文字盤・目盛り・リング・針を描く |
| `src/App.jsx` | `AnalogClock` を追加。`useEffect` に `requestAnimationFrame` を追加 |
| `src/App.css` | 時計の大きさと、時間表示の余白を調整 |

ほかのファイルは、第3回から変更していません。
