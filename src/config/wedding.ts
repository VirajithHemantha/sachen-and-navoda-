/**
 * Every couple-specific detail of the invitation lives here.
 * To reuse this template, edit this file (plus the <title>/meta tags in index.html).
 */
export const WEDDING = {
  groom: {
    firstName: 'Sachen',
    fullName: 'Sachen Gimhara Perera',
    parents: 'Kakulawalage Kapila Sampath Perera & Telwatta Rathnayakalage Gihani Rathnayaka',
  },
  bride: {
    firstName: 'Navoda',
    fullName: 'Navoda Kalpani Dissanayaka',
    parents: 'Nimal Dissanayaka & Sumithra Arachchige Nirmala Mangali',
  },

  /** Start of the celebration in Sri Lanka time (drives the countdown). */
  date: new Date('2027-01-11T19:00:00+05:30'),
  dateText: {
    weekday: 'Monday',
    day: '11',
    month: 'January',
    year: '2027',
    long: 'January 11, 2027',
    dotted: '11 · 01 · 2027',
  },

  venue: {
    name: 'Aarya Grand Hotel & Banquet',
    city: 'Ganemulla',
    // Searches Google Maps by name. Replace with the venue's own share link when available.
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Aarya%20Grand%20Hotel%20%26%20Banquet%2C%20Ganemulla',
  },

  celebration: { title: 'Wedding Function', time: '7.00 PM – 12.00 AM' },
} as const;

export const COUPLE_NAMES = `${WEDDING.groom.firstName} & ${WEDDING.bride.firstName}`;
