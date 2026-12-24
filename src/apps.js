// Apps listed on the home page. To add one, append an entry here: it gets a
// shop on the home page and its own page at /apps/<slug>.
// `color` paints the shop and the app's button, and `onColor` is the text on it.
// The drawing in the shop window is in src/components/scenes.js; an app without
// one shows its first letter.
const apps = [
  {
    slug: 'little-world',
    name: 'Little World',
    color: '#ffbd17',
    onColor: '#12233d',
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
    color: '#0b7a45',
    onColor: '#ffffff',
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
    color: '#b3282d',
    onColor: '#ffffff',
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
