# Vibe: what Ishayu has done to al-folio, and what it says

Read from 376 commits on `main` (Jan 28 to Dec 14 2026), the retired visual-identity spec (`.github/agents/visual-identity.plan.md`, git history before 4882519), `_polish.scss`, and the live render.

## Removed / switched off
- Almost every stock al-folio surface: the blue/purple theme, Roboto, news feed on the home page, latest posts, selected papers, the repositories page, people page, teaching page, CV link, cover images on projects, the post-card grid for the blog.
- Dark mode is parked behind `enable_darkmode: false` ("temporarily parked"), not deleted. Tokens for a charcoal/copper dark theme are still maintained.
- All blog posts are unpublished (drafts), the news page is empty. He edits by subtraction: if it is not ready, it goes dark behind a flag rather than shipping half-done.
- Sloppy template furniture: the `mt-5` stack under the bar, glassy navbar, bold outlines.

## Added
- **Ritual**, a brass-and-walnut fox robot mascot with sprite animations (idle, wave, run, wait, hover poses, a dash across the page when clicked). Plus a sloth as the "site mark" in the favicon and navbar. Two animals, two jobs; he wrote this down.
- A daily **quote of the day** (80 quotes: Tolkien, Calvin, Dale Cooper, Little Miss Sunshine, Edison) typed out as Ritual runs under it.
- A hand-built **gutter field of charms**: teapot, cup, rolling pin, bike, clapperboard, theater masks, hammer, whittling, vinyl records with spinning grooves and steam wisps. These are his actual hobbies (cooking, records, film, tea, mountain biking, making). Icons are quiet (opacity tuned several times: "make charms fainter", "halve vinyl opacity").
- A **library page** of books/films/shows/articles/videos laid out as dashed-outline blobs with concentric radii, each cover softened "so posters sit on the card like prints".
- Project and publication thumbnails with knocked-out backgrounds, a single shared media radius and card shell, and a derived "concentric radius" formula for nested rounding.
- Client-side category filters on projects and tags on the blog, an offline-mode flag, a SmallCounter hit logger with a Cloudflare Worker backup.
- Careful, obsessive micro-commits about spacing ("Nudge the about-page name and quote spacing down a notch", "Size the about lead to the largest two-line setting", "Keep the about page at the top on reload", "Scale the nav back so the about page fits on one screen").

## Restyled
- Palette: cream `#efe3d5`, sage-forest `#556b5d`, dusty rose `#b58a80`, with a charcoal `#262624` and copper `#d97757` dark twin. One theme with five colors, deliberately ("five-color palette only").
- Type: Playfair, then JetBrains Mono, then finally **Fraunces** (soft, slightly wonky, optical sizes) for voice and **Newsreader** for chrome. No sans, no mono except code. Lowercase page titles. Headings use `WONK 1`.
- Large rounded cards (1.75rem) with a nested thumbnail inset by 0.8rem and a smaller concentric radius. Soft shadows, hover lift of 1px.
- The about page is intentionally a one-screen composition on a laptop: name, bio, one quote with the mascot, social icons, footer.
- Footer hidden until the visitor reaches the bottom (so the one-screen about page stays clean).

## What this says about taste
- **Warm, analog, cozy, handmade.** A study with records and tea, not a startup page. Cream paper, forest ink, copper accents, serif everything. The charms and mascot make it feel like a personal desk.
- **Personality through character and small motion, not through noise.** Playfulness lives in Ritual and the quiet margin field; the work stays plain in the bio. "Make it fainter" is a recurring edit; he pulls things back, never pushes them louder.
- **Craft obsession over structure.** Concentric radii, one shared media radius, dotted outlines that merge across cards, exact opacities. He cares about the tiny geometry, and not about novelty layouts.
- **Subtraction and flags.** He takes things off the page rather than adding chrome; everything experimental is behind a flag.
- **Function stays.** Search, filters, BibTeX, hit counter, offline switch, quote picker, Ritual's keyboard access are all kept alive and documented.
- **Reference point:** Anushka Rajasekhar's site (recurring mark, light decorative background, personality on the homepage), explicitly "the spirit, not the CSS".

## So: push in this direction
- Keep the paper-and-forest-ink world; make it richer and more confident rather than changing it. More contrast between ink, paper and one clear copper accent (Ritual's own copper; the dusty rose is too weak at 2.4:1 to carry text).
- Make the existing characters (Ritual, charms, concentric cards) feel intentional across the whole site, not only on the about page.
- Editorial hierarchy (big lowercase Fraunces titles, Newsreader italic deks, margin-set years) instead of identical beige boxes.
- Warm tactile details: a printed-photo frame for the portrait, paper-on-desk cards (lighter than the page, not muddier), underlines that draw in.
- One authored motion moment per page (staggered paper-settle on load), everything else a small press/hover state, all honoring reduced motion.
- No grain filters, hard-offset shadows, glass, gradient text. Those read as "design template" and he has never reached for them.
