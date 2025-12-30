import { Button, Tooltip } from 'antd';
import { RotateCw, SquareArrowOutUpRight } from 'lucide-react';
import React from 'react';
import type { TestStatus } from '../utils/constants';

type TestFileTitleProps = {
  icon: React.ReactNode;
  iconColor: string;
  status: TestStatus;
  relativePath: string;
  onOpen: () => void;
  onRerun?: () => void;
  textColor: string;
};

/** Statuses that trigger a flash animation on icon change */
const FLASH_STATUSES: TestStatus[] = ['pass', 'fail'];

export const TestFileTitle: React.FC<TestFileTitleProps> = ({
  icon,
  iconColor,
  status,
  relativePath,
  onOpen,
  onRerun,
  textColor,
}) => {
  const shouldFlash = FLASH_STATUSES.includes(status);

  return (
    <div className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
      <span
        key={shouldFlash ? status : undefined}
        className={`flex w-[18px] shrink-0 transition-colors duration-300 ${shouldFlash ? 'status-icon-flash' : ''}`}
        style={{ color: iconColor }}
      >
        {icon}
      </span>
      <Tooltip
        title={relativePath}
        overlayInnerStyle={{ whiteSpace: 'nowrap', maxWidth: 'none' }}
        mouseLeaveDelay={0}
      >
        <span className="truncate text-[13px] font-semibold">
          {relativePath}
        </span>
      </Tooltip>
      <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Tooltip title="Open in editor" mouseLeaveDelay={0}>
          <Button
            type="text"
            size="small"
            icon={<SquareArrowOutUpRight size={14} />}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              onOpen();
            }}
            className="inline-flex! h-5! w-5! items-center justify-center p-0!"
            style={{ color: textColor }}
          />
        </Tooltip>
        <Tooltip title="Re-run this file" mouseLeaveDelay={0}>
          <Button
            type="text"
            size="small"
            icon={<RotateCw size={14} />}
            disabled={!onRerun}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              onRerun?.();
            }}
            className="inline-flex! h-5! w-5! items-center justify-center p-0!"
            style={{ color: textColor }}
          />
        </Tooltip>
      </div>
    </div>
  );
};
