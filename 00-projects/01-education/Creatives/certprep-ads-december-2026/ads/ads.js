/* HR Cert Prep display ads, December 2026: single source of truth.
   Copy is word for word from the Google Doc. In copy strings, *word* only marks the highlight colour
   and '|' marks a line break that is in the doc.
   theme     -> layout builder in index.html + styles in ads.css (.t-<theme>)
   bigWord   -> oversized type; words taken from the ad's own copy ('|' = line break)
   stamps    -> tick stickers; text taken from the ad's own copy
   photo     -> mode 'cutout' (transparent PNG placed by w/x/y per size) or 'card' (framed photo)
   link      -> null = new program page, URL still to come */
window.SIZES = ['1080x1080', '1200x628'];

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
      '1200x628': { w: 560, x: 640, y: -16 }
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
      '1200x628': { w: 770, x: 450, y: 58 }
    }
  },
  {
    id: '03-natalie', status: 'review', theme: 'snapshot',
    quote: '“I *PASSED*!”',
    who: '— Natalie R., SPHR',
    cta: 'Learn About the Certification Prep Program',
    link: PROGRAM_PAGE,
    photo: { mode: 'card', src: P + 'natalie-upscaled.jpg', alt: 'Natalie R. smiling and holding her HRCI exam results', focus: '72% 38%' }
  },
  {
    id: '04-alma', status: 'review', theme: 'burst',
    quote: '“I passed my *SPHR* and *SHRM-SCP* exams!”',
    who: '— Alma L., double certification achiever',
    cta: 'Check Out Prep Program',
    link: PROGRAM_PAGE,
    stamps: ['SPHR', 'SHRM-SCP'],
    photo: {
      mode: 'cutout', src: P + 'alma-cutout.png',
      alt: 'Alma L. looking amazed, holding her HRCI and SHRM results',
      clip: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 57%, 24% 57%, 24% 44%, 0 44%)', // trims a stray ornament left of her hand
      '1080x1080': { w: 900, x: 180, y: 399 },
      '1200x628': { w: 800, x: 400, y: 23 }
    }
  },
  {
    id: '05-alma', status: 'review', theme: 'review',
    quote: '“You won\'t find a more *comprehensive*, *supportive*, and *effective* program!”',
    who: '— Alma L., SPHR and SHRM-SCP',
    cta: 'View Details',
    link: PROGRAM_PAGE,
    photo: {
      mode: 'cutout', src: P + 'alma-cutout.png',
      alt: 'Alma L. looking amazed, holding her HRCI and SHRM results',
      clip: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 57%, 24% 57%, 24% 44%, 0 44%)',
      '1080x1080': { w: 1000, x: 80, y: 70 },
      '1200x628': { w: 720, x: 480, y: 83 }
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
      '1200x628': { w: 440, x: 792, y: 41 }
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
      '1200x628': { w: 470, x: 0, y: -2 }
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
      mode: 'cutout', src: P + 'karitza-cutout.png',
      alt: 'Karitza B. holding her HRCI aPHR exam results',
      // positions are relative to the arch window
      '1080x1080': { w: 560, x: -30, y: -40 },
      '1200x628': { w: 400, x: -30, y: -30 }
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
      { src: P + 'natalie-upscaled.jpg', s: 300, x: -88, y: -95 },
      { src: P + 'alma-cutout.png', s: 640, x: -259, y: -41 },
      { src: P + 'robby-cutout.png', s: 430, x: -130, y: -15 },
      { src: P + 'alicia-cutout.png', s: 380, x: -35, y: -111 },
      { src: P + 'karitza-cutout.png', s: 280, x: -22, y: -34 }
    ]
  }
];
