# Research: personal sites that are fun *and* useful

Screenshots: `/tmp/opencode/polish/research/<name>-desktop.png` (1440x900) and `<name>-mobile.png` (390x844 where noted). 45 sites captured. Findings below are what I saw plus the write-ups the authors published about how they built them. "Fit" is against Ishayu's world: Ritual (fox robot), sloth mark, hobby charms, library of prints, cream/forest/rose, Fraunces, one-screen about page, and a taste for things that are actually useful.

## A. The user's own reference, and academics who escaped the template

| Site | What it does, concretely | Fit |
|---|---|---|
| **anushkarv.github.io/my-website** (the original reference) | Cream paper, Playfair, an illustrated Earth in the middle of the home page with research topics as slightly rotated paper tags floating around it ("Geophysics", "Seismology"), twinkling sparkles, a smiling sun that is the light/dark toggle. Nav is just *Research / Musings*. One idea, one object, topics as tags. Mobile keeps the object huge and cropped. | High. Same palette, same warmth. Lesson: one hero *object* plus labelled tags is enough. Ishayu already has the object (Ritual). |
| **gabiseifert.com** (physics PhD) | Neocities-style maximalism done with craft: sticker-sheet header of hand-drawn birds, torn-paper sticky notes with pins and washi tape, glitter smileys, a "sticker train" where each car is an essay (click to go on an adventure), a music player widget. A real research CV lives inside the chaos. | High on spirit (handmade, hobby-forward, stickers), too loud for his palette. Steal: sticker/tape/pin vocabulary and "each train car is a section". |
| **xiaoyulics.com** (AI PhD, UNSW) | Home page is a grid of *playable games*, each a remix of a classic (Snake, Tetris, 2048, Minesweeper, Breakout) whose content *is* the site: eat letters and the worm spells an essay title; minesweeper with cats. Dark card, warm text, secret "earlier versions" levels. | Medium-high. Steal the principle: the fun thing is the navigation. A tiny game for the library (e.g. guess the record from a sleeve) is feasible; a full game hub is a big build. |
| **kathrinjanowski.com** (HCI/robots researcher + artist) | Two mascots she invented (a virtual pet from 9th grade and an alien 'Stranger') introduce each half of her work, art vs research split in two columns on the home page. | Medium. Shows a mascot can introduce research honestly. Ritual could introduce research vs side projects. |
| **glitter-bug.neocities.org** (dr milly gunn, virtual-pet researcher) | Full 2000s fan-site: tiled glitter background, "under construction" gif, chunky image-button nav, "currently researching / playing / listening". | Low as a look, **high** as a feature: the "currently…" block is cheap and useful. |
| **shmuh.co** | Entire site is a Windows XP desktop window with tabs, a CRT monitor portrait, tree-view "currently…", news ticker. | Low (different world) but proves a strong *container metaphor* makes a dense academic CV delightful. |
| **ivy.boo** | Bio as a form/profile card ("Gender / Age / Location…"), diary-site tone. | Low. |
| **fania.eu** | Split screen, icon-strip as nav, generative-art portfolio. | Low. |
| **thejerrycheng.github.io** (robotics PhD) | Clean, warm cream, **embedded browser demos** of research (fly a lunar lander yourself, toggle terms of a retargeting cost and watch a grasp fall apart, drag a LED cube). Pronunciation button for his name. | Medium-high. A robotics person's most useful fun thing is a playable demo. Ishayu's work (sim-to-real, adaptation, quadruped/humanoid) suits one tiny in-browser sim. |
| **alphonsusadubredu.com** (ex-Boston Dynamics, now character robots) | Strong tagline ("i bring fantastic characters to life"), large video features. | Context only. |
| **schmadam.com** | Robotic art portfolio; kinetic art pieces front and centre. | Low. |

## B. Mascot and character sites (closest to Ritual)

