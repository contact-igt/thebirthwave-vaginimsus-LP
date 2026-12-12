import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Play,
  VolumeX,
  X,
  Youtube,
} from 'lucide-react';
import './resource-sections.css';

const AUTO_SCROLL_SPEED = 0.58;

type SocialVideo = {
  id: string;
  platform: 'instagram' | 'youtube';
  title: string;
  topic: string;
  speaker: string;
  speakerRole: string;
  thumbnail: string;
  objectPosition?: string;
  href: string;
  youtubeId?: string;
  videoSrc?: string;
  duration?: string;
};

// Direct MP4 files let the Instagram-style cards use the same muted inline
// preview and full-screen player as the YouTube cards.
const instagramVideos: SocialVideo[] = [
  {
    id: 'instagram-medical-explanation',
    platform: 'instagram',
    title: 'What Actually Is Vaginismus? It Is Not “In Your Head”',
    topic: 'Medical explanation',
    duration: '1:15',
    speaker: 'Dr. Santoshi Nandigam',
    speakerRole: 'Founder · Obstetrician & Gynaecologist',
    thumbnail: '/images/doctors/dr-santoshi.jpg',
    objectPosition: '50% 25%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta1.mp4',
  },
  {
    id: 'instagram-pelvic-physio',
    platform: 'instagram',
    title: 'How Pelvic Floor Physiotherapy Helps Muscles Relax',
    topic: 'Pelvic Physio & Rehab',
    duration: '1:45',
    speaker: 'Dr. Adithi Nair',
    speakerRole: 'Pelvic-Floor Physiotherapist',
    thumbnail: '/images/doctors/dr-adithi.jpg',
    objectPosition: '50% 20%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta2.mp4',
  },
  {
    id: 'instagram-pregnancy-birth',
    platform: 'instagram',
    title: 'Can You Conceive & Deliver Naturally with Vaginismus?',
    topic: 'Pregnancy & birth',
    duration: '1:30',
    speaker: 'Dr. Santoshi Nandigam',
    speakerRole: 'Founder · Obstetrician & Gynaecologist',
    thumbnail: '/images/clinic/consultation.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta3.mp4',
  },
  {
    id: 'instagram-consultation',
    platform: 'instagram',
    title: 'First Consultation Fear: Will There Be an Internal Exam?',
    topic: 'Consent & safety',
    duration: '1:10',
    speaker: 'Dr. Adithi Nair',
    speakerRole: 'Pelvic-Floor Physiotherapist',
    thumbnail: '/images/clinic/first-consultation.webp',
    objectPosition: '50% 45%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta4.mp4',
  },
  {
    id: 'instagram-education-5',
    platform: 'instagram',
    title: 'Support When Intimacy Feels Difficult',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta5.mp4',
  },
  {
    id: 'instagram-education-6',
    platform: 'instagram',
    title: 'Understanding Painful Penetration',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta6.mp4',
  },
  {
    id: 'instagram-education-7',
    platform: 'instagram',
    title: 'When Fear or Anxiety Gets in the Way',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta7.mp4',
  },
  {
    id: 'instagram-education-8',
    platform: 'instagram',
    title: 'You Do Not Have to Manage This Alone',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta8.mp4',
  },
  {
    id: 'instagram-education-9',
    platform: 'instagram',
    title: 'Your Concerns Deserve to Be Heard',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta9.mp4',
  },
  {
    id: 'instagram-education-10',
    platform: 'instagram',
    title: 'A Gentle Place to Begin Your Care',
    topic: 'Support & guidance',
    speaker: 'The BirthWave Care Team',
    speakerRole: 'Vaginismus education',
    thumbnail: '/images/clinic/education.webp',
    objectPosition: '50% 50%',
    href: 'https://www.instagram.com/thebirthwave/',
    videoSrc: 'https://pub-ba933b02bb9744acbfffe1c739300bb7.r2.dev/birthwave-websites/Videos/insta10.mp4',
  },
];

// YouTube resources have their own detailed section after the care team.
const mediaItems: SocialVideo[] = instagramVideos;

