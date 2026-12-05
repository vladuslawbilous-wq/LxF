export default function LxfLogo({
  className = '',
  variant = 'light', // 'light' для темного фону | 'dark' для світлого фону
}) {
  const isLight = variant === 'light';
  const fillColor = isLight ? '#F4F4F5' : '#111111';
  const accentColor = isLight ? '#151619' : '#FFFFFF';

  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      width="72"
      height="72"
      role="img"
      aria-label="Логотип Lagom × Forma"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Основна геометрія монограми L × F */}
      <path
        d="M14 14H46V74H106V106H14V14Z"
        fill={fillColor}
      />
      <path
        d="M54 14H106V42H80V54H102V78H80V98H54V14Z"
        fill={fillColor}
      />

      {/* Діагональний розріз / акцентна лінія */}
      <path
        d="M18 18L98 98"
        stroke={accentColor}
        strokeWidth="8"
        strokeLinecap="square"
      />
    </svg>
  );
}