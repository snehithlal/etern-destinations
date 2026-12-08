# Content and image editing

## Contact details

Edit `src/data/site.ts`. Values must come from the owner. Set `whatsapp` to digits with the country code, without `+` or spaces. Set `phone` with `+`. Missing phone and email channels are hidden. A live build's tests fail while `whatsapp` is empty.

## Stays

Everything about a stay is in `src/data/stays.ts`.

| Field | What it controls |
| --- | --- |
| `facts` | The short table at the top of the stay page |
| `amenities` | "What's here". List only what is confirmed or plainly visible in a real photograph |
| `askAbout` | Unconfirmed items. Visitors tap them to add a question to their enquiry. Move an item to `amenities` once confirmed |
| `chapters` | The order of the photo story, with a title, one line and a background tone |
| `gallery` | The photographs. `category` drives the home page filters, `chapter` places the photo in the story |
| `reel` | Photographs that cross-fade at the top of the stay page |
| `theme` | The stay's colours |

Do not invent capacity, prices, food, pet rules, Wi-Fi, accessibility, check-in times or cancellation terms.

## Adding photographs

1. Use real photographs of the property, with permission to publish them. Ask anyone recognisable in them.
2. Put the file in `src/assets/images/stays/`. A long edge of about 2400 px is enough.
3. Import it in `src/data/stays.ts` and add one line to the stay's `gallery`, with `alt`, `caption`, `category` and `chapter`.
4. The home page gallery shows every photograph that is not marked `render: true`. Its caption says only light and colour are adjusted, so keep that true.
5. For AIVA Hillstay, add its photographs, replace `hero`, and add chapters. The photo story appears once the stay has more than one image.
6. The home gallery caption and its closing link name the Kochi stay. Update them in `src/pages/index.astro` when AIVA photographs arrive.

The cover photograph is set in `src/data/photos.ts`.

## Fonts and colours

Fonts are imported in `src/layouts/Layout.astro`. The font and colour tokens are at the top of `src/styles/global.css`.

## Before publishing

Run `npm run verify` and `npm run test:browser`, then check the pages on a phone.
