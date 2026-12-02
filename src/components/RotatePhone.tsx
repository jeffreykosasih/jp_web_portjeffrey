import { ColorSchemes, ResponsiveValues } from '../lib/responsiveUtils';
import { DRAWER_INK } from './SideDrawer';

// Phones are portrait only: the island and its pages are laid out for a tall
// screen, and a web page can't lock the rotation. So a phone held on its side
// (DeviceInfo.isPhoneOnItsSide) gets this full-screen note asking for it to
// be turned upright.
export default function RotatePhone({ isDarkMode }: { isDarkMode: boolean }) {
  // The site's own colours, well above 7:1. By day the second line stays
  // white: the drawers' muted blue-white falls short on this brighter blue.
  const ink = isDarkMode ? DRAWER_INK.dark : DRAWER_INK.light;

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-labelledby='rotate-phone-title'
      aria-describedby='rotate-phone-text'
      className='rotate-phone'
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: ResponsiveValues.zIndex.rotateNote,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        padding: '1.5rem max(env(safe-area-inset-right), 1.5rem) 1.5rem max(env(safe-area-inset-left), 1.5rem)',
        background: isDarkMode ? ColorSchemes.primary.dark : ColorSchemes.primary.light,
        // the phone and the title take the accent
        color: ink.accent,
        textAlign: 'center',
        fontFamily: "'Baloo 2', sans-serif",
      }}
    >
      {/* A phone that turns from its side to upright */}
      <svg
        className='rotate-phone__icon'
        aria-hidden='true'
        width='44'
        height='70'
        viewBox='0 0 44 70'
        fill='none'
        stroke='currentColor'
        strokeWidth='4'
        strokeLinecap='round'
        style={{ marginBottom: '0.5rem' }}
      >
        <rect x='3' y='3' width='38' height='64' rx='9' />
        <line x1='17' y1='57' x2='27' y2='57' />
      </svg>
      <h2
        id='rotate-phone-title'
        className='type-display'
        style={{ margin: 0, fontSize: '1.6rem', lineHeight: 1.4 }}
      >
        Turn your phone upright
      </h2>
      <p
        id='rotate-phone-text'
        style={{
          margin: 0,
          fontSize: '1rem',
          lineHeight: 1.4,
          color: isDarkMode ? ink.muted : ink.ink,
        }}
      >
        The island is made for portrait on phones.
      </p>
    </div>
  );
}
