// 主題色與字體設定
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EE',
        surface: '#FCFBF8',
        sand: '#EFE9DF',
        stone: '#E4DDD2',
        navy: '#2C3342',
        slateInk: '#4F565E',
        muted: '#6F757D',
        accent: '#D96B27',
        accentHover: '#BD581B',
        accentSoft: '#FBECE3',
        slateBlue: '#4D6D8A',
        olive: '#5C6755',
        clay: '#B68365',
      },
      fontFamily: {
        serif: ['"ten-mincho"', '"Shippori Mincho"', '"Noto Serif TC"', 'serif'],
        sans: ['"ten-mincho"', '"Shippori Mincho"', '"Noto Serif TC"', 'serif'],
        mono: ['"Inter"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
};
