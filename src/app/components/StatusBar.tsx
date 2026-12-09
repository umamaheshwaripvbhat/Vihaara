interface StatusBarProps {
  light?: boolean;
}

export function StatusBar({ light = false }: StatusBarProps) {
  const color = light ? 'white' : '#111827';
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1" style={{ minHeight: 44 }}>
      <span className="text-xs font-semibold" style={{ color }}>9:41</span>
      <div className="flex items-center gap-1">
        {/* Signal bars */}
        <div className="flex items-end gap-[2px]">
          {[3, 5, 7, 9].map((h, i) => (
            <div
              key={i}
              className="w-[3px] rounded-sm"
              style={{
                height: h,
                backgroundColor: i < 3 ? color : `${color}55`,
                opacity: i < 3 ? 1 : 0.4,
              }}
            />
          ))}
        </div>
        {/* WiFi icon */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 8.5C8.05 8.5 8.5 8.95 8.5 9.5C8.5 10.05 8.05 10.5 7.5 10.5C6.95 10.5 6.5 10.05 6.5 9.5C6.5 8.95 6.95 8.5 7.5 8.5Z" fill={color}/>
          <path d="M7.5 5.5C8.96 5.5 10.28 6.09 11.24 7.04L12.3 5.98C11.06 4.75 9.37 4 7.5 4C5.63 4 3.94 4.75 2.7 5.98L3.76 7.04C4.72 6.09 6.04 5.5 7.5 5.5Z" fill={color} opacity="0.8"/>
          <path d="M7.5 2.5C10.13 2.5 12.51 3.57 14.22 5.28L15.28 4.22C13.29 2.23 10.54 1 7.5 1C4.46 1 1.71 2.23 -0.28 4.22L0.78 5.28C2.49 3.57 4.87 2.5 7.5 2.5Z" fill={color} opacity="0.5"/>
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-[1px]">
          <div
            className="w-[22px] h-[11px] rounded-[2px] border flex items-center px-[1px]"
            style={{ borderColor: `${color}99` }}
          >
            <div
              className="h-[7px] rounded-[1px]"
              style={{ width: '75%', backgroundColor: color }}
            />
          </div>
          <div
            className="w-[2px] h-[5px] rounded-r-sm"
            style={{ backgroundColor: `${color}77` }}
          />
        </div>
      </div>
    </div>
  );
}
