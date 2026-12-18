/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/orihime.jpg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';
import mewmew from '../assets/mewmew.gif';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Fin',
  shortName: 'Fin',
  age: 22,
  birthday: '21 Desember',
  photo: portrait,
  photoAlt: 'A portrait of Fin',
};

export const sender = {
  name: 'Fin',
  signature: 'Love you always, Fin',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Ur Boy, Fin',
  date: '21 · 12 · 2026',
  greeting: `Sayangkuu ${person.name},`,
  paragraphs: [
    'Di hari ulang tahun ini, kafi mau bilang terima kasih. Terima kasih sudah selalu ada di samping Kafi, selalu mendukung Kafi, dan percaya sama Kafi bahkan saat Kafi sendiri ragu. Kehadiran fin bikin hari-hari Kafi terasa lebih ringan dan lebih berarti.',
  ],
  closing: 'Love u,',
  signature: 'Fin',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A purr-fect message just for you... 💌',
  heading: 'To You!',
  paragraphs: [
    `Happy Birthday, Cintakuu❤️`,
    'Dari pertama kali kita ketemu, ada sesuatu di hidup Kafi yang berubah, kayak semesta pelan-pelan nuntun Kafi ke seseorang yang emang buat Kafi. Fin bawa kehangatan ke diri Kafi yang bahkan nggak Kafi sadari dingin, dan Fin bikin hari-hari Kafi punya warna baru.',
    'Di hari ulang tahun Fin ini, Kafi cuma mau Fin tahu kalau Kafi pengen Fin ada bareng Kafi di setiap bab, setiap badai, setiap hari cerah, dan setiap hari esok. Apa pun yang terjadi, Kafi bakal selalu ada di sisi Fin. Kafi bakal milih Fin, berdiri bareng Fin, sayang sama Fin dan ingat ya kalau Fin nggak akan pernah sendirian.',
    'Selamat ulang tahun, sayang.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'BUKA KADONYAA, JANGAN LUPA DIPAKE YAA',
  'LOV U PRETTIEST GIRL',
  'semoga kita bisa terus bareng, saling jaga, saling support, sampai selamanya.',
  'semoga semua urusan fin dimudahkan, dan semua hal yang bikin Fin pusing dikasih jalan keluar yang terbaik yaah.',
  'semoga semua mimpi dan cita-cita Fin satu per satu terwujud yaa. Kafi yakin Fin bisa, dan Kafi bakal jadi orang pertama yang tepuk tangan paling semangatt buat Fin.',
  'semoga Fin selalu bahagia. Bukan cuma pas lagi ada hal seru, tapi juga di hari-hari biasa. Semoga banyak hal kecil yang bikin Fin senyum yah, soalnya fin cantik banget kalau senyum tuh.',
  'semoga Fin sehat selalu. Jangan sering begadang, jangan males makan, dan jangan lupa cuci idung ya hshsh. Kafi pengen Fin selalu kuat dan bisa ngejar semua hal yang Fin mau.',
  'Selamat ulang tahun, Cintaa! Hari ini hari spesial banget, soalnya hari ini dunia kedatangan orang yang Kafi sayanggg.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'The first chat',
    date: 'Where it all began',
    caption: 'A chat that quietly turned into the best part of my days.',
    image: person.photo,
    imageAlt: person.photoAlt,
    imageFit: 'cover',
  },
  {
    title: 'Homework that flew by',
    date: 'FIRST STUDY DATE',
    caption: 'The work never really got done, and Kafi did not mind at all. With Fin around, time just felt like it moved too fast.',
    image: mewmew,
    imageAlt: 'A tiny cat holding a heart',
    imageFit: 'contain',
  },
  {
    title: 'You + me',
    date: 'Our favourite equation',
    caption: 'Two little cats, one very big feeling. It has always been us.',
    image: '/stickers/cat-hugging.webp',
    imageAlt: 'Two kittens hugging',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for the girl who makes absolutely everything bloom.',
    image: '/stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Songs, screenshots, inside jokes, and moments I kept because they were ours.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: `Turning ${person.age}`,
    caption: 'Glasses on, peace sign up, absolutely unstoppable. The world is yours.',
    image: '/stickers/cat-glasses.webp',
    imageAlt: 'A cat wearing glasses and a bow',
    imageFit: 'contain',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Day one',
    title: 'The first chat',
    text: 'One message. No idea that it would become the start of something I would want to remember forever.',
  },
  {
    date: 'Soon after',
    title: 'The first real laugh',
    text: 'The kind of laugh that makes you forget what you were worried about. I knew I wanted more of that sound.',
  },
  {
    date: 'Somewhere in between',
    title: 'The late-night calls',
    text: 'Sleepy voices, silly stories, and promises to talk tomorrow. Somehow, midnight became my favourite time zone.',
  },
  {
    date: 'A favourite chapter',
    title: 'The first “I love you”',
    text: 'Three little words that made the whole world feel quieter, warmer, and a lot more like home.',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}th birthday`,
    text: 'And here we are: celebrating you, the person who made all of these little moments add up to something beautiful.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It arrives before you even say a word — and somehow fixes the whole day.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, keep becoming — and you make it look beautiful.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

export const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who love you loudly, exactly as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as beautiful as the way you make other people feel.',
  'More laughter than your ribs can handle, and someone always there to catch you.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Some people are made of moments. This is a handful of mine with you — the memories, the tiny milestones, the wishes, and the stickers I could not resist.',
  footer: 'Made with love, a little bit of code, and far too many stickers.',
};
