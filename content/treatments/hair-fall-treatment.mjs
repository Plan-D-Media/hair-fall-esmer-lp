/* Hair Fall / Hair Loss page copy. Build: node tools/build-treatment.mjs hair-fall-treatment
   Slots are described by TreatmentContent in tools/build-treatment.mjs.
   *asterisks* mark the italic accent. [Bracketed] text is waiting for ESMER. */

const GFC_PHOTO = { src: 'images/hair-gfc-treatment.jpg', width: 1536, height: 1497 };
const SCALP_PHOTO = { src: 'images/plan-hair-care.webp', width: 1131, height: 1391 };
const MICRONEEDLING_PHOTO = { src: 'images/tech-06-microneedling.jpg', width: 581, height: 500 };
const CONSULTATION_PHOTO = { src: 'images/treat-womens-wellness.webp', width: 1400, height: 788 };

/** @type {import('../../tools/build-treatment.mjs').TreatmentContent} */
export default {
  slug: 'hair-fall-treatment',

  meta: {
    title: 'Hair Fall & Hair Loss Treatment in Kolkata | GFC, PRP | ESMER',
    description: 'Hair fall and hair loss treatment off Park Street, Kolkata. Scalp assessed first, then GFC, PRP, microneedling or a transplant consultation. Book a consultation.'
  },

  hero: {
    h1: ['Hair Fall & Hair Loss', 'Treatment in Kolkata,', 'Starting with the Cause'],
    sub: 'Hair fall has many causes, so treatment starts with an assessment of your scalp and history. Then GFC, PRP, microneedling or a hair transplant consultation, as suited.',
    chips: ['Hair Fall', 'Thinning', 'Low Density', 'Receding Hairline'],
    badgeTitle: 'Scalp assessed first',
    badgeSub: 'Dermatologists & a plastic surgeon',
    imageAlt: 'Doctor assessing the scalp at ESMER, Kolkata'
  },

  trustDoctors: '6 WBMC-registered doctors',

  ribbon: [
    'Hair Fall', 'Thinning', 'Low Density', 'Widening Part', 'Receding Hairline', 'Thinning Crown', 'GFC', 'PRP',
    'Microneedling with Exosomes', 'Hair Transplant', 'Scalp Assessment', 'Trichology', 'Doctor-Led'
  ],

  services: {
    eyebrow: 'CONCERNS',
    h2: 'Hair care that *starts with the cause*',
    intro: 'GFC usually needs 6–8 sessions, depending on your hair. Your doctor confirms the right option after assessing your scalp.',
    tiles: [
      {
        badge: 'CONCERN',
        title: 'Hair Fall & Thinning',
        line: 'Assessed first, then treated with GFC, PRP or microneedling as suited.',
        chips: ['GFC / PRP', '6–8 sessions'],
        image: GFC_PHOTO,
        imageAlt: 'GFC or PRP session on the scalp'
      },
      {
        badge: 'CONCERN',
        title: 'Low Density',
        line: 'For hair that feels thinner overall.',
        chips: ['Density'],
        // Replaces treat-hair.webp, whose split image reads as a before/after
        image: SCALP_PHOTO,
        imageAlt: 'Scalp close-up showing hair density'
      },
      {
        badge: 'CONCERN',
        title: 'Early Hair Loss',
        line: 'For the first signs of thinning or a widening part.',
        chips: ['Early signs'],
        imageAlt: 'Early thinning at the parting'
      },
      {
        badge: 'PROCEDURE',
        title: 'Hair Transplant',
        line: 'For a receding hairline, thinning crown or patchy loss, under local anaesthesia.',
        chips: ['Receding hairline', 'Thinning crown', 'Plastic surgeon'],
        imageAlt: 'Hair transplant consultation'
      }
    ],
    ctaText: 'Not sure why your hair is falling? Start with a scalp assessment.'
  },

  technology: {
    h2: 'The *treatments* your doctor works with',
    intro: 'Each is used only after your scalp is assessed, and only if it suits the cause of your hair loss.',
    cards: [
      {
        device: 'GFC / PRP',
        title: 'Hair fall & thinning',
        line: 'Growth factors concentrated from a small sample of your own blood, applied to the scalp.',
        image: GFC_PHOTO,
        imageAlt: 'Doctor treating the scalp at the hairline with a fine syringe'
      },
      {
        device: 'Microneedling with Exosomes',
        title: 'Weak follicles & density',
        line: 'Microneedling on the scalp, combined with exosomes, over a course of sessions.',
        image: MICRONEEDLING_PHOTO,
        imageAlt: 'Microneedling device at ESMER Skin and Wellness'
      },
      {
        device: 'Hair Transplant',
        title: 'Advanced hair loss',
        line: 'Follicles moved from the back or sides of the scalp to thinning areas, in one session of 4–8 hours.',
        image: CONSULTATION_PHOTO,
        imageAlt: 'Doctor talking to a patient before a procedure'
      }
    ]
  },

  how: [
    'Meet a doctor. Talk through your hair fall, health and family history.',
    'Scalp and pattern of loss examined; blood tests advised if needed.',
    'GFC, PRP, microneedling or transplant, with sessions and cost.',
    'Treatment with reviews to track progress over the months.'
  ],

  doctors: {
    intro: "Hair fall is assessed by ESMER's dermatologists, and hair transplants are planned with a plastic surgeon. All are registered with the West Bengal Medical Council.",
    names: ['Dr Avik Ghosh', 'Dr V.S. Rathore', 'Dr Nisha', 'Dr Ishad Aggarwal', 'Dr Farhat Fatima', 'Dr Nidhi Jindal']
  },

  faq: [
    {
      label: 'CONSULTATION & COST',
      items: [
        {
          q: 'What happens at the first consultation?',
          a: 'Your doctor examines your scalp and pattern of hair loss, and asks about your health, diet, stress and family history to find the likely cause.'
        },
        {
          q: 'Will I need blood tests?',
          a: 'Sometimes. Your doctor may advise tests to look for causes such as thyroid or iron problems before starting treatment.'
        },
        {
          q: 'How much does hair fall treatment cost?',
          a: 'It depends on the treatment and the number of sessions, so the exact figure is in your plan after the consultation. [GFC: ₹X per session]'
        }
      ]
    },
    {
      label: 'TREATMENT & SAFETY',
      items: [
        {
          q: 'What is GFC, and how is it different from PRP?',
          a: 'Both are prepared from a small sample of your own blood. GFC uses concentrated growth factors; PRP uses platelet-rich plasma. Your doctor advises which suits you.'
        },
        {
          q: 'How many sessions will I need?',
          a: 'GFC usually needs 6–8 sessions, depending on your hair. Your doctor reviews progress along the way.'
        },
        {
          q: 'Is GFC safe?',
          a: 'It is prepared from your own blood. Mild scalp tenderness can occur after a session; your doctor explains any side effects before you start.'
        },
        {
          q: 'Is there any downtime?',
          a: 'Minimal to none for GFC and PRP. Most people return to their routine the same day.'
        },
        {
          q: 'When is a hair transplant considered?',
          a: 'For advanced loss, a receding hairline or a thinning crown. It is usually one session of 4–8 hours under local anaesthesia, with 3–7 days of downtime.'
        }
      ]
    },
    {
      label: 'VISITING',
      items: [
        {
          q: 'When will I see results?',
          a: 'Hair responds slowly, so changes build over months rather than weeks. Your doctor reviews progress at each follow-up.'
        },
        { q: 'Where is ESMER, and when can I visit?', a: null }
      ]
    }
  ],

  // The sixth option, the seasonal plan, stays in the page as it is
  concerns: [
    'Hair fall or thinning', 'Low hair density', 'Receding hairline', 'Hair transplant consultation',
    'Not sure, I need advice'
  ]
};
