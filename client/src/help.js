// Help topics in display order, with the page each "Go there" button opens; texts live in the locales (help.topics)
export const HELP_TOPICS = [
  { id: 'dashboard', to: '/dashboard', icon: 'home' },
  { id: 'add', to: '/transactions/new', icon: 'plus' },
  { id: 'history', to: '/transactions', icon: 'list' },
  { id: 'budget', to: '/budget', icon: 'wallet' },
  { id: 'recurrences', to: '/recurrences', icon: 'repeat' },
  { id: 'recap', to: '/recap', icon: 'pie' },
  { id: 'account', to: '/account', icon: 'user' },
  { id: 'install', to: '/account', icon: 'download' },
];

// Video and poster of a topic, in the given theme-language variant and format
export const helpVideo = (id, variant, narrow) => `/video/help/help-${id}-${variant}-${narrow ? 'port' : 'land'}`;