| Site | Technique | Fit |
|---|---|---|
| **joshuaolds.com** (Bolt the droid) | A small droid lives along the bottom of every page: eyes follow the cursor, waves when you get close, **tiptoes out of the way and reads along when you settle in**, falls over, is draggable and complains, honours reduced-motion by standing still. Has its own explainer page. | Very high. This is what Ritual could be: present everywhere, reactive, never blocking. |
| **mengxikarawang.com/mascot** ("how i built her") | Hand-drawn illustrated self with a four-state machine: idle breathing (3s), reactions on tap (hop, hair flip, wink), rare idle after 20s untouched (yawn), exclusive reactions with a queue of at most one, 120ms press scale, reduced-motion stands still. Whole thing is one custom element. | High. Gives Ritual a concrete behaviour spec (the sprite sheets already exist). |
| **yassineamraoui.com** (Meet A) | The monogram letter is a yellow character that walks out of the logo, stands in each section in a costume, answers questions, and drags a cloth across the screen as page transition with the destination printed on it. One accent colour reserved for the character. | High on structure: Ritual as page-transition and section guide; "one colour belongs to the character" maps to Ritual's copper. |
| **dareolson.com** (the frog) | Hero frog whose eyes track the cursor, blinks at random, **eats a fly that replaces your cursor** and clicking nav triggers an eat then navigates. Hand-drawn white line art on black. | Medium. Great proof one character + one verb (eat) = memorable. |
| **umairalikhatri.com** ("Dil", 6x6 pixel heart) | A pixel heart with 8 expressions that looks at your cursor, falls asleep if idle, is also the favicon and the stickers. | Medium-high: a mascot as *identity system* (favicon, stickers, slide corner). He already has the sloth for that. |
| **iamcanturk.dev** | Homepage is a pixel-art cross-section of a building: click a room, the pixel mascot walks there (elevator for other floors), screen dissolves to pixels, the page opens with the room as header. Rooms have day/night, lamps flicker, rain on the café window. Click again while walking to skip. Mobile gets a normal tab bar. | High on concept (pages as rooms, mascot as navigation, skip affordance). Art style is not his. |
| **ninquiet.com** | Pixel robot on the name; click it and the page becomes a platformer where the DOM cards are platforms. | Medium (wow but costly). |
| **ncase.me** (Nicky Case) | Hand-drawn character leaning out of the page corner, speech-bubble content panel, one-line voice ("shtuff"), playable explorables. | High on voice and character-in-corner layout. |
| **wattenberger.com** (Amelia Wattenberger, researcher-engineer) | Huge variable-font name with a gradient fill, a flower-shaped sticker with *eyes that follow your cursor* and text on a circle ("this site is WIP · go to the old one"). | High: the round "sticker" with a face is a perfect tiny mascot for chrome (back-to-old, theme toggle, search). |

## C. Objects, desks and rooms

