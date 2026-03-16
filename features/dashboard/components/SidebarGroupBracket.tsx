import { FC } from 'react';
import { SidebarGroupBracketProps } from '../types/dashboard.types';

export const SidebarGroupBracket: FC<SidebarGroupBracketProps> = ({
  itemCount,
  itemHeight,
  lineColor = 'rgba(232, 88, 85, 0.35)',
  notchBackgroundColor = '#1A1A1A',
}) => {
  const totalHeight = itemCount * itemHeight;

  return (
    <div
      style={{
        position: 'absolute',
        left: 4,
        top: 0,
        height: '100%',
        width: 16,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 2,
          backgroundColor: lineColor,
          borderRadius: 1,
        }}
      />

    </div>
  );
};
