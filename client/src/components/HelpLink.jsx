import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Icon from './Icon.jsx';

// Small "?" button next to a page title, opening the help topic of that page
export default function HelpLink({ topic }) {
  const { t } = useTranslation();
  const title = t(`help.topics.${topic}.title`);
  return (
    <Link to={`/help/${topic}`} className="help-link" aria-label={t('help.openTopic', { topic: title })} title={title}>
      <Icon name="help" size={20} />
    </Link>
  );
}
