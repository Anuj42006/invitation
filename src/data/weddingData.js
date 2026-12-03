/**
 * Central Wedding Invitation Configuration
 * ---------------------------------------------------------------------------
 * Replace the template values and placeholder image paths below to customize
 * this invitation for any couple. All UI sections consume data from this file.
 */

export const weddingData = {
  meta: {
    title: 'vaibhav & madhvi — Royal Wedding Invitation',
    description:
      'With the blessings of the Rathore & Sharma families, you are cordially invited to celebrate the royal wedding of madhvi and vaibhav on 18th December 2026 in Udaipur, Rajasthan.',
    publishedUrl: 'https://example.com/vaibhav-madhvi-invitation', // Replace with your live domain when deployed
    ogImage: '/images/couple-hero.jpg',
    monogram: 'A & M',
    initials: {
      groom: 'A',
      bride: 'M',
    },
    hashtag: '#vaibhavKimadhvi',
    backgroundMusicUrl: '', // Supply a licensed MP3/OGG path (e.g. '/audio/shehnai.mp3') to enable music playback
    backgroundMusicLabel: 'Traditional Instrumental',
  },

  invocation: {
    sanskrit: '॥ श्री गणेशाय नमः ॥',
    transliteration: 'Shree Ganeshaya Namah',
    blessing:
      'Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kurume Deva Sarva Karyeshu Sarvada.',
  },

  cover: {
    familyLine: 'With the blessings of the Sharma & Rathore Families',
    heading: 'You Are Cordially Invited',
    subheading: 'To celebrate the sacred union of',
    tapToOpen: 'Tap to Open',
    skipIntro: 'Skip Intro',
    sealText: 'A · M',
  },

  couple: {
    displayOrder: 'brideFirst', // 'brideFirst' or 'groomFirst'
    bride: {
      firstName: 'madhvi',
      fullName: 'madhvi Rathore',
      roleLabel: 'The Bride',
      parentsLine: 'Daughter of Smt. Vasundhara & Shri Vikramaditya Rathore',
      grandparentsLine: 'Granddaughter of Late Smt. Gayatri Devi & Shri Rajendra Singh Rathore',
      hometown: 'Udaipur, Rajasthan',
      bio: 'An architectural conservationist with a quiet reverence for heritage courtyards, classical sitar, and handwritten letters.',
      photo: '/images/bride-portrait.jpg',
      photoAlt: 'Editorial portrait of the bride in royal maroon and antique gold attire',
    },
    groom: {
      firstName: 'vaibhav',
      fullName: 'vaibhav Sharma',
      roleLabel: 'The Groom',
      parentsLine: 'Son of Smt. Kavita & Shri Devendra Sharma',
      grandparentsLine: 'Grandson of Smt. Shanta Devi & Late Shri Harishchandra Sharma',
      hometown: 'Jaipur, Rajasthan',
      bio: 'A design entrepreneur drawn to timeless craft, early morning filter coffee, and the enduring warmth of family traditions.',
      photo: '/images/groom-portrait.jpg',
      photoAlt: 'Editorial portrait of the groom in ivory silk sherwani and maroon accents',
    },
  },

  wedding: {
    dateISO: '2026-12-18T19:00:00+05:30',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
    displayDate: '18th December 2026',
    dayAndMonth: 'Friday, December Eighteenth',
    year: 'Two Thousand Twenty-Six',
    tagline: 'Two hearts, two families, and a lifetime of grace beneath the winter stars.',
    heroPhoto: '/images/couple-hero.jpg',
    heroPhotoAlt: 'Bride and groom standing together in a warm sandstone palace courtyard',
    city: 'Udaipur, Rajasthan',
    venueName: 'The Durbar Courtyard, Heritage Palace',
    venueAddress: 'Lake Pichola Promenade, Udaipur, Rajasthan 313001',
    googleMapsUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
  },

  invitationMessage: {
    eyebrow: 'Shubh Vivah',
    heading: 'A Sacred Celebration of Love & Legacy',
    salutation: 'Dearest Family & Friends,',
    paragraphs: [
      'With immense joy in our hearts and the cherished blessings of our elders, the Rathore and Sharma families warmly invite you to grace the wedding celebrations of madhvi and vaibhav.',
      'As winter settles gently over the City of Lakes, we gather beneath heritage arches, marigold garlands, and starlit skies to honour timeless rituals and begin a new chapter together. Your presence, warmth, and blessings will make every ceremony truly unforgettable.',
    ],
    closingLine: 'We look forward to welcoming you with open arms.',
    hostsSignature:
      'With love and warmth,\nSmt. Vasundhara & Shri Vikramaditya Rathore\nSmt. Kavita & Shri Devendra Sharma',
  },

  storySection: {
    eyebrow: 'Our Story',
    scriptAccent: 'Written in Fate',
    title: 'Chapters of Us',
    intro:
      'From serendipitous conversations amidst heritage sandstone to quiet mornings shared across cities, every step led us gently home to one another.',
    milestones: [
      {
        id: 'first-meeting',
        chapter: 'Chapter I',
        dateLabel: 'August 2022',
        location: 'Jaipur, Rajasthan',
        title: 'How It Started',
        description:
          'A monsoon afternoon symposium on Rajasthani stepwells turned into a three-hour conversation over masala chai—neither of us noticed the rain stopping outside.',
        photo: '/images/story-1.jpg',
        photoAlt: 'Couple laughing over brass cups of masala chai in a pink sandstone Jaipur courtyard',
        width: 800,
        height: 1000,
      },
      {
        id: 'adventures',
        chapter: 'Chapter II',
        dateLabel: 'Winter 2023',
        location: 'Udaipur & Pondicherry',
        title: 'Our Adventures Together',
        description:
          'Long train journeys, sketching arches at dawn, discovering heirloom textile weavers, and learning that the best memories are made in unhurried silence.',
        photo: '/images/story-2.jpg',
        photoAlt: 'Couple walking side by side along a sunlit Rajasthani palace colonnade',
        width: 1000,
        height: 720,
      },
      {
        id: 'proposal',
        chapter: 'Chapter III',
        dateLabel: 'February 2025',
        location: 'Lake Pichola, Udaipur',
        title: 'The Quiet Promise',
        description:
          'Under a lantern-lit jharokha overlooking still waters, with both families waiting with marigold garlands downstairs, we promised each other forever.',
        photo: '/images/story-3.jpg',
        photoAlt: 'Couple holding hands inside a lantern-lit carved sandstone jharokha overlooking the lake',
        width: 800,
        height: 1000,
      },
    ],
  },

  gallerySection: {
    eyebrow: 'Visual Keepsakes',
    scriptAccent: 'Captured Moments',
    title: 'The Photo Gallery',
    subtitle: 'An intimate collection of portraits and memories leading up to our wedding week.',
    items: [
      {
        id: 'gal-1',
        layout: 'tall-arch',
        photo: '/images/gallery-1.jpg',
        photoAlt: 'Bride and groom standing together beneath a carved sandstone colonnade in golden hour light',
        caption: 'Golden hour at the sandstone colonnade',
        location: 'Udaipur',
        width: 800,
        height: 1060,
      },
      {
        id: 'gal-2',
        layout: 'wide',
        photo: '/images/gallery-2.jpg',
        photoAlt: 'Couple walking together along a sunlit sandstone colonnade',
        caption: 'Afternoon stroll beneath the heritage palace arches',
        location: 'City Palace',
        width: 1120,
        height: 700,
      },
      {
        id: 'gal-3',
        layout: 'square',
        photo: '/images/gallery-3.jpg',
        photoAlt: 'Couple sharing candid laughter over masala chai in Jaipur',
        caption: 'Unscripted laughter over masala chai',
        location: 'Jaipur',
        width: 800,
        height: 800,
      },
      {
        id: 'gal-4',
        layout: 'portrait',
        photo: '/images/gallery-4.jpg',
        photoAlt: 'Bride in deep maroon and antique gold embroidered lehenga with kundan jewelry',
        caption: 'Heirloom silk and antique gold embroidery',
        location: 'Haveli Terrace',
        width: 800,
        height: 1000,
      },
      {
        id: 'gal-5',
        layout: 'square',
        photo: '/images/gallery-5.jpg',
        photoAlt: 'Intricate bridal henna mehendi being applied under emerald and marigold canopies',
        caption: 'Handcrafted motifs and quiet promises',
        location: 'Champa Bagh',
        width: 800,
        height: 800,
      },
      {
        id: 'gal-6',
        layout: 'wide',
        photo: '/images/gallery-6.jpg',
        photoAlt: 'Bride and groom standing beneath carved sandstone arches framed with marigolds',
        caption: 'Golden hour beneath marigold-draped sandstone arches',
        location: 'Udaipur',
        width: 1120,
        height: 700,
      },
    ],
  },

  countdownSection: {
    eyebrow: 'Counting Every Moment',
    scriptAccent: 'Save the Date',
    title: 'Until We Say I Do',
    expiredTitle: 'The Celebrations Have Begun',
    expiredMessage: 'Join us in blessing madhvi & vaibhav as their royal wedding festivities unfold.',
    invalidMessage: 'Wedding schedule date is currently being finalized.',
  },

  eventsSection: {
    eyebrow: 'Royal Celebrations',
    scriptAccent: 'Wedding Ceremonies',
    title: 'The Wedding Itinerary',
    subtitle:
      'Five cherished gatherings of colour, music, sacred vows, and warm hospitality.',
  },

  events: [
    {
      id: 'mehendi',
      styleKey: 'mehendi',
      name: 'Mehendi',
      dateISO: '2026-12-17T11:30:00+05:30',
      venue: 'Champa Bagh Lawns',
      venueDetail: 'Heritage Palace Gardens, Udaipur',
      dressCode: 'Emerald, Sage & Marigold',
      mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
      photo: '/images/event-mehendi.jpg',
      photoAlt: 'Bride having henna applied on cushions beneath emerald and marigold Mehendi canopies',
      width: 900,
      height: 720,
      description:
        'A sunlit afternoon of intricate henna artistry, folk melodies beneath floral canopies, and refreshing seasonal delicacies.',
    },
    {
      id: 'haldi',
      styleKey: 'haldi',
      name: 'Haldi',
      dateISO: '2026-12-17T16:00:00+05:30',
      venue: 'Surya Courtyard',
      venueDetail: 'East Sandstone Pavilion, Udaipur',
      dressCode: 'Saffron, Mustard & Ivory',
      mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
      photo: '/images/event-haldi.jpg',
      photoAlt: 'Brass urli bowls with turmeric paste, marigold garlands, and rose petals in a sunlit courtyard',
      width: 900,
      height: 720,
      description:
        'Golden turmeric blessings, showers of fresh rose petals, and joyful family traditions filled with warmth and laughter.',
    },
    {
      id: 'sangeet',
      styleKey: 'sangeet',
      name: 'Sangeet',
      dateISO: '2026-12-17T20:00:00+05:30',
      venue: 'The Grand Diwan Hall',
      venueDetail: 'Royal Darbar Wing, Udaipur',
      dressCode: 'Midnight Jewel Tones',
      mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
      photo: '/images/event-sangeet.jpg',
      photoAlt: 'Grand palace hall glowing with fairy lights, chandeliers, and maroon floral drapes for Sangeet',
      width: 900,
      height: 720,
      description:
        'An enchanted candlelit evening of classical fusion, choreographed family performances, and celebration long into the night.',
    },
    {
      id: 'wedding',
      styleKey: 'wedding',
      name: 'Wedding Ceremony',
      dateISO: '2026-12-18T19:00:00+05:30',
      venue: 'The Durbar Courtyard, Heritage Palace',
      venueDetail: 'Lake Pichola Promenade, Udaipur',
      dressCode: 'Traditional Royal Indian',
      mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
      photo: '/images/event-wedding.jpg',
      photoAlt: 'Royal Indian wedding mandap adorned with crimson roses, marigolds, bells, and sacred fire',
      width: 900,
      height: 720,
      description:
        'The ceremonial Baraat arrival with shehnai melodies, followed by the varmala and sacred Vedic pheras beneath the winter stars.',
    },
    {
      id: 'reception',
      styleKey: 'reception',
      name: 'Reception',
      dateISO: '2026-12-19T19:30:00+05:30',
      venue: 'Lakeside Pavilion',
      venueDetail: 'Heritage Palace Waterfront, Udaipur',
      dressCode: 'Black Tie or Heritage Silk',
      mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
      photo: '/images/event-reception.jpg',
      photoAlt: 'Udaipur lakeside palace courtyard and reflecting pool glowing at golden hour',
      width: 900,
      height: 720,
      description:
        'An intimate lakeside banquet celebrating the newlyweds with heirloom cuisine, heartfelt toasts, and quiet elegance.',
    },
  ],

  venueSection: {
    eyebrow: 'The Destination',
    scriptAccent: 'Palace & Hospitality',
    title: 'The Wedding Venue',
    name: 'The Durbar Courtyard, Heritage Palace',
    completeAddress: 'Lake Pichola Promenade, Pichola, Udaipur, Rajasthan 313001, India',
    hospitalityNote:
      'Set along the tranquil eastern shores of Lake Pichola, all five ceremonies unfold within the palace courtyards and lakeside gardens.',
    photo: '/images/venue-palace.jpg',
    photoAlt: 'Heritage Palace Courtyard and reflecting pool overlooking Lake Pichola at golden hour',
    width: 1000,
    height: 700,
    mapsUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan',
    ctaLabel: 'Open in Google Maps',
  },

  familySection: {
    eyebrow: 'Blessings & Lineage',
    scriptAccent: 'Two Families United',
    title: 'Family & Best Compliments',
    subtitle: 'With gratitude to our elders whose grace illuminates every ritual.',
    brideFamily: {
      heading: 'The Rathore Family',
      hosts: 'Smt. Vasundhara & Shri Vikramaditya Rathore',
      elders: 'Grandparents: Late Smt. Gayatri Devi & Shri Rajendra Singh Rathore',
      city: 'Udaipur, Rajasthan',
    },
    groomFamily: {
      heading: 'The Sharma Family',
      hosts: 'Smt. Kavita & Shri Devendra Sharma',
      elders: 'Grandparents: Smt. Shanta Devi & Late Shri Harishchandra Sharma',
      city: 'Jaipur, Rajasthan',
    },
    bestComplimentsHeading: 'With Best Compliments From',
    bestComplimentsFrom: [
      'Rathore & Sharma Parivar',
      'Karan, Ananya, Kabir & Rhea',
      'Aunts, Uncles, Cousins & Cherished Friends',
    ],
    coupleNote:
      'Your presence, warmth, and blessings are the greatest gifts we could ask for as we step into this lifelong journey together.',
  },

  rsvpSection: {
    eyebrow: 'Kindly Respond',
    scriptAccent: 'Join Our Celebration',
    title: 'RSVP & Share',
    subtitle: 'Kindly confirm your presence by 1st December 2026 so we may welcome you warmly.',
    whatsappNumber: '919800000000', // Replace with host family WhatsApp number (country code + digits, no +)
    rsvpEmail: 'rsvp@example.com', // Replace with host family RSVP email
    maxGuests: 10,
    shareHeading: 'Share This Invitation',
    shareDescription:
      'Help us spread the joy by sharing our digital wedding invitation with family and friends on WhatsApp.',
  },

  closingSection: {
    eyebrow: 'With Love & Gratitude',
    thankYouHeading: 'We Cannot Wait to Celebrate With You',
    thankYouMessage:
      'Thank you for being part of our story and blessing our union. As the shehnai echoes across Lake Pichola, we eagerly await welcoming you to Udaipur.',
    signatureLine: 'Forever grateful,',
  },
};

export default weddingData;
