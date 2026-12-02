export const projects = [
  {
    name: 'apple-reminders',
    lang: 'Raycast',
    url: 'https://github.com/ScH01ar/apple-reminders',
    desc: 'A Raycast extension to manage Apple Reminders.',
  },
  {
    name: 'md2slide',
    lang: 'HTML',
    url: 'https://github.com/ScH01ar/md2slide',
    desc: 'Turn Markdown into lightweight presentation slides.',
  },
  {
    name: 'RF_VitalSign',
    lang: 'Python',
    url: 'https://github.com/ScH01ar/RF_VitalSign',
    desc: 'RF sensing exploration for vital-sign related signals.',
  },
  {
    name: 'My-CTF-Resources',
    lang: 'Notes',
    url: 'https://github.com/ScH01ar/My-CTF-Resources',
    desc: 'A personal collection of CTF learning resources.',
  },
] as const;

export const jumps = [
  { title: 'About', url: '/#about', hint: 'Section' },
  { title: 'Publications', url: '/#publications', hint: 'Section' },
  { title: 'Projects', url: '/#projects', hint: 'Section' },
  { title: 'Notes', url: '/notes', hint: 'Index' },
  { title: 'GitHub', url: 'https://github.com/ScH01ar', hint: 'Profile', external: true },
  { title: 'Email', url: 'mailto:r20k1ey@gmail.com', hint: 'r20k1ey@gmail.com' },
] as const;
