import { useRef, useState } from 'react';
import type { Variants } from 'framer-motion';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEllipsis, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { DeviceInfo } from '../lib/types';
import SideDrawer, { DrawerTitle } from './SideDrawer';
import {
  faJs,
  faReact,
  faFigma,
  faGithub as faGithubBrand,
} from '@fortawesome/free-brands-svg-icons';
import {
  SiFramer,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiNotion,
  SiVercel,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiClaude,
} from 'react-icons/si';

interface SkillsetPageProps {
  isVisible: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  shouldAnimateText?: boolean;
  deviceInfo?: DeviceInfo;
  onPlayClickSound?: () => void;
}

type SkillCategory = 'tools' | 'programming' | 'languages';

interface SkillItem {
  name: string;
  description: string;
  icon: any;
  color: string;
  textColor?: string;
}

const skillsData: Record<SkillCategory, SkillItem[]> = {
  tools: [
    {
      name: 'Claude',
      description: 'AI partner for code and research',
      icon: SiClaude,
      color: '#D97757',
    },
    {
      name: 'Figma',
      description: 'UI/UX design and prototyping',
      icon: faFigma,
      color: '#ff7262',
    },
    {
      name: 'GitHub',
      description: 'Code for all my projects',
      icon: faGithubBrand,
      color: '#333333',
    },
    {
      name: 'Vercel',
      description: 'Hosting and deploys for my sites',
      icon: SiVercel,
      color: '#000000',
    },
    {
      name: 'Notion',
      description: 'Project management and documentation',
      icon: SiNotion,
      color: '#000000',
    },
  ],
  programming: [
    {
      name: 'Motion',
      description: 'Very cool animation library',
      icon: SiFramer,
      color: '#F7DF1E',
      textColor: '#000000',
    },
    {
      name: 'JavaScript',
      description: 'Primary language for web development',
      icon: faJs,
      color: '#F7DF1E',
      textColor: '#000000',
    },
    {
      name: 'React',
      description: 'Frontend library for building user interfaces',
      icon: faReact,
      color: '#61DAFB',
      textColor: '#000000',
    },
    {
      name: 'Tailwind CSS',
      description: 'CSS framework',
      icon: SiTailwindcss,
      color: '#06B6D4',
    },
    {
      name: 'Three.js',
      description: '3D graphics library',
      icon: SiThreedotjs,
      color: '#000000',
    },
    {
      name: 'TypeScript',
      description: 'Type-safe JavaScript development',
      icon: SiTypescript,
      color: '#3178C6',
    },
  ],
  languages: [
    {
      name: 'English',
      description: 'Fluent',
      icon: '🇺🇸',
      color: '#B22234',
    },
    {
      name: 'Indonesian',
      description: 'Native speaker',
      icon: '🇮🇩',
      color: '#FF0000',
    },
  ],
};

const adobeApps: SkillItem[] = [
  {
    name: 'Photoshop',
    description: 'Little bit of patching and filters',
    icon: SiAdobephotoshop,
    color: '#33a8ff',
  },
  {
    name: 'Illustrator',
    description: 'For logo and banner',
    icon: SiAdobeillustrator,
    color: '#fd9b00',
  },
  {
    name: 'Premiere Pro',
    description: 'Back when I was trying to be a "Youtuber"',
    icon: SiAdobepremierepro,
    color: '#9999FF',
  },
  {
    name: 'After Effects',
    description: 'Easy animation',
    icon: SiAdobeaftereffects,
    color: '#4545a3',
  },
];

// The Tools tab has two views side by side: the tools, and the Other tools
// to their right. "More tools" slides the tools out to the left and the
// other tools in from the right (their cards rising one after another); the
// back arrow slides them the opposite way. `custom` is the direction: 1 to
// the right-hand view, -1 back.
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE: Variants = {
  enter: (dir: number) => ({ x: dir * 72, opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { duration: 0.4, ease: EASE_OUT },
      opacity: { duration: 0.25 },
      delayChildren: 0.08,
      staggerChildren: 0.05,
    },
  },
  exit: (dir: number) => ({
    x: dir * -72,
    opacity: 0,
    transition: { duration: 0.22, ease: 'easeIn' },
  }),
};
const SLIDE_ITEM: Variants = {
  enter: { opacity: 0, y: 12, scale: 0.96 },
  center: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: 'easeOut' } },
};

