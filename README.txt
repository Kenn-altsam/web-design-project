ALMATY - CITY SOUL. MOUNTAIN AIR.
Web design project | English 

TEAM
Member 1: Kenzhe Altynbek - student login: xaltynk00
Member 2: Alizhan Tulep - student login: xtulepa00

DIVISION OF RESPONSIBILITIES 

Member 1: discover.html (category filters, "My route"), events.html (seasonal
          filter), food.html, visit.html (itinerary picker, print styles).
Member 2: index.html, history.html, contacts.html (contacts table, map,
          weather), dark mode toggle, image selection and photo credits.
Shared:   assets/style.css (each member styles their own pages), global
          navigation, header and footer, README, presentation.

HOW TO OPEN THE WEBSITE
Open index.html in a current browser; no installation or build is required.
Keep the assets folder next to the seven HTML files.
For an HTTP preview: python3 -m http.server 8000
Then open http://localhost:8000

PAGES (7 HTML documents)
index.html     Landing page: mountain-framed introduction, photos, highlights.
discover.html  Ten places with Nature, Culture and City Life filters;
               "Save to my route" list kept in the browser.
history.html   City history timeline, Dimash Qudaibergen, Ninety One, @bydastann.
events.html    Seasonal ideas and cultural programmes.
food.html      Local dishes, cafes and stay options.
visit.html     Practical information, 3-day itinerary picker, sources and credits.
contacts.html  Addresses and opening hours table, interactive map, current
               weather for Almaty and Shymbulak, FAQ.

LAYOUT AND SEMANTICS
Semantic HTML5: header, nav, main, section, article, aside, figure, footer.
The same main menu appears at the same position on every page, in a fixed header.
Multi-column layouts are made with CSS Grid and Flexbox; no tables are used for
layout (the only table is the contacts data table).
Responsive media queries adapt columns and navigation to narrow screens.
Skip link, keyboard focus styles, aria attributes and reduced-motion support.
Print styles for the itinerary and for the saved route.
Light and dark colour themes.

JAVASCRIPT AND EXTERNAL SERVICES
assets/script.js    Mobile menu, filters, itinerary picker, theme toggle,
                    back-to-top button.
assets/features.js  Map markers built from the contacts table, "My route"
                    (localStorage), weather request.
Third-party, as allowed by the assignment (free JavaScript libraries only):
 - Leaflet (JavaScript map library, includes its own stylesheet)
 - OpenStreetMap map tiles (c) OpenStreetMap contributors
 - Open-Meteo weather API (no key required)
The map and weather need an internet connection; the rest works offline.
All HTML and CSS of the site, and the other JavaScript, are written by the team.
No template or CSS framework is used.

IMAGES AND SOURCES
Photographs are stored locally as WebP files in assets/, with alt text and
explicit dimensions. Source and licence links are listed on visit.html
(Sources & photo credits). Wikimedia Commons images keep their stated licences;
other images remain the property of their owners.
The site is an independent student guide, not an official municipal service.
It offers no bookings, payments, live prices or live event listings.
