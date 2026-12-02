import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faCogs,
  faBriefcase,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';
import { DeviceInfo } from '../lib/types';
import { getButtonSize, ColorSchemes } from '../lib/responsiveUtils';
import {
  createHoverHandlers,
  getDockedStyles,
  FOOTER_BOTTOM_PX,
  type ButtonDock,
} from '../lib/buttonUtils';

export type SubPage = 'profile' | 'skillset' | 'portfolio' | 'connect';

// Profile first, then the landmarks in the order they stand on the island
// from left to right: house (Projects), desk (Skillset), chairs (Connect)
const PAGES: { id: SubPage; label: string; icon: typeof faUser }[] = [
  { id: 'profile', label: 'Profile', icon: faUser },
  { id: 'portfolio', label: 'Projects', icon: faBriefcase },
  { id: 'skillset', label: 'Skillset', icon: faCogs },
  { id: 'connect', label: 'Connect', icon: faEnvelope },
];

// Space between the corner buttons (credits, sound, theme) and this group
const GROUP_GAP_PX = 20;

// Ring colour for the open page and the click pulse: warm yellow at night,
// white by day
const ringColor = (isDarkMode: boolean) => (isDarkMode ? '#ffd36b' : '#ffffff');

// Four round page buttons that sit beside the corner buttons while a page
// is open, in the same style, so visitors can jump between pages without
// going back to the island. The open page's button is filled white.
export default function PageDock({
  activePage,
  freeSide,
  isDarkMode,
  deviceInfo,
  onOpen,
  visibleOnIsland = false,
}: {
  /** Phones: show the row on the island view, centred at the bottom */
  visibleOnIsland?: boolean;
  activePage: SubPage | null;
  freeSide: 'left' | 'right' | null;
  isDarkMode: boolean;
  deviceInfo?: DeviceInfo;
  onOpen: (page: SubPage) => void;
}) {
  const [hovered, setHovered] = React.useState<SubPage | null>(null);
  const isPhone = !!deviceInfo?.isMobile || !!deviceInfo?.isLandscapeMobile;
  // Phones keep the four page buttons on screen on the island view too
  const shown = !!freeSide || (isPhone && visibleOnIsland);

  const size = getButtonSize(deviceInfo);
  const brand = isDarkMode ? ColorSchemes.primary.dark : ColorSchemes.primary.light;
  // Phones: one row of four along the bottom (measured once per render)
  const phoneRow = isPhone ? getPhoneRow(deviceInfo, freeSide) : null;
  // Beside the corner buttons the group always reads Profile, Projects,
  // Skillset, Connect from left to right; the dock counts from the edge
  const ordered = freeSide === 'right' ? [...PAGES].reverse() : PAGES;

  return (
    <AnimatePresence>
      {shown && (
        <motion.nav key='pages' aria-label='Pages'>
          {ordered.map((page, i) => {
            const active = page.id === activePage;
            const lit = active || hovered === page.id;
            const dock: ButtonDock | null = freeSide
              ? { side: freeSide, index: 3 + i, extra: GROUP_GAP_PX }
              : null;
            return (
              <motion.button
                key={page.id}
                type='button'
                aria-label={page.label}
                aria-current={active ? 'page' : undefined}
                title={page.label}
                // They pop in one after another beside the corner buttons as
                // a page opens, and fold away the same way, last one first,
                // when it closes
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.8,
                  transition: { duration: 0.2, delay: (ordered.length - 1 - i) * 0.04 },
                }}
                transition={{ duration: 0.2, delay: 0.3 + i * 0.04 }}
                {...createHoverHandlers((on) => setHovered(on ? page.id : null))}
                onClick={() => !active && onOpen(page.id)}
                whileTap={active ? undefined : { scale: 0.88 }}
                className='touch-target'
                style={{
                  position: 'fixed',
                  width: size,
                  height: size,
                  borderRadius: '50%',
                  border: 'none',
                  // Same look as the corner buttons; the open page is filled
                  // with the accent (white by day, yellow at night)
                  backgroundColor: lit ? ringColor(isDarkMode) : brand,
                  color: lit ? brand : ringColor(isDarkMode),
                  // Thick ring marks the open page
                  boxShadow: active ? `0 0 0 4px ${ringColor(isDarkMode)}` : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: Math.round((phoneRow ? phoneRow.size : size) * 0.38),
                  cursor: active ? 'default' : 'pointer',
                  transition: 'background-color 0.15s ease, color 0.15s ease',
                  ...(phoneRow
                    ? phoneRow.at(PAGES.indexOf(page))
                    : getDockedStyles(deviceInfo, dock)),
                }}
              >
                {/* A ring pulses outward when this page becomes the open one */}
                {active && (
                  <motion.span
                    key={`pulse-${activePage}`}
                    aria-hidden='true'
                    initial={{ scale: 1, opacity: 0.9 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      border: `4px solid ${ringColor(isDarkMode)}`,
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <FontAwesomeIcon icon={page.icon} />
              </motion.button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

// Phones: the four page buttons in one row along the bottom, in reading
// order. Centred on the island view and in the full-screen portrait drawer;
// beside a landscape drawer, centred in the strip it leaves free.
const PHONE_ROW_GAP_PX = 14;
const phoneRowSize = (deviceInfo?: DeviceInfo) => Math.min(52, getButtonSize(deviceInfo));
const phoneRowBottom = (deviceInfo?: DeviceInfo) =>
  FOOTER_BOTTOM_PX + (deviceInfo?.isMobile && deviceInfo?.orientation === 'portrait' ? 4 : 0);
function getPhoneRow(deviceInfo: DeviceInfo | undefined, freeSide: 'left' | 'right' | null) {
  const vw = window.innerWidth;
  const size = phoneRowSize(deviceInfo);
  const rowWidth = 4 * size + 3 * PHONE_ROW_GAP_PX;
  const portrait = !!deviceInfo?.isMobile && deviceInfo?.orientation === 'portrait';
  let areaLeft = 0;
  let areaWidth = vw;
  if (freeSide && !portrait) {
    const aside = document.querySelector('aside[aria-label]');
    const drawerWidth = aside ? aside.getBoundingClientRect().width : vw * 0.58;
    areaWidth = vw - drawerWidth;
    areaLeft = freeSide === 'left' ? 0 : drawerWidth;
  }
  const start = areaLeft + (areaWidth - rowWidth) / 2;
  return {
    size,
    at: (slot: number): React.CSSProperties => ({
      position: 'fixed',
      left: `${start + slot * (size + PHONE_ROW_GAP_PX)}px`,
      right: 'auto',
      bottom: `calc(${phoneRowBottom(deviceInfo)}px + env(safe-area-inset-bottom))`,
      width: size,
      height: size,
      zIndex: 1510,
    }),
  };
}

// Portrait phones: a band at the bottom of the open drawer for the row of
// buttons, in a deeper shade than the panel with a light top line, so the
// buttons never sit on top of scrolling content
export function PhoneButtonBand({
  freeSide,
  isDarkMode,
  deviceInfo,
}: {
  freeSide: 'left' | 'right' | null;
  isDarkMode: boolean;
  deviceInfo?: DeviceInfo;
}) {
  const portraitPhone =
    !!deviceInfo?.isMobile && deviceInfo?.orientation === 'portrait';
  const bandColor = isDarkMode ? '#0a1222' : '#082a52';
  const bandHeight = phoneRowBottom(deviceInfo) + phoneRowSize(deviceInfo) + 30;
  return (
    <AnimatePresence>
      {freeSide && portraitPhone && (
        <motion.div
          key='phone-button-band'
          aria-hidden='true'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, delay: 0.25 }}
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            bottom: 0,
            // Tall enough for the row of page buttons (and the open page's
            // ring), with a soft fade at the top instead of a hard line
            height: `calc(${bandHeight}px + env(safe-area-inset-bottom))`,
            zIndex: 1505, // above the drawer, below its buttons
            background: `linear-gradient(to top, ${bandColor} 0%, ${bandColor} 72%, transparent 100%)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AnimatePresence>
  );
}
