export const brand = {
  short: 'BACR',
  name: 'Bodija Advanced Centre for Rehabilitation',
  tagline: 'Rehabilitation, coordinated around you.',
  location: 'Bodija, Ibadan, Oyo State, Nigeria',
}

/* The header shows exactly six links (the brief's centred nav); Home,
   How It Works, Referrers and Book live in the footer and CTA band. */
export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Children', to: '/children' },
  { label: 'Adults', to: '/adults' },
  { label: 'Our Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
]

/* Footer columns: the routes the header no longer fits, plus Home. */
export const footerNav = {
  explore: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'How It Works', to: '/how-it-works' },
    { label: 'Children', to: '/children' },
  ],
  more: [
    { label: 'Adults', to: '/adults' },
    { label: 'Our Team', to: '/team' },
    { label: 'Referrers', to: '/referrers' },
    { label: 'Contact', to: '/contact' },
  ],
}

export const hero = {
  eyebrow: 'Bodija Advanced Centre for Rehabilitation',
  headline: 'Rehabilitation, coordinated around you.',
  paragraphs: [
    // Opens like a welcome, not a directory entry: locality first, plain
    // words for "multidisciplinary", no acronym definition (the full name
    // lives in the header, footer and About page).
    'BACR is a rehabilitation centre in Bodija, Ibadan, where specialists work together to care for children and adults.',
    'We bring together experienced professionals who listen to your needs, build the right plan around them, and help you make meaningful progress towards greater function, independence and participation.',
  ],
  primaryCta: { label: 'Book an Assessment', to: '/book' },
  secondaryCta: { label: 'Contact BACR', to: '/contact' },
  trust: [
    'Multidisciplinary Care',
    'Coordinated Rehabilitation',
    'Measuring Progress',
  ],
}

export const doneDifferently = {
  kicker: 'Rehabilitation, Done Differently.',
  headline: 'Rehabilitation is more than a series of therapy sessions.',
  paragraphs: [
    'At BACR, we look at the person as a whole — what is affecting function, what matters to you or your family, what support is needed and how different professionals can work together to achieve better outcomes.',
    'Whether you need one specialist or several, your care is coordinated around your needs.',
  ],
  pullQuote: 'One patient. One coordinated journey.',
}

export const approach = {
  kicker: 'Our Approach',
  headline: 'Care that connects.',
  paragraphs: [
    'Many rehabilitation needs cross professional boundaries.',
    'A child may need support with communication, behaviour and motor development. An adult recovering from neurological injury may need physiotherapy, occupational therapy and communication rehabilitation.',
    'At BACR, you don’t have to manage them on your own.',
    'Our multidisciplinary approach brings the right professionals together around you.',
    'Our model is built around four principles:',
  ],
  principles: [
    {
      title: 'Safety',
      text: 'We identify risks early and make sure patients get the right clinical attention.',
    },
    {
      title: 'Coordination',
      text: 'We connect the different professionals involved in your care.',
    },
    {
      title: 'Individualisation',
      text: 'We build your rehabilitation programme around your goals, abilities and circumstances.',
    },
    {
      title: 'Measurement',
      text: 'We monitor progress and use outcomes to guide rehabilitation.',
    },
  ],
}

export const howItWorks = {
  kicker: 'How BACR Works',
  headline: 'We guide you through the process.',
  intro:
    "You don't need to arrive with a diagnosis or know exactly which professional you need.",
  steps: [
    {
      title: 'Understand',
      text: 'We begin by listening to your concerns, your goals and the difficulties you or your child are experiencing.',
    },
    {
      title: 'Assess',
      text: 'We work out what needs assessing and connect you with the right clinical professionals.',
    },
    {
      title: 'Plan',
      text: 'We bring your findings together to build a plan around your needs and priorities.',
    },
    {
      title: 'Rehabilitate',
      text: 'Our clinicians deliver structured, goal-directed rehabilitation tailored to you.',
    },
    {
      title: 'Measure & Review',
      text: 'We track your progress throughout and adjust your programme as your needs change.',
    },
  ],
}

