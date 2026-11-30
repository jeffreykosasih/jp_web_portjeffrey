import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faMoon } from '@fortawesome/free-solid-svg-icons';
import { DeviceInfo } from '../lib/types';
import {
  getButtonStyles,
  getDockedStyles,
  type ButtonDock,
  getResponsiveIconSize,
  getIconColor,
  createHoverHandlers,
} from '../lib/buttonUtils';
import { getButtonSize, getPositioning } from '../lib/responsiveUtils';

// Same gap as between the credits and sound buttons
const GAP_PX = 12;

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
  isHidden?: boolean;
  deviceInfo?: DeviceInfo;
  /** Where to sit while a page drawer is open */
  dock?: ButtonDock | null;
}

export default function ThemeToggle({
  isDarkMode,
  onToggle,
  isHidden = false,
  deviceInfo,
  dock = null,
}: ThemeToggleProps): React.JSX.Element | null {
  const [isHovered, setIsHovered] = React.useState(false);

  if (isHidden) return null;

  // Third in the bottom-left row: credits, sound, then this one
  const buttonStyles = getButtonStyles({
    position: 'bottom-left',
    isDarkMode,
    isHovered,
    deviceInfo,
  });

  const left =
    getPositioning(deviceInfo) + 2 * (getButtonSize(deviceInfo) + GAP_PX);
  const iconSize = getResponsiveIconSize(deviceInfo);
  const iconColor = getIconColor(isDarkMode, isHovered);
  const hoverHandlers = createHoverHandlers(setIsHovered);

  return (
    <button
      style={{ ...buttonStyles, left: `${left}px`, ...getDockedStyles(deviceInfo, dock) }}
      onClick={onToggle}
      {...hoverHandlers}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      className='touch-target'
    >
      <FontAwesomeIcon
        icon={isDarkMode ? faMoon : faLightbulb}
        style={{ fontSize: iconSize, color: iconColor }}
      />
    </button>
  );
}
