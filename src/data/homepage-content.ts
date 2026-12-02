/**
 * Homepage Content - The Golden Copy
 * All text, headlines, and copy for the homepage
 * This ensures content integrity and makes updates instant
 */

/** The booking button, everywhere on the site (hero, header, menu, between sections). */
export const BOOK_BUTTON = "Book a free call";

/**
 * The hero (Bart, 2 Dec, after Martin's workshop and three Fable rounds): his
 * newsletter line as the headline, the subhead that was already live. Martin's
 * "Get your athlete body back. And keep it this time." was built beside it and
 * not picked.
 */
const HERO = {
  size: "large" as const,
  headline: "Get in shape",
  highlightedText: "one last time.",
  lead: "",
  subheadline: "Six months, one-to-one, for founders who played sports and can lose the weight, but can't keep it off.",
  underlined: "",
  ctaText: BOOK_BUTTON,
  ctaNote: "45-minute video call",
};


export const HOMEPAGE_CONTENT = {
  hero: HERO,

  /** The client line under the hero button: proof that it held. */
  heroQuote: {
    text: "I said I wanted you to be the last coach I ever needed. You totally delivered.",
    caption: "Client, 18 months after we worked together",
    image: "/images/testimonials/dm-22-c.webp",
    alt: "A client's message: eight days in Hawaii, breakfast buffets, one workout, and he gained nothing. He couldn't have done that before our work together 18 to 24 months ago. He said he wanted Bart to be the last coach he ever needed, and Bart delivered.",
  },

  scene: {
    label: "The trigger",
    title: "Something this year made you look.",
    moments: "Maybe it was blood work worse than last year, a friend your age who didn't make it, or a photo you didn't know was being taken.",
    paragraphs: [
      "Meanwhile your kids are calling you into the pool, and you're working out how to get your shirt off without anyone noticing you've gotten a little fluffy.",
      "You played sports, and the body just worked. Then the business took off and took your health with it. You've lost the weight more than once, but every tough stretch at work brought it all back.",
    ],
    closing: "This time, I'm guessing you're not just sick of it. You're worried.",
    message: {
      caption: "Client after finding his old photos",
      image: "/images/testimonials/dm-10-cut-c.webp",
      alt: "A client's message: seeing his old photos reminded him how many times he told himself he'd start something and lose the weight, but there were never any follow-up photos, because he never made progress on his own or in group programs.",
    },
  },

  followUp: {
    label: "The results",
    title: "Former athletes looking like themselves again.",
    intro: "Like you, they thought they knew what they were doing, until work, travel or stress got in the way.",
    photos: [
      { src: "/images/transformations/transformation-1.5bfd0f8b.webp", alt: "Client before and after 24 weeks: leaner, with an athletic build", name: "Drew, 41", role: "Business owner" },
      { src: "/images/transformations/transformation-3.3dba0b99.webp", alt: "Client before and after 24 weeks: a flatter midsection and an athletic frame", name: "David, 45", role: "Entrepreneur" },
      { src: "/images/transformations/transformation-10.219622d2.webp", alt: "Client's back before and after 24 weeks: leaner and more muscular", name: "Mark, 35", role: "Sr. Director of Acquisitions" },
    ],
  },

  why: {
    label: "The pattern",
    title: "Every plan you tried needed a calm week.",
    allIn: "So whenever you got one, you went all in: daily workouts and perfectly clean eating, with no idea how to build muscle and keep it.",
    message: {
      caption: "Back at an old weight, now with muscle",
      image: "/images/testimonials/dm-4-c.webp",
      alt: "A client's message: he can't remember the last time he weighed this much, but he looked nothing like this back then. Zero muscle the last time, at least 7 to 10 years ago.",
    },
    trip: "Then one client dinner turned into four days off the rails, and you were back where you started.",
    closing: "What works is knowing your body well enough to adjust anywhere, not another calm-week plan.",
  },

  realReason: {
    label: "The reason",
    title: "Forget the weight for a second.",
    question: "Why are you really doing this?",
    reasons: [
      { caption: "Keeping up with your kids?", image: "/images/testimonials/dm-6-cut-c.webp", width: 759, height: 884, alt: "A client's message: last summer he could throw his son for a backflip three or four times before he was done. Now he couldn't stop, no pain, not tired, and it was exactly the reason he wanted to change his life." },
      { caption: "Your wife noticing?", image: "/images/testimonials/dm-17-d.webp", width: 762, height: 862, alt: "A client's message: his wife started complimenting his chest and arm muscles, and he wants to be the best husband and father he can be." },
      { caption: "Taking your shirt off on vacation?", image: "/images/testimonials/dm-27-c.webp", width: 903, height: 955, alt: "A client's message from a beach holiday: he feels much more confident on the beach with a slimmer, toned physique and isn't embarrassed to take his shirt off anymore. The narrower waistline and almost gone love handles really helped." },
      { caption: "Walking into a room and getting noticed?", image: "/images/testimonials/dm-14-c.webp", width: 1332, height: 632, alt: "A client's message: 76.3 kg, still going down about 1 kg a week, and three people told him yesterday he looks lean and asked what happened." },
      { caption: "Being the guy others want to look like?", image: "/images/testimonials/dm-12-c.webp", width: 661, height: 400, alt: "A client's message: on the road for six days, in the hotel gym a guy asked how old he was. He said 60, and the guy said he could only hope." },
      { caption: "Seeing yourself in the mirror again?", image: "/images/testimonials/dm-28-c.webp", width: 1137, height: 539, alt: "A client's message: today in the mirror he can see the outline of what he wants to be, and he's trying not to be too proud of himself. Bart replies: stop it, take it all in, you deserve it." },
    ],
    closing: "Whatever your reason, your body should represent the man you are.",
  },

  coach: {
    label: "The coach",
    title: "Who the fuck is Bart?",
  },

  theProgram: {
    label: "The program",
    title: "In six months, you're a new man.",
    intro: "Founder Athlete OS runs in three phases. Each one gets you closer to a body you're proud of, and to keeping it without me.",
    phases: [
      { number: "01", weeks: "Weeks 1–4", name: "The Reset", text: "We find what ended every attempt before and fix it at the source. You eat food you like, train two to four times a week, and the weight starts moving.", win: "Up to 10 lbs down, and your energy back." },
      { number: "02", weeks: "Weeks 5–12", name: "The Build", text: "Your body starts looking athletic again. We test your blood and adjust your food and training to improve it. Restaurants and hotel gyms stop being a problem.", win: "Your clothes fit differently, and people notice." },
      { number: "03", weeks: "Weeks 13–24", name: "The Exit", text: "Vacations, pivots and sick kids still come, and you handle them on your own. Everything you need to keep it going, the training and the food, moves from my head to yours.", win: "You fire me. You own this." },
    ],
    weekly: {
      label: "What you get every week",
      items: [
        { title: "A call with me", text: "The program fixes your body. The calls get your head right." },
        { title: "Between calls", text: "Struggling with anything? I'm one message away." },
        { title: "Stack app", text: "It reads your food, training and sleep together, so you learn how your body works and never cut calories when the real problem is your sleep." },
      ],
    },
    message: {
      caption: "Client's blood work during the Build",
      image: "/images/testimonials/dm-2-c.webp",
      width: 730,
      height: 891,
      crop: 891,
      alt: "A client's lipid panel results: HDL up 4 points, LDL down 43 points, triglycerides down 53 points. His doctor was still trying to talk statins, and he told him he's not done yet.",
    },
  },

  proof: {
    label: "The proof",
    title: "They were skeptical too.",
    intro: "A CFO working across time zones. An entrepreneur running his business from an RV while traveling the country with his family. An operations leader after a real health scare. In their own words.",
    captions: {
      videos: "On camera",
      photos: "Before and after",
      linkedin: "On LinkedIn",
      messages: "Their messages",
      more: "See more",
      less: "See less",
    },
    photos: [
      { src: "/images/transformations/transformation-2.e76c02cb.webp", alt: "Client before and after, a 14-month change: visible abs and an athletic build", name: "Matt", role: "Head of Revenue Enablement" },
      { src: "/images/transformations/transformation-9.22cefe81.webp", alt: "Client before and after, 24 weeks: major fat loss and visible muscle", name: "Arthur", role: "Director of Engineering" },
      { src: "/images/transformations/transformation-4.78a59bb2.webp", alt: "Client before and after, 16 weeks: a leaner, more defined torso", name: "MJ", role: "Co-founder" },
      { src: "/images/transformations/transformation-6.023fe291.webp", alt: "Client before and after, 12 weeks: a slimmer waist and athletic build", name: "Robbert", role: "Fractional CEO" },
      { src: "/images/transformations/transformation-8.dc35624c.webp", alt: "Client before and after, 12 weeks: a flatter stomach and athletic shape", name: "Matt", role: "Founder & CEO" },
      { src: "/images/transformations/transformation-5.64f8cd6f.webp", alt: "Client before and after, 4 weeks: early fat loss and a tighter waist", name: "Robert", role: "Business owner" },
      { src: "/images/transformations/transformation-7.b6909640.webp", alt: "Client before and after, 4 weeks: leaner and more defined", name: "Stan", role: "Performance Director" },
    ],
    messages: [
      { image: "/images/testimonials/dm-25.webp", width: 632, height: 1100, alt: "A client's video of his own back: lats grew, a V-taper now. He writes: first time I am seeing it. Unbelievable." },
      { image: "/images/testimonials/dm-24-c.webp", width: 677, height: 1006, alt: "A client's message: the biggest shift has been mental. He feels hopeful where he felt hopeless, and in control of his eating." },
      { image: "/images/testimonials/dm-1-c.webp", width: 533, height: 1098, alt: "A client's report from his first long business trip on the program: 5 days, 10 to 12 hour workdays, a 5 hour time difference, 3 workouts in a limited gym, and he lost half a kilo." },
      { image: "/images/testimonials/dm-3-c.webp", width: 661, height: 522, alt: "A client's message: you truly changed my life, man. I'm not the same guy anymore, and I'm happier and more confident because of it." },
      { image: "/images/testimonials/dm-21-c.webp", width: 694, height: 742, alt: "A client's message from a ski holiday: better core stability, 8 kg lighter than last time, healthier dishes when eating out, the wine fitted in his calories." },
      { image: "/images/testimonials/dm-23-c.webp", width: 1127, height: 454, alt: "A client's message: 1.7 lbs down in four days of eating, including two nights out." },
      { image: "/images/testimonials/dm-26-c.webp", width: 601, height: 1100, alt: "A client's message: his best round of golf this calendar year, hitting 100 percent of fairways." },
      { image: "/images/testimonials/dm-19.webp", width: 912, height: 1100, alt: "A client's message comparing his measurements now with the last time he weighed the same: his waist is about 3 inches smaller." },
      { image: "/images/testimonials/dm-16-c.webp", width: 659, height: 360, alt: "A client's message: feeling in the groove, exercise is just part of his day now." },
      { image: "/images/testimonials/dm-13-c.webp", width: 655, height: 343, alt: "A client's message: it's amazing how good you feel on a good routine and seeing results. His entire outlook on life shifts." },
      { image: "/images/testimonials/dm-15-c.webp", width: 641, height: 688, alt: "A client's message: so frustrated with eating well and not seeing results, then huge pieces of the puzzle uncovered in one call." },
      { image: "/images/testimonials/dm-20-c.webp", width: 1249, height: 983, alt: "A client's message: live feedback on his form at the start and whenever needed is a unique part of the coaching." },
    ],
  },

  questions: {
    label: "The questions",
    title: "What men ask before they book.",
    items: [
      { question: "I've tried programs before. They never stick.", answer: "Because they were built for someone else's life and held together by someone checking on you. When the checking stopped, so did you. Here, everything is built around your week: the food you already like, restaurants included, 2 to 4 short training sessions, a version for every hotel. We talk every week and fix what isn't working, and by month six you run it without me." },
      { question: "I'll start when things calm down.", answer: "They won't. There's always another launch, another trip, another quarter. That's why we start now: a plan built in a busy week works in every week after it. It takes 2 to 4 short training sessions and one call with me a week." },
      { question: "I travel constantly. How does this work on the road?", answer: "Travel is where most plans fall apart, so it's built in from day one. Every workout has a hotel version, and you snap a photo of any menu in the Stack app to know what to order. We plan each trip on our call before you leave, so you come home on track, not starting over." },
      { question: "Am I too old for this?", answer: "No. Most of the men I coach are 35 to 55. If you played sports, your body remembers, and it comes back faster than you think. Bad back or knee? I build the training around it. And halfway through we test your blood work and adjust to what it shows." },
      { question: "What does it cost?", answer: "It's a serious investment, and it should be: it's the last one you'll make on this. You'll get the exact number on the call, once we both know it's the right fit." },
      { question: "What happens on the Restart Audit?", answer: "45 minutes on a video call, just you and me. You tell me the whole story, and I'll show you what keeps ending your restarts and how to make this one your last. If I'm not the right coach for you, I'll tell you." },
    ],
  },

  quizInvite: {
    label: "The types",
    title: "Not ready to talk yet? Find out which restarter you are.",
    intro: "Every founder I've coached fit one of 4 types:",
    after: "Answer 8 quick questions. In two minutes you'll know which one you are, why your restarts keep ending the same way, and what to do about it this week.",
    types: ["Fair-Weather Racer", "Lost Athlete", "Finish Line Chaser", "Pit Stop Dodger"],
    button: "Discover your type",
    href: "/quiz",
  },

  realLife: {
    label: "Real life",
    title: "This time, the busy week doesn't win.",
    road: "You learn what your body needs and how to give it that anywhere, from a steakhouse with clients to a hotel gym with barely any equipment.",
    adjust: "When a week goes sideways, you adjust instead of starting over.",
    payoff: "Six months from now, your kids want one more throw in the pool, and you've got it in you.",
    closing: "January comes and goes, and there's nothing to restart.",
    messages: [
      {
        caption: "A ski trip, wine included",
        image: "/images/testimonials/dm-21-c.webp",
        width: 694,
        height: 742,
        alt: "A client's message from a ski holiday: better core stability, 8 kg lighter than last time, healthier dishes when eating out, the weekend wine fitted in his calories, and a workout with bands in a poor hotel gym.",
      },
      {
        caption: "At the lake with his sons",
        image: "/images/testimonials/dm-6.webp",
        width: 778,
        height: 1100,
        alt: "A client's message: last summer he could throw his son for a backflip three or four times before he was done. Now he couldn't stop, no pain, not tired, and it was exactly the reason he wanted to change his life.",
      },
    ],
  },

  results: {
    headline: "THEY DIDN'T HAVE TIME EITHER",
    subheadline: "Founders in their forties. Travel, mergers, kids getting sick.",
    sections: {
      transformations: "Client Photos",
      interviews: "Client Interviews",
      dms: "Client DMs",
      testimonials: "Client Testimonials",
    },
  },

  program: {
    title: "FOUNDER\nATHLETE OS",
    subtitle: "Six months. Three phases. One outcome: you never start over again.",
    phases: [
      {
        number: "01",
        title: "The Reset",
        weeks: "Weeks 1-4",
        focus: "IMMEDIATE CONTROL",
        items: [
          "**Nutrition Baseline** — You eat food you actually like. The weight moves anyway.",
          "**Training Baseline** — You build strength and master form. No wasted time in the gym.",
          "**The Pattern** — We find what kills every attempt and cut it off at the source.",
        ],
        win: "Up to 10 lbs down. Energy back. And you finally see why it never stuck.",
      },
      {
        number: "02",
        title: "The Build",
        weeks: "Weeks 5-12",
        focus: "PERFORMANCE UNDER PRESSURE",
        items: [
          "**Physique** — The body starts looking athletic again. Not gym-big. Athlete.",
          "**Travel-Proofing** — Restaurants, airports, hotel gyms. Handled.",
          "**Bloodwork** — Full panel, real analysis. The inside catches up with the outside.",
        ],
        win: "Clothes fit different. People notice. You feel like yourself again.",
      },
      {
        number: "03",
        title: "The Exit",
        weeks: "Weeks 13-24",
        focus: "FULL AUTONOMY",
        items: [
          "**Real Life** — Vacations, pivots, sick kids. The plan holds.",
          "**Your Program** — We eliminate weak points and build the program that outlasts me.",
          "**The Handoff** — The programming, the nutrition calls, the adjustments. All of it moves from my head to yours.",
        ],
        win: "You fire me. You own this.",
      },
    ],
    delivery: {
      heading: "HOW IT RUNS",
      items: [
        "**Weekly Calls** — You and me, every week. The program fixes the body. The calls fix what kept breaking it.",
        "**WhatsApp, 24/7** — Stuck at an airport, staring at a menu, lost a week? Message me. I'm there.",
        "**The App** — Food, training, sleep and steps, connected. It shows you what to fix first, so you're never cutting calories when the real problem is your sleep.",
      ],
    },
  },

  about: {
    title: "WHO THE FUCK",
    subtitle: "IS BART?",
    imageSrc: "/images/home/bart-and-son-2.webp",
    imageAlt: "Bart Cagara with his son",
    subhead: "",
    paragraphs: [
      "By the time I finished college, the athlete in me was long gone.",
      "What came after was a string of failed businesses and diets that left me stuck in a body I wasn't proud of.",
      "So I took a job at a fitness startup, and surrounded by coaches and nutritionists, I rebuilt myself.",
      "I got hooked, started my own coaching business, and since 2019 I've coached over 50 founders. These days I also run Stack, a fitness app for coaches and their clients. And I'm a proud father of this little guy standing next to me.",
      "Coaching men with constant stress and travel taught me that fitness can't take over your life. It has to stay out of the way, so you can execute without worrying your body is falling apart.",
      "**That's how I make sure this is your last restart.**",
      "P.S. Not big on shirtless selfies, but {{transformation-link|here's my before and after}}.",
    ],
    transformationImage: "/images/transformations/bart-transformation.webp",
    credentials: ["Sports Nutritionist", "Performance Coach"],
  },

  finalCta: {
    label: "The decision",
    title: "Make this the last restart.",
    intro: "Six months from now, your business will be further along. Will your body? You know how this goes if nothing changes. You've restarted enough times. If that sits wrong, let's talk.",
  },

  briefing: {
    label: "Founder's Fitness Brief",
    heading: "Not booking today? Fair.",
    body: [
      "Most of the men I coach read for months before they ever said a word.",
      "The Brief is one email a week on making this restart your last.",
    ],
    submitLabel: "Get the Brief",
  },

  objections: [
    {
      question: "I've tried fitness programs before. They never stick.",
      answer: "Because they handed you a plan and never asked why the last three failed. The reason you quit is specific, findable, and it was never discipline. Finding it is half of what the Restart Audit does.",
    },
    {
      question: "I don't have time for a 6-month commitment.",
      answer: "You're already spending the time. The calculating, the renegotiating every meal, the starting over — that's the expensive version. This replaces it with a few hours a week and a plan that fits the calendar you actually have.",
    },
    {
      question: "I travel constantly. How does this work on the road?",
      answer: "A big chunk of Phase 2 is Travel-Proofing. Restaurants, airports, hotel gyms. One of my clients is a CFO who travels every month and spends a few days in a hotel each time. We turned his training into a 25-minute routine for the hotel gym's limited equipment, and he got to 12.7% body fat after 20 years of poor eating.",
    },
    {
      question: "What does it cost?",
      answer: "It's a serious investment. We talk exact numbers on the call, once I know what you actually need. If you're shopping for the cheapest way to lose weight, this isn't it. If you're done restarting, it is.",
    },
    {
      question: "What actually happens on the Restart Audit?",
      answer: "45 minutes, you and me. Tell me the whole story, and I'll give you my honest read on what it takes to make this your last restart. If we're a fit, I'll tell you. If we're not, I'll tell you that too.",
    },
  ],
} as const;
