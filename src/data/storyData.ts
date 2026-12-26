export type RevealVariant =
  | 'heart-mask'
  | 'cinematic-zoom'
  | 'curtain-gold'
  | 'page-turn'
  | 'blur-focus'
  | 'golden-sweep'
  | 'petals-cinema'
  | 'playful-pop';

export interface StoryPhoto {
  id: string;
  number: string;
  image: string;
  alt: string;
  orientation: 'portrait' | 'tall-portrait' | 'wide' | 'square';
  aspectClass: string;
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  highlight?: string;
  interludeAfter?: string;
  variant: RevealVariant;
  accent: 'blush' | 'gold' | 'wine';
  bgTone: string;
}

export const BIRTHDAY_INFO = {
  heading: 'HAPPY BIRTHDAY NANNA',
  date: '27 DECEMBER 2026',
  dob: '27 DECEMBER 2004',
  age: '22 YEARS OF YOU',
  mainMessage:
    'Some people enter our lives and make everything more beautiful. You are one of those people in my life, Nanna.',
};

export const STORY_PHOTOS: StoryPhoto[] = [
  {
    id: 'photo-01',
    number: '01',
    image: '/story/photo-01.jpg',
    alt: 'First photograph of both of us smiling outdoors together with pink heart accents',
    orientation: 'portrait',
    aspectClass: 'aspect-[575/1024]',
    eyebrow: 'CHAPTER 01 — THANK YOU FOR ENTERING MY LIFE',
    headline: 'THANK YOU FOR ENTERING MY LIFE.',
    paragraphs: [
      'Only because of you, I have become the person I am today.',
      'Your presence has changed so many things in my life, Nanna.',
      "I don't know how to explain it properly, but I am truly thankful that you came into my life.",
    ],
    interludeAfter: 'AND THERE IS SO MUCH MORE I WANT TO SAY...',
    variant: 'heart-mask',
    accent: 'blush',
    bgTone: 'from-[#2A101A] via-[#351521] to-[#1A0D13]',
  },
  {
    id: 'photo-02',
    number: '02',
    image: '/story/photo-02.jpg',
    alt: 'Second photograph — close-up smiling selfie of both of us in red outfits',
    orientation: 'tall-portrait',
    aspectClass: 'aspect-[462/1024]',
    eyebrow: 'CHAPTER 02 — YOU ARE THE REASON FOR MY SMILE',
    headline: 'YOU ARE THE REASON BEHIND MY SMILE.',
    paragraphs: [
      'Whatever I am today, a big part of it is because of you.',
      'You have given me so many reasons to smile, and your presence makes my life happier.',
      'I am grateful for every moment we share.',
    ],
    interludeAfter: 'EVERY MOMENT MEANS SOMETHING.',
    variant: 'cinematic-zoom',
    accent: 'blush',
    bgTone: 'from-[#1C0C14] via-[#4D1E32] to-[#24101A]',
  },
  {
    id: 'photo-03',
    number: '03',
    image: '/story/photo-03.jpg',
    alt: 'Third photograph — warm indoor selfie of both of us smiling together',
    orientation: 'portrait',
    aspectClass: 'aspect-[575/1024]',
    eyebrow: 'CHAPTER 03 — MY GUIDE',
    headline: 'MY GUIDE. MY STRENGTH.',
    paragraphs: [
      'The guidance you have given me has helped shape the person I am today.',
      'Whenever I was confused about something, your words and advice helped me understand things better.',
      'Thank you for guiding me.',
    ],
    interludeAfter: 'THIS IS OUR LITTLE STORY.',
    variant: 'curtain-gold',
    accent: 'gold',
    bgTone: 'from-[#160D11] via-[#351521] to-[#180E12]',
  },
  {
    id: 'photo-04',
    number: '04',
    image: '/story/photo-04.jpg',
    alt: 'Fourth photograph — full-length photo of both of us standing together on a misty hilltop',
    orientation: 'tall-portrait',
    aspectClass: 'aspect-[460/1024]',
    eyebrow: 'CHAPTER 04 — KNOWLEDGE THAT IS PRICELESS',
    headline: 'THE KNOWLEDGE YOU SHARED IS PRICELESS.',
    paragraphs: [
      'The knowledge you have shared with me and the path you have shown me are things I can never measure or repay.',
      'Your guidance has given me a better understanding of life and helped me move in the right direction.',
    ],
    interludeAfter: 'ALWAYS LOOKING OUT FOR MY TOMORROW.',
    variant: 'page-turn',
    accent: 'gold',
    bgTone: 'from-[#28121B] via-[#3B1826] to-[#150C10]',
  },
  {
    id: 'photo-05',
    number: '05',
    image: '/story/photo-05.jpg',
    alt: 'Fifth photograph — wide outdoor shot of both of us standing together near historic stone ruins',
    orientation: 'wide',
    aspectClass: 'aspect-[1024/460]',
    eyebrow: 'CHAPTER 05 — YOU HELP ME CHOOSE THE RIGHT PATH',
    headline: 'YOU ALWAYS WANT THE BEST FOR ME.',
    paragraphs: [
      'Thank you for suggesting the paths that are right for me, even when I cannot understand everything immediately.',
      'You always try to guide me towards what is good for my future.',
      'I am lucky to have someone like you.',
    ],
    interludeAfter: 'BECAUSE OF YOUR BELIEF IN ME...',
    variant: 'blur-focus',
    accent: 'blush',
    bgTone: 'from-[#130C10] via-[#3A1725] to-[#1B0D14]',
  },
  {
    id: 'photo-06',
    number: '06',
    image: '/story/photo-06.jpg',
    alt: 'Sixth photograph — upright night outdoor selfie of both of us together',
    orientation: 'wide',
    aspectClass: 'aspect-[1024/576]',
    eyebrow: 'CHAPTER 06 — BEHIND MY SUCCESS',
    headline: 'YOU ARE ONE OF THE REASONS BEHIND MY SUCCESS.',
    paragraphs: [
      'Whatever progress I have made today, your encouragement has played a huge role in it.',
      "Without your support, motivation and belief in me, I don't know where I would be today.",
      'I sometimes feel I would be nothing without the encouragement you gave me.',
      'Thank you for believing in me, Nanna.',
    ],
    interludeAfter: 'SOME GRATITUDE CANNOT FIT IN WORDS.',
    variant: 'golden-sweep',
    accent: 'gold',
    bgTone: 'from-[#1D0F14] via-[#451E2E] to-[#140B0F]',
  },
  {
    id: 'photo-07',
    number: '07',
    image: '/story/photo-07.jpg',
    alt: 'Seventh photograph — wide outdoor selfie of both of us smiling among sunlit trees',
    orientation: 'wide',
    aspectClass: 'aspect-[1024/465]',
    eyebrow: 'CHAPTER 07 — YOU MADE MY LIFE BEAUTIFUL',
    headline: 'ONE OF THE BEST PEOPLE I HAVE EVER MET.',
    paragraphs: [
      'Thank you for entering my life and making it more beautiful.',
      'Thank you for helping me discover the right path, for guiding me, encouraging me and being there through so many moments.',
      'I will always be grateful that I got someone like you in my life.',
    ],
    interludeAfter: 'AND BEFORE WE END... ONE SMALL REQUEST ❤️',
    variant: 'petals-cinema',
    accent: 'blush',
    bgTone: 'from-[#2A111C] via-[#512034] to-[#1A0D13]',
  },
  {
    id: 'photo-08',
    number: '08',
    image: '/story/photo-08.jpg',
    alt: 'Eighth photograph — evening square portrait of both of us smiling together',
    orientation: 'square',
    aspectClass: 'aspect-square',
    eyebrow: 'CHAPTER 08 — A LITTLE REQUEST FROM ME ❤️',
    headline: 'ONE DAY, I AM WAITING TO SEE YOU AT THE TOP.',
    paragraphs: [
      'I am waiting for the day you achieve everything you dream about and start earning big.',
      "And when that day comes, don't forget to give me my 80% share! 😂❤️",
      "Sorry, Nanna, I couldn't resist asking!",
      'But honestly, more than anything, I am waiting to see you successful, happy and proud of everything you achieve. Your success will always make me happy.',
    ],
    highlight: "80% SHARE! 😂❤️",
    variant: 'playful-pop',
    accent: 'gold',
    bgTone: 'from-[#220F17] via-[#692B43] to-[#261019]',
  },
];

export const FINAL_LETTER_PARAGRAPHS = [
  'Sorry, Nanna.',
  'This is what I had thought of doing to make your birthday special. I wanted to do something really beautiful for you, something that would make you happy and show you how much you mean to me.',
  "But I couldn't make it as special as I wanted this time.",
  'I am genuinely sorry, Nanna. Please forgive me.',
  "I promise I will make your birthday special in a much better way. Maybe this time I couldn't do everything I imagined, but that doesn't change how much you mean to me.",
  'Today, just forgive me, maa.',
  'Thank you for being part of my life, for guiding me, encouraging me and making my journey more beautiful.',
  'I am always wishing for your happiness and success.',
];
