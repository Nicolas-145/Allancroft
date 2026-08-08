// English strings. This is the canonical shape; fr.ts is typed against it
// (`satisfies Dictionary`), so a missing French key fails the build instead
// of silently falling back to English at runtime.
//
// Business facts (name, address, phone, rating numbers, review quotes) are
// NOT here. Those live in src/data/site.ts as language-agnostic facts.

export const en = {
  nav: {
    services: "Services",
    reviews: "Reviews",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
  },

  header: {
    call: "Call",
    callNow: "Call Now",
    homeAriaLabel: "{name} home",
    langSwitchLabel: "FR",
    langSwitchAria: "Switch to French",
  },

  hero: {
    ratingSuffix: "stars, {count}+ reviews on Google",
    h1Line1: "Honest auto repair",
    h1Line2: "done right in Beaconsfield",
    subhead:
      "From oil changes to brakes, diagnostics, and seasonal tires, we're the trusted neighbourhood shop for Beaconsfield and the West Island. Clear estimates, quality work.",
    openNow: "Open now",
    closedNow: "Closed right now",
    servingLine: "Serving the West Island of Montreal",
    scrollAria: "Scroll to services",
  },

  // Compact callback form on the right side of the hero. Reuses dict.form's
  // name/phone/sending/honeypot/error strings (same words, no need to repeat).
  heroForm: {
    issueLabel: "What's the issue?",
    chooseIssue: "Choose an issue…",
    issueOptions: ["Oil change", "Brakes", "Tires", "Engine", "Noise or vibration", "Inspection", "Other"],
    submit: "Request a Callback",
    successBody: "We'll call you back as soon as possible.",
  },

  services: {
    eyebrow: "What we do",
    title: "Complete car care, under one roof",
    subtitle:
      "Eight core services keeping Beaconsfield and West Island vehicles safe, reliable, and road-ready all year.",
    bookThisService: "Book this service",
    list: [
      {
        slug: "oil-changes",
        icon: "oil",
        name: "Oil Changes",
        blurb: "Fast, clean oil and filter service to keep your engine running smoothly.",
      },
      {
        slug: "brake-repair",
        icon: "brake",
        name: "Brake Repair",
        blurb: "Pads, rotors, and full brake inspections so you can stop with confidence.",
      },
      {
        slug: "tire-service",
        icon: "tire",
        name: "Tire Service",
        blurb: "Seasonal changeovers, balancing, repairs, and winter tire installs.",
      },
      {
        slug: "engine-diagnostics",
        icon: "engine",
        name: "Engine Diagnostics",
        blurb: "Check-engine light on? We pinpoint the real cause, no guesswork.",
      },
      {
        slug: "battery-replacement",
        icon: "battery",
        name: "Battery Replacement",
        blurb: "Testing and replacement to get you started on the coldest mornings.",
      },
      {
        slug: "suspension-steering",
        icon: "suspension",
        name: "Suspension & Steering",
        blurb: "Shocks, struts, and alignment for a smooth, straight, safe ride.",
      },
      {
        slug: "general-maintenance",
        icon: "wrench",
        name: "General Maintenance",
        blurb: "Scheduled service and tune-ups that prevent costly surprises.",
      },
      {
        slug: "seasonal-inspections",
        icon: "inspection",
        name: "Seasonal Inspections",
        blurb: "Pre-winter and pre-summer check-ups to catch problems early.",
      },
    ],
  },

  reviews: {
    eyebrow: "Google reviews",
    title: "What West Island drivers say",
    subtitle: "Real reviews from Beaconsfield neighbours and drivers across the West Island.",
    reviewsOnGoogle: "{count}+ reviews on Google",
    readAllButton: "Read all our reviews on Google",
    googleReviewLabel: "Google review",
    starsAriaLabel: "{stars} out of 5 stars",
    groupAriaLabel: "Customer reviews",
  },

  why: {
    eyebrow: "About the shop",
    title: "Why West Island drivers trust us",
    subtitle: "The basics done honestly. That's what keeps Beaconsfield and the West Island coming back.",
    items: [
      {
        icon: "estimate",
        title: "Free estimates",
        body: "You get a clear estimate before we touch anything.",
      },
      {
        icon: "shield",
        title: "We only work with your OK",
        body: "We only start a repair with your authorization. Your car, your call, every time.",
      },
      {
        icon: "home",
        title: "Your West Island neighbours",
        body: "A family-owned Beaconsfield shop that has looked after West Island drivers since {year}.",
      },
      {
        icon: "chat",
        title: "Honest, plain-language advice",
        body: "We explain what is urgent, what can wait, and why, so you can decide with confidence.",
      },
    ],
  },

  book: {
    eyebrow: "Book a visit",
    title: "Request your appointment",
    body: "Tell us what your vehicle needs and when works for you. We'll get back to you to confirm your appointment.",
    preferToTalk: "Prefer to talk? Call us directly at",
  },

  faq: {
    eyebrow: "Good to know",
    title: "Frequently asked questions",
    items: [
      {
        q: "How do I know I'll only be charged for repairs my car actually needs?",
        a: "At our Beaconsfield auto repair shop, we provide an estimate before any work begins.",
      },
      {
        q: "Will I get a price before any work starts on my vehicle?",
        a: "Yes, always. Before we touch your car, before we start a job, you get an estimate. We always ask that you share the relevant details in advance, and if something unexpected comes up mid-repair, we do our best to accommodate it.",
      },
      {
        q: "Is there a charge to diagnose the problem with my car?",
        a: "A computerized vehicle scan diagnostic starts at $90. A general mechanical inspection checkup starts at $60. If you go ahead with the repair, the $60 inspection fee is applied toward your final invoice.",
      },
      {
        q: "Do you offer used car pre-purchase inspections in the West Island?",
        a: "Yes, by appointment or drop-off only. Plan to leave your vehicle for at least half a day. The fee is $60 for a 40-point general mechanical inspection. A road test is available separately for a bit extra if you'd like one, and the vehicle must be fully licensed for us to take it on the road.",
      },
      {
        q: "Do you guarantee your auto repairs if something goes wrong later?",
        a: "Parts are covered for 1 year and/or 20,000 km against defects unless otherwise stated. If a repair was done incorrectly on our end, we stand behind the work and fix it. We always try to flag any uncertainty in advance, especially on older vehicles with incomplete service histories.",
      },
      {
        q: "What if I want a second opinion or decide to hold off on the repair?",
        a: "Your vehicle can leave free of charge any time before it enters the bay. Once it's been inspected, the $60 checkup fee applies.",
      },
      {
        q: "Do you work on my make and model?",
        a: "We take on European, Asian, and American vehicles for general mechanical work at our Beaconsfield garage, up to the weight limit of our heaviest hoist; heavy-duty oversized diesel trucks are the one exception.",
      },
      {
        q: "Do I need an appointment, or can I walk in?",
        a: "An appointment is strongly recommended. Drop-offs are scheduled for a morning or afternoon window, so plan for at least half a day and sometimes a full day. Walk-ins are welcome and we accommodate them as best we can.",
      },
      {
        q: "Can I get served in French in Beaconsfield?",
        a: "Yes. You can speak with us in French or English, in person or over the phone.",
      },
    ],
  },

  contact: {
    eyebrow: "Find us",
    title: "Contact & Hours",
    subtitle: "In the heart of Beaconsfield, easy to reach from anywhere on the West Island.",
    openNowPrefix: "Open now · closes at",
    closed: "Closed",
    hoursHeading: "Hours",
    getDirections: "Get Directions",
    mapTitle: "Map showing {name} at {street}, {city}, {region}",
    readReviewsButton: "Read Our {count}+ Google Reviews",
    openInMaps: "Open in Google Maps",
  },

  ctaBand: {
    title: "Car making a noise? Light on the dash? Let's take a look.",
    subtitle: "Call now and talk to a real person, or book online in under a minute.",
    bookOnline: "Book online",
  },

  // Small contextual CTA strip after the services grid, reviews, and FAQ.
  miniCta: {
    afterServices: { headline: "Need one of these?", secondaryText: "or book online" },
    afterReviews: { headline: "Trusted by drivers across the West Island." },
    afterFaq: { headline: "Still have questions? Talk to a real person.", secondaryText: "or send us a message" },
  },

  footer: {
    explore: "Explore",
    info: "Info",
    privacy: "Privacy Policy",
    accessibility: "Accessibility",
    reviewsOnGoogle: "Reviews on Google",
    seeUsOnGoogle: "See Us on Google",
    rights: "All rights reserved",
    legalName: "Allancroft Service Station Inc",
  },

  form: {
    name: "Name",
    phone: "Phone",
    emailOptional: "Email (optional)",
    vehicle: "Vehicle (year / make / model)",
    vehiclePlaceholder: "2018 Honda Civic",
    serviceNeeded: "Service needed",
    chooseService: "Choose a service…",
    otherNotSure: "Other / not sure",
    preferredDate: "Preferred date (optional)",
    preferredTime: "Preferred time (optional)",
    selectTime: "Select a time…",
    morning: "Morning",
    afternoon: "Afternoon",
    anythingElse: "Anything else? (optional)",
    companyHoneypot: "Company (leave blank)",
    sending: "Sending…",
    submit: "Request appointment",
    footnote: "We'll get back to you to confirm your appointment.",
    successTitle: "Request received",
    successBody: "Thanks, we got your request. We'll call you to confirm your appointment.",
    errorBannerPrefix: "Something went wrong sending your request. Please call us at",
    errorBannerSuffix: "to book instead.",
    errNameRequired: "Please enter your name.",
    errPhoneRequired: "We need a phone number to reach you.",
    errDateInPast: "Please choose a date that's today or later.",
    errEmailInvalid: "Please enter a valid email address (e.g. name@gmail.com).",
  },

  hours: {
    // Index 0 = Sunday … 6 = Saturday, matching JS Date#getDay().
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    today: "Today",
    closed: "Closed",
    weekdaysLabel: "Mon – Fri",
    saturdayLabel: "Saturday",
    sundayLabel: "Sunday",
    tireSeasonPrefix: "These hours change during",
    tireSeasonWord: "tire season",
    tireSeasonQuestion: "When is tire season?",
    tireSeasonAnswer:
      "Tire season is whenever the temperature crosses about 7°C, usually late October to early November for winter tires and mid-to-late April for summer tires. During those swap rushes, we're open 8:30 AM to 5:30 PM on Saturdays instead of the usual 9:00 AM to 12:00 PM.",
  },

  mobileMenu: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
  },

  nap: {
    serving: "Serving {areas}.",
  },

  meta: {
    homeTitle: "Auto Repair in Beaconsfield & West Island | Allancroft",
    homeDescription:
      "Trusted family-owned auto repair in Beaconsfield. Brakes, tires, and oil changes for West Island drivers. Call {phone} or book online.",
    privacyTitle: "Privacy Policy | Allancroft",
    privacyDescription:
      "How Allancroft Auto Repair in Beaconsfield collects, uses, and protects your personal information under Quebec's Law 25.",
    accessibilityTitle: "Accessibility | Allancroft",
    accessibilityDescription:
      "Allancroft's commitment to an accessible website that meets WCAG 2.2 AA, and how to report an accessibility issue.",
    notFoundTitle: "Page not found | Allancroft",
    notFoundDescription: "That page could not be found. Head back to the Allancroft home page or call us in Beaconsfield.",
  },

  legalShared: {
    eyebrow: "Legal",
    backToHome: "Back to home",
  },

  privacyPage: {
    h1: "Privacy Policy",
    effectiveDatePrefix: "Effective date:",
    effectiveDatePlaceholder: "June 29, 2026",
    intro:
      '{name} ("we", "us") respects your privacy. This policy explains what personal information we collect when you use this website, why we collect it, how we protect it, and the choices you have. It is written to meet our obligations under Quebec\'s Act respecting the protection of personal information in the private sector, as updated by Law 25.',
    collectHeading: "Information we collect",
    collectIntro: "We only collect the information you choose to give us through our appointment request form. That can include:",
    collectList: [
      "Your name",
      "Your phone number",
      "Your email address (optional)",
      "Your vehicle details (year, make, and model)",
      "The service you are interested in",
      "Your preferred date and time (optional)",
      "Any message or notes you add",
    ],
    collectNote: "We do not require you to create an account, and we do not collect payment information through this website.",
    whyHeading: "Why we collect it",
    whyBody:
      "We use this information for one purpose: to respond to your request, contact you, and schedule your appointment. We do not sell your personal information, and we do not use it for advertising.",
    storageHeading: "How your information is stored and shared",
    storageBody:
      "When you submit the form, your details are transmitted to our form service provider and emailed to the shop so we can follow up. Access is limited to the people who handle bookings. We do not share your information with third parties except as needed to deliver your request or where required by law. Some service providers may store data outside Quebec; we take reasonable steps to protect it in transit and at rest.",
    retentionHeading: "How long we keep it",
    retentionBody:
      "We keep appointment requests only as long as needed to serve you and to keep ordinary business records, after which they are deleted or anonymized.",
    cookiesHeading: "Cookies and analytics",
    cookiesBody:
      "This website does not use advertising or third-party tracking cookies. If we add website analytics in the future, we will update this policy first.",
    rightsHeading: "Your rights",
    rightsBody:
      "Under Law 25 you have the right to access the personal information we hold about you, to ask us to correct it, and to ask us to delete it. To make a request, contact our privacy officer using the details below. We will respond within the timelines required by law.",
    officerHeading: "Privacy officer",
    officerIntro: "Our designated person in charge of the protection of personal information is:",
    officerName: "Name:",
    officerNamePlaceholder: "[PRIVACY OFFICER NAME]",
    officerEmail: "Email:",
    officerEmailPlaceholder: "allancroftstationservice@gmail.com",
    officerPhone: "Phone:",
    officerAddress: "Address:",
    changesHeading: "Changes to this policy",
    changesBody: "We may update this policy from time to time. The effective date at the top shows when it was last revised.",
  },

  accessibilityPage: {
    h1: "Accessibility",
    intro:
      "{name} wants everyone to be able to find us, learn about our services, and book a visit, regardless of ability or the device they use. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.",
    whatWeDoHeading: "What we do",
    whatWeDoList: [
      "Clear text contrast and readable type sizes",
      "Visible keyboard focus and full keyboard navigation",
      "Proper labels on every form field",
      "Descriptive text for images and icons",
      "Reduced-motion support for visitors who prefer less animation",
    ],
    ongoingHeading: "Ongoing effort",
    ongoingBody:
      "Accessibility is an ongoing process. We test our site and fix issues as we find them. If something is hard to use or read, we want to hear about it so we can put it right.",
    reportHeading: "Report an issue",
    reportBody: "If you run into an accessibility barrier on this website, please tell us and we will do our best to help and to fix it.",
    reportEmail: "Email:",
    reportEmailPlaceholder: "allancroftstationservice@gmail.com",
    reportPhone: "Phone:",
  },

  notFoundPage: {
    heading: "This page took a wrong turn",
    body: "We couldn't find the page you were looking for. Let's get you back on the road.",
    backHome: "Back to home",
  },
} as const;

export type Dictionary = typeof en;
