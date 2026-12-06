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

export type StayPhoto = { src: ImageMetadata; alt: string; caption: string; category: string };
export type Stay = {
  slug: string; name: string; place: string; address: string; tagline: string; summary: string;
  description: string[]; highlights: string[]; specs: string; details: [string, string][]; hero: StayPhoto; gallery: StayPhoto[]; note?: string;
};

const homeStay: StayPhoto[] = [
  { src: h66, alt: 'Etern Residence by day: a terracotta brick and concrete building with jali screens', caption: 'Etern Residence by day', category: 'Exterior' },
  { src: h72, alt: 'Orange brick facade with white-framed windows in daylight', caption: 'The brick facade', category: 'Exterior' },
  { src: h54, alt: 'The building lit warmly at night with parking beneath', caption: 'Evening glow', category: 'Exterior' },
  { src: h62, alt: 'Night view of the stacked brick balconies and lit windows', caption: 'After dark', category: 'Exterior' },
  { src: h55, alt: 'Bedroom with brick walls, a carved bed and a window seat', caption: 'The bedroom', category: 'Rooms' },
  { src: h68, alt: 'Double bed with white linen against an exposed brick wall', caption: 'Warm, quiet nights', category: 'Rooms' },
  { src: h60, alt: 'Cushioned window seat beside a zebra blind', caption: 'A window seat to linger in', category: 'Rooms' },
  { src: h73, alt: 'Two armchairs under a patterned art panel on a brick wall', caption: 'Details in brick and pattern', category: 'Rooms' },
  { src: h56, alt: 'A brick wall with a decorative jali screen lit from above', caption: 'Jali light', category: 'Rooms' },
  { src: h51, alt: 'Balcony railing looking onto green trees', caption: 'Green outside the door', category: 'Balcony & views' },
  { src: h69, alt: 'A guest sitting on a balcony ledge looking out at the trees', caption: 'Slow moments', category: 'Balcony & views' },
  { src: h59, alt: 'A guest watching the sunset from the stairs and balcony', caption: 'Sunset from the stairs', category: 'Balcony & views' },
  { src: h65, alt: 'Cloudy evening sky over palms from the balcony', caption: 'Evening sky', category: 'Balcony & views' },
];

export const stays: Stay[] = [
  {
    slug: 'aiva-hillstay', name: 'AIVA Hillstay', place: 'Cheeral, Sulthan Bathery, Wayanad', address: 'Cheeral, Sulthan Bathery, Wayanad',
    tagline: 'An A-frame cabin in the Wayanad hills.',
    summary: 'A timber-framed A-frame hill cabin among palms and forest, in the Sulthan Bathery side of Wayanad.',
    description: ['AIVA Hillstay is an A-frame cabin set in the green hills of Cheeral, near Sulthan Bathery, close to Edakkal Caves, Muthanga and other Wayanad sights.', 'The images shown are architectural renders of the cabin. Photographs of the finished stay will be added. Please ask us on WhatsApp for current availability and details.'],
    highlights: ['Cheeral, Sulthan Bathery', 'A-frame hill cabin', 'Parking on site'],
    specs: 'A-frame hill cabin · Parking on site · Cheeral, Sulthan Bathery',
    details: [['Type', 'A-frame hill cabin'], ['Location', 'Cheeral, Sulthan Bathery, Wayanad'], ['Parking', 'On site'], ['Arrival & departure', 'Times confirmed on enquiry']],
    hero: { src: aiva1, alt: 'Architectural render of an A-frame cabin with a tiled roof among palm trees', caption: 'AIVA Hillstay (design render)', category: 'The cabin' },
    gallery: [{ src: aiva1, alt: 'Architectural render of an A-frame cabin with a tiled roof among palm trees', caption: 'AIVA Hillstay (design render)', category: 'The cabin' }],
    note: 'Design render by Etern Architects. Real photographs coming soon.',
  },
  {
    slug: 'etern-home-stay', name: 'Etern Home Stay', place: 'Santhigiri, Kalamassery, Kochi', address: '13/351E, Second floor, Santhigiri, Kalamassery',
    tagline: 'Brick, light and calm in Kalamassery.',
    summary: 'A warm brick-and-concrete residence with jali screens, balcony views and quiet rooms in Kalamassery.',
    description: ['Etern Home Stay is the second-floor stay in a handsome terracotta-brick residence in Santhigiri, Kalamassery. Jali screens filter the light, rooms are calm and warm, and the balcony looks over greenery.', 'Ask us on WhatsApp about rooms, availability and how to reach us.'],
    highlights: ['Santhigiri, Kalamassery', 'Second floor, 13/351E', 'Balcony with green views'],
    specs: 'Second-floor stay · Balcony with green views · Kalamassery, Kochi',
    details: [['Type', 'Second-floor home stay'], ['Location', 'Santhigiri, Kalamassery, Kochi'], ['Outdoor space', 'Balcony with green views'], ['Arrival & departure', 'Times confirmed on enquiry']],
    hero: homeStay[0], gallery: homeStay,
  },
];

export function enquiryUrl(stay: Stay) {
  const text = encodeURIComponent(`Hello! I would like to enquire about a stay at ${stay.name} (${stay.place}).`);
  return `https://wa.me/${site.whatsapp ?? ''}?text=${text}`; // number-less link opens WhatsApp's chooser until site.whatsapp is set
}
