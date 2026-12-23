/*! Portfolio template by Alessio Lavigna (https://alessiolavigna.com) — MIT */
// Your content. Edit this file, then replace the images in assets/images/
// (<id>-mockup.webp = the photo in the carousel, <id>-poster.webp = the flat artwork).
window.SITE = {
  "name": "Jake Jung",
  "introNames": [
    "Yeunsoo Jung",
    "Jake Jung"
  ],
  "projects": [
    {
      "id": 1,
      "title": "Made in America",
      "label": "Exhibition identity",
      "text": [
        "An identity for Cooper Hewitt, Smithsonian Design Museum, made for its exhibition of Christopher Payne’s industrial photography. The brief, set in Typography 1 at the School of Visual Arts, asked for a typographic poster series built from Payne’s images.",
        "Each of the final posters holds to a single process color, cyan, yellow or magenta, and a cluster of black dots moves across the series. The same system extends to street banners, museum tickets and a paper shopping bag. Student project. Photographs in the designs by Christopher Payne."
      ],
      "hero": {
        "kind": "dots",
        "r": 0.6119,
        "frames": [
          "mia-yellow-bare",
          "mia-cyan-bare",
          "mia-magenta-bare"
        ],
        "dots": [
          {
            "big": [
              [
                63.279,
                17.682
              ],
              [
                63.279,
                20.547
              ],
              [
                39.024,
                80.597
              ],
              [
                44.39,
                83.881
              ],
              [
                33.659,
                83.881
              ]
            ],
            "small": [
              [
                52.195,
                10.746
              ],
              [
                4.39,
                59.701
              ],
              [
                76.098,
                24.179
              ]
            ]
          },
          {
            "big": [
              [
                40.0,
                8.01
              ],
              [
                44.39,
                8.01
              ],
              [
                84.878,
                89.552
              ],
              [
                90.244,
                92.836
              ],
              [
                84.878,
                96.119
              ]
            ],
            "small": [
              [
                28.293,
                15.522
              ],
              [
                76.098,
                13.134
              ],
              [
                52.195,
                74.328
              ]
            ]
          },
          {
            "big": [
              [
                40.0,
                8.259
              ],
              [
                40.0,
                8.259
              ],
              [
                83.902,
                39.403
              ],
              [
                89.268,
                42.687
              ],
              [
                83.902,
                45.97
              ]
            ],
            "small": [
              [
                4.39,
                14.627
              ],
              [
                52.195,
                34.627
              ],
              [
                76.098,
                70.448
              ]
            ]
          }
        ],
        "alt": "The black dots travel between the yellow, cyan and magenta posters"
      }
    },
    {
      "id": 2,
      "title": "HONE",
      "label": "Brand identity",
      "text": [
        "HONE is a brand for verified critique, developed for Click, Touch, Move I at the School of Visual Arts. It connects artists with critique from verified artists who work in their medium. Its position is held in one line: “HONE optimises for whose feedback it is.”",
        "The palette is taken from the grey of an Adobe window. Tones replace colors, so that the brand stands out less than the artwork beside it. On the posters, figures dissolve in motion under a field of measured lines, with the mark set at the center."
      ]
    },
    {
      "id": 3,
      "title": "Futura",
      "label": "Book design",
      "text": [
        "A book of Alexander Lawson’s essay on Futura from Anatomy of a Typeface, designed for Typography 2 at the School of Visual Arts. It is set on a tall 9:16 page and bound with a stitch.",
        "The circle of the letter o is the starting point. The letters b, d, p and q grow from it, overlap across the spreads and multiply into pattern, so that the construction of the typeface becomes the illustration of the text."
      ]
    },
    {
      "id": 4,
      "title": "Santa",
      "label": "Christmas identity",
      "text": [
        "A Christmas identity drawn from Japanese game graphics of the 1990s, made as a three-week project in a graphic design course at the School of Visual Arts. It covers a logo, ornaments, wrapping paper, a card and a sweatshirt.",
        "A pixel Santa is struck into a game coin, and the five stripes on either side become its wings. The same pixel sprites run through the paper, the ornaments and the clothing, which holds the pieces together as one set."
      ]
    },
    {
      "id": 5,
      "title": "Indigo",
      "label": "Editorial",
      "text": [
        "A study of one color, researched, written and designed as a small printed book for a graphic design course at the School of Visual Arts. It follows indigo from its earliest known use in Peru to denim.",
        "Each chapter turns on a single word set vertically at full height. The photographs are printed in the blue they describe, and the book closes with a key to the color, Pantone 534 C."
      ]
    },
    {
      "id": 6,
      "title": "Museum tickets",
      "label": "Color studies",
      "text": [
        "Six tickets for the Whitney Museum of American Art, made for a graphic design course at the School of Visual Arts. Each ticket takes one painting as its subject.",
        "The paintings are reduced to flat geometry, and each ticket demonstrates one color relationship: warm, cold, monochromatic, complementary, analogous or triadic. Student project."
      ]
    },
    {
      "id": 7,
      "title": "Type studies",
      "label": "Typography",
      "text": [
        "Twenty-five compositions in Helvetica, made in Typography 1 at the School of Visual Arts and collected in one book. Every study sets the same short text for the exhibition Made in America.",
        "The rules loosen as the book goes on. It begins with weight and scale, moves to rotation and black shapes, and ends with letters cropped until they read as form."
      ]
    },
    {
      "id": 8,
      "title": "Taught to See",
      "label": "Editorial design",
      "text": [
        "A booklet on graphic design in the classroom, written and designed for History of Graphic Design at the School of Visual Arts. It follows twelve finished works by students at six schools, from the Bauhaus in 1923 to Cranbrook in 1991.",
        "Each work opens on a red page with its year turned on its side and faces the student’s piece on white. Seven of the twelve are shown beside a teacher’s work. The covers are set in lowercase Helvetica, cropped at the edge of the page."
      ]
    }
  ]
};
// Everything shown further down each project page. r = width / height.
window.WORKS = {
  1: [
    {"items": [{"src": "mia-street", "r": 1.5013, "alt": "Three banners hanging between stone columns", "cap": "Street banners"}]},
    {"items": [{"src": "mia-cyan", "r": 0.6121, "alt": "Cyan poster for Made in America", "cap": "Posters"}, {"src": "mia-magenta", "r": 0.6121, "alt": "Magenta poster for Made in America"}]},
    {"items": [{"src": "mia-tickets", "r": 1.5005, "alt": "Three museum tickets in yellow, magenta and cyan", "cap": "Museum tickets"}]},
    {"items": [{"src": "mia-banner-1", "r": 0.3561, "alt": "Cyan banner", "cap": "Banner artwork"}, {"src": "mia-banner-2", "r": 0.3559, "alt": "Yellow banner"}, {"src": "mia-banner-3", "r": 0.3557, "alt": "Magenta banner"}], "end": 1},
    {"items": [{"src": "mia-bags", "r": 1.3346, "alt": "Two paper shopping bags", "cap": "Shopping bags"}]},
    {"items": [{"src": "mia-early-1", "r": 0.6102, "alt": "Early poster concept 1", "cap": "Early concepts"}, {"src": "mia-early-2", "r": 0.6108, "alt": "Early poster concept 2"}, {"src": "mia-early-3", "r": 0.6108, "alt": "Early poster concept 3"}, {"src": "mia-early-4", "r": 0.6108, "alt": "Early poster concept 4"}, {"src": "mia-early-5", "r": 0.6108, "alt": "Early poster concept 5"}, {"src": "mia-early-6", "r": 0.6108, "alt": "Early poster concept 6"}]}
  ],
  2: [
    {"items": [{"src": "hone-poster-1", "r": 0.6471, "alt": "Poster: Who told you it was good?", "cap": "Posters"}, {"src": "hone-poster-3", "r": 0.6471, "alt": "Poster: A designer, for your design."}]},
    {"items": [{"kind": "scroll", "src": "hone-email-1", "r": 0.56, "ir": 0.3432, "alt": "Email: Who told you it was good?", "cap": "Email campaign"}, {"kind": "scroll", "src": "hone-email-2", "r": 0.56, "ir": 0.3874, "alt": "Email: Four steps, one honest answer"}, {"kind": "scroll", "src": "hone-email-3", "r": 0.56, "ir": 0.3165, "alt": "Email: The first month is on us"}], "end": 1},
    {"items": [{"src": "hone-card", "r": 1.6667, "alt": "Business card with the HONE lockup", "cap": "Business card", "mat": 1}]},
    {"items": [{"kind": "proto", "r": 1.4, "alt": "Clickable phone prototype: request a crit in six screens", "cap": "App prototype: tap the buttons to request a crit"}]},
    {"items": [{"src": "hone-app-1", "r": 0.4621, "alt": "App screen: home", "cap": "All six screens"}, {"src": "hone-app-2", "r": 0.4621, "alt": "App screen: upload your work"}, {"src": "hone-app-3", "r": 0.4621, "alt": "App screen: choose the medium"}, {"src": "hone-app-4", "r": 0.4621, "alt": "App screen: pick a reviewer"}, {"src": "hone-app-5", "r": 0.4621, "alt": "App screen: ask one question"}, {"src": "hone-app-6", "r": 0.4621, "alt": "App screen: request sent"}]}
  ],
  3: [
    {"items": [{"kind": "letters", "r": 1.1245, "alt": "A ring and a stem turning into the letters b, d, q and p", "cap": "One ring and one stem make b, d, q and p"}]},
    {"items": [{"kind": "turn", "r": 1.1245, "ms": 1500, "frames": ["futura-01", "futura-02", "futura-03", "futura-04", "futura-05", "futura-06", "futura-07", "futura-08", "futura-09", "futura-10", "futura-11", "futura-12", "futura-13", "futura-14", "futura-15", "futura-16", "futura-17"], "alt": "The Futura book, turned page by page", "cap": "Page through"}]},
    {"items": [{"src": "futura-mock-1", "r": 0.9085, "alt": "Front and back covers", "cap": "Covers"}, {"src": "futura-mock-2", "r": 0.9085, "alt": "Spread with overlapping b and d", "cap": "Inside the book"}]},
    {"items": [{"src": "futura-mock-3", "r": 1.4996, "alt": "Spread with a large letter c"}]},
    {"items": [{"src": "futura-01", "r": 1.1243, "alt": "Futura spread 1", "cap": "Every spread"}, {"src": "futura-02", "r": 1.1243, "alt": "Futura spread 2"}]},
    {"items": [{"src": "futura-04", "r": 1.1243, "alt": "Futura spread 4"}]},
    {"items": [{"src": "futura-03", "r": 1.1243, "alt": "Futura spread 3"}, {"src": "futura-05", "r": 1.1243, "alt": "Futura spread 5"}]},
    {"items": [{"src": "futura-06", "r": 1.1243, "alt": "Futura spread 6"}, {"src": "futura-07", "r": 1.1243, "alt": "Futura spread 7"}]},
    {"items": [{"src": "futura-09", "r": 1.1243, "alt": "Futura spread 9"}]},
    {"items": [{"src": "futura-08", "r": 1.1243, "alt": "Futura spread 8"}, {"src": "futura-10", "r": 1.1243, "alt": "Futura spread 10"}]},
    {"items": [{"src": "futura-11", "r": 1.1243, "alt": "Futura spread 11"}, {"src": "futura-12", "r": 1.1243, "alt": "Futura spread 12"}]},
    {"items": [{"src": "futura-13", "r": 1.1243, "alt": "Futura spread 13"}, {"src": "futura-14", "r": 1.1243, "alt": "Futura spread 14"}]},
    {"items": [{"src": "futura-15", "r": 1.1243, "alt": "Futura spread 15"}, {"src": "futura-16", "r": 1.1243, "alt": "Futura spread 16"}]},
    {"items": [{"src": "futura-17", "r": 1.1243, "alt": "Futura spread 17"}]},
    {"items": [{"src": "futura-back", "r": 0.5621, "alt": "Futura back cover", "cap": "Back cover"}], "end": 1}
  ],
  4: [
    {"items": [{"src": "santa-stairs", "r": 0.8289, "alt": "Sweatshirt seen from the back: emblem, Merry Christmas, Press Start", "cap": "Sweatshirt, back"}, {"src": "santa-hoodie", "r": 0.8289, "alt": "Hoodie with a small logo on the chest and katakana on the sleeve", "cap": "Hoodie, front"}]},
    {"items": [{"kind": "video", "src": "santa-loading", "r": 1.7778, "alt": "A pixel Santa coin spinning above a loading bar", "cap": "Loading screen"}]},
    {"items": [{"src": "santa-orn-1", "r": 0.8, "alt": "Television ornament", "cap": "Ornaments"}, {"src": "santa-orn-2", "r": 0.8, "alt": "Game cartridge ornament"}, {"src": "santa-orn-3", "r": 0.8, "alt": "1UP coin ornament"}, {"src": "santa-orn-4", "r": 0.8, "alt": "Star ornament"}]},
    {"items": [{"src": "santa-wrap-2", "r": 1.3333, "alt": "Striped wrapping paper, close view", "cap": "Wrapping paper"}]},
    {"items": [{"src": "santa-wrap-1", "r": 1.3333, "alt": "Wrapping paper with pixel sprites"}, {"src": "santa-wrap-3", "r": 1.3333, "alt": "Striped wrapping paper on a roll"}, {"src": "santa-wrap-4", "r": 1.3333, "alt": "Sprite wrapping paper on a roll"}]},
    {"items": [{"src": "santa-wrap-5", "r": 1.3333, "alt": "Striped wrapping paper, unrolled"}]},
    {"items": [{"src": "santa-card-1", "r": 1.5, "alt": "Merry Christmas postcard", "cap": "Postcards"}, {"src": "santa-card-2", "r": 1.5, "alt": "Thank you for playing postcard"}]}
  ],
  5: [
    {"items": [{"kind": "video", "src": "indigo-flip", "r": 1.7778, "alt": "The pages of Indigo turning from cover to cover", "cap": "Page through"}]},
    {"items": [{"src": "indigo-01", "r": 1.25, "alt": "Indigo spread 1", "cap": "Every spread"}, {"src": "indigo-02", "r": 1.25, "alt": "Indigo spread 2"}]},
    {"items": [{"src": "indigo-03", "r": 1.25, "alt": "Indigo spread 3"}, {"src": "indigo-04", "r": 1.25, "alt": "Indigo spread 4"}]},
    {"items": [{"src": "indigo-05", "r": 1.25, "alt": "Indigo spread 5"}]},
    {"items": [{"src": "indigo-06", "r": 1.25, "alt": "Indigo spread 6"}, {"src": "indigo-07", "r": 1.25, "alt": "Indigo spread 7"}]},
    {"items": [{"src": "indigo-08", "r": 1.25, "alt": "Indigo spread 8"}, {"src": "indigo-09", "r": 1.25, "alt": "Indigo spread 9"}]}
  ],
  6: [
    {"items": [{"kind": "kinetic", "r": 1.7778, "alt": "Tickets and colored text blocks slide between six compositions, one for each painting", "cap": "Tickets in motion"}]},
    {"items": [{"src": "ticket-comp-1", "r": 1.5, "alt": "Five tickets scattered on black", "cap": "The set"}]},
    {"items": [{"src": "ticket-comp-2", "r": 0.8, "alt": "Two tickets on red"}, {"src": "ticket-comp-3", "r": 0.8, "alt": "The front and back of two tickets on blue"}]},
    {"items": [{"src": "ticket-front-1", "r": 0.3333, "alt": "Ticket 1, front", "cap": "Fronts and backs"}, {"src": "ticket-back-1", "r": 0.3333, "alt": "Ticket 1, back"}, {"src": "ticket-front-2", "r": 0.3333, "alt": "Ticket 2, front"}, {"src": "ticket-back-2", "r": 0.3333, "alt": "Ticket 2, back"}]},
    {"items": [{"src": "ticket-front-3", "r": 0.3333, "alt": "Ticket 3, front"}, {"src": "ticket-back-3", "r": 0.3333, "alt": "Ticket 3, back"}, {"src": "ticket-front-4", "r": 0.3333, "alt": "Ticket 4, front"}, {"src": "ticket-back-4", "r": 0.3333, "alt": "Ticket 4, back"}]},
    {"items": [{"src": "ticket-front-5", "r": 0.3333, "alt": "Ticket 5, front"}, {"src": "ticket-back-5", "r": 0.3333, "alt": "Ticket 5, back"}, {"src": "ticket-front-6", "r": 0.3333, "alt": "Ticket 6, front"}, {"src": "ticket-back-6", "r": 0.3333, "alt": "Ticket 6, back"}]}
  ],
  7: [
    {"items": [{"kind": "flip", "r": 1, "ms": 420, "frames": ["type-01", "type-02", "type-03", "type-04", "type-05", "type-06", "type-07", "type-08", "type-09", "type-10", "type-11", "type-12", "type-13", "type-14", "type-15", "type-16", "type-17", "type-18", "type-19", "type-20", "type-21", "type-22", "type-23", "type-24", "type-25"], "alt": "All twenty-five studies in sequence", "cap": "Twenty-five studies in sequence"}]},
    {"items": [{"src": "type-mock-1", "r": 0.7501, "alt": "Cover of the type studies book", "cap": "Cover"}, {"src": "type-mock-2", "r": 1.0622, "alt": "A spread of the type studies book", "cap": "Inside the book"}]},
    {"items": [{"src": "type-01", "r": 0.9993, "alt": "Type study 1", "cap": "Every study"}, {"src": "type-02", "r": 1.0, "alt": "Type study 2"}, {"src": "type-03", "r": 1.0, "alt": "Type study 3"}, {"src": "type-04", "r": 1.0, "alt": "Type study 4"}]},
    {"items": [{"src": "type-05", "r": 1.0, "alt": "Type study 5"}, {"src": "type-06", "r": 0.9993, "alt": "Type study 6"}, {"src": "type-07", "r": 1.0, "alt": "Type study 7"}, {"src": "type-08", "r": 1.0, "alt": "Type study 8"}]},
    {"items": [{"src": "type-09", "r": 0.9993, "alt": "Type study 9"}, {"src": "type-10", "r": 0.9993, "alt": "Type study 10"}, {"src": "type-11", "r": 1.0, "alt": "Type study 11"}, {"src": "type-12", "r": 1.0, "alt": "Type study 12"}]},
    {"items": [{"src": "type-13", "r": 1.0, "alt": "Type study 13"}, {"src": "type-14", "r": 1.0, "alt": "Type study 14"}, {"src": "type-15", "r": 1.0, "alt": "Type study 15"}]},
    {"items": [{"src": "type-16", "r": 0.9993, "alt": "Type study 16"}, {"src": "type-17", "r": 1.0, "alt": "Type study 17"}, {"src": "type-18", "r": 1.0, "alt": "Type study 18"}]},
    {"items": [{"src": "type-19", "r": 0.9993, "alt": "Type study 19"}, {"src": "type-20", "r": 0.9993, "alt": "Type study 20"}]},
    {"items": [{"src": "type-21", "r": 0.9993, "alt": "Type study 21"}, {"src": "type-22", "r": 1.0, "alt": "Type study 22"}]},
    {"items": [{"src": "type-24", "r": 0.9993, "alt": "Type study 24"}, {"src": "type-25", "r": 0.9993, "alt": "Type study 25"}]}
  ],
  8: [
    {"items": [{"src": "taught-cover", "r": 0.6998, "alt": "Front cover", "cap": "Covers"}, {"src": "taught-back", "r": 0.6998, "alt": "Back cover"}]},
    {"items": [{"src": "taught-01", "r": 1.4001, "alt": "Taught to See spread 1", "cap": "Every spread"}]},
    {"items": [{"src": "taught-02", "r": 1.4001, "alt": "Taught to See spread 2"}, {"src": "taught-03", "r": 1.4001, "alt": "Taught to See spread 3"}]},
    {"items": [{"src": "taught-04", "r": 1.4001, "alt": "Taught to See spread 4"}]},
    {"items": [{"src": "taught-05", "r": 1.4001, "alt": "Taught to See spread 5"}, {"src": "taught-06", "r": 1.4001, "alt": "Taught to See spread 6"}]},
    {"items": [{"src": "taught-07", "r": 1.4001, "alt": "Taught to See spread 7"}, {"src": "taught-08", "r": 1.4001, "alt": "Taught to See spread 8"}]},
    {"items": [{"src": "taught-09", "r": 1.4001, "alt": "Taught to See spread 9"}]},
    {"items": [{"src": "taught-10", "r": 1.4001, "alt": "Taught to See spread 10"}, {"src": "taught-11", "r": 1.4001, "alt": "Taught to See spread 11"}]},
    {"items": [{"src": "taught-12", "r": 1.4001, "alt": "Taught to See spread 12"}, {"src": "taught-13", "r": 1.4001, "alt": "Taught to See spread 13"}]},
    {"items": [{"src": "taught-14", "r": 1.4001, "alt": "Taught to See spread 14"}, {"src": "taught-15", "r": 1.4001, "alt": "Taught to See spread 15"}]},
    {"items": [{"kind": "video", "src": "taught-motion", "r": 1.7778, "alt": "The printed booklet turns from the front cover to the back cover", "cap": "The booklet in motion"}]}
  ]
};