export const services = {
  kicker: 'Rehabilitation',
  headline: 'Our Rehabilitation Services',
  // No intro in the PRD — this section opens straight on the service list.
  // (The old site repeated doneDifferently's closing sentence here.)
  items: [
    {
      slug: 'physical-mobility',
      icon: 'activity',
      title: 'Physical & Mobility Rehabilitation',
      text: 'Helping children and adults improve movement, strength, balance, mobility and physical function.',
      listLabel: 'Our physiotherapy services may support people experiencing difficulties with:',
      bullets: [
        'Movement and mobility',
        'Balance and coordination',
        'Strength and endurance',
        'Walking and transfers',
        'Physical function',
        'Recovery following injury or illness',
        'Neurological conditions',
        'Functional participation',
      ],
    },
    {
      slug: 'occupational-functional',
      icon: 'hand',
      title: 'Occupational & Functional Rehabilitation',
      text: 'Helping people become more independent in the activities that matter in everyday life.',
      listLabel: 'Occupational therapy may address:',
      bullets: [
        'Activities of daily living',
        'Fine motor skills',
        'Upper-limb function',
        'Functional independence',
        'Cognitive and functional skills',
        'School and work participation',
        'Home and environmental needs',
        'Routines and meaningful activities',
      ],
    },
    {
      slug: 'communication-hearing',
      icon: 'chat',
      title: 'Communication & Hearing Rehabilitation',
      text: 'Supporting communication, listening, speech, language and related functional needs across the lifespan.',
      listLabel: 'Our services include:',
      bullets: [
        'Speech and language rehabilitation',
        'Communication assessment and intervention',
        'Swallowing and feeding support',
        'Hearing assessment and rehabilitation',
        'Hearing technology',
        'Listening and communication support',
      ],
    },
    {
      slug: 'developmental-behavioural',
      icon: 'brain',
      title: 'Developmental & Behavioural Rehabilitation',
      text: 'Supporting children whose development, behaviour or participation may be affecting everyday life, learning or relationships.',
      listLabel: 'Our multidisciplinary approach may address:',
      bullets: [
        'Developmental concerns',
        'Behaviour and self-regulation',
        'Attention and participation',
        'Learning-related challenges',
        'Social communication',
        'Functional routines',
        'Family and caregiver support',
      ],
    },
    {
      slug: 'psychological-support',
      icon: 'heart',
      title: 'Psychological Support',
      text: 'Rehabilitation is not only physical. Emotional and psychological factors can influence participation, adjustment, relationships and progress.',
      listLabel: '',
      bullets: [],
      note: 'Where appropriate, psychological support can form part of a coordinated rehabilitation pathway.',
    },
  ],
}

// A home-page summary of the conditions already named in the PRD's service
// and audience lists. Exact wording from those lists — no new claims.
export const supportedConditions = [
  'Movement and mobility',
  'Balance and coordination',
  'Walking and transfers',
  'Activities of daily living',
  'Speech and language difficulties',
  'Hearing and listening difficulties',
  'Swallowing and feeding support',
  'Developmental concerns',
  'Behaviour and self-regulation',
  'Attention and participation',
]

export const children = {
  kicker: 'For Children',
  headline: 'Helping children develop, participate and thrive.',
  paragraphs: [
    'Every child develops differently. When concerns arise, understanding what is happening early can make a meaningful difference.',
    'BACR provides coordinated rehabilitation for children with developmental, communication, behavioural, physical, sensory and functional needs.',
    'We work with children and families to understand strengths, spot where support is needed and set practical goals.',
  ],
  listLabel: 'We can support children with:',
  items: [
    'Developmental concerns',
    'Speech and language difficulties',
    'Hearing and listening difficulties',
    'Motor and movement difficulties',
    'Fine motor and functional challenges',
    'Behaviour and self-regulation',
    'Attention and participation',
    'Feeding and swallowing',
    'School readiness and participation',
    'Multiple or complex developmental needs',
  ],
  exploreCta: { label: "Explore Children's Rehabilitation", to: '/children' },
}

export const adults = {
  kicker: 'For Adults',
  headline: 'Supporting recovery, independence and participation.',
  paragraphs: [
    'Illness, injury, neurological conditions and other health challenges can affect how a person moves, communicates, thinks, works and participates in everyday life.',
    'BACR provides coordinated rehabilitation designed around your goals and functional needs.',
  ],
  listLabel: 'We support adults experiencing:',
  items: [
    'Mobility and balance difficulties',
    'Neurological and physical rehabilitation needs',
    'Functional limitations',
    'Communication difficulties',
    'Hearing and listening difficulties',
    'Difficulties with daily activities',
    'Reduced independence',
    'Recovery following injury or illness',
  ],
  exploreCta: { label: 'Explore Adult Rehabilitation', to: '/adults' },
}

