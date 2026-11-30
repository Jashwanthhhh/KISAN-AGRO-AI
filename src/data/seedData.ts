import type { AgriReel, LedgerRecord } from '../types';

export const APP_IMAGES = {
  heroFarm: '/src/assets/images/hero_telugu_farm_1796019581489.jpg',
  sampleLeaf: '/src/assets/images/sample_leaf_blight_1796019583900.jpg',
  sampleSoil: '/src/assets/images/sample_red_soil_1796019585024.jpg',
  reelNeem: '/src/assets/images/reel_neem_spray_1796019582149.jpg',
  reelDrip: '/src/assets/images/reel_drip_irrigation_1796019582393.jpg',
  reelSoil: '/src/assets/images/reel_soil_testing_1796019581266.jpg',
};

export const INITIAL_LEDGER_RECORDS: LedgerRecord[] = [
  {
    id: 'rec-2024-kharif',
    season: 'Kharif 2024',
    cropTe: 'పత్తి (Cotton)',
    cropEn: 'Cotton',
    diseaseTe: 'గులాబీ రంగు పురుగు (Pink Bollworm)',
    diseaseEn: 'Pink Bollworm',
    cost: 34000,
    revenue: 71500,
    acres: 2,
  },
  {
    id: 'rec-2024-rabi',
    season: 'Rabi 2024–25',
    cropTe: 'మిర్చి (Chilli)',
    cropEn: 'Chilli',
    diseaseTe: 'ఆకు ముడత & తామర పురుగు',
    diseaseEn: 'Leaf Curl & Thrips',
    cost: 48000,
    revenue: 112000,
    acres: 1.5,
  },
  {
    id: 'rec-2025-kharif',
    season: 'Kharif 2025',
    cropTe: 'పత్తి (Cotton)',
    cropEn: 'Cotton',
    diseaseTe: 'గులాబీ పురుగు & వేరు కుళ్ళు',
    diseaseEn: 'Pink Bollworm & Root Wilt',
    cost: 38500,
    revenue: 59000,
    acres: 2,
  },
  {
    id: 'rec-2025-rabi',
    season: 'Rabi 2025–26',
    cropTe: 'వరి (Paddy)',
    cropEn: 'Paddy',
    diseaseTe: 'సుడిదోమ (Brown Plant Hopper)',
    diseaseEn: 'Brown Plant Hopper',
    cost: 29000,
    revenue: 68000,
    acres: 2,
  },
];

export const QUICK_ADVISOR_PROMPTS = [
  {
    id: 'q1',
    te: 'మిర్చి ఆకు ముడతకు తక్కువ ఖర్చుతో సహజ మందు చెప్పండి',
    en: 'Low-cost organic remedy for chilli leaf curl?',
  },
  {
    id: 'q2',
    te: 'వరిలో యూరియా ఎప్పుడు, ఎంత వేయాలి?',
    en: 'When and how much urea should I apply in paddy?',
  },
  {
    id: 'q3',
    te: 'పత్తిలో గులాబీ రంగు పురుగును ఎలా నివారించాలి?',
    en: 'How do I prevent pink bollworm in cotton?',
  },
  {
    id: 'q4',
    te: 'రేపు వర్షం పడితే మందు పిచికారీ చేయవచ్చా?',
    en: 'Can I spray pesticide if rain is expected tomorrow?',
  },
];

