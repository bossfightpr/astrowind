import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Services',
      links: [
        {
          text: 'All Campaigns',
          href: getPermalink('/services'),
        },
        {
          text: 'Goomba Tier',
          href: getPermalink('/pricing#goomba'),
        },
        {
          text: 'M. Bison Tier',
          href: getPermalink('/pricing#mbison'),
        },
        {
          text: 'Ganondorf Tier',
          href: getPermalink('/pricing#ganondorf'),
        },
        {
          text: 'Ridley Tier',
          href: getPermalink('/pricing#ridley'),
        },
      ],
    },
    {
      text: 'Wins',
      href: getPermalink('/wins'),
    },
    {
      text: 'Blog',
      href: getBlogPermalink(),
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
  actions: [
    {
      text: 'Submit a Release',
      href: 'https://docs.google.com/forms/d/e/1FAIpQLSeC_5U8WLZkFd_EKI_ihKye8qn3ICjnjoAG-dsInVCBFb2yEQ/viewform',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Campaigns',
      links: [
        { text: 'Services', href: getPermalink('/services') },
        { text: 'Tiers & Pricing', href: getPermalink('/pricing') },
        { text: 'Clients & Wins', href: getPermalink('/wins') },
        { text: 'Press Blog', href: getBlogPermalink() },
      ],
    },
    {
      title: 'Boss Tiers',
      links: [
        { text: 'Goomba', href: getPermalink('/pricing#goomba') },
        { text: 'M. Bison', href: getPermalink('/pricing#mbison') },
        { text: 'Ganondorf', href: getPermalink('/pricing#ganondorf') },
        { text: 'Ridley', href: getPermalink('/pricing#ridley') },
      ],
    },
    {
      title: 'Agency',
      links: [
        { text: 'Release Intake', href: getPermalink('/contact') },
        { text: 'bossfightpr@gmail.com', href: 'mailto:bossfightpr@gmail.com' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:bossfightpr@gmail.com' },
  ],
  footNote: `
    © Boss Fight PR · Built on <a class="text-blue-600 underline dark:text-muted" href="https://github.com/arthelokyo/astrowind">AstroWind</a>
  `,
};