export default function SkillsetPage({
  isVisible,
  onClose,
  isDarkMode,
  shouldAnimateText = true,
  deviceInfo,
  onPlayClickSound,
}: SkillsetPageProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('tools');
  // The Adobe apps get a view of their own, slid in from the right
  const [showOtherTools, setShowOtherTools] = useState(false);
  const [slideDir, setSlideDir] = useState(1);
  // Coming back from Other tools, the tools are already known: they slide
  // back in without replaying their card-by-card entrance
  const [returning, setReturning] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const goOtherTools = (open: boolean) => {
    onPlayClickSound?.();
    setSlideDir(open ? 1 : -1);
    setReturning(!open);
    setShowOtherTools(open);
    // bring the top of the view (just under the tabs) into sight
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // Unified device type detection (following ProfilePage pattern)
  const getDeviceType = ():
    | 'mobile-landscape'
    | 'mobile-portrait'
    | 'tablet'
    | 'desktop' => {
    if (!deviceInfo) return 'desktop';

    if (
      deviceInfo.isLandscapeMobile ||
      (deviceInfo.isMobile && deviceInfo.orientation === 'landscape')
    ) {
      return 'mobile-landscape';
    }
    if (deviceInfo.isMobile) return 'mobile-portrait';
    if (deviceInfo.isTablet) return 'tablet';
    return 'desktop';
  };

  const deviceType = getDeviceType();


  const getCategoryButtonStyles = (category: SkillCategory) => {
    const isActive = activeCategory === category;
    const isPhone =
      deviceType === 'mobile-portrait' || deviceType === 'mobile-landscape';
    return {
      border: 'none',
      borderRadius: '999px',
      minHeight: '2.5rem',
      padding: isPhone ? '0.5rem 1rem' : '0.6rem 1.4rem',
      backgroundColor: isActive ? 'var(--ui-accent)' : 'transparent',
      color: isActive ? 'var(--ui-on-accent)' : 'var(--ui-ink)',
      fontWeight: 700,
      fontFamily: "'Baloo 2', sans-serif",
      fontSize: isPhone ? '0.875rem' : '1rem',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease, color 0.2s ease',
    };
  };

  const renderSkillsGrid = () => {
    const skills = skillsData[activeCategory];
    const isPhoneCard =
      deviceType === 'mobile-landscape' || deviceType === 'mobile-portrait';
    const cardMaxWidth = isPhoneCard ? '8.75rem' : '11.25rem';
    const cols = deviceType === 'mobile-portrait' ? 2 : 3;
    const cardGap = isPhoneCard ? '0.875rem' : '1.25rem';
    const cardWidth = `calc((100% - ${cols - 1} * ${cardGap}) / ${cols})`;
    const cardMinHeight = isPhoneCard ? '8.5rem' : '10.5rem';

    return (
      <motion.div
        key={activeCategory}
        initial={returning ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.05 }}
        style={{
          // Wrapping row, centred, so tabs with fewer cards stay balanced
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: cardGap,
          width: '100%',
          maxWidth: '37.5rem',
          margin: '0 auto',
        }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={returning ? false : { opacity: 0, y: 10, scale: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.3,
              delay: 0.1 + index * 0.03,
              ease: 'easeOut',
            }}
            whileHover={{
              y: -10,
              transition: { duration: 0.08, ease: 'easeOut' },
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding:
                deviceType === 'mobile-landscape'
                  ? 'var(--space-lg) calc(var(--space-md) + 0.1875rem)'
                  : deviceType === 'mobile-portrait'
                  ? 'var(--space-base) var(--space-sm)'
                  : deviceType === 'tablet'
                  ? 'calc(var(--space-xl) + 0.75rem) var(--space-lg)'
                  : 'calc(var(--space-xl) + 0.75rem) var(--space-lg)',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'rgba(0, 0, 0, 0.2)', // dark tint keeps white text above 7:1
              cursor: 'pointer',
              width: cardWidth,
              maxWidth: cardMaxWidth,
              minHeight: cardMinHeight,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width:
                  deviceType === 'mobile-landscape'
                    ? 'var(--space-4xl)'
                    : deviceType === 'mobile-portrait'
                    ? 'calc(var(--space-2xl) + 0.625rem)'
                    : deviceType === 'tablet'
                    ? 'calc(var(--space-4xl) - 0.25rem)'
                    : 'calc(var(--space-4xl) - 0.25rem)',
                height:
                  deviceType === 'mobile-landscape'
                    ? 'var(--space-4xl)'
                    : deviceType === 'mobile-portrait'
                    ? 'calc(var(--space-2xl) + 0.625rem)'
                    : deviceType === 'tablet'
                    ? 'calc(var(--space-4xl) - 0.25rem)'
                    : 'calc(var(--space-4xl) - 0.25rem)',
                borderRadius: 'var(--radius-lg)',
                // flags sit on a neutral tile; brand icons on their colour
                backgroundColor:
                  typeof skill.icon === 'string'
                    ? 'rgba(255, 255, 255, 0.14)'
                    : skill.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom:
                  deviceType === 'mobile-landscape'
                    ? 'var(--space-sm)'
                    : deviceType === 'mobile-portrait'
                    ? 'var(--space-sm)'
                    : deviceType === 'tablet'
                    ? 'calc(var(--space-md) + 0.125rem)'
                    : 'calc(var(--space-md) + 0.125rem)',
              }}
            >
              {typeof skill.icon === 'string' ? (
                <span
                  aria-hidden='true'
                  style={{
                    fontSize:
                      deviceType === 'mobile-portrait' || deviceType === 'mobile-landscape'
                        ? '1.6rem'
                        : '1.9rem',
                    lineHeight: 1,
                  }}
                >
                  {skill.icon}
                </span>
              ) : typeof skill.icon === 'object' ? (
                <FontAwesomeIcon
                  icon={skill.icon}
                  style={{
                    fontSize:
                      deviceType === 'mobile-landscape'
                        ? 'var(--text-2xl)'
                        : deviceType === 'mobile-portrait'
                        ? 'calc(var(--text-xl) + 0.125rem)'
                        : deviceType === 'tablet'
                        ? 'calc(var(--text-2xl) + 0.125rem)'
                        : 'calc(var(--text-2xl) + 0.125rem)',
                    color: skill.textColor || '#ffffff',
                  }}
                />
              ) : (
                <skill.icon
                  style={{
                    fontSize:
                      deviceType === 'mobile-landscape'
                        ? 'var(--text-2xl)'
                        : deviceType === 'mobile-portrait'
                        ? 'calc(var(--text-xl) + 0.125rem)'
                        : deviceType === 'tablet'
                        ? 'calc(var(--text-2xl) + 0.125rem)'
                        : 'calc(var(--text-2xl) + 0.125rem)',
                    color: skill.textColor || '#ffffff',
                  }}
                />
              )}
            </div>
            <h4
              style={{
                fontSize:
                  deviceType === 'mobile-landscape'
                    ? 'calc(var(--text-base) - 0.05rem)'
                    : deviceType === 'mobile-portrait'
                    ? 'calc(var(--text-sm) + 0.05rem)'
                    : deviceType === 'tablet'
                    ? 'var(--text-base)'
                    : 'var(--text-base)',
                fontWeight: '700',
                fontFamily: "'Baloo 2', sans-serif",
                marginBottom:
                  deviceType === 'mobile-landscape'
                    ? 'var(--space-xs)'
                    : deviceType === 'mobile-portrait'
                    ? 'var(--space-xs)'
                    : deviceType === 'tablet'
                    ? 'var(--space-xs)'
                    : 'var(--space-xs)',
                color: 'var(--ui-ink)',
                textAlign: 'center',
              }}
            >
              {skill.name}
            </h4>
            <p
              style={{
                fontSize:
                  deviceType === 'mobile-landscape'
                    ? 'calc(var(--text-sm) - 0.125rem)'
                    : deviceType === 'mobile-portrait'
                    ? 'calc(var(--text-sm) - 0.125rem)'
                    : deviceType === 'tablet'
                    ? 'calc(var(--text-sm) - 0.05rem)'
                    : 'calc(var(--text-sm) - 0.05rem)',
                fontFamily: "'Baloo 2', sans-serif",
                fontWeight: '400',
                color: 'var(--ui-ink-muted)',
                textAlign: 'center',
                margin: 0,
                lineHeight: '1.3',
              }}
            >
              {skill.description}
            </p>
          </motion.div>
        ))}

        {activeCategory === 'tools' && (
          <motion.button
            type='button'
            aria-label='More tools: Adobe apps I use now and then'
            initial={returning ? false : { opacity: 0, y: 10, scale: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.3,
              delay: 0.1 + skills.length * 0.03,
              ease: 'easeOut',
            }}
            whileHover={{
              y: -10,
              transition: { duration: 0.08, ease: 'easeOut' },
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => goOtherTools(true)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem 0.75rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              color: 'var(--ui-ink)',
              cursor: 'pointer',
              width: cardWidth,
              maxWidth: cardMaxWidth,
              minHeight: cardMinHeight,
              border: 'none', // no outline, like the other cards
              boxSizing: 'border-box',
              fontFamily: 'inherit',
            }}
          >
            {/* Same parts as the other cards: icon tile, name, one line */}
            <div
              style={{
                width: isPhoneCard ? '2.5rem' : '2.75rem',
                height: isPhoneCard ? '2.5rem' : '2.75rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: isPhoneCard ? '0.5rem' : '0.8rem',
              }}
            >
              <FontAwesomeIcon icon={faEllipsis} style={{ fontSize: isPhoneCard ? '1.2rem' : '1.4rem' }} />
            </div>
            <h4
              style={{
                fontSize: isPhoneCard ? '0.9rem' : '1rem',
                fontWeight: '700',
                fontFamily: "'Baloo 2', sans-serif",
                margin: '0 0 0.25rem',
                color: 'inherit',
                textAlign: 'center',
              }}
            >
              More tools
            </h4>
            <p
              style={{
                fontSize: isPhoneCard ? '0.75rem' : '0.8rem',
                fontFamily: "'Baloo 2', sans-serif",
                color: 'inherit',
                textAlign: 'center',
                margin: 0,
                lineHeight: '1.3',
              }}
            >
              Adobe apps I use now and then
            </p>
          </motion.button>
        )}
      </motion.div>
    );
  };

  // The Other tools view: a back arrow, the title, and the Adobe apps
  const renderOtherTools = () => {
    const isPhone =
      deviceType === 'mobile-portrait' || deviceType === 'mobile-landscape';
    const wideDrawer =
      !isPhone && typeof window !== 'undefined' && window.innerWidth >= 1200;
    return (
      <section
        id='other-tools'
        aria-labelledby='other-tools-title'
        style={{
          width: '100%',
          maxWidth: '37.5rem',
          margin: '0 auto',
          padding: isPhone ? '1rem 0.75rem' : '1.25rem 1rem',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'rgba(0, 0, 0, 0.14)',
          boxSizing: 'border-box',
        }}
      >
        {/* Back arrow on the left, title centred */}
        <motion.div
          variants={SLIDE_ITEM}
          style={{
            display: 'grid',
            gridTemplateColumns: '2.75rem 1fr 2.75rem',
            alignItems: 'center',
            marginBottom: '0.9rem',
          }}
        >
          <motion.button
            type='button'
            aria-label='Back to tools'
            title='Back to tools'
            onClick={() => goOtherTools(false)}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.12 }}
            className='touch-target'
            style={{
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'var(--ui-accent)',
              color: 'var(--ui-on-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <FontAwesomeIcon icon={faArrowLeft} style={{ fontSize: '1.1rem' }} />
          </motion.button>
          <h3
            id='other-tools-title'
            style={{
              margin: 0,
              fontFamily: "'Baloo 2', sans-serif",
              fontWeight: 800,
              fontSize: isPhone ? '1.1rem' : '1.25rem',
              color: 'var(--ui-accent)',
              textAlign: 'center',
            }}
          >
            Other tools
          </h3>
        </motion.div>
        <div
          style={{
            display: 'grid',
            // four across a wide drawer (half of a 1200px+ window), else two by two
            gridTemplateColumns: `repeat(${wideDrawer ? 4 : 2}, 1fr)`,
            gap: isPhone ? '0.6rem' : '0.75rem',
          }}
        >
          {adobeApps.map((app) => (
            <motion.div
              key={app.name}
              variants={SLIDE_ITEM}
              whileHover={{
                y: -5,
                transition: { duration: 0.08, ease: 'easeOut' },
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: isPhone ? '0.9rem 0.5rem' : '1.1rem 0.6rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
              }}
            >
              <div
                style={{
                  width: isPhone ? '2.5rem' : '2.75rem',
                  height: isPhone ? '2.5rem' : '2.75rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: app.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.6rem',
                }}
              >
                <app.icon style={{ fontSize: isPhone ? '22px' : '24px', color: app.textColor || '#ffffff' }} />
              </div>
              <h4
                style={{
                  fontSize: isPhone ? '0.92rem' : '1rem',
                  fontWeight: '700',
                  fontFamily: "'Baloo 2', sans-serif",
                  margin: '0 0 0.25rem',
                  color: 'var(--ui-ink)',
                  textAlign: 'center',
                  lineHeight: 1.2,
                }}
              >
                {app.name}
              </h4>
              <p
                style={{
                  fontSize: isPhone ? '0.75rem' : '0.8rem',
                  fontFamily: "'Baloo 2', sans-serif",
                  color: 'var(--ui-ink-muted)',
                  textAlign: 'center',
                  margin: 0,
                  lineHeight: '1.3',
                }}
              >
                {app.description}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.p
          variants={SLIDE_ITEM}
          style={{
            margin: '1rem 0 0',
            fontFamily: "'Baloo 2', sans-serif",
            fontSize: '0.8rem',
            color: 'var(--ui-ink-muted)',
            textAlign: 'center',
          }}
        >
          Not core to my work, but I can use them.
        </motion.p>
      </section>
    );
  };

  return (
    <SideDrawer
      isVisible={isVisible}
      onClose={onClose}
      isDarkMode={isDarkMode}
      deviceInfo={deviceInfo}
      label='Skills'
      align='top'
      onPlayClickSound={onPlayClickSound}
    >

          {/* Content with fade in */}
          <motion.div
            initial={
              shouldAnimateText ? { opacity: 1, y: 20 } : { opacity: 1, y: 0 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldAnimateText
                ? { duration: 0.3, delay: 0.05 }
                : { duration: 0 }
            }
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <DrawerTitle
              title='Skills'
              subtitle='The tools, code and languages I work with.'
              deviceInfo={deviceInfo}
            />

            {/* Category buttons */}
            <div
              ref={tabsRef}
              role='tablist'
              aria-label='Skill type'
              style={{
                display: 'flex',
                gap: '0.25rem',
                padding: '0.25rem',
                borderRadius: '999px',
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                marginBottom: deviceType === 'mobile-landscape' ? '1rem' : '1.75rem',
              }}
            >
              {(Object.keys(skillsData) as SkillCategory[]).map((category) => (
                <motion.button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setShowOtherTools(false);
                    setReturning(false);
                  }}
                  role='tab'
                  aria-selected={activeCategory === category}
                  style={getCategoryButtonStyles(category)}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className='touch-target'
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </motion.button>
              ))}
            </div>

            {/* Skills content: the tools, or the Other tools slid in beside them */}
            <div style={{ width: '100%', overflowX: 'clip' }}>
              <AnimatePresence mode='wait' initial={false} custom={slideDir}>
                {activeCategory === 'tools' && showOtherTools ? (
                  <motion.div
                    key='other-tools'
                    custom={slideDir}
                    variants={SLIDE}
                    initial='enter'
                    animate='center'
                    exit='exit'
                  >
                    {renderOtherTools()}
                  </motion.div>
                ) : (
                  <motion.div
                    key='skills'
                    custom={slideDir}
                    variants={SLIDE}
                    initial='enter'
                    animate='center'
                    exit='exit'
                  >
                    {renderSkillsGrid()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

    </SideDrawer>
  );
}
