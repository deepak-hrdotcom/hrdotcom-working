/* HR Cert Prep display ads, December 2026: single source of truth.
   Copy is word for word from the Google Doc. In copy strings, *word* only marks the highlight colour
   and '|' marks a line break that is in the doc.
   theme     -> layout builder in index.html + styles in ads.css (.t-<theme>)
   bigWord   -> oversized type; words taken from the ad's own copy ('|' = line break)
   stamps    -> tick stickers; text taken from the ad's own copy
   photo     -> mode 'cutout' (transparent PNG placed by w/x/y per size) or 'card' (framed photo)
   link      -> null = new program page, URL still to come */
window.SIZES = ['1080x1080', '1200x628', '600x600', '600x315', '300x250', '300x600', '728x90', '160x600', '970x250', '320x50', '1080x1920'];
/* 600x600 and 600x315 are the 1080x1080 and 1200x628 designs scaled down. Every other new size uses the compact builder in index.html.
   320x50 shows no photo, so it needs no placement. */
window.BRANDS = { hrcertprep: 'HR Cert Prep Courses', 'hr-education': 'hr.education' };

const PROGRAM_PAGE = null;
const P = '../images/processed/';

window.ADS = [
  {
    id: '01-gabriella', status: 'review', theme: 'newjob',
    quote: '“My new SPHR certification helped me secure a *new job*!”',
    who: '— Gabriella T, SPHR',
    cta: 'View Benefits of Certification',
    link: 'https://www.hr.com/en/certifications/understanding_certification/',
    bigWord: 'NEW JOB!',
    photo: {
      mode: 'cutout', src: P + 'gabriella-cutout-full.png', // hair and left shoulder extended with Magnific
      alt: 'Gabriella T. smiling and holding her HRCI exam results',
      '1080x1080': { w: 900, x: 180, y: 44 },
      '1200x628': { w: 560, x: 640, y: -16 },
      '300x250': { w: 190, x: 110, y: 31 },
      '300x600': { w: 300, x: 0, y: 255 },
      '160x600': { w: 220, x: -60, y: 352 },
      '728x90': { w: 120, x: 440, y: -8 },
      '970x250': { w: 300, x: 670, y: -20 },
      '1080x1920': { w: 1000, x: 80, y: 769 }
    }
  },
  {
    id: '02-rochelle', status: 'review', theme: 'spotlight',
    quote: '“When you *PASS*, it will be *WORTH IT*!”',
    who: '— Rochelle H., aPHR',
    cta: 'Learn About Certification',
    link: 'https://www.hr.com/en/certifications/understanding_certification/',
    bigWord: 'PASS',
    stamps: ['aPHR'],
    photo: {
      mode: 'cutout', src: P + 'rochelle-cutout-full.png',
      alt: 'Rochelle H. holding her HRCI exam score report',
      clip: 'polygon(3% 0, 100% 0, 100% 100%, 0 100%, 0 75%, 3% 73%)', // trims a stray sleeve on the left edge
      '1080x1080': { w: 1080, x: 0, y: 280 },
      '1200x628': { w: 770, x: 450, y: 58 },
      '300x250': { w: 220, x: 100, y: 88 },
      '300x600': { w: 330, x: -15, y: 355 },
      '160x600': { w: 240, x: -40, y: 422 },
      '728x90': { w: 150, x: 425, y: -12 },
      '970x250': { w: 440, x: 560, y: -30 },
      '1080x1920': { w: 1200, x: -60, y: 640 }
    }
  },
  {
    id: '03-natalie', status: 'review', theme: 'snapshot',
    quote: '“I *PASSED*!”',
    who: '— Natalie R., SPHR',
    cta: 'Learn About the Certification Prep Program',
    link: PROGRAM_PAGE,
    photo: { mode: 'card', src: P + 'natalie-upscaled-flip.jpg', alt: 'Natalie R. smiling and holding her HRCI exam results', focus: '28% 38%' }
  },
  {
    id: '04-alma', status: 'review', theme: 'burst',
    quote: '“I passed my *SPHR* and *SHRM-SCP* exams!”',
    who: '— Alma L., double certification achiever',
    cta: 'Check Out Prep Program',
    link: PROGRAM_PAGE,
    stamps: ['SPHR', 'SHRM-SCP'],
    photo: {
      mode: 'cutout', src: P + 'alma-cutout-flip.png', // un-mirrored copy
      alt: 'Alma L. looking amazed, holding her HRCI and SHRM results',
      clip: 'polygon(100% 0, 0 0, 0 100%, 100% 100%, 100% 57%, 76% 57%, 76% 44%, 100% 44%)', // trims a stray ornament right of her hand
      '1080x1080': { w: 900, x: 0, y: 399 },
      '1200x628': { w: 800, x: 400, y: 23 },
      '300x250': { w: 250, x: 70, y: 62 },
      '300x600': { w: 400, x: -30, y: 300 },
      '160x600': { w: 260, x: -40, y: 405 },
      '728x90': { w: 140, x: 420, y: -10 },
      '970x250': { w: 420, x: 540, y: -20 },
      '1080x1920': { w: 1250, x: 0, y: 974 }
    }
  },
  {
    id: '05-alma', status: 'review', theme: 'review',
    quote: '“You won\'t find a more *comprehensive*, *supportive*, and *effective* program!”',
    who: '— Alma L., SPHR and SHRM-SCP',
    cta: 'View Details',
    link: PROGRAM_PAGE,
    photo: {
      mode: 'cutout', src: P + 'alma-cutout-flip.png', // un-mirrored copy
      alt: 'Alma L. looking amazed, holding her HRCI and SHRM results',
      clip: 'polygon(100% 0, 0 0, 0 100%, 100% 100%, 100% 57%, 76% 57%, 76% 44%, 100% 44%)',
      '1080x1080': { w: 1000, x: 0, y: 70 },
      '1200x628': { w: 720, x: 480, y: 83 },
      '300x250': { w: 230, x: 80, y: 0 },
      '300x600': { w: 380, x: -40, y: 150 },
      '160x600': { w: 250, x: -50, y: 210 },
      '728x90': { w: 140, x: 420, y: -10 },
      '970x250': { w: 400, x: 570, y: -20 },
      '1080x1920': { w: 1000, x: 0, y: 330 }
    }
  },
  {
    id: '06-robby', status: 'review', theme: 'light',
    quote: '“The instructors were *excellent*. Thank you, HR.com!”',
    who: '— Robby P., aPHR',
    cta: 'Get Certification Prep Info',
    link: PROGRAM_PAGE,
    bigWord: 'THANK|YOU',
    photo: {
      mode: 'cutout', src: P + 'robby-cutout.png',
      alt: 'Robby P. smiling and holding his HRCI exam results',
      clip: 'polygon(0 0, 100% 0, 100% 70%, 93% 72%, 93% 100%, 23% 100%, 17% 96%, 0 96%)', // trims sofa remnants at the bottom corners
      '1080x1080': { w: 560, x: 562, y: 333 },
      '1200x628': { w: 440, x: 792, y: 41 },
      '300x250': { w: 150, x: 150, y: 50 },
      '300x600': { w: 240, x: 70, y: 318 },
      '160x600': { w: 170, x: -5, y: 372 },
      '728x90': { w: 100, x: 445, y: -6 },
      '970x250': { w: 220, x: 740, y: 0 },
      '1080x1920': { w: 760, x: 360, y: 960 }
    }
  },
  {
    id: '07-alicia', status: 'review', theme: 'swirl',
    quote: '“HR.com made the process feel *manageable*.”',
    who: '— Alicia F., PHR',
    cta: 'See Certification Prep Program',
    link: PROGRAM_PAGE,
    bigWord: 'manageable.',
    photo: {
      mode: 'cutout', src: P + 'alicia-cutout.png',
      alt: 'Alicia F. smiling and holding her HRCI exam results',
      '1080x1080': { w: 620, x: 0, y: 249 },
      '1200x628': { w: 470, x: 0, y: -2 },
      '300x250': { w: 130, x: 0, y: 76 },
      '300x600': { w: 250, x: -20, y: 300 },
      '160x600': { w: 170, x: -10, y: 372 },
      '728x90': { w: 100, x: 440, y: -6 },
      '970x250': { w: 220, x: 0, y: -40 },
      '1080x1920': { w: 760, x: 0, y: 901 }
    }
  },
  {
    id: '08-karitza', status: 'review', theme: 'arch',
    quote: '“HR.com helped me pass my aPHR on the *first try*!”',
    who: '— Karitza B., aPHR',
    cta: 'View aPHR Courses',
    link: 'https://www.hr.com/en/certifications/hrci_shrm_prep_courses/aphr-instructor-led-courses_iphdqgfw.html',
    bigWord: 'FIRST|TRY!',
    photo: {
      mode: 'cutout', src: P + 'karitza-cutout-flip.png', // un-mirrored copy
      alt: 'Karitza B. holding her HRCI aPHR exam results',
      // positions are relative to the arch window
      '1080x1080': { w: 560, x: -30, y: -40 },
      '1200x628': { w: 400, x: -30, y: -30 },
      '300x250': { w: 140, x: -10, y: -10 },
      '300x600': { w: 240, x: -15, y: -20 },
      '160x600': { w: 150, x: -10, y: -10 },
      '728x90': { w: 100, x: -5, y: -10 },
      '970x250': { w: 200, x: -12, y: -15 },
      '1080x1920': { w: 760, x: -40, y: -140 }
    }
  },
  {
    id: '09-pass-rate', status: 'review', theme: 'stat',
    stat: '95.6%',
    headline: 'PASS RATE!',
    sub: 'Get superior instructor-led prep|for your HR certification exam',
    cta: 'Learn More',
    link: PROGRAM_PAGE
  },
  {
    id: '10-guarantee', status: 'review', theme: 'guarantee',
    headline: 'WE GUARANTEE YOU|*PASS YOUR EXAM!*',
    stat: '95.6%',
    statLabel: 'Pass Rate!',
    sub: 'On instructor-led courses',
    cta: 'View Details',
    link: PROGRAM_PAGE
  },
  {
    id: '11b-next', status: 'option B', theme: 'next2',
    headline: '*95.6% PASS!*|YOU COULD BE NEXT.',
    sub: 'Instructor-led certification prep from HR.com.',
    tag: 'SHRM & HRCI',
    cta: 'Learn More',
    link: PROGRAM_PAGE,
    /* Faces of the program's own graduates, cropped from the testimonial photos.
       s = rendered width of the source inside a 200px circle, x/y = offset that centres the face. */
    faces: [
      { src: P + 'rochelle-cutout-full.png', s: 560, x: -90, y: -108 },
      { src: P + 'natalie-upscaled-flip.jpg', s: 300, x: -12, y: -95 },
      { src: P + 'alma-cutout-flip.png', s: 640, x: -181, y: -41 },
      { src: P + 'robby-cutout.png', s: 430, x: -130, y: -15 },
      { src: P + 'alicia-cutout.png', s: 380, x: -35, y: -111 },
      { src: P + 'karitza-cutout-flip.png', s: 280, x: -58, y: -34 }
    ]
  }
];
