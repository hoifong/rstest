import { Button, Tooltip } from 'antd';
import { RotateCw } from 'lucide-react';
import React from 'react';
import type { CaseStatus } from '../utils/constants';

type TestSuiteTitleProps = {
  icon: React.ReactNode;
  iconColor: string;
  status: CaseStatus;
  name: string;
  onRerun?: () => void;
  buttonTextColor: string;
};

/** Statuses that trigger a flash animation on icon change */
const FLASH_STATUSES: CaseStatus[] = ['pass', 'fail', 'skip'];

export const TestSuiteTitle: React.FC<TestSuiteTitleProps> = ({
  icon,
  iconColor,
  status,
  name,
  onRerun,
  buttonTextColor,
}) => {
  const shouldFlash = FLASH_STATUSES.includes(status);

  return (
    <div className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
      {icon && (
        <span
          key={shouldFlash ? status : undefined}
          className={`flex shrink-0 transition-colors duration-300 ${shouldFlash ? 'status-icon-flash' : ''}`}
          style={{ color: iconColor }}
        >
          {icon}
        </span>
      )}
      <Tooltip title={name} mouseLeaveDelay={0}>
        <span className="truncate text-[13px] font-medium">{name}</span>
      </Tooltip>
      <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Tooltip title="Re-run this suite" mouseLeaveDelay={0}>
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
            style={{ color: buttonTextColor }}
          />
        </Tooltip>
      </div>
    </div>
  );
};
