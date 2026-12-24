// Apps listed on the home page. To add one, append an entry here: it gets a
// card on the home page and its own page at /apps/<slug>.
const apps = [
  {
    slug: 'little-world',
    name: 'Little World',
    icon: '🧸',
    url: 'https://little-world-tau.vercel.app/',
    description:
      'Safe, ad-free learning games for children aged 2 to 5: colour matching, vocabulary cards, emotions and a sticker album. In Vietnamese.',
    tags: ['Kids', 'Education'],
    highlights: [
      'Made for children aged 2 to 5',
      'Colour matching, vocabulary cards and emotions',
      'A sticker album to fill along the way',
      'No ads',
      'In Vietnamese',
    ],
  },
  {
    slug: 'onlinecount',
    name: 'OnlineCount',
    icon: '📊',
    url: 'https://onlinecount.vercel.app/',
    description:
      'A live visitor counter for any website. Paste one line of script to show who is online now and your total visits.',
    tags: ['Website tool', 'Analytics'],
    highlights: [
      'Shows visitors online right now and total visits',
      'Added to a site with one line of script',
      'You choose which numbers the badge shows',
    ],
  },
  {
    slug: 'board-games',
    name: 'Board Games',
    icon: '♟️',
    // This address redirects to utilyhub.com while that domain is assigned to
    // the game. Remove that redirect in Vercel before the hub takes the domain
    // back, otherwise this link will lead to the hub itself.
    url: 'https://xiangqi-app-plum.vercel.app/',
    description:
      'Xiangqi (cờ tướng), Jieqi (cờ úp), chess, Gomoku (cờ caro) and Go. Play the computer or a friend, even offline.',
    tags: ['Game', 'Xiangqi'],
    highlights: [
      'Xiangqi (cờ tướng) and Jieqi (cờ úp)',
      'Chess, Gomoku (cờ caro) and Go',
      'Play against the computer or a friend',
      'Works offline',
    ],
  },
];

export default apps;
