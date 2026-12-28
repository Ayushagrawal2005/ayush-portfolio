# Reference study and content map

## Scope

I inspected the 17 entries in the supplied sitemap. The home page, work index, project detail, blog index and article form five distinct layouts. The two indexes each link to seven entries on the reference. The portfolio combines the four projects in Ayush Agrawal’s final AI/ML résumé with CodePilot AI from his earlier résumé and GitHub. Each has a case study and a technical note, giving 13 pages. The homepage features SwasthyaConnect, CERTIFY, BhaavAI and CodePilot AI. The work index also includes ScamIntelli.

## Home page

The desktop measurements below use a 1440 × 900 viewport. The top-level content spans 1180 px, centered at x = 130. The background is warm cream (#faf7f3) with a fine grain overlay. Near-black (#111) anchors typography and panels. The typeface is Archivo. Most display type has −0.02 em tracking, with −0.04 em on smaller copy.

* The fixed 320 × 60 px black menu starts near the top center with 20 px corner radii, a 22 px name and a 44 × 36 px light ellipsis button. Opening it reveals four left-aligned rounded links, increases the height to about 259 px and changes the icon to a cross. Text rolls vertically by letter on hover. The two floating promotional links at bottom right become a résumé download and GitHub link. On phones these move inside the menu so they do not cover content.
* The hero occupies the viewport. Its two lines are centered, uppercase and set at 174 px, weight 800, line height 0.9. A metallic four-pointed star and a slanted bolt frame opposite corners. The small portrait is centered 20 px from the lower edge at 200 × 228 px. The year and a small slash-prefixed caption occupy the two bottom corners.
* The desktop portrait grows to around 400 × 456 px and turns as the next viewport reveals a greeting, introduction at lower left and short bio with a small boxed arrow link at lower right. A centered, scroll-revealed statement follows over about 150% of the viewport height.
* The services list has a 76 px heading, medium 32 px row names, subtle separators and muted 18 px tags. This maps to technical skills. Major sections use about 120 px of space above and 80 px between headings and content. Projects use a 16 px gutter, rounded 1.5:1 covers, title and 16 px caption.
* The rotating entrance of four dark testimonial panels is retained for background cards. The material covers employment, degree, data engineering and cloud/networking training. No attributed endorsements are implied.
* The thoughts section has two 460 px tall illustrated cards with dark gradients and a type-led third card linking to the index. Technical notes are based on documented project decisions. Subject labels replace publication dates.
* The contact section pairs social icons and short copy with a 500 px dark form. A valid submission opens the visitor’s email app, with a visible direct address as fallback. The footer uses an oversized cropped wordmark, three-line statement, quick links and address.

## Other pages

The work index retains the two-column project grid. The blog index uses three columns at a slightly narrower maximum width. Index titles start near y = 180 with 72 px bold type. Detail pages are up to 1080 px wide and start near y = 160. Case studies pair category, technology and a source link with a short introduction, a large cover, editorial body and related projects. Article text is up to 740 px wide, paired with a sticky sidebar and a related-reading grid. A link to the underlying project replaces the newsletter signup. The same menu and footer appear on every page.

## Responsive and asset decisions

At 834 px the reference has 30 px gutters, 120 px hero type, 62 px section headings, two-column grids and a static portrait. At 390 px the margin is 20 px, the menu spans 350 px, the hero is 46 px, its portrait is 180 px wide, the year disappears and grids become single columns. The layout interpolates at intermediate sizes and on short screens. Motion is reduced when the operating system requests it.

## Updated artwork and motion

The two portraits use matching warm monochrome filters and light film grain. Their original files are unchanged. The card floats on entry and tilts toward the pointer. On scroll it moves to a responsive slot in the biography. A CSS transition completes the flip even if the user stops scrolling halfway. The flip reverses when the user returns to the hero. Reduced motion disables the drift and turn. The central scroll reveal describes feature engineering, training and testing on unseen data.

The project screenshots sit on muted backgrounds with a soft shadow. Case studies show the full screenshot. All artwork is served locally.

- SwasthyaConnect uses a capture of the [live prototype](https://swasthya-connect-snowy.vercel.app/), plus clinical imagery from the project repository.
- [CERTIFY](https://github.com/Ayushagrawal2005/Ayushagrawal2005/blob/main/public/images/certify.png) and [CodePilot AI](https://github.com/Ayushagrawal2005/Ayushagrawal2005/blob/main/public/images/copilot.png) use Ayush’s GitHub screenshots. The captures differ slightly in framing from the inline references.
- BhaavAI recreates the supplied analysis panel in HTML and CSS with no webcam image. The percentages are one demonstration output. They do not represent benchmark results.
- ScamIntelli retains an illustrated cover on the complete work index.

The portrait and PDF are Ayush’s supplied materials. The artwork in the notes uses monochrome imagery and original illustrations. The site locally hosts the Latin variable build of Archivo with its open font license. The ornaments, icons, transitions and texture are independent implementations. No reference template code, original creator imagery, promotional badges, tracking scripts or third-party form integrations are included.
