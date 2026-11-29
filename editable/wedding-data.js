/**
 * wedding-data.js — Customer-facing editable data layer for Zakir Ahmed & Afifa Naaz
 * Edit this file to update couple names, families, dates, venue, itinerary, verses, and media.
 */

window.WEDDING_DATA = {
  couple: {
    groom: {
      name: "Zakir Ahmed",
      firstName: "Zakir",
      lastName: "Ahmed",
      parents: "Son of Abdul Hameed and Parveen Banu",
      role: "The Groom",
      note: "Planning Engineer with a gentle soul, thoughtful heart and deep devotion to Family and Faith.",
      photo: "./editable/assets/groom.jpg",
    },
    bride: {
      name: "Afifa Naaz",
      firstName: "Afifa",
      lastName: "Naaz",
      parents: "Daughter of Janab Anwar Basha",
      role: "The Bride",
      note: "Radiant with grace and warmth, Lecturer whose kindness and infectious joy brighten every room.",
      photo: "./editable/assets/bride.jpg",
    },
  },

  wedding: {
    dateISO: "2026-12-06T20:00:00+05:30",
    shortDate: "06 . 12 . 2026",
    eyebrow: "Bismillah · Walima (Reception) Invitation",
    dateBadge: "Sunday · 06 December 2026",
    dateFormatted: "Sunday, 06 December 2026",
    timeFormatted: "08:00 PM",
    eventTitle: "Walima (Reception) & Royal Dastarkhwan",
    inviteLine: "Together with their families, request the honour of your presence",
    hostLine: "Together with their families",
    itinerarySubtitle: "We request your gracious presence as our celebrations unfold on 4th & 6th December 2026.",
    countdownEyebrow: "Counting Every Blessed Moment",
    countdownTitle: "Until the Walima Celebration",
  },

  religious: {
    bismillah: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
    duaArabic: "بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation: "“May Allah bless you both, shower His blessings upon you, and unite you together in goodness.”",
    verseArabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    verseTranslation: "“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”",
    verseRef: "Surah Ar-Rum · 30:21",
  },

  venue: {
    name: "Hotel Partha International",
    badge: "Hotel Partha International · Koppal",
    address: "Opposite DC Office, Hospet Road, Koppal 583231",
    fullAddress: "Hotel Partha International, Opposite DC Office, Hospet Road, Koppal 583231",
    notes: "We look forward to welcoming you at Hotel Partha International for the Walima (Reception) & Royal Dastarkhwan.",
    mapImage: "./editable/assets/map.jpg",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Partha+International%2C+Opposite+DC+Office%2C+Hospet+Road%2C+Koppal+583231",
  },

  itinerary: [
    {
      time: "4 Dec 2026 · 10:30 AM",
      title: "The Nikah Ceremony",
      subtitle: "Ijab-e-Qubool",
      description: "Solemnisation of marriage according to Sunnah at 10:30 AM on Friday, 4 December 2026 at King's Palace Function Hall, Behind Masjid-E Faisal, Kuvempu Nagar, Ballari.",
    },
    {
      time: "6 Dec 2026 · 08:00 PM",
      title: "Royal Dastarkhwan (Feast)",
      subtitle: "Walima Dinner",
      description: "Celebratory Walima (Reception) dinner banquet on Sunday, 06 December 2026 at Hotel Partha International, Opposite DC Office, Hospet Road, Koppal 583231.",
    },
  ],

  closing: {
    blessing: "“May He unite your hearts in goodness, strengthen you with patience, and grant you harmony, prosperity, and everlasting happiness.”",
    coupleNames: "Zakir Ahmed & Afifa Naaz",
    duasLine: "We await your precious duas & presence",
    footerCredit: "with prayers for our families",
    instagram: "@invitestory.in",
    instagramUrl: "https://www.instagram.com/invitestory.in/",
  },

  images: {
    heroBackground: "./editable/assets/hero-bg.jpg",
    groom: "./editable/assets/groom.jpg",
    bride: "./editable/assets/bride.jpg",
    map: "./editable/assets/map.jpg",
    mandala: "./editable/assets/mandala.png",
    roses: "./editable/assets/roses.png",
    daisies: "./editable/assets/daisies.png",
    divider: "./editable/assets/divider.png",
  },

  media: {
    cover: "./editable/assets/gilded/cover.png",
    hall: "./editable/assets/gilded/hall.png",
    introVideo: "./editable/assets/gilded/intro.mp4",
    coupleVideo: "./editable/assets/gilded/couple.mp4",
    divider: "./editable/assets/gilded/divider.png",
    bgm: "./editable/assets/bgm.mp3",
  },
};