| Site | Technique | Fit |
|---|---|---|
| **kellyupp.com** | A desk of real photographed objects, each is a page: polaroids (experience) that flip, a crate of records (projects) you drag through, post-its ("start here"), a notebook that opens (about), a rotary phone whose message pad is the contact form. Three views: desk, spin ring, plain index. | Very high. Records + notebook + polaroids is his world. The "index view for anyone who just wants to find something" is the key usefulness move. |
| **tc-ventures.ca/work/desk-and-drawer** (Thomas Cheesman) | A second menu that is a photograph of his desk: monitor = table of contents, keyboard = search, bin of memory cards = slideshow. Footer is a drawer with the sitemap and a pinball marble. "The picture is the reward, never the toll": a plain link list is the default, Esc closes one layer at a time. | Very high as a *pattern for staying useful*. |
| **gkoberger.com** | One cartoon illustration of the author at his desk with his owl; the pin board says "My Projects", the laptop etc. link to sub-pages; cursive signature; sun toggle. | High on charm per effort: one good illustration as the whole home page. |
| **dylantao.github.io** (HCI researcher) | 2D collage desk (portrait, papers, records) that can switch to a 3D inhabited home with a daily routine; records shared between views; a floating companion "P". | Medium-high (3D is too much); records on the desk are exactly his hobby. |
| **brandonctran.com** | Soft 3D toy dioramas in arched windows as the nav (work, projects, photos, playground, about), his dog, a lamp that is a light switch. | Medium. Gorgeous but 3D-model-from-photos is heavy. The "arched windows as nav" is stealable in 2D. |
| **bradenkoh.com** | "A home with rooms": garden, journal, kitchen, workshop, gallery, library, beans, tea; each a collection with its own purpose. | High as information architecture: he already has library, blog, projects; recipes/tea/records could be rooms. |
| **pablo.prose.sh** (Pablo's Room) | Isometric pixel-art office with clickable hotspots, a cat that reacts, SVG hotspot layer, an on-demand object list for people who prefer a menu, focus-trapped panels that become bottom drawers on mobile. | Medium; shows the hotspot + list-fallback pattern. |
| **kanishq.dev/world** | A 3D room to walk through (telescope, chess board). | Low (too heavy), but the "go back to the page at any time" escape hatch is good. |

## D. Hand-made / design-engineer craft (restraint and delight at the detail level)

| Site | Technique | Fit |
|---|---|---|
| **joshwcomeau.com** | Whimsy in small doses: a 3D avatar on a rainbow, a sound toggle, hit counters, heart buttons, sparkles around key words, a drum machine on the about page. | High on "whimsy that does a job". Krish Patel's clone (krishpatel.website) shows the risk of copying exactly. |
| **lynnandtonic.com** | Annual redesign with an archive of every version; letterpress type (Gloock-style display), a Roman-numeral table of contents, paper texture, a sun toggle; each redesign explores one idea (e.g. a column that stretches like elastic). | High on typography and ritual ("v. XIX"). A yearly 'edition' would suit a student whose site changes each year. |
| **jhey.dev** | Bio as a paragraph with red-underlined phrases that link out; a hanging claw cursor and signature; footer with local temperature/time and "what I'm playing". | High: the live "now" footer (weather, time, music) is cheap and delightful. |
| **rauno.me** | A lab notebook of tiny interaction studies, horizontal scroll through pages on a gray desk, a yellow circle that reacts. | Medium. Craft section = proof of taste; Emil-style details (press scale, easing) belong in any direction. |
| **cassie.codes** | (Now closed with a note and a WebGL flower.) Previously famous for a lamp that turns on with the theme toggle and Cassie peeking at you as you write an email. | Cautionary tale as much as inspiration: maintenance cost is real. |
| **jvns.ca** | Orange stripes, zines, a bike-lights post; plain and extremely useful; characters live in the zines. | Medium: "useful first" tone. |
| **maggieappleton.com** | Digital garden with growth stages, botanical logo, big serif headings, "Now" page. | Medium: the garden-stage idea suits a library/notes. |
| **frankchimero.com** | Quiet type, a saturated color block, mono nav. | Low-medium; confidence through restraint. |
| **marco.fyi**, **chester.how**, **ciechanow.ski** (read about, not captured) | Tactile hover/click sounds; hobby pages (climbing, plants, film photography) and a reading tracker; interactive 3D explainers. | Medium: hobbies as first-class pages. |
| neal.fun, bruno-simon.com | Blocked by bot protection / WebGL world respectively. Known: one toy per page; drive a truck through a 3D portfolio. | Contrast only. |

## Transferable ideas (ranked by fit x effort)

1. **One hero object with tags around it** (Anushka, Wattenberger's sticker). Research keywords as tilted paper tags that are *real filters* for publications/projects. Useful and pretty. Low effort.
2. **A resident mascot that reads the room** (Bolt, Kara Wang's state machine, Meet A): idles, looks at the cursor, steps aside when you read, reacts to hover on cards, waves at the end of the page, sits still for reduced motion. Ritual has the sprites already.
3. **Objects as navigation, with a plain list one click away** (Kelly Upp, Cheesman, Koberger). Records = library, notebook = about, papers = publications. The list view is what keeps it useful.
4. **Sticker / tape / pin / polaroid vocabulary** (Gabi, Anushka, Kelly) applied to the existing cards. Cheap, instantly warm, matches the library's "prints".
5. **A live "now" strip** (Jhey, Milly, Maggie): currently listening (from the library), local time and weather in Pittsburgh, what he's building, current tea. Small, personal, useful.
6. **Mascot as page transition and section guide** (Meet A, Can Türk): Ritual runs across during navigation; skip on second click.
7. **Playable thing that is also content** (Xiaoyu, Jerry Cheng): one tiny sim of an adaptation problem, or "guess the record from the sleeve". Higher effort; could be phase 2.
8. **Rooms as information architecture** (Braden Koh): library, workshop, tea, records, cooking as named rooms with their own background tint; blog/recipes can slot in later.
9. **Whimsy in small doses with sound off by default** (Comeau): sparkles on one phrase, hit counter, sound toggle.
10. **A yearly edition** (Lynn Fisher): "v. 2026" in the footer, archive of old versions.

## Things that looked fun and are traps for him
- Anything 3D from photographs (Brandon Tran, Kanishq) or WebGL fluids: maintenance and perf cost, and it would bury the research.
- Full neocities maximalism: it is the user's *spirit* but a stylistic cliff from Fraunces/cream.
- Single-accent hero template (Umair, Kara Wang's dark grid, Joshua Olds' dark gradient): looks like a startup site.
