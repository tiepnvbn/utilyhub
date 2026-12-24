// Apps listed on the home page. To add one, append an entry here.
const apps = [
  {
    name: 'Little World',
    icon: '🧸',
    url: 'https://little-world-tau.vercel.app/',
    description:
      'Safe, ad-free learning games for children aged 2 to 5: colour matching, vocabulary cards, emotions and a sticker album. In Vietnamese.',
    tags: ['Kids', 'Education'],
  },
  {
    name: 'OnlineCount',
    icon: '📊',
    url: 'https://onlinecount.vercel.app/',
    description:
      'A live visitor counter for any website. Paste one line of script to show who is online now and your total visits.',
    tags: ['Website tool', 'Analytics'],
  },
  {
    name: 'Board Games',
    icon: '♟️',
    // This address redirects to utilyhub.com while that domain is assigned to
    // the game. Remove that redirect in Vercel before the hub takes the domain
    // back, otherwise this link will lead to the hub itself.
    url: 'https://xiangqi-app-plum.vercel.app/',
    description:
      'Xiangqi (cờ tướng), Jieqi (cờ úp), chess, Gomoku (cờ caro) and Go. Play the computer or a friend, even offline.',
    tags: ['Game', 'Xiangqi'],
  },
];

export default apps;
