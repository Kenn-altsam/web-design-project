ALMATY — CITY SOUL. MOUNTAIN AIR.
ITWe web presentation project | English | 7 December 2026

TEAM MEMBERS
Kenzhe Altynbek — add student login
Second team member — add full name and student login
Third team member, if applicable — add full name and student login
Team leader — fill in before submission

This is an AI-assisted working draft. Review, understand and adapt the code
according to the course's requirement that the HTML and CSS are the team's work.
No ready-made template, CSS framework, JavaScript library or external font is used.

OPEN THE WEBSITE
Open index.html in any current browser. No installation or build is needed.
Keep the assets folder next to the HTML files. All pictures, styles and scripts
are included, so the website itself also works offline. Map links and official
information links require an internet connection.

For a local HTTP preview, run from the website folder:
    python3 -m http.server 4173
Then open http://localhost:4173

PAGES
index.html       Home: introduction, photos and links to the other sections
discover.html    Six places with culture, nature and city filters
history.html     City history, timeline and cultural institutions
events.html      Seasonal ideas, filters and links to official programmes
food.html        Local dishes and accommodation styles
visit.html       Practical information, itinerary picker and image credits

SHARED ASSETS
assets/style.css     All original styling, responsive layouts and print rules
assets/script.js     Mobile navigation, filters and itinerary selection
assets/favicon.svg   Original mountain-and-sun favicon
assets/*.webp        Optimised, locally stored photographs

ASSIGNMENT REQUIREMENTS
Six separate HTML5 documents: all six pages listed above.
Consistent global navigation: the same main menu on every page, with the current
page marked using aria-current="page".
Fixed header: .site-header uses position: fixed with a matching body top offset.
Footer: consistent footer on all six pages, including sources and credits link.
Images: local WebP photographs with alt text and explicit width and height.
Multiple columns: Grid used for the attraction cards, story, food and visit pages;
Flexbox used for menus and controls. There are no tables used for page layout.
Semantics: header, nav, main, section, article, aside, footer, headings, lists,
description lists and native details/summary disclosure elements.
Responsive design: layouts adjust at 1100, 800 and 560 CSS pixels.
Accessibility: keyboard focus, skip link, descriptive alt text, pressed/expanded
states, live filter results and reduced-motion support.

INTERACTIONS
The mobile menu is shown below 800px. Escape closes it and restores focus.
Attraction filters show only the requested category and update the result count.
Season filters retain year-round ideas. Home-page seasonal links preselect a filter.
The trip-length picker shows one, two or three suggested days. Printing keeps the
selected days and omits the surrounding navigation and page sections.
Without JavaScript, the main content, all cards and the full itinerary remain
available; the mobile header expands to show the links.

CONTENT AND LIMITS
This is an independent student city guide, not an official municipal website.
Events are clearly labelled as seasonal suggestions, not live event listings.
No bookings, payments, contact-form submissions or live prices are provided.
Opening times and current operations are referred to the official destination,
venue and resort websites. No personal data is collected by this static site.

CONTENT SOURCES
https://kazakhstan.travel/en/regions/almaty
https://www.gov.kz/org/almaty/activities/27965?lang=en
https://almatyvista.com/en/food/
Official venue links are included where relevant.

PHOTOGRAPHS AND LICENCES
skyline.webp: Dauren Nabijan, "Almaty city skyline.jpg", CC0 1.0.
Source: https://commons.wikimedia.org/wiki/File:Almaty_city_skyline.jpg
Licence: https://creativecommons.org/publicdomain/zero/1.0/

cathedral.webp: Roman Plischke, "Kathedrale of Almaty.jpg", CC BY-SA 3.0.
Source: https://commons.wikimedia.org/wiki/File:Kathedrale_of_Almaty.jpg
Licence: https://creativecommons.org/licenses/by-sa/3.0/
This resized/converted version remains available under CC BY-SA 3.0.

mountains.webp: Radoslaw Botev, "Shymbulak - mountains (1).jpg", CC BY 3.0 PL.
Source: https://commons.wikimedia.org/wiki/File:Shymbulak_-_mountains_(1).jpg
Licence: https://creativecommons.org/licenses/by/3.0/pl/deed.en

All photographs were resized and converted to WebP; CSS crops their display.
The photo licences apply to those image assets, not to the unrelated HTML/CSS.
Credits are also visible on the Plan Your Visit page.

VALIDATION
All internal links, local resources and HTML fragment targets checked.
One h1 and one main per page; six main-navigation links per document.
JavaScript syntax checked using node --check.
Browser checks at 390px and 1440px: no horizontal overflow on the six pages.
Mobile menu, Escape key, attraction filters, seasonal deep links and itinerary
selection checked in the browser. No console errors observed.

BEFORE SUBMISSION
Replace the team placeholders above with actual names and student logins.
Confirm the course's upload procedure and file-size limit separately.
The course screenshots show differing presentation-deadline wording; check your
booked presentation slot with the actual course schedule.
