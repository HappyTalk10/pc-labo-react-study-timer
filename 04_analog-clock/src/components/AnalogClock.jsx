const CENTER = 100; // 中心の座標（viewBox は 0〜200）
const RING_RADIUS = 64; // 残り時間のリングの半径
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS; // 円周
const DIAL_MS = 60 * 60 * 1000; // 文字盤は60分

// 目盛りの角度（5分ごと = 30度ごと）
const TICK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

// アナログ時計。残り時間を受け取って、針とリングで表示する
export default function AnalogClock({ remainingMs }) {
  // 文字盤（60分）の何割が残っているか（0〜1）
  const ratio = Math.min(remainingMs / DIAL_MS, 1);

  const minuteAngle = ratio * 360; // 長針：残り「分」の位置
  const secondAngle = ((remainingMs % 60000) / 60000) * 360; // 秒針：残り「秒」の位置

  return (
    <svg
      className="clock"
      viewBox="0 0 200 200"
      role="img"
      aria-label="残り時間のアナログ時計"
    >
      {/* 文字盤 */}
      <circle cx={CENTER} cy={CENTER} r="96" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />

      {/* 目盛り：12時の位置に線を1本描いて、角度ごとに回転させる */}
      {TICK_ANGLES.map((angle) => (
        <line
          key={angle}
          x1={CENTER}
          y1="10"
          x2={CENTER}
          y2={angle % 90 === 0 ? 24 : 18}
          stroke="#64748b"
          strokeWidth={angle % 90 === 0 ? 4 : 2}
          transform={`rotate(${angle} ${CENTER} ${CENTER})`}
        />
      ))}

      {/* 残り時間のリング：背景 */}
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RING_RADIUS}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="12"
      />

      {/* 残り時間のリング：残っている分だけ、12時の位置から時計回りに描く */}
      <circle
        cx={CENTER}
        cy={CENTER}
        r={RING_RADIUS}
        fill="none"
        stroke="#f97316"
        strokeWidth="12"
        strokeDasharray={`${CIRCUMFERENCE * ratio} ${CIRCUMFERENCE}`}
        transform={`rotate(-90 ${CENTER} ${CENTER})`}
      />

      {/* 長針 */}
      <line
        x1={CENTER}
        y1={CENTER}
        x2={CENTER}
        y2="50"
        stroke="#1f2937"
        strokeWidth="6"
        strokeLinecap="round"
        transform={`rotate(${minuteAngle} ${CENTER} ${CENTER})`}
      />

      {/* 秒針 */}
      <line
        x1={CENTER}
        y1="112"
        x2={CENTER}
        y2="34"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
        transform={`rotate(${secondAngle} ${CENTER} ${CENTER})`}
      />

      {/* 中心の点 */}
      <circle cx={CENTER} cy={CENTER} r="7" fill="#1f2937" />
    </svg>
  );
}
