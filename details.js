/* =========================================================================
   SHEESH MAHAL INVITATION - YOUR DETAILS
   -------------------------------------------------------------------------
   1. Start the page with start.bat (it opens http://127.0.0.1:8787).
   2. Edit the values below, then SAVE this file and REFRESH the browser.

   Text is written in pairs:  "en" = English,  "hi" = Hindi.
   Change both if you want the language toggle to show your words.

   QUICK GUIDE
   - Couple:        data.her  and  data.him   (name, full, vibe, loves)
   - Wedding date:  data.wedding  e.g. "2027-02-27T19:00:00+05:30"
   - City/venue:    data.city, data.venue.name, data.venue.address, data.venue.map
   - Events:        data.events  (mehendi, haldi, sangeet, wedding, reception...)
   - Story:         data.story, data.timeline
   - Photos:        data.photos  (src is /photos/photo-1.webp ...; replace the
                    image files inside the photos/ folder with your own, same names)
   - Song link:     data.song.url / title / artist
   - Background music: set data.music to "music/our-song.mp3" and put the mp3 in
                    assets/invite/music/  (or leave null for the theme's own track)
   - RSVP:          data.rsvp (true/false), data.rsvpBy (last date)
   - Logo:          data.logoSrc / data.logoDark. Set to null to hide, or point to
                    your own image (e.g. "photos/logo.png").
   - Parents/family words: data.parents, data.family

   Colours and fonts live in assets/invite/themes/sheesh-mahal/theme.json.
   ========================================================================= */
