import chembra from '../assets/images/places/chembra.jpg';
import cheengeri from '../assets/images/places/cheengeri.jpg';
import edakkal from '../assets/images/places/edakkal.jpg';
import muthanga from '../assets/images/places/muthanga.jpg';
import soochipara from '../assets/images/places/soochipara.jpg';
import meenmutty from '../assets/images/places/meenmutty.jpg';
import banasura from '../assets/images/places/banasura.jpg';
import canopy from '../assets/images/places/canopy.jpg';

// Contact details are public listings from DTPC Wayanad / Kerala Tourism (checked Dec 2026).
// Numbers, timings and access rules change: confirm with the office before travelling.
export type Place = {
  id: string; name: string; type: 'Waterfall' | 'Trek' | 'Heritage' | 'Wildlife' | 'Lake';
  image: ImageMetadata; alt: string; credit: { author: string; license: string; url: string };
  blurb: string; timing?: string; note?: string;
  contact: { label: string; phone: string }[];
};

const DTPC = { label: 'DTPC Wayanad', phone: '+914936202134' };

export const canopyPhoto = { src: canopy, alt: 'Green moist-deciduous forest in Wayanad', credit: { author: 'Shivsharan Trasi', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Moist_Deciduous_Forest_-_Wayanad,_Kerala.jpg' } };

export const places: Place[] = [
  { id: 'soochipara', name: 'Soochipara Falls', type: 'Waterfall', image: soochipara,
    alt: 'Soochipara waterfall dropping down a dark rock face beside forest', credit: { author: 'Shveta.js', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Wayand-soochipara_waterfalls.jpg' },
    blurb: 'Also called Sentinel Rock Falls: a three-tier waterfall reached by a forest walk, with a cool pool at its foot.',
    timing: '8:00 am – 5:00 pm (DTPC listing)', note: 'Rocks are slippery. Avoid in heavy rain.',
    contact: [{ label: 'DTPC listing', phone: '+918547237513' }] },
  { id: 'meenmutty', name: 'Meenmutty Falls', type: 'Waterfall', image: meenmutty,
    alt: 'Meenmutty Falls cascading over dark rock in a misty forest gorge', credit: { author: 'Anil R.V', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Meenmutty_Waterfalls_III_-_panoramio.jpg' },
    blurb: 'One of Wayanad’s tallest falls, reached by a trek through dense forest near Vellarimala. Guides are available through the forest department.',
    timing: '9:00 am – 5:30 pm (Kerala Tourism listing)', note: 'Trail may close in the monsoon. Wear shoes with grip.',
    contact: [{ label: 'Kerala Tourism listing', phone: '+919747268696' }] },
  { id: 'chembra', name: 'Chembra Peak', type: 'Trek', image: chembra,
    alt: 'Cloud rolling over the grassy ridges of Chembra Peak', credit: { author: 'Tanuja R Y', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Chembra_Peak,_Wayanad.JPG' },
    blurb: 'Wayanad’s highest peak, with a heart-shaped lake on the way up and wide views over grassy slopes and cloud.',
    timing: 'Reach the start before 2:00 pm', note: 'Forest permit and guide needed. Upper section is sometimes closed for wildlife safety.',
    contact: [{ label: 'South Wayanad Forest Division, Meppadi', phone: '+914936203428' }] },
  { id: 'cheengeri', name: 'Cheengeri Hills & Phantom Rock', type: 'Trek', image: cheengeri,
    alt: 'Green forested Wayanad hills under cloud', credit: { author: 'Vinayaraj', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Banasura_hills_from_View_Point_Wayanad_Resort,_Pulinjal_(19).jpg' },
    blurb: 'A short climb near Ambalavayal with open views of the plateau and Banasura and Chembra ranges. Phantom Rock, the skull-shaped boulder, is close by.',
    timing: 'Go early for the clearest views', note: 'Photo is illustrative: Wayanad hills near Pulinjal.',
    contact: [DTPC, { label: 'DTPC mobile', phone: '+919446072134' }] },
  { id: 'edakkal', name: 'Edakkal Caves', type: 'Heritage', image: edakkal,
    alt: 'Ancient petroglyphs carved on the rock walls of Edakkal Caves', credit: { author: 'Ingo Mehling', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Edakkal_Caves_-_Petroglyphs_-_1.jpg' },
    blurb: 'Two natural rock chambers on Ambukuthi Hill, carrying prehistoric carvings. Climb through forest and steps to reach them.',
    timing: '8:30 am – 4:00 pm, closed Mondays (DTPC listing)', note: 'Tickets are capped daily and can sell out by late morning on weekends.',
    contact: [{ label: 'DTPC Edakkal', phone: '+914936215339' }, { label: 'Mobile', phone: '+919446602134' }] },
  { id: 'muthanga', name: 'Muthanga Wildlife Sanctuary', type: 'Wildlife', image: muthanga,
    alt: 'Wild elephants grazing in a grassy forest clearing in Wayanad', credit: { author: 'Shivsharan Trasi', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Elephants_graze_in_Wayanad,_Kerala.jpg' },
    blurb: 'Part of the Nilgiri Biosphere Reserve, known for elephants and deer. Visit by guided jeep safari through dry deciduous forest.',
    timing: 'Safari 6:00–10:00 am and 3:00–6:00 pm (DTPC listing)', note: 'Arrive early; slots are limited. Sightings are never guaranteed.',
    contact: [{ label: 'Muthanga range', phone: '+914936271015' }, { label: 'Wildlife Warden', phone: '+918547603561' }] },
  { id: 'banasura', name: 'Banasura Sagar Dam', type: 'Lake', image: banasura,
    alt: 'Banasura Sagar reservoir with green islands and misty hills behind', credit: { author: 'Dinesh Valke', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:View_from_Banasura_Sagar_Dam_(49110376212).jpg' },
    blurb: 'India’s largest earthen dam, with islands in the reservoir and hills behind. Boating and gentle walks at the edge.',
    contact: [DTPC] },
];