export const careCoordinator = {
  kicker: 'Your Care Coordinator',
  headline: 'Someone is keeping the whole picture in view.',
  paragraphs: [
    'When your rehabilitation involves more than one professional, coordination matters.',
    'At BACR, our Clinical Case Coordination model helps keep the different parts of your rehabilitation journey connected.',
  ],
  listLabel: 'Your Clinical Case Coordinator helps you to:',
  items: [
    'Understand your initial concerns',
    'Guide you to the right clinical pathway',
    'Coordinate assessments and appointments',
    'Connect the professionals involved in your care',
    'Help keep your rehabilitation plan on track',
    'Coordinate multidisciplinary reviews where required',
    'Help identify barriers or delays',
    'Support communication with you and your family',
    'Coordinate discharge and follow-up',
  ],
  note: 'Your clinicians remain responsible for all clinical assessments and treatment decisions.',
  quote: 'The clinicians own the clinical care. The coordinator keeps the journey connected.',
}

export const multidisciplinary = {
  kicker: 'Multidisciplinary Care',
  headline: "When one professional isn't enough.",
  paragraphs: [
    'Some rehabilitation needs are best addressed by one clinical discipline.',
    'Others require several professionals working together.',
    'At BACR, multidisciplinary care may bring together professionals from areas such as:',
  ],
  disciplines: [
    'Physiotherapy',
    'Occupational Therapy',
    'Speech & Language Therapy',
    'Audiology',
    'Behavioural Therapy',
    'Psychological Support',
    'Medical & Rehabilitation Oversight',
  ],
  note: 'The team works around the patient’s goals — no one should have to navigate separate services alone.',
}

export const rehabPlan = {
  kicker: 'Your Rehabilitation Plan',
  headline: 'A plan built around what matters.',
  intro: 'After assessment, we structure your rehabilitation programme around your individual needs.',
  listLabel: 'Your plan may define:',
  items: [
    'Your main rehabilitation goals',
    'The areas requiring intervention',
    'The professionals involved',
    'Recommended frequency and duration',
    'Treatment priorities',
    'Home or caregiver activities',
    'Progress measures',
    'Review points',
    'Discharge and follow-up plans',
  ],
  closing: 'As you progress, your plan can change with you.',
}

export const measuring = {
  kicker: 'Measuring Progress',
  headline: 'Rehabilitation should lead somewhere.',
  paragraphs: [
    'We believe rehabilitation should be purposeful and measurable.',
    'Rather than simply counting therapy sessions, we look at meaningful changes in function and participation.',
    "Depending on your needs, we may monitor:",
  ],
  items: [
    'Functional ability',
    'Independence',
    'Communication',
    'Mobility',
    'Participation',
    'Development',
    'Behaviour',
    'Listening and communication',
    'Patient and family goals',
  ],
  closing: 'We review progress regularly so rehabilitation stays focused on what matters.',
}

export const safety = {
  kicker: 'Safety First',
  headline: 'Good rehabilitation begins with safe care.',
  paragraphs: [
    'Before your rehabilitation progresses, we consider clinical risk and complexity, and whether additional medical or specialist input is required.',
    'If a concern falls outside the right pathway, we make sure you get the right escalation or referral.',
  ],
  closing: 'Your safety comes before treatment.',
}

export const families = {
  kicker: 'For Families & Caregivers',
  headline: 'You are part of the rehabilitation team.',
  paragraphs: [
    'For children and adults who depend on family members or caregivers, rehabilitation does not stop when the appointment ends.',
    'Where appropriate, we involve families and caregivers in:',
  ],
  items: [
    'Understanding the rehabilitation goals',
    'Supporting activities at home',
    'Understanding progress',
    'Identifying challenges',
    'Preparing for transitions and discharge',
    'Maintaining progress beyond the centre',
  ],
  closing: 'We aim to give families practical understanding, not simply instructions.',
}

export const about = {
  kicker: 'About BACR',
  headline: 'Advancing rehabilitation through coordinated care.',
  paragraphs: [
    'BACR was founded to offer a different kind of rehabilitation experience — one where clinical expertise, coordination and measurable outcomes come together.',
    'We believe people should not have to navigate fragmented rehabilitation systems on their own.',
    'BACR brings multidisciplinary expertise together in a structured clinical model built around you.',
  ],
  goalLabel: 'Our goal is simple:',
  goal: 'To help people achieve greater function, independence and participation through safe, coordinated and purposeful rehabilitation.',
}

