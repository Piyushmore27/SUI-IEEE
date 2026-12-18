export interface EventItem {
  id: number;
  title: string;
  subtitle?: string;
  series?: string;
  date: string;
  time: string;
  location: string;
  organizer?: string;
  studentCoordinator?: string;
  type: string;
  speaker?: string;
  speakerRole?: string;
  speakerOrganization?: string;
  speakerImage?: string;
  speakerCredentials?: string[];
  topics?: string[];
  posterImage?: string;
  certificate?: string;
  attendees?: string | number | null;
  maxAttendees?: number | null;
  description: string;
  status: string;
  outcomes?: string;
  registrationUrl?: string;
  registrationOpens?: string;
  registrationCloses?: string;
  feedbackId?: string;
  feedbackUrl?: string;
  feedbackOpens?: string;
  feedbackCloses?: string;
  youtubeUrl?: string;
  speakerLinkedinUrl?: string;
  whatsappCommunityUrl?: string;
  /** ISO-8601 timestamp after which the event automatically moves to Past Events */
  expiresAt?: string;
  /** Whether to show this upcoming event in the Home page preview section */
  showOnHome?: boolean;
}

/**
 * Date-aware scheduled events shared between Home and Events pages
 * so entries stay single-sourced and transition automatically after their date.
 */
export const scheduledEvents: EventItem[] = [
  {
    id: 9,
    title: "Evolution of Wireless Technology: From 1G to 6G",
    series: "SUI-IEEE PATHX SERIES",
    date: "18 December 2026",
    time: "11:30 AM IST",
    location: "Online — Google Meet",
    organizer: "SUI-IEEE Student Branch, SAGE University Indore",
    studentCoordinator: "Sanjana Ingle",
    type: "IEEE PathX",
    speaker: "Manish Uniyal",
    speakerRole: "Senior Staff Engineer, Network Reliability — NTN/Wireless",
    speakerOrganization: "Skylo Technologies",
    speakerImage: "/speakers/manish-uniyal.jpg",
    speakerCredentials: [
      "IEEE Senior Member",
      "Independent Industry Researcher",
    ],
    topics: [
      "Wireless Technologies & Evolution",
      "What Makes a New Generation?",
      "Wireless Today & Main Pillars",
      "Road to the Future & Coming Years",
    ],
    posterImage: "/events/evolution-of-wireless-technology-from-1g-to-6g.jpg",
    certificate: "Certificate of Participation",
    attendees: null,
    maxAttendees: null,
    description:
      "Explore the evolution of wireless communication technologies from 1G to 6G. This session will take participants through the major milestones in wireless technology, the innovations behind each generation, the defining pillars of modern wireless communication, and the future possibilities shaping the next generation of connectivity.",
    status: "Completed",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfldZbwfPWGGIFz4DP2t4Bqo0f1iUZ7uQ8lRjU3JY62Bs3Dmg/viewform?usp=header",
    youtubeUrl:
      "https://www.youtube.com/live/EFFy-HdII9Y?si=J-OLNHPnrTPSCJVX",
    feedbackUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScUCHHG4-Rt6DAuJ5C4_M5ee2UbQRKdjWmTD_YjEW7k9iUJDg/viewform?usp=header",
    speakerLinkedinUrl: "https://www.linkedin.com/in/manish-uniyal-a4335930",
    expiresAt: "2026-12-18T12:30:00+05:30",
    showOnHome: true,
  },
];

/** Returns true once the event's end/expiration timestamp has passed. */
export function isEventPast(event: EventItem, now: number = Date.now()): boolean {
  if (!event.expiresAt) {
    return false;
  }
  return now >= new Date(event.expiresAt).getTime();
}

/** Returns scheduled events that have not yet passed their date. */
export function getActiveUpcomingEvents(now: number = Date.now()): EventItem[] {
  return scheduledEvents.filter((event) => !isEventPast(event, now));
}

/** Returns scheduled events that have passed their date, marked Completed. */
export function getExpiredEvents(now: number = Date.now()): EventItem[] {
  return scheduledEvents
    .filter((event) => isEventPast(event, now))
    .map((event) => ({
      ...event,
      status: "Completed",
    }));
}

/** Returns active upcoming events designated for the Home page preview. */
export function getHomeUpcomingEvents(now: number = Date.now()): EventItem[] {
  return getActiveUpcomingEvents(now).filter((event) => event.showOnHome);
}
