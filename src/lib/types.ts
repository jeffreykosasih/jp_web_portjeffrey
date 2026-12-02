// Device detection interface for responsive design
export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isLandscapeMobile: boolean;
  /** A phone held on its side: the site asks for it to be turned upright */
  isPhoneOnItsSide: boolean;
  orientation: 'portrait' | 'landscape';
}
