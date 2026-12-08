import type { ImageMetadata } from 'astro';
import { site } from './site';
import aiva1 from '../assets/images/stays/aiva-1.jpg';
import h51 from '../assets/images/stays/home-51.jpg';
import h54 from '../assets/images/stays/home-54.jpg';
import h55 from '../assets/images/stays/home-55.jpg';
import h56 from '../assets/images/stays/home-56.jpg';
import h59 from '../assets/images/stays/home-59.jpg';
import h60 from '../assets/images/stays/home-60.jpg';
import h62 from '../assets/images/stays/home-62.jpg';
import h65 from '../assets/images/stays/home-65.jpg';
import h66 from '../assets/images/stays/home-66.jpg';
import h68 from '../assets/images/stays/home-68.jpg';
import h69 from '../assets/images/stays/home-69.jpg';
import h72 from '../assets/images/stays/home-72.jpg';
import h73 from '../assets/images/stays/home-73.jpg';

// To add a photograph: put the file in src/assets/images/stays/, import it above,
// then add one line to the stay's gallery with the chapter it belongs to.
// Use real photographs only. Anything that is a render must set `render: true`.

/** Filter buttons on the home page gallery. */
export type Category = 'Rooms' | 'Balcony & sky' | 'The building';

export type StayPhoto = { src: ImageMetadata; alt: string; caption: string; category: Category; chapter: string; render?: boolean };

/** One step in a stay page's photo story. `tone` sets the background it sits on. */
export type Chapter = { id: string; title: string; line: string; tone: 'light' | 'tint' | 'dusk' | 'night' };

export type Stay = {
  slug: string; name: string; shortName: string; place: string; address: string; tagline: string; summary: string;
  description: string;
  theme: { accent: string; tint: string; dusk: string; night: string };
  facts: [string, string][];
  /** Only list what is confirmed or plainly visible in a real photograph. */
  amenities: { group: string; items: string[] }[];
  /** Not confirmed yet: offered as questions in the enquiry panel. */
  askAbout: string[];
  hero: StayPhoto; heroPosition?: string;
  /** Photographs that cross-fade at the top of the stay page, with a short label each. */
  reel?: { photo: StayPhoto; label: string }[];
  chapters: Chapter[]; gallery: StayPhoto[]; note?: string;
};

const kochi: StayPhoto[] = [
  { src: h66, alt: 'Etern Residence by day: a terracotta brick and concrete building with jali screens', caption: 'Etern Residence by day', category: 'The building', chapter: 'day' },
  { src: h72, alt: 'Orange brick facade with white-framed windows in daylight', caption: 'From the road', category: 'The building', chapter: 'day' },
  { src: h55, alt: 'Bedroom with brick walls, a carved bed and a window seat', caption: 'The bedroom', category: 'Rooms', chapter: 'inside' },
  { src: h68, alt: 'Double bed with white linen against an exposed brick wall', caption: 'Bed and brick', category: 'Rooms', chapter: 'inside' },
  { src: h60, alt: 'Cushioned window seat beside a striped blind', caption: 'The window seat', category: 'Rooms', chapter: 'inside' },
  { src: h73, alt: 'Two armchairs under a patterned art panel on a brick wall', caption: 'A place to sit', category: 'Rooms', chapter: 'inside' },
  { src: h56, alt: 'A brick stairwell with a jali screen lit from above', caption: 'Jali light on the stairs', category: 'The building', chapter: 'inside' },
  { src: h51, alt: 'Tiled balcony with a railing looking onto green trees', caption: 'Green outside the door', category: 'Balcony & sky', chapter: 'balcony' },
  { src: h69, alt: 'A person sitting on a balcony ledge looking out at the trees', caption: 'Facing the trees', category: 'Balcony & sky', chapter: 'balcony' },
  { src: h59, alt: 'A person watching the sunset from a ledge beside the stairs', caption: 'Sunset from the stairs', category: 'Balcony & sky', chapter: 'dusk' },
  { src: h65, alt: 'Cloudy evening sky over palms, seen past an outdoor staircase', caption: 'Evening sky', category: 'Balcony & sky', chapter: 'dusk' },
  { src: h54, alt: 'The building lit warmly at night with parking beneath', caption: 'Lights on', category: 'The building', chapter: 'night' },
  { src: h62, alt: 'Night view of the stacked brick balconies and lit windows', caption: 'After dark', category: 'The building', chapter: 'night' },
];

const aivaRender: StayPhoto = { src: aiva1, alt: 'Architectural render of an A-frame cabin with a tiled roof among palm trees', caption: 'AIVA Hillstay, design render', category: 'The building', chapter: 'cabin', render: true };