window.SAATH = {
  "root": "assets/invite/",
  "data": {
    "theme": "sheesh-mahal",
    "lang": "hi",
    "community": "north-hindu",
    "her": {
      "en": "Priyanka",
      "hi": "प्रियंका",
      "full": {
        "en": "Priyanka Rajput",
        "hi": "प्रियंका राजपूत"
      },
      "vibe": {
        "en": "Pretty mischief",
        "hi": "नटखट"
      },
      "loves": [
        "cutting-chai",
        "books",
        "momos",
        "plane",
        "paint-palette",
        "sunflower",
        "shopping-bags",
        "cat"
      ]
    },
    "him": {
      "en": "Manish",
      "hi": "मनीष",
      "full": {
        "en": "Manish Rajput",
        "hi": "मनीष राजपूत"
      },
      "vibe": {
        "en": "Calm and clever",
        "hi": "शांत और समझदार"
      },
      "loves": [
        "cricket-bat-ball",
        "headphones",
        "laptop-code",
        "biryani-handi",
        "football",
        "camera",
        "coffee-mug",
        "mountains"
      ]
    },
    "parents": {
      "her": {
        "en": "Smt. Usha Devi & Shri Avadhesh Kumar",
        "hi": "श्रीमती उषा देवी एवं श्री अवधेश कुमार"
      },
      "him": {
        "en": "Smt. Roop Rani & Shri Radha Krishan",
        "hi": "श्रीमती रूप रानी एवं श्री राधा कृष्ण"
      }
    },
    "wedding": "2027-02-27T19:00:00+05:30",
    "city": {
      "en": "Etawah",
      "hi": "इटावा"
    },
    "journey": {
      "from": {
        "en": "Pipri Patarhar, Jhinjhak, Kanpur",
        "hi": "पिपरी पतरहार, झींझक, कानपुर"
      }
    },
    "venue": {
      "name": {
        "en": "Nya Nagla, Samhon, Bharthana",
        "hi": "नया नागला, साम्हों, भरथाना"
      },
      "address": {
        "en": "Pipri Patarhar, Jhinjhak, Kanpur",
        "hi": "पिपरी पतरहार, झींझक, कानपुर"
      },
      "map": "https://maps.app.goo.gl/eAbGofWjMi5Q3pwd9"
    },
    "travel": [
      {
        "en": "Jhinjhak Railway Station is approximately 40 minutes away. Our team will be there on the 26th to warmly welcome you, no matter which train you arrive on.",
        "hi": "झींझक रेलवे स्टेशन यहाँ से लगभग 40 मिनट की दूरी पर है। 26 तारीख़ को आप चाहे किसी भी ट्रेन से आएँ, आपके स्वागत के लिए हमारी गाड़ी स्टेशन पर मौजूद रहेगी।"
      },
      // {
      //   "en": "Jhinjhak railway station is 7 Kilometer away.",
      //   "hi": "झींझक रेलवे स्टेशन 7 किलोमीटर दूर है।"
      // }
    ],
    "stay": [
      {
        "name": {
          "en": "Pipri Patarhar, Jhinjhak, Kanpur",
          "hi": "पिपरी पतरहार, झींझक, कानपुर"
        },
        "note": {
          "en": "The wedding procession will begin from this location on the 27th at 5:00 PM. We would love to have you join us for this joyous celebration!",
          "hi": "बारात 27 तारीख़ को शाम 5:00 बजे इसी स्थान से रवाना होगी। इस खुशी के अवसर पर आपकी उपस्थिति हमारे लिए बेहद खास होगी।"
        }
      }
    ],
    "events": [
      {
        "id": "mehendi",
        "name": {
          "en": "Mehendi Ceremony",
          "hi": "मेहंदी समारोह"
        },
        "start": "2027-02-24T17:00:00+05:30",
        "end": "2027-02-24T21:00:00+05:30",
        "place": {
          "en": "The garden terrace",
          "hi": "बाग़ की छत"
        },
        "dress": {
          "en": "Shades of green, blush pink and floral outfits",
          "hi": "हरे, हल्के गुलाबी और फूलों वाले परिधान"
        },
        "palette": [
        "#4F7A3A",
        "#E9A3A8",
        "#F4E3C3",
        "#E2BC72"
        ]
      },
      {
        "id": "sangeet",
        "name": {
          "en": "Tilak & Sangeet Night",
          "hi": "तिलक एवं संगीत संध्या"
        },
        "start": "2027-02-25T19:30:00+05:30",
        "end": "2027-02-25T23:30:00+05:30",
        "place": {
          "en": "The darbar hall",
          "hi": "दरबार हॉल"
        },
        "dress": {
          "en": "Royal jewel tones, elegant ethnic wear and sparkle",
          "hi": "शाही गहरे रंग, पारंपरिक परिधान और चमकदार अंदाज़"
        },
        "palette": [
        "#39265F",
        "#861D40",
        "#C9A24A",
        "#E2BC72"
        ]
      },
      {
        "id": "haldi",
        "name": {
          "en": "Haldi Ceremony",
          "hi": "हल्दी समारोह"
        },
        "start": "2027-02-26T19:30:00+05:30",
        "end": "2027-02-26T23:30:00+05:30",
        "place": {
          "en": "The darbar hall",
          "hi": "दरबार हॉल"
        },
        "dress": {
          "en": "Yellow, mustard and sunshine-inspired traditional outfits",
          "hi": "पीले, सरसों और सुनहरे रंग के पारंपरिक परिधान"
        },
        "palette": [
        "#F4C430",
        "#E89B24",
        "#FFF0C2",
        "#E2BC72"
        ]
      },
      {
      "id": "baraat",
      "name": {
        "en": "The Grand Baraat",
        "hi": "शाही बारात"
      },
      "start": "2027-02-27T17:00:00+05:30",
      "end": null,
      "place": {
        "en": "Pipri Patarhar, Jhinjhak, Kanpur",
        "hi": "पिपरी पतरहार, झींझक, कानपुर"
      },
      "dress": {
        "en": "Traditional Indian festive attire in royal colours",
        "hi": "शाही रंगों में पारंपरिक भारतीय उत्सवी परिधान"
      },
      "palette": [
        "#801D35",
        "#E2BC72",
        "#F6ECD6"
      ]
    },
      
      {
      "id": "wedding",
      "name": {
        "en": "Wedding Ceremony",
        "hi": "शुभ विवाह"
      },
      "start": "2027-02-27T19:00:00+05:30",
      "end": "2027-02-27T23:59:00+05:30",
      "place": {
        "en": "By the lake, with dinner following the pheras",
        "hi": "झील के किनारे, सात फेरों के बाद रात्रिभोज"
      },
      "dress": {
        "en": "Traditional Indian attire in any colour you love",
        "hi": "अपनी पसंद के किसी भी रंग में पारंपरिक भारतीय परिधान"
      },
      "palette": [
        "#801D35",
        "#E2BC72",
        "#F6ECD6"
      ]
    }
    ],
    "story": {
      "en": "Every beautiful journey begins with a special moment. On 25th October 2026, our families came together, making our bond even more special. Now, on 18th December 2026, we're ready to celebrate our engagement and take the next step towards forever. Two hearts, two families, and one beautiful journey ahead!",
      "hi": "हर खूबसूरत सफ़र की शुरुआत एक खास पल से होती है। 25 अक्टूबर 2026 को हमारे परिवार एक-दूसरे से मिले और हमारे रिश्ते को एक नई खूबसूरत पहचान मिली। अब 18 दिसंबर 2026 को सगाई के साथ हम हमेशा के साथ की ओर एक नया कदम बढ़ाने जा रहे हैं। दो दिल, दो परिवार और एक खूबसूरत सफ़र!"
    },
    "timeline": [
      {
        "when": {
          "en": "25 October 2026",
          "hi": "25 अक्टूबर 2026"
        },
        "what": {
          "en": "Two families came together, making our bond even more special",
          "hi": "दो परिवारों का मिलन, हमारे रिश्ते की एक खूबसूरत शुरुआत"
        }
      },
      {
        "when": {
          "en": "18 December 2026",
          "hi": "18 दिसंबर 2026"
        },
        "what": {
          "en": "A ring, a promise, and a lifetime of togetherness begins",
          "hi": "एक अंगूठी, एक वादा और जीवनभर साथ निभाने की शुरुआत"
        }
      }
    ],
    "photos": [
      {
        "src": "photos/1.jpeg",
        "caption": {
          "en": "Our first portrait together",
          "hi": "हमारी पहली साथ वाली तस्वीर"
        }
      },
      {
        "src": "photos/2.jpeg",
        "caption": {
          "en": "In the garden at home",
          "hi": "घर के बाग़ में"
        }
      },
      {
        "src": "photos/3.jpeg",
        "caption": {
          "en": "The look he gives her",
          "hi": "वो नज़र"
        }
      },
      {
        "src": "photos/4.jpeg",
        "caption": {
          "en": "Under the bougainvillea",
          "hi": "बोगनवेलिया के नीचे"
        }
      },
      {
        "src": "photos/5.jpeg",
        "caption": {
          "en": "For Dadi's album",
          "hi": "दादी के एल्बम के लिए"
        }
      },
      {
        "src": "photos/6.jpeg",
        "caption": {
          "en": "By the fountain",
          "hi": "फ़व्वारे के पास"
        }
      }
    ],
    "family": {
      "blessings": [
        {
          "en": "shri Nathuram, Maheshchandra, Maharam, Arvind, Dayakishan, Manoj, Malkhan, Sourav, Gaurav, and Deepak",
          "hi": "श्री नाथूराम, महेशचंद्र, महाराम, अरविंद, दयाकिशन, मनोज, मलखान, सौरव, गौरव एवं दीपक"
        }
      ],
      "darshanabhilashi": [
        {
          "en": "Anuj, Amit, Ajit, Litil, Arun, Sanjeev, Shivam",
          "hi": "अनुज, अमित, अजीत, लिटिल, अरुण, संजीव,  शिवम"
        },
        {
          "en": "...and the entire Rajput family",
          "hi": "एवं समस्त राजपुत परिवार"
        }
      ],
      "swagatotsuk": [
        {
          "en": "Kaushal Rajput, and Anmol Rajput",
          "hi": "कौशल राजपुत, एवं अनमोल राजपुत"
        }
      ],
      "kids": [
        {
          "en": "Manav, Gauransh, Ayansh & Vaishnavi",
          "hi": "मानव, गौरांश, अयांश एवं वैष्णवी"
        }
      ]
    },
    "families": [],
    "rsvp": true,
    "rsvpBy": "2027-02-20",
    "rsvpPhone": "+919599640737",
    "contacts": [],
    "upi": "",
    "words": {
      "songT": {
        "en": "Bal Manuhar Song",
        "hi": "बाल मनुहार गीत"
      }
    },
    "song": {
      "url": "https://music.youtube.com/watch?v=4kMB-t4FQF0",
      "title": {
        "en": "Chanda Mama Se Pyara Mera Mama",
        "hi": "चाँद मामा से प्यारा मेरा मामा"
      },
      "artist": "Mohd Zeeshan"
    },
    "songs": [
      {
        "url": "https://music.youtube.com/watch?v=4kMB-t4FQF0",
        "title": {
          "en": "Chanda Mama Se Bhi Pyare Hai Ye Hamare Mama",
          "hi": "चंदा मामा से भी प्यारे हैं ये हमारे मामा"
        },
        "artist": "Mohd Zeeshan",
        "cover": "assets/invite/couple/bal-manuhaar-song.jpg"
      },
      {
        "url": "https://youtu.be/zhgKkpr3K_s?si=FFSX3X351gIq7M2d",
        "title": {
          "en": "Mere Mama Jordar",
          "hi": "मेरे मामा ज़ोरदार"
        },
        "artist": "Mehar",
        "cover": "https://i.ytimg.com/vi/zhgKkpr3K_s/hqdefault.jpg"
      },
      {
        "url": "https://youtu.be/mz5iHpPKmqQ?si=SnlvngnKkT-yP786",
        "title": {
          "en": "Makeup Wala Mukhda",
          "hi": "मेकअप वाला मुखड़ा"
        },
        "artist": "Dev Pagli",
        "cover": "https://i.ytimg.com/vi/mz5iHpPKmqQ/hqdefault.jpg"
      },
      {
        "url": "",
        "title": {
          "en": "",
          "hi": ""
        },
        "artist": "",
        "cover": ""
      },
      {
        "url": "",
        "title": {
          "en": "",
          "hi": ""
        },
        "artist": "",
        "cover": ""
      },
      {
        "url": "",
        "title": {
          "en": "",
          "hi": ""
        },
        "artist": "",
        "cover": ""
      }
    ],
    "voice": null,
    "signoff": {
      "en": "With love, Rajput families",
      "hi": "सप्रेम, राजपूत परिवार"
    },
    "logo": {
      "family": "seal"
    },
    "logoSrc": "assets/invite/couple/logo.png",
    "logoDark": "assets/invite/couple/logo-dark.png"
  },
  "draft": false,
  "family": null,
  "slug": null,
  "api": null,
  "familyKey": null
};
