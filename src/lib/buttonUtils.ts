import React from 'react';
import { DeviceInfo } from './types';
import {
  getButtonSize,
  getPositioning,
  getBottomPositioning,
  getIconSize,
  getButtonColors,
  ResponsiveValues,
  Transitions,
} from './responsiveUtils';

export type ButtonPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export interface ButtonConfig {
  position: ButtonPosition;
  isDarkMode: boolean;
  isHovered: boolean;
  deviceInfo?: DeviceInfo;
  zIndex?: number;
  size?: 'small' | 'medium' | 'large';
}

// Enhanced button styles with responsive sizing options
export const getButtonStyles = ({
  position,
  isDarkMode,
  isHovered,
  deviceInfo,
  zIndex = ResponsiveValues.zIndex.button,
  size = 'medium',
}: ButtonConfig): React.CSSProperties => {
  const buttonSize = getResponsiveButtonSize(deviceInfo, size);
  const offset = getPositioning(deviceInfo);
  const bottomOffset = getBottomPositioning(deviceInfo);
  const colors = getButtonColors(isDarkMode, isHovered);
  const positionStyles = getPositionStyles(position, offset, bottomOffset);

  return {
    borderRadius: ResponsiveValues.borderRadius.button,
    position: 'fixed',
    zIndex,
    transition: Transitions.normal,
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    width: `${buttonSize}px`,
    height: `${buttonSize}px`,
    ...colors,
    ...positionStyles,
  };
};

// Position-specific styles
const getPositionStyles = (
  position: ButtonPosition,
  offset: number,
  bottomOffset: number
): React.CSSProperties => {
  const offsetPx = `${offset}px`;
  const bottomOffsetPx = `${bottomOffset}px`;

  switch (position) {
    case 'top-left':
      return { top: offsetPx, left: offsetPx };
    case 'top-right':
      return { top: offsetPx, right: offsetPx };
    case 'bottom-left':
      return { bottom: bottomOffsetPx, left: offsetPx };
    case 'bottom-right':
      return { bottom: bottomOffsetPx, right: offsetPx };
    default:
      return {};
  }
};

// Enhanced button sizing with small/medium/large options
const getResponsiveButtonSize = (
  deviceInfo?: DeviceInfo,
  size: 'small' | 'medium' | 'large' = 'medium'
) => {
  const baseSize = getButtonSize(deviceInfo);
  const multipliers = { small: 0.8, medium: 1, large: 1.2 };
  return Math.round(baseSize * multipliers[size]);
};

// Touch-friendly button sizing for mobile
export const getResponsiveIconSize = (deviceInfo?: DeviceInfo) =>
  getIconSize(deviceInfo);

// Hover handlers for buttons that light up under the mouse. Pointer events
// tell touch apart, so a tap on a phone never leaves a button looking hovered.
export const createHoverHandlers = (setIsHovered: (hovered: boolean) => void) => ({
  onPointerEnter: (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch') setIsHovered(true);
  },
  onPointerLeave: () => setIsHovered(false),
});

export const getIconColor = (isDarkMode: boolean, isHovered: boolean) => {
  const colors = getButtonColors(isDarkMode, isHovered);
  return colors.color;
};

// While a page drawer is open, the corner buttons (credits, sound, theme)
// gather on the side of the screen the drawer leaves free, above the drawer,
// so none of them is hidden. `index` counts from the screen edge inward.
export interface ButtonDock {
  side: 'left' | 'right';
  index: number;
  /** Extra px along the row, e.g. to separate groups */
  extra?: number;
}

const DOCK_GAP_PX = 12;
// Phones: how far the row of page buttons sits above the bottom edge
export const FOOTER_BOTTOM_PX = 12;

// A row along the bottom of the free side of the screen
export const getDockedStyles = (
  deviceInfo: DeviceInfo | undefined,
  dock: ButtonDock | null | undefined
): React.CSSProperties => {
  if (!dock) return {};
  const size = getButtonSize(deviceInfo);
  const edge = getPositioning(deviceInfo);
  return {
    zIndex: ResponsiveValues.zIndex.overlay + 10,
    left: 'auto',
    right: 'auto',
    [dock.side]: `${edge + dock.index * (size + DOCK_GAP_PX) + (dock.extra ?? 0)}px`,
    bottom: `${getBottomPositioning(deviceInfo)}px`,
  };
};
