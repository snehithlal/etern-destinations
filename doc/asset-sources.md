# Image and font sources

Stay photographs are supplied by the owner. Place photographs are from Wikimedia Commons (see below). Review each licence before commercial launch.

License references: [Pexels](https://www.pexels.com/license/), [Unsplash](https://unsplash.com/license).

## Fonts and icons

- DM Sans: local `@fontsource-variable/dm-sans` package.
- Cormorant Garamond: local `@fontsource/cormorant-garamond` package.
- Font licenses are distributed with the installed packages; preserve notices when redistributing font assets.
- Lucide icons: `@lucide/astro`, SVG output, distributed under its package license.
- Provisional cottage-outline brand mark and favicon: created for this project.

## Updating this register

Record the source/photographer, publication rights and replacement date for the owner's real photographs. Avoid borrowing photographs from the reference cottage website or other accommodation listings.

## Explore Wayanad place photos (Wikimedia Commons)

Real photographs of the named places, used under the licences shown. Credit lines are rendered on `/explore/`; keep them.

| Local file (`src/assets/images/places/`) | Author, licence, source |
| --- | --- |
| `soochipara.jpg` | Shveta.js, CC BY-SA 4.0, [File:Wayand-soochipara waterfalls.jpg](https://commons.wikimedia.org/wiki/File:Wayand-soochipara_waterfalls.jpg) |
| `meenmutty.jpg` | Anil R.V, CC BY-SA 3.0, [File:Meenmutty Waterfalls III - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Meenmutty_Waterfalls_III_-_panoramio.jpg) |
| `chembra.jpg` | Tanuja R Y, CC BY-SA 3.0, [File:Chembra Peak, Wayanad.JPG](https://commons.wikimedia.org/wiki/File:Chembra_Peak,_Wayanad.JPG) |
| `cheengeri.jpg` | Vinayaraj, CC BY-SA 4.0, [Banasura hills from Pulinjal](https://commons.wikimedia.org/wiki/File:Banasura_hills_from_View_Point_Wayanad_Resort,_Pulinjal_(19).jpg) (illustrative Wayanad hills, not the Cheengeri summit) |
| `edakkal.jpg` | Ingo Mehling, CC BY-SA 4.0, [File:Edakkal Caves - Petroglyphs - 1.jpg](https://commons.wikimedia.org/wiki/File:Edakkal_Caves_-_Petroglyphs_-_1.jpg) |
| `muthanga.jpg` | Shivsharan Trasi, CC BY-SA 4.0, [File:Elephants graze in Wayanad, Kerala.jpg](https://commons.wikimedia.org/wiki/File:Elephants_graze_in_Wayanad,_Kerala.jpg) |
| `banasura.jpg` | Dinesh Valke, CC BY-SA 2.0, [View from Banasura Sagar Dam](https://commons.wikimedia.org/wiki/File:View_from_Banasura_Sagar_Dam_(49110376212).jpg) |
| `canopy.jpg` | Shivsharan Trasi, CC BY-SA 4.0, [File:Moist Deciduous Forest - Wayanad, Kerala.jpg](https://commons.wikimedia.org/wiki/File:Moist_Deciduous_Forest_-_Wayanad,_Kerala.jpg) |

Contact numbers/timings on the Explore page come from public DTPC Wayanad and Kerala Tourism listings; re-verify periodically (see `src/data/places.ts`).

## Home hero and stay photos

- Home hero uses the owner-supplied Etern Home Stay bedroom photo.
- `src/assets/images/stays/`: owner-supplied photographs of Etern Home Stay and an Etern Architects render of AIVA Hillstay, from the owner's folder (Dec 2026). Replace the AIVA render with real photographs when available.

## Photo corrections (8 December 2026)

`home-51, 54, 56, 59, 60, 62, 65, 66, 68, 69, 72, 73` had light, colour balance and sharpness adjusted. `home-72` also had a strip of road cropped from the bottom. Nothing was added, removed or AI-generated. `home-55` (cover) and the AIVA render are unchanged. The originals are in git history.

The home page gallery says only light and colour are adjusted. Keep that true for any new photograph. Mark any render with `render: true` in `src/data/stays.ts`.

