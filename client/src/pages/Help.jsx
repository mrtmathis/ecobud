import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Icon from '../components/Icon.jsx';
import { HELP_TOPICS, helpVideo } from '../help.js';
import { NARROW, useMedia, videoVariant } from '../media.js';

// Help home: one clickable card per topic, with a still of its video
export default function Help() {
  const { t, i18n } = useTranslation();
  const narrow = useMedia(NARROW);
  const variant = videoVariant(i18n);

  return (
    <main className="help">
      <div className="page-head">
        <h1>{t('help.title')}</h1>
        <p>{t('help.intro')}</p>
      </div>
      <ul className="help-grid">
        {HELP_TOPICS.map((topic) => (
          <li key={topic.id}>
            <Link to={`/help/${topic.id}`} className="help-card">
              <span className="help-thumb">
                <img src={`${helpVideo(topic.id, variant, narrow)}.jpg`} alt="" loading="lazy" />
                <span className="help-play" aria-hidden="true">
                  <Icon name="play" size={22} />
                </span>
              </span>
              <span className="help-card-text">
                <strong>
                  <Icon name={topic.icon} size={18} /> {t(`help.topics.${topic.id}.title`)}
                </strong>
                <span>{t(`help.topics.${topic.id}.summary`)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
