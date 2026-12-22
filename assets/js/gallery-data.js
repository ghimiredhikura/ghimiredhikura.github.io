// Dates and places come from the original albums, conference records and CV.
// Each album shares the same photos between the English and Nepali pages.
const galleryAlbums = [
  {
    category: "personal",
    title: { en: "Family moments", ne: "परिवारसँगका रमाइला पल" },
    date: { en: "2026", ne: "२०२६" },
    place: { en: "Outings and celebrations", ne: "घुमफिर र चाडपर्व" },
    photos: [
      { file: "family-flowers.webp", en: "Enjoying a day out together among autumn flowers, October 2026.", ne: "अक्टोबर २०२६ मा फूलबारीमा परिवारसँग रमाउँदै।", position: "50% 45%" },
      { file: "family-outing.webp", en: "A family outing to the zoo.", ne: "परिवारसँग चिडियाखाना घुम्दा।", position: "50% 65%" },
      { file: "family-festival.webp", en: "Celebrating Tihar with the family, November 2026.", ne: "नोभेम्बर २०२६ मा परिवारसँग तिहार मनाउँदै।", position: "50% 62%" },
    ],
  },
  {
    category: "personal",
    title: { en: "Celebrating Dashain", ne: "दसैँको रमाइलो" },
    date: { en: "2025", ne: "२०२५" },
    place: { en: "Korea", ne: "कोरिया" },
    photos: [
      { file: "dashain-2025-portrait.webp", en: "A festive portrait on Dashain.", ne: "दसैँको दिन खिचिएको फोटो।", position: "50% 60%", tone: "vivid" },
      { file: "dashain-2025-tika.webp", en: "Celebrating Dashain with tika and traditional dress.", ne: "टीका र परम्परागत पहिरनमा दसैँ मनाउँदै।", position: "50% 35%" },
      { file: "dashain-2025-family-tradition.webp", en: "A special family moment during the Dashain tika ceremony.", ne: "दसैँको टीका लगाउँदा परिवारसँगको विशेष पल।" },
    ],
  },
  {
    category: "personal",
    title: { en: "A random day in Seoul", ne: "सोलमा बिताएको एक दिन" },
    date: { en: "24 October 2023", ne: "२४ अक्टोबर २०२३" },
    place: { en: "Gwanghwamun, Seoul, Korea", ne: "ग्वाङ्ह्वामुन, सोल, कोरिया" },
    photos: [
      { file: "seoul-2023-square.webp", en: "A walk through Gwanghwamun Square in Seoul.", ne: "सोलको ग्वाङ्ह्वामुन चोकमा घुमफिर।" },
      { file: "seoul-2023-gate.webp", en: "Gwanghwamun Gate at the northern end of the square.", ne: "चोकको उत्तरी छेउमा रहेको ग्वाङ्ह्वामुन दरबारको प्रवेशद्वार।" },
    ],
  },
  {
    category: "travel",
    title: { en: "Summer by the Korean coast", ne: "कोरियाको समुद्री किनारमा" },
    date: { en: "August 2023", ne: "अगस्ट २०२३" },
    place: { en: "Korea", ne: "कोरिया" },
    photos: [
      { file: "korea-coast-2023-beach.webp", en: "A sunny summer day at the beach.", ne: "गर्मीको घाम लागेको दिन समुद्री किनारमा।" },
      { file: "korea-coast-2023-sunset.webp", en: "Watching the sunset over the sea.", ne: "समुद्रमा सूर्यास्त हेर्दै।", position: "50% 60%" },
    ],
  },
  {
    category: "nepal",
    title: { en: "A day in Sundarijal", ne: "सुन्दरीजलको एक दिन" },
    date: { en: "5 November 2021", ne: "५ नोभेम्बर २०२१" },
    place: { en: "Kathmandu, Nepal", ne: "काठमाडौं, नेपाल" },
    photos: [
      { file: "sundarijal-2021-trail.webp", en: "Walking the forest trail in Sundarijal.", ne: "सुन्दरीजलको जङ्गलको बाटोमा हिँड्दै।" },
      { file: "sundarijal-2021-reservoir.webp", en: "A quiet moment by the reservoir.", ne: "जलाशयको छेउमा बिताएको समय।" },
      { file: "sundarijal-2021-stream.webp", en: "A stream flowing through the forest.", ne: "जङ्गलबीच बगिरहेको खोला।" },
    ],
  },
  {
    category: "nepal",
    title: { en: "Back home in Arghakhanchi", ne: "आफ्नो गाउँ अर्घाखाँचीमा" },
    date: { en: "2020", ne: "२०२०" },
    place: { en: "Dhikura, Arghakhanchi, Nepal", ne: "ढिकुरा, अर्घाखाँची, नेपाल" },
    photos: [
      { file: "arghakhanchi-2020-fields-enhanced.webp", en: "Green fields and hills in Arghakhanchi, June 2020 (AI-enhanced photo).", ne: "जुन २०२० मा अर्घाखाँचीका हरिया बारी र पहाडबीच (एआईबाट सुधारिएको फोटो)।", position: "57% 65%" },
      { file: "arghakhanchi-2020-hills.webp", en: "A view of the hills and valley, November 2020.", ne: "नोभेम्बर २०२० मा पहाड र उपत्यकाको दृश्य।" },
    ],
  },
  {
    category: "travel",
    title: { en: "Goyang Flower Festival", ne: "गोयाङ फूल महोत्सव" },
    date: { en: "2018", ne: "२०१८" },
    place: { en: "Goyang, Korea", ne: "गोयाङ, कोरिया" },
    photos: [
      { file: "go-yang-2018-tulips.webp", en: "Among the colourful tulips at the Goyang Flower Festival.", ne: "गोयाङ फूल महोत्सवमा रङ्गीचङ्गी ट्युलिप फूलहरूबीच।", position: "50% 65%" },
      { file: "go-yang-2018-exhibition.webp", en: "Outdoor floral displays at the festival.", ne: "महोत्सवमा खुला ठाउँमा सजाइएका फूलहरू।", tone: "muted" },
    ],
  },
  {
    category: "conferences",
    title: { en: "ACIVS 2017 — Belgium & Germany", ne: "एसीआईभीएस २०१७ — बेल्जियम र जर्मनी भ्रमण" },
    date: { en: "September 2017", ne: "सेप्टेम्बर २०१७" },
    place: { en: "Antwerp, Brussels & Frankfurt", ne: "एन्टवर्प, ब्रसेल्स र फ्राङ्कफर्ट" },
    photos: [
      { file: "acivs-2017-talk.webp", en: "Research presentation on facial expression recognition at ACIVS in Antwerp.", ne: "एन्टवर्पमा एसीआईभीएस सम्मेलनमा अनुहारको भाव पहिचानसम्बन्धी अनुसन्धान प्रस्तुत गर्दै।", tone: "dark" },
      { file: "acivs-2017-antwerp-venue.webp", en: "At the conference venue, University of Antwerp, 18 September 2017.", ne: "१८ सेप्टेम्बर २०१७ मा एन्टवर्प विश्वविद्यालयको सम्मेलनस्थलमा।", position: "70% 40%" },
      { file: "acivs-2017-brussels.webp", en: "At the Grand Place in Brussels during the conference trip.", ne: "सम्मेलनको यात्राका क्रममा ब्रसेल्सको ग्रान्ड प्लेसमा।", position: "50% 70%" },
      { file: "acivs-2017-brussels-station.webp", en: "Outside Brussels Central railway station, 18 September 2017.", ne: "१८ सेप्टेम्बर २०१७ मा ब्रसेल्सको केन्द्रीय रेल स्टेसनअगाडि।" },
      { file: "acivs-2017-brussels-monument.webp", en: "Exploring historic landmarks in Brussels, 19 September 2017.", ne: "१९ सेप्टेम्बर २०१७ मा ब्रसेल्सका ऐतिहासिक स्थल घुम्दा।" },
      { file: "acivs-2017-frankfurt-messe.webp", en: "Visiting the IAA motor show at Messe Frankfurt, 21 September 2017.", ne: "२१ सेप्टेम्बर २०१७ मा फ्राङ्कफर्टको आईएए मोटर प्रदर्शनीमा।", position: "45% 55%" },
      { file: "acivs-2017-frankfurt-driving-demo.webp", en: "Mercedes-Benz Intelligent Drive simulator and driver-assistance technologies at IAA.", ne: "आईएए प्रदर्शनीमा मर्सिडिज-बेन्जको सवारी चलाउने अभ्यास प्रणाली र चालकलाई सघाउने प्रविधि।" },
      { file: "acivs-2017-frankfurt-discussion.webp", en: "A discussion at the automotive technology exhibition in Frankfurt.", ne: "फ्राङ्कफर्टको सवारी प्रविधि प्रदर्शनीमा छलफल गर्दै।" },
      { file: "acivs-2017-train.webp", en: "Travelling by train during the trip, 21 September 2017.", ne: "२१ सेप्टेम्बर २०१७ मा रेल यात्राका क्रममा।" },
      { file: "acivs-2017-group.webp", en: "A group photo during the trip to Germany, 22 September 2017.", ne: "२२ सेप्टेम्बर २०१७ मा जर्मनी भ्रमणका क्रममा सामूहिक फोटो।" },
    ],
  },
  {
    category: "work",
    title: { en: "Office outing in Jeonju", ne: "सहकर्मीहरूसँग जिओन्जु घुम्दा" },
    date: { en: "28–30 October 2016", ne: "२८–३० अक्टोबर २०१६" },
    place: { en: "Jeonju, Korea", ne: "जिओन्जु, कोरिया" },
    photos: [
      { file: "jeonju-2016-colleagues.webp", en: "An autumn outing with colleagues in Jeonju.", ne: "जिओन्जुमा शरद ऋतुमा सहकर्मीहरूसँग घुमफिर।", position: "38% 45%", tone: "muted" },
      { file: "jeonju-2016-lanterns.webp", en: "Colourful lanterns at a temple during the outing.", ne: "घुमफिरका क्रममा मन्दिरमा सजाइएका रङ्गीचङ्गी बत्तीहरू।" },
    ],
  },
  {
    category: "conferences",
    title: { en: "IWPR 2016 conference", ne: "आईडब्लूपीआर २०१६ सम्मेलन" },
    date: { en: "12 May 2016", ne: "१२ मे २०१६" },
    place: { en: "Tokyo, Japan", ne: "टोकियो, जापान" },
    photos: [
      { file: "iwpr-2016-talk.webp", en: "Presenting computer vision research at the International Workshop on Pattern Recognition.", ne: "प्याटर्न पहिचानसम्बन्धी अन्तर्राष्ट्रिय कार्यशालामा कम्प्युटर दृष्टिको अनुसन्धान प्रस्तुत गर्दै।", tone: "muted" },
    ],
  },
  {
    category: "work",
    title: { en: "Ph.D. graduation", ne: "विद्यावारिधिको दीक्षान्त समारोह" },
    date: { en: "22 August 2014", ne: "२२ अगस्ट २०१४" },
    place: { en: "Jeonbuk National University, Korea", ne: "जिओनबुक राष्ट्रिय विश्वविद्यालय, कोरिया" },
    photos: [
      { file: "phd-2014-family.webp", en: "Graduation day with my family at Jeonbuk National University.", ne: "जिओनबुक राष्ट्रिय विश्वविद्यालयमा दीक्षान्त समारोहको दिन परिवारसँग।", position: "50% 42%" },
      { file: "phd-2014-portrait.webp", en: "Graduation portrait with the Ph.D. diploma.", ne: "विद्यावारिधिको प्रमाणपत्रसहित दीक्षान्त समारोहको फोटो।", position: "50% 30%" },
      { file: "phd-2014-academic.webp", en: "With my Ph.D. supervisor and colleague in the laboratory on graduation day.", ne: "दीक्षान्त समारोहको दिन आफ्ना विद्यावारिधिका अनुसन्धान निर्देशक प्राध्यापक र सहकर्मीसँग प्रयोगशालामा।", position: "75% 30%" },
      { file: "phd-2014-campus.webp", en: "Celebrating graduation together on the university campus.", ne: "विश्वविद्यालय परिसरमा सँगै दीक्षान्तको खुसी मनाउँदै।" },
      { file: "phd-2014-ceremony.webp", en: "With family in the graduation ceremony hall.", ne: "दीक्षान्त समारोहको सभाहलमा परिवारसँग।" },
    ],
  },
  {
    category: "travel",
    title: { en: "A visit to Seattle", ne: "सियाटल भ्रमण" },
    date: { en: "16–17 March 2014", ne: "१६–१७ मार्च २०१४" },
    place: { en: "Seattle, USA", ne: "सियाटल, अमेरिका" },
    photos: [
      { file: "seattle-2014-space-needle.webp", en: "A souvenir portrait with the Space Needle and Seattle skyline.", ne: "स्पेस निडल र सियाटलको सहरको दृश्यसहितको सम्झनाको फोटो।", position: "58% 40%" },
      { file: "seattle-2014-downtown.webp", en: "Exploring downtown Seattle.", ne: "सियाटलको सहर घुम्दा।" },
      { file: "seattle-2014-blossoms.webp", en: "Spring blossoms during the visit to Seattle.", ne: "सियाटल भ्रमणका क्रममा वसन्त ऋतुमा फुलेका फूलहरू।" },
      { file: "seattle-2014-waterfront.webp", en: "Seattle’s waterfront and skyline.", ne: "सियाटलको समुद्री किनार र सहरको दृश्य।", tone: "dark" },
    ],
  },
  {
    category: "work",
    title: { en: "Research visit to Canada", ne: "अनुसन्धानका लागि क्यानडा भ्रमण" },
    date: { en: "February 2014", ne: "फेब्रुअरी २०१४" },
    place: { en: "Simon Fraser University, Canada", ne: "साइमन फ्रेजर विश्वविद्यालय, क्यानडा" },
    photos: [
      { file: "canada-2014-portrait.webp", en: "Enjoying the snow during my research visit to Simon Fraser University.", ne: "साइमन फ्रेजर विश्वविद्यालयमा अनुसन्धानका क्रममा हिउँमा रमाउँदै।", position: "50% 62%" },
      { file: "canada-2014-snow.webp", en: "Snow-covered SFU campus on 22 February 2014.", ne: "२२ फेब्रुअरी २०१४ मा हिउँले ढाकेको विश्वविद्यालय परिसर।" },
    ],
  },
  {
    category: "conferences",
    title: { en: "FSKD 2013 conference", ne: "एफएसकेडी २०१३ सम्मेलन" },
    date: { en: "July 2013", ne: "जुलाई २०१३" },
    place: { en: "Shenyang, China", ne: "शेनयाङ, चीन" },
    photos: [
      { file: "shenyang-2013-talk.webp", en: "A research presentation session at FSKD 2013.", ne: "एफएसकेडी २०१३ सम्मेलनको अनुसन्धान प्रस्तुति सत्र।", tone: "muted" },
      { file: "shenyang-2013-posters.webp", en: "The conference poster session.", ne: "सम्मेलनमा पोस्टरमार्फत अनुसन्धान प्रस्तुत गर्ने सत्र।", tone: "muted" },
    ],
  },
  {
    category: "conferences",
    title: { en: "Engineering conference in Xi’an", ne: "सिआनमा इन्जिनियरिङ सम्मेलन" },
    date: { en: "2012", ne: "२०१२" },
    place: { en: "Xi’an, China", ne: "सिआन, चीन" },
    photos: [
      { file: "xian-2012-talk.webp", en: "Presenting research on robust face detection at SCET 2012.", ne: "एससीईटी २०१२ सम्मेलनमा विभिन्न प्रकाशमा पनि अनुहार पहिचान गर्ने विधिसम्बन्धी अनुसन्धान प्रस्तुत गर्दै।", tone: "dark" },
      { file: "xian-2012-night.webp", en: "Historic architecture in Xi’an at night during the conference trip.", ne: "सम्मेलनको यात्रामा सिआनको ऐतिहासिक भवनको रातको दृश्य।" },
    ],
  },
  {
    category: "work",
    title: { en: "Master’s graduation", ne: "स्नातकोत्तर तहको दीक्षान्त समारोह" },
    date: { en: "February 2011", ne: "फेब्रुअरी २०११" },
    place: { en: "Jeonbuk National University, Korea", ne: "जिओनबुक राष्ट्रिय विश्वविद्यालय, कोरिया" },
    photos: [
      { file: "msc-2011-campus.webp", en: "Celebrating my master’s graduation at the university.", ne: "विश्वविद्यालयमा स्नातकोत्तर तह पूरा गरेको खुसी मनाउँदै।" },
      { file: "msc-2011-portrait.webp", en: "Master’s degree graduation portrait.", ne: "स्नातकोत्तर तहको दीक्षान्त समारोहको फोटो।", position: "50% 25%" },
      { file: "msc-2011-academic.webp", en: "A graduation day photo in the research laboratory.", ne: "दीक्षान्त समारोहको दिन अनुसन्धान प्रयोगशालामा खिचिएको फोटो।", position: "65% 40%" },
    ],
  },
];