export const AGRI_REELS: AgriReel[] = [
  {
    id: 'reel-neem-spray',
    categoryTe: 'సేంద్రీయ సస్యరక్షణ',
    categoryEn: 'Organic Pest Control',
    titleTe: 'వేప నూనె & పుల్లని మజ్జిగ పిచికారీ',
    titleEn: 'Neem Oil & Sour Buttermilk Spray',
    duration: '0:45',
    savingsTe: 'ఎకరాకు ₹1,800 ఆదా',
    savingsEn: 'Saves ₹1,800 / acre',
    imageUrl: APP_IMAGES.reelNeem,
    summaryTe:
      'రసం పీల్చే పురుగులు, ఆకు ముడతను తక్కువ ఖర్చుతో నివారించేందుకు 1500 PPM వేప నూనెను ఉదయం వేళ పిచికారీ చేయండి.',
    summaryEn:
      'Control sucking pests and early leaf curl affordably using 1500 PPM neem oil and fermented buttermilk sprayed at sunrise.',
    stepsTe: [
      '1 లీటరు నీటికి 5 మి.లీ. వేప నూనె + 1 గ్రా. సబ్బు పొడి కలపండి.',
      'ఆకు ముడతకు 5 రోజుల పుల్లని మజ్జిగ 1 లీటరు + 10 లీటర్ల నీరు కలపండి.',
      'ఉదయం 7 లోపు లేదా సాయంత్రం 5 తర్వాత ఆకుల కింద తడిచేలా పిచికారీ చేయండి.',
    ],
    stepsEn: [
      'Mix 5 ml neem oil (1500 ppm) with a pinch of soap powder per liter of water.',
      'For leaf curl, dilute 1 L of 5-day fermented buttermilk in 10 L water.',
      'Spray thoroughly under leaves before 7 AM or after 5 PM to protect bees.',
    ],
    narrationTe:
      'రైతు సోదరా, మిర్చి మరియు పత్తిలో ఆకు ముడత, తామర పురుగుల కోసం ఖరీదైన మందులు కొనే ముందు వేప నూనె వాడండి. ఒక లీటరు నీటికి ఐదు మిల్లీలీటర్ల వేప నూనె కలిపి ఉదయం ఏడు గంటల లోపు ఆకుల అడుగు భాగాన పిచికారీ చేయండి. దీనివల్ల ఎకరాకు పద్దెనిమిది వందల రూపాయలు ఆదా అవుతుంది మరియు మిత్ర పురుగులు సురక్షితంగా ఉంటాయి.',
    narrationEn:
      'Dear farmer, before buying expensive sprays for chilli leaf curl and thrips, try organic neem oil. Mix 5 milliliters of neem oil per liter of water with a drop of liquid soap, and spray under the leaves before 7 AM. This saves around 1,800 rupees per acre while keeping beneficial pollinators safe.',
    advisorPromptTe: 'వేప నూనె మరియు పుల్లని మజ్జిగ పిచికారీ ఎకరాకు ఎంత మోతాదులో కలపాలి?',
    advisorPromptEn: 'What is the exact per-acre ratio for neem oil and sour buttermilk spray?',
    likes: 1248,
  },
  {
    id: 'reel-drip-irrigation',
    categoryTe: 'నీటి పొదుపు',
    categoryEn: 'Drip Irrigation',
    titleTe: 'డ్రిప్ సాగుతో 60% నీటి ఆదా & అధిక దిగుబడి',
    titleEn: 'Save 60% Water & Boost Yield with Drip',
    duration: '0:52',
    savingsTe: '60% నీరు & విద్యుత్ ఆదా',
    savingsEn: '60% water & power saved',
    imageUrl: APP_IMAGES.reelDrip,
    summaryTe:
      'మొక్కల వేర్ల వద్దే బొట్టు బొట్టుగా నీరు అందడం వల్ల కలుపు తగ్గి, కూరగాయలు మరియు మిర్చి దిగుబడి 30% వరకు పెరుగుతుంది.',
    summaryEn:
      'Delivering water drop-by-drop right at the root zone cuts weed growth and boosts vegetable and chilli yields by up to 30%.',
    stepsTe: [
      'ప్రతి 15 రోజులకు ఒకసారి మెయిన్ ఫిల్టర్ మరియు లేటరల్ పైపులను ఫ్లష్ చేయండి.',
      'నీటిలో కరిగే ఎరువులను (19-19-19) వెంచూరీ ద్వారా నేరుగా వేర్లకు అందించండి.',
      'రాష్ట్ర ప్రభుత్వ సూక్ష్మ నీటిపారుదల సబ్సిడీ (80–90%) కోసం రైతు వేదికలో దరఖాస్తు చేయండి.',
    ],
    stepsEn: [
      'Flush main screen filters and lateral drip lines every 15 days to prevent clogging.',
      'Feed water-soluble fertilizers (19-19-19) through venturi for higher nutrient uptake.',
      'Apply at your local Rythu Vedika for 80–90% state micro-irrigation subsidy.',
    ],
    narrationTe:
      'బోరు నీరు తక్కువగా ఉన్న భూములకు డ్రిప్ సాగు వరం లాంటిది. నేరుగా మొక్కల వేర్ల వద్దకే నీరు అందడం వల్ల అరవై శాతం నీరు ఆదా అవుతుంది మరియు కలుపు మొక్కలు పెరగవు. ప్రతి పదిహేను రోజులకు ఫిల్టర్ శుభ్రం చేస్తూ, నీటిలో కరిగే ఎరువులు అందిస్తే దిగుబడి ముప్పై శాతం పెరుగుతుంది.',
    narrationEn:
      'Drip irrigation is a lifeline for borewell-dependent farms. By delivering moisture directly to the root zone, you save 60 percent water and drastically reduce weeds. Clean the filter every 15 days and use water-soluble nutrients to raise yields by up to 30 percent.',
    advisorPromptTe: 'ఎకరా మిర్చి తోటలో డ్రిప్ ద్వారా ఏ వారానికి ఏ ఎరువులు ఇవ్వాలి?',
    advisorPromptEn: 'What weekly fertigation schedule works best for 1 acre of drip chilli?',
    likes: 984,
  },
  {
    id: 'reel-soil-health',
    categoryTe: 'మట్టి పరీక్ష',
    categoryEn: 'Soil Health Check',
    titleTe: 'ఇంట్లోనే 5 నిమిషాల్లో మట్టి నాణ్యత పరీక్ష',
    titleEn: '5-Minute Field Soil Texture & pH Test',
    duration: '0:48',
    savingsTe: 'అనవసర ఎరువుల ఖర్చు తగ్గింపు',
    savingsEn: 'Cuts excess fertilizer spend',
    imageUrl: APP_IMAGES.reelSoil,
    summaryTe:
      'పొలంలోని 5 మూలల నుండి 6 అంగుళాల లోతు మట్టిని తీసి తేమ, బంక మరియు ఆమ్ల గుణాన్ని సులభంగా గుర్తించండి.',
    summaryEn:
      'Collect 6-inch topsoil cores from 5 spots in your field to check clay balance, drainage, and acidity before buying fertilizers.',
    stepsTe: [
      'పొలంలో నాలుగు మూలలు, మధ్యలో 6 అంగుళాల లోతు నుండి V ఆకారంలో మట్టి తీయండి.',
      'తడి మట్టిని చేతిలో ముద్ద చేస్తే విరిగిపోతే ఇసుక నేల, రిబ్బన్ లా సాగితే నల్ల రేగడి బంక నేల.',
      'ప్రతి 2 ఏళ్లకు ఒకసారి మట్టి నమూనాను కృషి విజ్ఞాన కేంద్రంలో ఉచితంగా పరీక్ష చేయించండి.',
    ],
    stepsEn: [
      'Dig a 6-inch V-cut in 4 corners and the center of the field, then mix samples well.',
      'Squeeze moist soil: crumbly means sandy loam; smooth ribbon means heavy black clay.',
      'Submit a 500g sample to your nearest Krishi Vigyan Kendra every 2 years for a Soil Health Card.',
    ],
    narrationTe:
      'విత్తనం వేసే ముందు మట్టిని తెలుసుకుంటే సగం విజయం సాధించినట్లే. మీ పొలంలోని నాలుగు మూలలు మరియు మధ్య భాగంలో ఆరు అంగుళాల లోతు నుండి మట్టిని తీసి కలపండి. తడిపిన మట్టి ముద్ద సులభంగా పొడి అయితే అది ఎర్ర ఇసుక నేల, చేతిలో సాగితే నల్ల రేగడి నేల. సరైన మట్టికి సరైన పంట వేస్తే లాభం రెట్టింపు అవుతుంది.',
    narrationEn:
      'Knowing your soil before sowing is half the harvest won. Collect 6-inch topsoil from four corners and the center of your field. If moist soil crumbles easily, it is well-drained sandy loam; if it forms a ribbon, it is moisture-holding black cotton clay. Match your crop to your soil for double profitability.',
    advisorPromptTe: 'ఎర్ర ఇసుక నేలలో సేంద్రీయ కర్బనం పెంచడానికి ఏమి వేయాలి?',
    advisorPromptEn: 'How can I increase organic carbon in red sandy loam soil?',
    likes: 862,
  },
  {
    id: 'reel-intercropping',
    categoryTe: 'పంట మార్పిడి',
    categoryEn: 'Smart Intercropping',
    titleTe: 'పత్తిలో కంది అంతర పంట — రెట్టింపు ఆదాయం',
    titleEn: 'Cotton + Red Gram Intercropping Formula',
    duration: '0:42',
    savingsTe: 'ఎకరాకు ₹14,000 అదనపు లాభం',
    savingsEn: '+₹14,000 extra profit / acre',
    visualTheme: 'intercrop',
    summaryTe:
      'ప్రతి 6 సాళ్ల పత్తి తర్వాత 1 సాలు కంది (Red Gram) వేయడం వల్ల నత్రజని స్థిరీకరణ జరిగి, మార్కెట్ నష్ట భయం తగ్గుతుంది.',
    summaryEn:
      'Planting 1 row of Red Gram (Kandi) after every 6 rows of Cotton fixes natural nitrogen in the soil and protects income against price drops.',
    stepsTe: [
      '6:1 నిష్పత్తిలో ఆరు సాళ్ల పత్తి తర్వాత ఒక సాలు కంది విత్తనాలు వేయండి.',
      'కంది వేర్లలోని రైజోబియం భూమిలో సహజ నత్రజనిని పెంచి యూరియా వాడకాన్ని తగ్గిస్తుంది.',
      'పత్తి ధర తగ్గినా లేదా పురుగు సోకినా కంది పంట మీకు భరోసా ఆదాయాన్ని ఇస్తుంది.',
    ],
    stepsEn: [
      'Sow 1 row of Red Gram (Pigeon Pea) after every 6 rows of Cotton (6:1 ratio).',
      'Legume root nodules fix atmospheric nitrogen naturally, lowering urea fertilizer bills.',
      'Even if cotton prices dip or bollworms strike, red gram secures steady bonus income.',
    ],
    narrationTe:
      'ఒకే పంటపై ఆధారపడితే నష్టం వచ్చే ప్రమాదం ఎక్కువ. ప్రతి ఆరు సాళ్ల పత్తి తర్వాత ఒక సాలు కంది అంతర పంట వేయండి. కంది వేర్లు భూమికి సహజ నత్రజనిని అందిస్తాయి, పురుగుల తాకిడి తగ్గుతుంది మరియు ఎకరాకు అదనంగా పద్నాలుగు వేల రూపాయల ఆదాయం లభిస్తుంది.',
    narrationEn:
      'Depending on a single crop increases financial risk. Plant one row of Red Gram after every six rows of Cotton. Red Gram roots add natural nitrogen to the soil, disrupt pest movement, and bring around 14,000 rupees of extra bonus income per acre.',
    advisorPromptTe: 'పత్తితో పాటు ఏ పప్పు దినుసు అంతర పంట వేస్తే ఎక్కువ లాభం వస్తుంది?',
    advisorPromptEn: 'Which pulse intercrop gives the best profit alongside cotton?',
    likes: 739,
  },
  {
    id: 'reel-jeevamrutham',
    categoryTe: 'సహజ ఎరువు',
    categoryEn: 'Natural Bio-Booster',
    titleTe: '₹150 ఖర్చుతో జీవామృతం తయారీ విధానం',
    titleEn: 'Make Jeevamrutham Soil Tonic for ₹150',
    duration: '0:50',
    savingsTe: 'రసాయన ఎరువులపై 40% ఆదా',
    savingsEn: '40% less chemical fertilizer',
    visualTheme: 'jeevamrutham',
    summaryTe:
      'ఆవు పేడ, గోమూత్రం, బెల్లం మరియు శనగపిండితో తయారయ్యే జీవామృతం భూమిలో వానపాములను, సూక్ష్మజీవులను కోట్లలో పెంచుతుంది.',
    summaryEn:
      'Brewed from cow dung, cow urine, jaggery, and gram flour, Jeevamrutham multiplies earthworms and beneficial soil microbes overnight.',
    stepsTe: [
      '200 లీటర్ల డ్రమ్ములో 10 కిలోల దేశీ ఆవు పేడ + 10 లీటర్ల గోమూత్రం కలపండి.',
      '2 కిలోల నల్ల బెల్లం + 2 కిలోల శనగపిండి + గుప్పెడు పొలం గట్టు మట్టి వేయండి.',
      'నీడలో 48 గంటలు ఉంచి, రోజుకు 2 సార్లు కర్రతో కలిపి నీటితో పాటు పంటకు ఇవ్వండి.',
    ],
    stepsEn: [
      'In a 200 L drum of water, mix 10 kg fresh desi cow dung and 10 L cow urine.',
      'Add 2 kg jaggery, 2 kg chickpea flour, and a handful of fertile bund soil.',
      'Keep in shade for 48 hours, stir twice daily clockwise, and apply with irrigation water.',
    ],
    narrationTe:
      'కేవలం నూట యాభై రూపాయల ఖర్చుతో మీ పొలాన్ని సారవంతం చేసే జీవామృతం తయారు చేసుకోవచ్చు. రెండు వందల లీటర్ల డ్రమ్ములో పది కిలోల ఆవు పేడ, పది లీటర్ల గోమూత్రం, రెండు కిలోల బెల్లం, రెండు కిలోల శనగపిండి కలిపి నలభై ఎనిమిది గంటలు నీడలో ఉంచండి. దీనిని నీటితో పాటు పంటకు అందిస్తే వానపాములు పెరిగి మొక్కలు బలంగా ఎదుగుతాయి.',
    narrationEn:
      'For just 150 rupees, you can prepare Jeevamrutham to revive tired soil. Mix 10 kg desi cow dung, 10 liters cow urine, 2 kg jaggery, and 2 kg gram flour in a 200-liter drum of water. Ferment in the shade for 48 hours and apply with irrigation water to awaken earthworms and strengthen roots.',
    advisorPromptTe: 'జీవామృతం పంటకు ఎన్ని రోజులకు ఒకసారి వాడాలి?',
    advisorPromptEn: 'How often should Jeevamrutham be applied during a crop cycle?',
    likes: 1105,
  },
];