export const stays: Stay[] = [
  {
    slug: 'aiva-hillstay', name: 'AIVA Hillstay', shortName: 'AIVA, Wayanad',
    place: 'Cheeral, Sulthan Bathery, Wayanad', address: 'Cheeral, Sulthan Bathery, Wayanad',
    tagline: 'An A-frame cabin in the Wayanad hills.',
    summary: 'A timber-framed A-frame hill cabin among palms and forest, in the Sulthan Bathery side of Wayanad.',
    description: 'Set in the green hills of Cheeral near Sulthan Bathery, with Edakkal Caves, Muthanga and other Wayanad sights within reach.',
    theme: { accent: '#3f5c36', tint: '#e5eadb', dusk: '#2c4231', night: '#16241b' },
    facts: [['Stay', 'A-frame hill cabin'], ['Where', 'Cheeral, near Sulthan Bathery'], ['Parking', 'On site']],
    amenities: [
      { group: 'The cabin', items: ['A-frame hill cabin', 'Parking on site'] },
      { group: 'Around you', items: ['Palms and forest', 'Hills of Cheeral'] },
    ],
    askAbout: ['Bedrooms and guests', 'Hot water', 'Wi-Fi', 'Meals or kitchen', 'Check-in time', 'Pets'],
    hero: aivaRender, heroPosition: '32% 50%',
    chapters: [{ id: 'cabin', title: 'The cabin', line: 'Photographs of the cabin.', tone: 'tint' }],
    gallery: [aivaRender],
    note: 'Design render by Etern Architects. Photographs are coming.',
  },
  {
    slug: 'etern-home-stay', name: 'Etern Home Stay', shortName: 'Home Stay, Kochi',
    place: 'Santhigiri, Kalamassery, Kochi', address: '13/351E, Second floor, Santhigiri, Kalamassery',
    tagline: 'Brick, light and calm in Kalamassery.',
    summary: 'A warm brick-and-concrete residence with jali screens, balcony views and quiet rooms in Kalamassery.',
    description: 'A second-floor stay in a terracotta-brick residence. Jali screens filter the light, and the balcony looks over greenery.',
    theme: { accent: '#8a3f1d', tint: '#f1e5d9', dusk: '#4b2a1c', night: '#17141b' },
    facts: [['Stay', 'Second-floor home stay'], ['Where', 'Santhigiri, Kalamassery'], ['Outside', 'Balcony with green views']],
    amenities: [
      { group: 'Bedroom', items: ['Double bed', 'Ceiling fan', 'Window seat', 'Two armchairs'] },
      { group: 'Outdoors', items: ['Balcony with green views', 'Open sit-out by the stairs'] },
      { group: 'The building', items: ['Exposed brick and jali screens', 'Second floor'] },
    ],
    askAbout: ['Air conditioning', 'Hot water', 'Wi-Fi', 'Meals or kitchen', 'Parking', 'Check-in time', 'Pets'],
    hero: kochi[0],
    chapters: [
      { id: 'day', title: 'Arriving', line: 'Terracotta brick, concrete and jali, on a quiet plot.', tone: 'light' },
      { id: 'inside', title: 'Indoors', line: 'Warm walls, soft lamps and a seat by the window.', tone: 'tint' },
      { id: 'balcony', title: 'On the balcony', line: 'Trees close enough to watch all morning.', tone: 'light' },
      { id: 'dusk', title: 'At dusk', line: 'The sky from the stairs, as the day winds down.', tone: 'dusk' },
      { id: 'night', title: 'After dark', line: 'How the house looks when you come back late.', tone: 'night' },
    ],
    gallery: kochi,
    reel: [
      { photo: kochi[0], label: 'By day' },
      { photo: kochi[3], label: 'Indoors' },
      { photo: kochi[8], label: 'On the balcony' },
      { photo: kochi[9], label: 'At dusk' },
      { photo: kochi[12], label: 'After dark' },
    ],
  },
];

export function enquiryMessage(stay?: Stay) {
  return stay
    ? `Hello! I would like to enquire about a stay at ${stay.name} (${stay.place}).`
    : 'Hello! I would like to enquire about a stay at Etern Destinations.';
}

/** Plain WhatsApp link, used when JavaScript is off. With JavaScript the enquiry panel opens instead. */
export function enquiryUrl(stay?: Stay) {
  return `https://wa.me/${site.whatsapp ?? ''}?text=${encodeURIComponent(enquiryMessage(stay))}`;
}
