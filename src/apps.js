// Apps listed on the home page. To add one, append an entry here: it gets a
// shop on the home page and its own page at /apps/<slug>.
// `color` paints the shop and the app's button, and `onColor` is the text on it.
// The drawing in the shop window is in src/components/scenes.js; an app without
// one shows its first letter. `text` holds one entry per language; a language
// that is missing falls back to English.
const apps = [
  {
    slug: 'little-world',
    name: 'Little World',
    color: '#ffbd17',
    onColor: '#12233d',
    url: 'https://little-world-tau.vercel.app/',
    text: {
      en: {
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
      vi: {
        description:
          'Trò chơi học tập an toàn, không quảng cáo cho bé 2 đến 5 tuổi: ghép màu, thẻ từ vựng, cảm xúc và album nhãn dán.',
        tags: ['Trẻ em', 'Giáo dục'],
        highlights: [
          'Dành cho bé từ 2 đến 5 tuổi',
          'Ghép màu, thẻ từ vựng và cảm xúc',
          'Album nhãn dán để bé sưu tập dần',
          'Không quảng cáo',
          'Hoàn toàn bằng tiếng Việt',
        ],
      },
    },
  },
  {
    slug: 'onlinecount',
    name: 'OnlineCount',
    color: '#0b7a45',
    onColor: '#ffffff',
    url: 'https://onlinecount.vercel.app/',
    text: {
      en: {
        description:
          'A live visitor counter for any website. Paste one line of script to show who is online now and your total visits.',
        tags: ['Website tool', 'Analytics'],
        highlights: [
          'Shows visitors online right now and total visits',
          'Added to a site with one line of script',
          'You choose which numbers the badge shows',
        ],
      },
      vi: {
        description:
          'Bộ đếm khách truy cập trực tiếp cho mọi website. Dán một dòng script để hiện số người đang online và tổng lượt truy cập.',
        tags: ['Công cụ website', 'Thống kê'],
        highlights: [
          'Hiện số người đang online và tổng lượt truy cập',
          'Gắn vào website bằng một dòng script',
          'Bạn chọn con số nào hiện trên huy hiệu',
        ],
      },
    },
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
    text: {
      en: {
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
      vi: {
        description:
          'Cờ tướng, cờ úp, cờ vua, cờ caro và cờ vây. Chơi với máy hoặc với bạn bè, kể cả khi không có mạng.',
        tags: ['Trò chơi', 'Cờ tướng'],
        highlights: [
          'Cờ tướng và cờ úp',
          'Cờ vua, cờ caro và cờ vây',
          'Chơi với máy hoặc với bạn bè',
          'Chơi được khi không có mạng',
        ],
      },
    },
  },
];

export default apps;