export const referrers = {
  kicker: 'For Referrers',
  headline: 'A rehabilitation partner you can trust.',
  paragraphs: [
    'BACR works with physicians, hospitals, schools, healthcare professionals and other referral partners.',
    'We provide structured rehabilitation pathways with multidisciplinary coordination, clinical documentation and ongoing communication where appropriate.',
  ],
  headline2: 'Refer a patient to BACR',
  text: 'Not sure which discipline is right? Refer the patient to BACR — we’ll assess their needs and determine the most appropriate pathway.',
}

export const team = {
  kicker: 'Our Team',
  headline: 'Different disciplines. One patient.',
  intro:
    'BACR brings together professionals across rehabilitation and related areas — each working within their professional scope, all collaborating around your needs.',
  listLabel: 'Our team includes professionals in:',
  items: [
    'Physiotherapy',
    'Occupational Therapy',
    'Speech & Language Therapy',
    'Audiology',
    'Behavioural and Developmental Care',
    'Psychological Support',
    'Clinical Case Coordination',
    'Medical and Rehabilitation Oversight',
  ],
}

export const faq = {
  // PRD heading is "FREQUENTLY ASKED QUESTIONS" with no sub-headline; the old
  // site's invented "Questions, answered." is dropped.
  headline: 'Frequently Asked Questions',
  items: [
    {
      q: 'Do I need a referral to come to BACR?',
      a: 'You can contact BACR directly. If you’re not sure which professional you need, our clinical coordination process can help you find the right next step.',
    },
    {
      q: 'What happens at my first visit?',
      a: 'We start by understanding your concerns and working out the right clinical pathway. Depending on your needs, you may see a specialist or have a multidisciplinary assessment.',
    },
    {
      q: 'Do I need to know which therapist I need?',
      a: 'No. You tell us what you are experiencing. We help determine what you need next.',
    },
    {
      q: 'Can my child see more than one professional?',
      a: "Yes. Where a child's needs span multiple areas, BACR can coordinate care across the relevant professionals.",
    },
    {
      q: 'Can adults receive multidisciplinary rehabilitation?',
      a: 'Yes. Adults with complex or multiple rehabilitation needs may benefit from coordinated care involving several disciplines.',
    },
    {
      q: 'How long will rehabilitation take?',
      a: "There's no single answer. Rehabilitation duration depends on your needs, goals, clinical condition and progress, and we review your plan as you go.",
    },
    {
      q: 'Will I receive a rehabilitation plan?',
      a: 'When structured rehabilitation is needed, your clinical team develops an individualised plan from the assessment findings and the goals you agree.',
    },
    {
      q: 'How do you measure progress?',
      a: 'We track progress using appropriate clinical and functional measures, alongside the goals that matter to you and your family.',
    },
  ],
}

export const journey = {
  kicker: 'Start Your Journey',
  headline: "You don't have to figure it out alone.",
  text: 'Whether you are seeking support for yourself, your child or someone you care for, the first step is simply to tell us what is happening. We\u2019ll help you understand the next step.',
  primary: { label: 'Book an Assessment', to: '/book' },
  secondary: { label: 'Make a Referral', to: '/referrers' },
  tertiary: { label: 'Contact BACR', to: '/contact' },
}

export const booking = {
  headline: 'Book an Assessment',
  subtext:
    'Whether you are seeking support for yourself, your child or someone you care for, the first step is simply to tell us what is happening.',
  submitLabel: 'Submit Enquiry',
  fields: {
    serviceOptions: [
      'Physical & Mobility Rehabilitation',
      'Occupational & Functional Rehabilitation',
      'Communication & Hearing Rehabilitation',
      'Developmental & Behavioural Rehabilitation',
      'Psychological Support',
      'Not Sure',
    ],
    ageGroupOptions: ['Child', 'Adult', 'Elderly'],
    contactMethodOptions: ['Phone', 'Email', 'WhatsApp'],
  },
}

export const contact = {
  // PRD: "CONTACT US"
  headline: 'Contact Us',
  holdingNote:
    'We are publishing direct contact details shortly. In the meantime, send an assessment enquiry and we will come back to you.',
  locationLabel: 'Location',
  hoursLabel: 'Opening Hours',
  directionsLabel: 'Get Directions',
}

export const footer = {
  // The PRD footer is: name, tagline, the 9 nav links, copyright — nothing else.
  // Social + legal links were all href:'#' dead placeholders, so they're dropped
  // until real URLs exist rather than shipped as non-links.
  copyright: '© Bodija Advanced Centre for Rehabilitation. All rights reserved.',
}