const getYouTubeUrl = (video: SocialVideo, muted = true) => {
  const url = new URL(`https://www.youtube.com/embed/${video.youtubeId}`);
  url.searchParams.set('autoplay', '1');
  url.searchParams.set('mute', muted ? '1' : '0');
  url.searchParams.set('controls', '0');
  url.searchParams.set('loop', '1');
  url.searchParams.set('playlist', video.youtubeId || '');
  url.searchParams.set('playsinline', '1');
  url.searchParams.set('rel', '0');
  url.searchParams.set('modestbranding', '1');
  return url.toString();
};

const getInstagramEmbedUrl = (href: string) => {
  try {
    const url = new URL(href);
    if (!/(reel|p|tv)/.test(url.pathname)) return null;
    url.pathname = `${url.pathname.replace(/\/$/, '')}/embed/`;
    return url.toString();
  } catch {
    return null;
  }
};

const PlatformMark: React.FC<{ platform: SocialVideo['platform']; size?: number }> = ({ platform, size = 15 }) =>
  platform === 'instagram' ? <Instagram size={size} aria-hidden="true" /> : <Youtube size={size} aria-hidden="true" />;

const InlinePreview: React.FC<{ item: SocialVideo; isActive: boolean }> = ({ item, isActive }) => {
  if (isActive && item.videoSrc) {
    return (
      <video
        className="social-video-inline-frame"
        src={item.videoSrc}
        poster={item.thumbnail}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
    );
  }

  if (isActive && item.platform === 'youtube' && item.youtubeId) {
    return (
      <iframe
        className="social-video-inline-frame"
        src={getYouTubeUrl(item)}
        title={`${item.title} preview`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <img
      className="social-video-poster"
      src={item.thumbnail}
      alt=""
      loading="lazy"
      decoding="async"
      style={{ objectPosition: item.objectPosition || 'center' }}
    />
  );
};

const VideoModal: React.FC<{ item: SocialVideo; onDismiss: () => void }> = ({ item, onDismiss }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const instagramEmbedUrl = item.platform === 'instagram' ? getInstagramEmbedUrl(item.href) : null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="social-video-modal"
      aria-labelledby="social-video-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      <div className="social-video-modal-header">
        <div>
          <p className="social-video-modal-kicker"><Play size={14} fill="currentColor" aria-hidden="true" /> The BirthWave video</p>
          <h3 id="social-video-modal-title">{item.title}</h3>
        </div>
        <button type="button" className="resource-arrow" onClick={onDismiss} aria-label="Close video">
          <X aria-hidden="true" />
        </button>
      </div>

      {item.videoSrc ? (
        <video
          className="social-video-modal-frame"
          src={item.videoSrc}
          poster={item.thumbnail}
          controls
          autoPlay
          playsInline
        />
      ) : item.platform === 'youtube' && item.youtubeId ? (
        <iframe
          className="social-video-modal-frame"
          src={getYouTubeUrl(item, false).replace('controls=0', 'controls=1')}
          title={item.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : instagramEmbedUrl ? (
        <iframe
          className="social-video-modal-frame social-video-instagram-frame"
          src={instagramEmbedUrl}
          title={item.title}
          allow="autoplay; encrypted-media"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="social-video-modal-fallback">
          <img src={item.thumbnail} alt="" style={{ objectPosition: item.objectPosition || 'center' }} />
          <p>Open this reel on Instagram to watch the full video.</p>
        </div>
      )}

      <div className="social-video-modal-footer">
        <p><VolumeX size={15} aria-hidden="true" /> Video previews play silently so they do not interrupt the page.</p>
        <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onDismiss}>
          <PlatformMark platform={item.platform} /> Open on {item.platform === 'instagram' ? 'Instagram' : 'YouTube'} <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </dialog>
  );
};

const MediaCard: React.FC<{ item: SocialVideo; allowInlinePreview: boolean; onPlay: (item: SocialVideo) => void }> = ({ item, allowInlinePreview, onPlay }) => (
  <article className="social-video-card">
    <button type="button" className="social-video-visual" onClick={() => onPlay(item)} aria-label={`Play ${item.title}`}>
      <InlinePreview item={item} isActive={allowInlinePreview} />
      <span className="social-video-scrim" aria-hidden="true" />
      <span className="social-video-topic">{item.topic}</span>
      {item.duration && <span className="social-video-duration">{item.duration}</span>}
      <span className="social-video-play" aria-hidden="true"><Play size={23} fill="currentColor" /></span>
      <span className="social-video-caption">
        <strong>{item.title}</strong>
        <span className="social-video-speaker">{item.speaker}</span>
        <small>{item.speakerRole}</small>
        <span className="social-video-watch"><Instagram size={14} aria-hidden="true" /> Watch on Instagram <ExternalLink size={13} aria-hidden="true" /></span>
      </span>
    </button>
  </article>
);

export const SocialVideoCarousel: React.FC = () => {
  const rowRef = useRef<HTMLDivElement>(null);
  const resumeAutoScrollTimer = useRef<number | null>(null);
  const [activeItem, setActiveItem] = useState<SocialVideo | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener?.('change', update);
    return () => mediaQuery.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let frame = 0;
    const tick = () => {
      if (!isPaused && !reducedMotion && row.scrollWidth > row.clientWidth) {
        const maxScroll = row.scrollWidth - row.clientWidth;
        row.scrollLeft = Math.min(row.scrollLeft + AUTO_SCROLL_SPEED, maxScroll);
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [isPaused, reducedMotion]);

  const scrollByCard = (direction: number) => {
    const row = rowRef.current;
    if (!row) return;
    const firstCard = row.querySelector<HTMLElement>('.social-video-card');
    const gap = 16;
    const amount = (firstCard?.offsetWidth || row.clientWidth * 0.8) + gap;
    const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
    const targetScroll = Math.max(0, Math.min(row.scrollLeft + direction * amount, maxScroll));
    setIsPaused(true);
    if (resumeAutoScrollTimer.current !== null) window.clearTimeout(resumeAutoScrollTimer.current);
    row.scrollTo({ left: targetScroll, behavior: reducedMotion ? 'auto' : 'smooth' });
    resumeAutoScrollTimer.current = window.setTimeout(() => {
      setIsPaused(false);
      resumeAutoScrollTimer.current = null;
    }, 900);
  };

  return (
    <section id="social-video-carousel" className="social-video-section" aria-labelledby="social-video-heading">
      <div className="social-video-container">
        <header className="social-video-header">
          <p className="social-video-eyebrow"><span className="social-video-eyebrow-icon"><Instagram size={15} aria-hidden="true" /></span> Clinical insights · @thebirthwave</p>
          <h2 id="social-video-heading">Watch: Understanding Vaginismus in Simple Words</h2>
          <p>Short, compassionate breakdowns by Dr. Santoshi Nandigam and Dr. Adithi Nair explaining symptoms, involuntary spasms, and gentle recovery approaches.</p>
          <a className="social-video-follow" href="https://www.instagram.com/thebirthwave" target="_blank" rel="noopener noreferrer">Follow @thebirthwave on Instagram <ExternalLink size={13} aria-hidden="true" /></a>
        </header>

        <div className="social-video-carousel-shell">
          <button type="button" className="social-video-mobile-nav social-video-mobile-nav-left" onClick={() => scrollByCard(-1)} aria-label="Previous videos">
            <ChevronLeft aria-hidden="true" />
          </button>
          <div
            ref={rowRef}
            className="social-video-row no-scrollbar"
            role="region"
            aria-roledescription="carousel"
            aria-label="The BirthWave educational videos"
            tabIndex={0}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                scrollByCard(event.key === 'ArrowRight' ? 1 : -1);
              }
            }}
          >
            {mediaItems.map((item) => (
              <MediaCard key={item.id} item={item} allowInlinePreview onPlay={setActiveItem} />
            ))}
          </div>
          <button type="button" className="social-video-mobile-nav social-video-mobile-nav-right" onClick={() => scrollByCard(1)} aria-label="Next videos">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="social-video-footer-row">
          <span><VolumeX size={15} aria-hidden="true" /> Auto-playing previews are muted</span>
          <span>Tap any card to open the full video</span>
        </div>
        <p className="social-video-disclaimer">Educational videos provide general clinical awareness and do not replace an individual medical assessment.</p>
      </div>
      {activeItem && <VideoModal key={activeItem.id} item={activeItem} onDismiss={() => setActiveItem(null)} />}
    </section>
  );
};

