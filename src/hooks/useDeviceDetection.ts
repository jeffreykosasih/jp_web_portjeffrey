import { useState, useEffect } from 'react';
import { DeviceInfo } from '../lib/types';
import { Breakpoints } from '../lib/responsiveUtils';

// A phone held on its side: short and wide with a touch-only screen.
// Tablets are taller and computers can hover, so neither is ever caught.
const phoneOnItsSide = window.matchMedia(
  `(orientation: landscape) and (max-height: ${Breakpoints.phoneOnItsSideMaxHeight}px) and (hover: none) and (pointer: coarse)`
);

const readDevice = (): DeviceInfo => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const isLandscape = width > height;
  const isMobileWidth = width < Breakpoints.mobile;
  const isLandscapeMobile =
    (isMobileWidth || (isLandscape && width < Breakpoints.landscapeMobile)) &&
    isLandscape &&
    width / height > Breakpoints.landscapeRatio;

  return {
    isMobile: isMobileWidth && !isLandscapeMobile,
    isTablet: width >= Breakpoints.mobile && width < Breakpoints.tablet,
    isLandscapeMobile,
    isPhoneOnItsSide: phoneOnItsSide.matches,
    orientation: isLandscape ? 'landscape' : 'portrait',
  };
};

const sameDevice = (a: DeviceInfo, b: DeviceInfo) =>
  (Object.keys(a) as (keyof DeviceInfo)[]).every((key) => a[key] === b[key]);

const useDeviceDetection = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(readDevice);

  useEffect(() => {
    // Keeps the same object while nothing changed, so dragging a window's
    // edge (or the second check after a rotation) doesn't re-render the app
    // and the 3D scene for nothing
    const detect = () =>
      setDeviceInfo((prev) => {
        const next = readDevice();
        return sameDevice(prev, next) ? prev : next;
      });
    const onOrientationChange = () => window.setTimeout(detect, 100);

    detect();
    window.addEventListener('resize', detect);
    window.addEventListener('orientationchange', onOrientationChange);
    return () => {
      window.removeEventListener('resize', detect);
      window.removeEventListener('orientationchange', onOrientationChange);
    };
  }, []);

  return deviceInfo;
};

export default useDeviceDetection;
