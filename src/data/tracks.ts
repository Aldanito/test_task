import type { Track } from '../types/track';

/** Same-origin audio — one file per track */
const localAudio = (id: string) => `/audio/track${id}.mp3`;

export const tracks: Track[] = [
  {
    id: '1',
    title: 'Утренний свет',
    description: 'Мягкая мелодия для пробуждения и настройки на день',
    category: 'songs',
    duration: 348,
    audioUrl: localAudio('1'),
  },
  {
    id: '2',
    title: 'Нежный вечер',
    description: 'Спокойная композиция для вечернего отдыха',
    category: 'songs',
    duration: 372,
    audioUrl: localAudio('2'),
  },
  {
    id: '3',
    title: 'Лунная колыбель',
    description: 'Тихая песня для засыпания и расслабления',
    category: 'songs',
    duration: 390,
    audioUrl: localAudio('3'),
  },
  {
    id: '4',
    title: 'Дыхание покоя',
    description: 'Медитация на осознанное дыхание, 10 минут',
    category: 'meditations',
    duration: 420,
    audioUrl: localAudio('4'),
  },
  {
    id: '5',
    title: 'Внутренний баланс',
    description: 'Практика для снятия тревоги и напряжения',
    category: 'meditations',
    duration: 360,
    audioUrl: localAudio('5'),
  },
  {
    id: '6',
    title: 'Благодарность',
    description: 'Медитация на принятие себя и благодарность',
    category: 'meditations',
    duration: 405,
    audioUrl: localAudio('6'),
  },
  {
    id: '7',
    title: 'Лесной дождь',
    description: 'Звуки дождя в лесу для глубокого расслабления',
    category: 'sounds',
    duration: 300,
    audioUrl: localAudio('7'),
  },
  {
    id: '8',
    title: 'Океанский прибой',
    description: 'Волны моря для сна и концентрации',
    category: 'sounds',
    duration: 330,
    audioUrl: localAudio('8'),
  },
  {
    id: '9',
    title: 'Пение птиц',
    description: 'Утренние звуки природы для бодрости',
    category: 'sounds',
    duration: 285,
    audioUrl: localAudio('9'),
  },
];
