import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../auth.jsx';
import Icon from '../components/Icon.jsx';
import { HELP_TOPICS, helpVideo } from '../help.js';
import { NARROW, REDUCED, useMedia, videoVariant } from '../media.js';

// One help topic: a short looping demo in the user's theme and language, the steps, then a button to the page itself
export default function HelpTopic() {
  const { topic: id } = useParams();
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const narrow = useMedia(NARROW);
  const reduced = useMedia(REDUCED);
  const video = useRef(null);
  // Reduced motion starts paused; the user's own choice wins afterwards
  const [paused, setPaused] = useState(reduced);
  const topic = HELP_TOPICS.find((item) => item.id === id);
  const name = topic && helpVideo(topic.id, videoVariant(i18n), narrow);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (paused) el.pause();
    else el.play().catch(() => setPaused(true));
  }, [paused, name]);

  if (!topic) return <Navigate to="/help" replace />;
  const steps = t(`help.topics.${id}.steps`, { returnObjects: true });

  return (
    <main className="help-topic">
      <Link to="/help" className="help-back">
        ← {t('help.back')}
      </Link>
      <div className="page-head">
        <h1>{t(`help.topics.${id}.title`)}</h1>
        <p>{t(`help.topics.${id}.summary`)}</p>
      </div>

      <figure className={`video-frame help-video${narrow ? ' portrait' : ''}`}>
        <div className="video-box">
          <video ref={video} src={`${name}.mp4`} poster={`${name}.jpg`} muted loop playsInline preload="metadata" aria-describedby="help-caption" />
          <button type="button" className="video-toggle" onClick={() => setPaused((p) => !p)} aria-label={paused ? t('home.videoPlay') : t('home.videoPause')}>
            <Icon name={paused ? 'play' : 'pause'} size={20} />
          </button>
        </div>
        <figcaption id="help-caption">{t('help.videoCaption')}</figcaption>
      </figure>

      <section aria-labelledby="steps-title" className="help-steps">
        <h2 id="steps-title">{t('help.stepsTitle')}</h2>
        <ol>
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {user ? (
          <Link to={topic.to} className="btn">
            {t('help.go')} <Icon name={topic.icon} size={18} />
          </Link>
        ) : (
          <Link to="/register" className="btn">
            {t('help.goGuest')}
          </Link>
        )}
      </section>
    </main>
  );
}
