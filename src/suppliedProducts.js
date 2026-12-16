const Pharma = ['Pharmaceutical Manufacturing'];
const foodIndustry = ['Food Industry'];
const wipesAndMopIndustries = [...foodIndustry, ...Pharma];
const cssd = ['Operation Theatres & CSSD'];
const cssdAndPharma = [...cssd, ...Pharma];

export const SUPPLIED_PRODUCTS = [
  {
    id: 'sampling-bag-110115004',
    name: 'Sterile Wire Sampling Bag',
    brand: 'Mukund Solution',
    line: 'Sampling Bags',
    category: 'Food Industry',
    model: '110115004',
    packaging: '20 × 30 cm',
    packOptions: ['110115004 — 20 × 30 cm'],
    colorOptions: [],
    image: '/images/products/sterile-wire-sampling-bag.jpeg',
    imageIsRepresentative: false,
    gallery: ['/images/products/sterile-wire-sampling-bag.jpeg'],
    description: 'Sterile Wire Sampling Bags are made of high-quality polyethylene composite material, designed for secure collection and transport of liquid samples in laboratory, environmental, biological and food applications.',
    applications: [
      'Laboratory Sampling',
      'Environmental Sampling',
      'Biological Research',
      'Food Industry'
    ],
    specifications: {
      'Item number': '110115004',
      'Dimensions': '20 × 30 cm',
      'Product material': 'Polyethylene composite material',
      'Product features': 'EO sterilization; Strong sealing; Thickened and durable; Round bottom can stand',
      'Product usage': 'Mainly used in laboratory sampling, environmental sampling, biological research, food industry and other fields',
      'Other sizes listed in supplied image': 'WS-76-178-120 — 76 × 127 mm, 60 mL, 100/box; WS-76-178-120 — 76 × 178 mm, 120 mL, 100/box; WS-114-229-530 — 114 × 229 mm, 530 mL, 100/box; WS-140-229-650 — 140 × 229 mm, 650 mL, 100/box; WS-114-381-1000 — 114 × 381 mm, 1000 mL, 100/box; WS-178-305-1600 — 178 × 305 mm, 1600 mL, 50/box; WS-254-254-1800 — 254 × 254 mm, 1800 mL, 50/box; WS-254-305-2250 — 254 × 305 mm, 2250 mL, 50/box; WS-254-381-3500 — 254 × 381 mm, 3500 mL, 50/box; WS-305-457-6700 — 305 × 457 mm, 6700 mL, 50/box'
    },
    industries: foodIndustry
  },
  {
    id: 'innoclean-series-1000-wipes-q-wipe',
    name: 'InnoClean™ Series 1000 Wipes Q-Wipe',
    brand: 'Contec',
    line: 'InnoClean Series 1000',
    category: 'Wipes & Mop',
    model: 'IW1409, IW1412',
    packaging: 'IW1409: 100/bag; 10 bags/case. IW1412: 100/bag; 5 bags/case.',
    packOptions: [
      'IW1409, Quiltec Wipes, Stacked — 9” × 9” (22.9 × 22.9 cm); 100/bag; 10 bags/case; 1 box of 1000 pcs',
      'IW1412, Quiltec Wipes, Stacked — 12” × 12” (30.0 × 30.0 cm); 100/bag; 5 bags/case'
    ],
    colorOptions: [],
    image: '/images/products/quiltec-wipes.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/quiltec-wipes.png'],
    description: 'Two-Ply quilted polyester wipes. InnoClean™ Series 1000 Two-Ply Polyester wipes are designed with a double layer of laminated polyester to have a higher absorbency. These wipes have a laser-cut sealed edge to reduce the release of fibers and particles. They are autoclavable and highly absorbent, making them ideal for cleaning up spills and resisting chemical damage. Suitable for use in ISO 3-5 Cleanroom and other critical environments.',
    applications: [
      'Cleaning up spills',
      'ISO 3-5 Cleanroom',
      'Other critical environments',
      'Quiltec wipes 9X9’’ (IW1409)'
    ],
    specifications: {
      'Material': '100% Polyester',
      'Construction': '2-layer, ultrasonically bonded, interlock knit',
      'Environment': 'ISO 3-5',
      'Features': 'Extremely low in both particles and fibers; Strong fabric; Laser-Cut sealed edges',
      'Benefits': 'Reduces possibility of contamination; Abrasion and chemical resistant; Reduces particle and fiber generation, reducing the possibility of contamination',
      'IW1409 description': 'Quiltec Wipes, Stacked',
      'IW1409 size': '9” × 9” (22.9 × 22.9 cm)',
      'IW1409 packaging': '100/bag; 10 bags/case; 1 box of 1000 pcs (Word list)',
      'IW1409 minimum order quantity': '1000 pcs',
      'IW1409 HSN code': '63071090',
      'IW1412 description': 'Quiltec Wipes, Stacked',
      'IW1412 size': '12” × 12” (30.0 × 30.0 cm)',
      'IW1412 packaging': '100/bag; 5 bags/case',
      'Packaging materials': 'Outer bags (OB1, OB2), low density polyethylene (LDPE); Case (CS), corrugated fiberboard (PAP)',
      'Packaging configuration for IW1409': '50 EA/OB1; 2 OB1/OB2; 10 OB2/CS; 1,000 EA/CS',
      'Packaging configuration for IW1412': '50 EA/OB1; 2 OB1/OB2; 5 OB2/CS; 500 EA/CS',
      'Basis weight, nominal': '248 g/m²',
      'Sorbency in water, intrinsic': '2.43 mL/g',
      'Sorbency in water, extrinsic': '602 mL/m²',
      'Sorptive rate': '< 1.0 seconds',
      'Non-volatile residue test method': 'IEST-RP-CC004.3, Sec. 7.1.2',
      'Residue in deionized water': '0.0227 g/m²',
      'Residue in isopropyl alcohol': '0.0332 g/m²',
      'Sodium': '0.7750 ppm',
      'Chloride': '0.0060 ppm',
      'Particles, biaxial, ≥ 0.5 μm': '1,356 counts/cm²',
      'Fibers, biaxial, ≥ 100 μm': '0.578 × 10³/m²',
      'APC, ≥ 0.3 μm': '7,869 counts/m²',
      'Sorbency in water test method': 'IEST-RP-CC004.3, Sec. 8.1',
      'Sorptive rate test method': 'IEST-RP-CC004.3, Sec. 8.2',
      'Specific ions test method': 'IEST-RP-CC004.3, Sec. 7.2.2',
      'Particles, biaxial test method': 'IEST-RP-CC004.3, Sec. 6.1.3',
      'Fibers, biaxial test method': 'IEST-RP-CC004.3, Sec. 6.2.2',
      'APC test method': 'IEST-RP-CC003.4',
      'Technical data note': 'The data shown are typical values and should not be used as product specifications.'
    },
    industries: wipesAndMopIndustries
  },
  {
    id: 'quick-task-mop-tsk0300',
    name: 'Quick Task Mop',
    brand: 'Not specified',
    line: 'Wipes & Mop',
    category: 'Wipes & Mop',
    model: 'TSK0300',
    packaging: '1 box of 40 pcs',
    packOptions: ['TSK0300 — 1 box of 40 pcs'],
    colorOptions: [],
    image: '/images/products/quick-task-mop.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/quick-task-mop.png'],
    description: 'Quick Task Mop, 16’’X5’’ Flat mop with microfibre Face, 100% Polyster Knit, Autoclavable, MOQ: 40 pcs.',
    applications: ['Flat mop', 'Autoclavable'],
    specifications: {
      'Product code': 'TSK0300',
      'Dimensions': '16’’X5’’',
      'Type': 'Flat mop',
      'Face': 'microfibre Face',
      'Material': '100% Polyster Knit',
      'Autoclavable': 'Yes',
      'Minimum order quantity': '40 pcs',
      'Packing': '1 box of 40 pcs',
      'HSN code': '9603900',
      'GST': '18%'
    },
    industries: wipesAndMopIndustries
  },
  {
    id: 'quicktask-mop-frame-2740',
    name: 'QuickTask Mop frame polypropylene 16’’X4.25’’(Autoclavable)',
    brand: 'Not specified',
    line: 'Wipes & Mop',
    category: 'Wipes & Mop',
    model: '2740',
    packaging: 'Each',
    packOptions: ['2740 — Each'],
    colorOptions: [],
    image: '/images/products/quicktask-mop-frame.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/quicktask-mop-frame.png'],
    description: 'QuickTask Mop frame polypropylene 16’’X4.25’’(Autoclavable).',
    applications: ['Autoclavable'],
    specifications: {
      'Product code': '2740',
      'Material': 'Polypropylene',
      'Dimensions': '16’’X4.25’’',
      'Autoclavable': 'Yes',
      'Packing': 'Each',
      'HSN code': '73261090',
      'GST': '18%'
    },
    industries: wipesAndMopIndustries
  },
  {
    id: 'quick-connect-ss-handle-2725e',
    name: 'Quick connect SS Handle',
    brand: 'Not specified',
    line: 'Wipes & Mop',
    category: 'Wipes & Mop',
    model: '2725E',
    packaging: 'Each',
    packOptions: ['2725E — Each'],
    colorOptions: [],
    image: '/images/products/quick-connect-ss-handle-2725e.jpg',
    imageIsRepresentative: false,
    gallery: ['/images/products/quick-connect-ss-handle-2725e.jpg'],
    description: 'Quick connect SS Handle Length 16” (Catalogue attached).',
    applications: [],
    specifications: {
      'Product code': '2725E',
      'Material': 'SS',
      'Length': '16”',
      'Packing': 'Each',
      'HSN code': '73261090',
      'GST': '18%'
    },
    industries: wipesAndMopIndustries
  },
  {
    id: 'curve-mop-head-cmopoo14',
    name: 'Curve Mop Head Microfibre Lamination 14’’(W), Single use, self clean no bucket required',
    brand: 'Contec',
    line: 'Wipes & Mop',
    category: 'Wipes & Mop',
    model: 'CMOPOO14',
    packaging: '1 box of 40 pcs',
    packOptions: ['CMOPOO14 — 1 box of 40 pcs'],
    colorOptions: [],
    image: '/images/products/curve-mop-head.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/curve-mop-head.png'],
    description: 'Curve Mop Head Microfibre Lamination 14’’(W), Single use, self clean no bucket required; MOQ-40pcs. Make: Contec.',
    applications: ['Single use', 'Self clean no bucket required'],
    specifications: {
      'Product code': 'CMOPOO14',
      'Width': '14’’(W)',
      'Product type': 'Mop head',
      'Use': 'Single use',
      'Cleaning': 'self clean no bucket required',
      'Minimum order quantity': '40 pcs',
      'Make': 'Contec',
      'Packing': '1 box of 40 pcs',
      'HSN code': '96039000'
    },
    industries: wipesAndMopIndustries
  },
  {
    id: '3m-attest-monitoring-starter-kit-115',
    name: '3M™ Attest™ Monitoring Starter Kit',
    brand: '3M',
    line: 'Attest',
    category: 'Sterilisation & Monitoring',
    model: '115',
    packaging: '3M Attest Monitoring Kit, Cat. No. 115',
    packOptions: ['3M Attest Monitoring Kit — Cat. No. 115'],
    colorOptions: [],
    image: '/images/products/attest-monitoring-kit.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/attest-monitoring-kit.png'],
    description: 'Contains one roll of Comply 1222-6N Indicator Tape, one box of Attest 1262P Biological Indicators, an Attest 116 Incubator, one bag of Comply 1243B Chemical Integrators, one Attest 1266 Log Book, and wall chart.',
    applications: ['Steam sterilization'],
    specifications: {
      'Catalogue number': '115',
      'Product name in ordering information': '3M Attest Monitoring Kit',
      'Contents': 'One roll of Comply 1222-6N Indicator Tape; one box of Attest 1262P Biological Indicators; an Attest 116 Incubator; one bag of Comply 1243B Chemical Integrators; one Attest 1266 Log Book; wall chart'
    },
    industries: Pharma
  },
  {
    id: '3m-attest-incubator',
    name: '3M™ Attest™ Incubator',
    brand: '3M',
    line: 'Attest',
    category: 'Sterilisation & Monitoring',
    model: '116, 126',
    packaging: '116: 14 vial capacity; 126: 28 vial capacity',
    packOptions: ['116 — 14 vial capacity', '126 — 28 vial capacity'],
    colorOptions: [],
    image: '/images/products/attest-steam-incubator.png',
    imageIsRepresentative: false,
    gallery: ['/images/products/attest-steam-incubator.png'],
    description: 'A compact incubator designed specifically for the needs of smaller health care facilities. The incubator allows quick, on-site monitoring by non-lab personnel.',
    applications: ['For use with 1262/1262P Attest biological indicators (56°C)'],
    specifications: {
      '116': '14 vial capacity',
      '126': '28 vial capacity',
      'Use': 'For use with 1262/1262P Attest biological indicators (56°C)'
    },
    industries: Pharma
  },
  {
    id: '3m-comply-sterigage-chemical-integrators-1243b',
    name: '3M™ Comply™ (Sterigage™) Chemical Integrators',
    brand: '3M',
    line: 'Comply SteriGage',
    category: 'Sterilisation & Monitoring',
    model: '1243B',
    packaging: '100 Indicators/Bag',
    packOptions: ['1243B — 100 Indicators/Bag'],
    colorOptions: [],
    imageIsRepresentative: false,
    gallery: [],
    description: 'Internal chemical integrator for steam sterilization.',
    applications: ['Internal chemical integrator for steam sterilization'],
    specifications: {
      'Product name in ordering information': '3M Comply (SteriGage) Chemical Integrators',
      'Catalogue number': '1243B',
      'Indicators/Bag': '100'
    },
    industries: Pharma
  },
  {
    id: '3m-comply-steam-indicator-tape-1222',
    name: '3M™ Comply™ Steam Indicator Tape',
    brand: '3M',
    line: 'Comply',
    category: 'Sterilisation & Monitoring',
    model: '1222-0N, 1222-1N, 1222-6N, 1222-2N',
    packaging: 'Widths: 1/2”, 1”, 3/4”, 2”',
    packOptions: [
      '1222-0N — 1/2” width',
      '1222-1N — 1” width',
      '1222-6N — 3/4” width',
      '1222-2N — 2” width'
    ],
    colorOptions: [],
    image: '/images/products/comply-tape-1322-steam-lr-3257f836.jpg',
    imageIsRepresentative: true,
    gallery: ['/images/products/comply-tape-1322-steam-lr-3257f836.jpg'],
    description: 'A tape that closes packages securely and quickly identifies processed from unprocessed items at a glance. Chemical indicator stripes change color when tape is exposed to steam sterilization.',
    applications: ['For use with steam sterilization'],
    specifications: {
      '1222-0N width': '1/2”',
      '1222-1N width': '1”',
      '1222-6N width': '3/4”',
      '1222-2N width': '2”'
    },
    industries: Pharma
  },
  {
    id: '3m-attest-record-keeping-system',
    name: '3M™ Attest™ Record Keeping System',
    brand: '3M',
    line: 'Attest',
    category: 'Sterilisation & Monitoring',
    model: '1266, 1266S',
    packaging: '50 charts/book for each catalogue number',
    packOptions: [
      '1266 — 3M Attest Log Book and Charts; for use with steam sterilization; 50 charts/book',
      '1266S — Replacement Record Charts; for use with steam sterilization; 50 charts/book'
    ],
    colorOptions: [],
    imageIsRepresentative: false,
    gallery: [],
    description: 'For use with steam sterilization.',
    applications: ['Steam sterilization record keeping'],
    specifications: {
      '1266 product name': '3M Attest Log Book and Charts',
      '1266 description': 'For use with steam sterilization',
      '1266 charts/book': '50',
      '1266S product name': 'Replacement Record Charts',
      '1266S description': 'For use with steam sterilization',
      '1266S charts/book': '50'
    },
    industries: Pharma
  },
  {
    id: 'autoclave-slefa',
    name: 'Vertical Autoclave (SLEFA Series)',
    brand: 'Equitron',
    line: 'Autoclaves',
    category: 'Laboratory Medical Equipment',
    model: '#7421SLEFA – #74403SLEFA',
    packaging: '43 L to 212 L chamber capacity',
    packOptions: [
      '#7421SLEFA — 43 / 35 L, Ø 300 x 500 mm, 103.4 kPa (15 psi) / 122°C',
      '#7431SLEFA — 64 / 53 L, Ø 350 x 550 mm, 103.4 kPa (15 psi) / 122°C',
      '#7440SLEFA — 91 / 75 L, Ø 400 x 600 mm, 103.4 kPa (15 psi) / 122°C',
      '#7441SLEFA — 135 / 113 L, Ø 450 x 710 mm, 103.4 kPa (15 psi) / 122°C',
      '#7451SLEFA — 212 / 180 L, Ø 550 x 760 mm, 103.4 kPa (15 psi) / 122°C',
      '#7423SLEFA — 43 / 35 L, Ø 300 x 500 mm, 206.8 kPa (30 psi) / 135°C',
      '#7433SLEFA — 64 / 53 L, Ø 350 x 550 mm, 206.8 kPa (30 psi) / 135°C',
      '#74403SLEFA — 91 / 75 L, Ø 400 x 600 mm, 206.8 kPa (30 psi) / 135°C'
    ],
    colorOptions: [],
    image: '/images/products/autoclave-slefa-1.jpg',
    imageIsRepresentative: false,
    gallery: [
      '/images/products/autoclave-slefa-1.jpg',
      '/images/products/autoclave-slefa-2.jpg'
    ],
    description: 'Fully automatic, microprocessor-controlled vertical autoclave with an ergonomic single-lever lid closing system. Lid safety interlock prevents the process from starting unless the lid is fully locked, and the lid cannot be opened while the chamber is under pressure. Chamber is designed and tested as per ASME guidelines.',
    applications: [
      'Steam sterilization',
      'CSSD',
      'Operation theatres',
      'Laboratories'
    ],
    specifications: {
      'Control': 'Fully automatic, microprocessor controller',
      'Lid closing': 'Ergonomic single lever',
      'Lid safety': 'Process will not start unless lid is locked fully; lid will not open when chamber is under pressure',
      'Over temperature safety': 'Independent alarm',
      'Models': 'High speed 134°C (30 psi) models / external panels in SS 304',
      'Design standard': 'Chamber designed and tested as per ASME guidelines',
      'Supplied with': 'SS wire mesh carrier(s) and spare gasket',
      'Max. operating parameters': '103.4 kPa (15 psi) / 122°C or 206.8 kPa (30 psi) / 135°C, depending on model'
    },
    industries: cssdAndPharma
  },
  {
    id: 'autoclave-horizontal-square',
    name: 'Autoclave Horizontal Square / Rectangular',
    brand: 'Equitron',
    line: 'Autoclaves',
    category: 'Laboratory Medical Equipment',
    model: '#7461-0324 / 0432 / 0540 (SU1G, SU2G)',
    packaging: '324 L to 540 L effective volume; 1 or 2 doors',
    packOptions: [
      '#7461-0324-SU1G — 324 L, 1 door, 600 x 600 x 920 mm',
      '#7461-0324-SU2G — 324 L, 2 doors, 600 x 600 x 920 mm',
      '#7461-0432-SU1G — 432 L, 1 door, 600 x 600 x 1220 mm',
      '#7461-0432-SU2G — 432 L, 2 doors, 600 x 600 x 1220 mm',
      '#7461-0540-SU1G — 540 L, 1 door, 600 x 600 x 1520 mm',
      '#7461-0540-SU2G — 540 L, 2 doors, 600 x 600 x 1520 mm'
    ],
    colorOptions: [],
    image: '/images/products/autoclave-horizontal-square-1.jpg',
    imageIsRepresentative: false,
    gallery: [
      '/images/products/autoclave-horizontal-square-1.jpg',
      '/images/products/autoclave-horizontal-square-2.jpg'
    ],
    description: 'CAT A horizontal square / rectangular autoclave with automated sliding door for convenient loading and unloading. Compact design for confined spaces, with pre and post vacuum using a low-noise liquid ring pump, touchscreen HMI with advanced PLC, and built-in Bowie-Dick and Vacuum Leak Test cycles. Compliant with HTM 2010, EN 285 and FDA; chamber manufactured and tested as per ASME guidelines.',
    applications: [
      'Steam sterilization',
      'CSSD',
      'Operation theatres',
      'Hospitals'
    ],
    specifications: {
      'Category': 'CAT A, CE marked',
      'Door': 'Automated sliding door',
      'Design': 'Compact; optimised chamber and tray/carriage loading design',
      'Valves': 'All control valves to chamber and jacket are pneumatic',
      'Vacuum': 'Pre and post vacuum using a superior low-noise liquid ring pump',
      'Controls': 'Touchscreen HMI with advanced PLC for process accuracy and repeatability',
      'Documentation': 'Advanced cycle documenting options',
      'Safety': 'Corrective action on power failure',
      'Test cycles': 'Built-in Bowie-Dick and Vacuum Leak Test cycles',
      'Compliance': 'HTM 2010, EN 285 and FDA',
      'Design standard': 'Chamber manufactured and tested as per ASME guidelines',
      'Optional': 'Critical utility monitoring system and vacuum pump water-saving solution',
      'Steam source': 'Built-in steam generator',
      'Max. operating parameters': '206.8 kPa (30 psi) / 135°C / Vacuum'
    },
    industries: cssdAndPharma
  },
  {
    id: 'autoclave-horizontal-cylindrical',
    name: 'Autoclave Horizontal Cylindrical',
    brand: 'Equitron',
    line: 'Autoclaves',
    category: 'Laboratory Medical Equipment',
    model: '#7461-0075 / 0138 / 0216 / 0255 (CH1G, CH2G)',
    packaging: '75 L to 255 L effective volume; 1 or 2 doors',
    packOptions: [
      '#7461-0075-CH1G — 75 L, 1 door, Ø 400 x 650 mm',
      '#7461-0138-CH1G — 138 L, 1 door, Ø 400 x 1140 mm',
      '#7461-0138-CH2G — 138 L, 2 doors, Ø 400 x 1100 mm',
      '#7461-0216-CH1G — 216 L, 1 door, Ø 500 x 1150 mm',
      '#7461-0216-CH2G — 216 L, 2 doors, Ø 500 x 1100 mm',
      '#7461-0255-CH1G — 255 L, 1 door, Ø 500 x 1390 mm',
      '#7461-0255-CH2G — 255 L, 2 doors, Ø 500 x 1300 mm'
    ],
    colorOptions: [],
    image: '/images/products/autoclave-horizontal-cylindrical-1.jpg',
    imageIsRepresentative: false,
    gallery: [
      '/images/products/autoclave-horizontal-cylindrical-1.jpg',
      '/images/products/autoclave-horizontal-cylindrical-2.jpg'
    ],
    description: 'CAT A horizontal cylindrical autoclave with a unique single lever locking mechanism for effortless locking. Touch screen graphical programmable logic control with a preset library of cycles, and documenting of 3 temperature and 1 pressure channel along with F0 summation to an external DMP (included). Compliant with HTM 2010, EN 285 and FDA; chamber and loading trays of SS 316, designed and tested as per ASME guidelines.',
    applications: [
      'Steam sterilization',
      'CSSD',
      'Operation theatres',
      'Hospitals'
    ],
    specifications: {
      'Category': 'CAT A, CE marked',
      'Locking': 'Unique single lever locking mechanism',
      'Controls': 'Touch screen graphical programmable logic control with preset library of cycles',
      'Documentation': '3 temperature and 1 pressure channel with F0 summation to external DMP (included)',
      'Safety': 'Corrective action on power failure',
      'Compliance': 'HTM 2010, EN 285 and FDA',
      'Material': 'Chamber and loading trays of SS 316',
      'Design standard': 'Chamber designed and tested as per ASME guidelines',
      'Optional': 'Four-side external panelling; 21 CFR compliant software',
      'Steam source': 'Built-in steam generator',
      'Max. operating parameters': '206.8 kPa (30 psi) / 135°C / Vacuum'
    },
    industries: cssdAndPharma
  }
];
