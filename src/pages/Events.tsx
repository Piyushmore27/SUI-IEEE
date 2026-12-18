
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, MapPin, Users, Award, User, Building2, UserCheck, MessageSquare } from "lucide-react";
import { FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getActiveUpcomingEvents, getExpiredEvents, type EventItem } from "@/data/eventsData";

interface RegistrationButtonProps {
  registrationUrl?: string;
  opensAt: string;
  closesAt: string;
}

function RegistrationButton({
  registrationUrl,
  opensAt,
  closesAt,
}: RegistrationButtonProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const openTime = new Date(opensAt).getTime();
  const closeTime = new Date(closesAt).getTime();

  // Before registration opens: show countdown
  if (now < openTime) {
    const diff = openTime - now;
    const totalSeconds = Math.max(0, Math.floor(diff / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    let timeString = "";
    if (days > 0) {
      timeString = `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      timeString = `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      timeString = `${minutes}m ${seconds}s`;
    } else {
      timeString = `${seconds}s`;
    }

    return (
      <div className="pt-4">
        <Button
          variant="outline"
          disabled
          className="w-full border-gray-400 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-medium cursor-not-allowed"
        >
          Registration opens in {timeString}
        </Button>
      </div>
    );
  }

  // Active registration window: show functional Register Now button
  if (now < closeTime) {
    return (
      <div className="pt-4">
        <Button
          onClick={() => {
            if (registrationUrl) {
              window.location.href = registrationUrl;
            }
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all"
        >
          Register Now
        </Button>
      </div>
    );
  }

  // At and after registration closes: disabled Registration Closed button, no link
  return (
    <div className="pt-4">
      <Button
        disabled
        className="w-full bg-gray-400 text-white cursor-not-allowed opacity-80"
      >
        Registration Closed
      </Button>
    </div>
  );
}

interface FeedbackButtonProps {
  id?: string;
  feedbackUrl?: string;
  opensAt: string;
  closesAt: string;
}

function FeedbackButton({
  id = "feedback-form-dr-cj-reddy",
  feedbackUrl,
  opensAt,
  closesAt,
}: FeedbackButtonProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const openTime = new Date(opensAt).getTime();
  const closeTime = new Date(closesAt).getTime();

  // Hidden before opening time and at/after closing time
  if (now < openTime || now >= closeTime || !feedbackUrl) {
    return null;
  }

  return (
    <div className="pt-2">
      <Button
        asChild
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all"
      >
        <a
          id={id}
          href={feedbackUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Feedback Form
        </a>
      </Button>
    </div>
  );
}

interface SpeakerInfoProps {
  speaker: string;
  speakerRole?: string;
  speakerOrganization?: string;
  speakerImage?: string;
  speakerCredentials?: string[];
}

function SpeakerInfo({
  speaker,
  speakerRole,
  speakerOrganization,
  speakerImage,
  speakerCredentials,
}: SpeakerInfoProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-xl bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80">
      {speakerImage ? (
        <div className="relative w-20 sm:w-24 rounded-xl overflow-hidden flex-shrink-0 border-2 border-blue-500/30 shadow-md bg-gray-200 dark:bg-gray-700">
          <img
            src={speakerImage}
            alt={speaker}
            className="w-full h-auto block"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const fallback = e.currentTarget.parentElement?.querySelector(".speaker-fallback");
              if (fallback) (fallback as HTMLElement).style.display = "flex";
            }}
          />
          <div className="speaker-fallback hidden w-full aspect-square items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-xl">
            {speaker.split(" ").map((n: string) => n[0]).slice(0, 2).join("")}
          </div>
        </div>
      ) : (
        <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400">
          <User className="h-6 w-6" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Featured Speaker
        </span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
          {speaker}
        </h3>
        {speakerRole && (
          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mt-0.5">
            {speakerRole}
          </p>
        )}
        {speakerOrganization && (
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
            {speakerOrganization}
          </p>
        )}

        {Array.isArray(speakerCredentials) && speakerCredentials.length > 0 && (
          <div className="mt-2.5 pt-2 border-t border-gray-200/60 dark:border-gray-700/60">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
              Credentials & Experience:
            </p>
            <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              {speakerCredentials.map((cred: string, i: number) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function EventTopics({ topics }: { topics?: string[] }) {
  if (!Array.isArray(topics) || topics.length === 0) return null;

  return (
    <div className="p-4 rounded-xl bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2.5">
        Topics Covered
      </h4>
      <ol className="space-y-1.5 text-sm text-gray-700 dark:text-gray-200">
        {topics.map((topic, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 text-xs font-semibold flex-shrink-0 mt-0.5">
              {index + 1}
            </span>
            <span>{topic}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function EventPosterPreview({ posterImage, title }: { posterImage?: string; title: string }) {
  if (!posterImage) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="w-full flex items-center gap-4 p-3 rounded-xl bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-blue-500/50 transition-all text-left group"
        >
          <div className="w-16 sm:w-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm bg-white">
            <img
              src={posterImage}
              alt={`${title} Event Poster`}
              className="w-full h-auto block"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Official Event Poster
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5 truncate">
              {title}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Click to view full poster
            </p>
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl w-[95vw] p-3 sm:p-4 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle>{title} Event Poster</DialogTitle>
          <DialogDescription>Official event poster for {title}</DialogDescription>
        </DialogHeader>
        <img
          src={posterImage}
          alt={`${title} Event Poster`}
          className="w-full h-auto max-h-[82vh] object-contain mx-auto rounded-lg"
        />
      </DialogContent>
    </Dialog>
  );
}

interface EventMetaRowsProps {
  date: string;
  time: string;
  location: string;
  organizer?: string;
  studentCoordinator?: string;
  certificate?: string;
}

function EventMetaRows({
  date,
  time,
  location,
  organizer,
  studentCoordinator,
  certificate,
}: EventMetaRowsProps) {
  return (
    <>
      <div className="flex items-center space-x-2">
        <Calendar className="h-4 w-4 text-blue-500 flex-shrink-0" />
        <span>{date}</span>
      </div>
      <div className="flex items-center space-x-2">
        <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
        <span>{time}</span>
      </div>
      <div className="flex items-center space-x-2">
        <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
        <span>{location}</span>
      </div>
      {organizer && (
        <div className="flex items-center space-x-2">
          <Building2 className="h-4 w-4 text-blue-500 flex-shrink-0" />
          <span>Organizer: {organizer}</span>
        </div>
      )}
      {studentCoordinator && (
        <div className="flex items-center space-x-2">
          <UserCheck className="h-4 w-4 text-blue-500 flex-shrink-0" />
          <span>Student Coordinator: {studentCoordinator}</span>
        </div>
      )}
      {certificate && (
        <div className="flex items-center space-x-2">
          <Award className="h-4 w-4 text-blue-500 flex-shrink-0" />
          <span>{certificate}</span>
        </div>
      )}
    </>
  );
}

interface EventRecordingAndFeedbackProps {
  youtubeUrl: string;
  feedbackUrl: string;
}

function EventRecordingAndFeedback({
  youtubeUrl,
  feedbackUrl,
}: EventRecordingAndFeedbackProps) {
  return (
    <div className="pt-2">
      <div className="p-4 rounded-xl bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
          Event Recording & Feedback
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button
            asChild
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all font-semibold"
          >
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <FaYoutube className="h-4 w-4 flex-shrink-0" />
              <span>Watch Recording</span>
            </a>
          </Button>
          <Button
            variant="outline"
            asChild
            className="w-full border-purple-500/40 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-all font-semibold"
          >
            <a
              href={feedbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <MessageSquare className="h-4 w-4 flex-shrink-0" />
              <span>Submit Feedback</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  const [selectedTab, setSelectedTab] = useState("upcoming");
  const [now, setNow] = useState(() => Date.now());
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const staticUpcomingEvents: EventItem[] = [];

  const staticPastEvents = [
    {
      id: 8,
      title: "From Campus to Enterprise",
      subtitle: "Building a Career in Generative AI & Digital Transformation",
      series: "SUI-IEEE PATHX SERIES",
      date: "28 November 2026",
      time: "5:00 PM onwards (IST)",
      location: "Online — Google Meet",
      type: "IEEE PathX",
      speaker: "Vishnuprasad T V",
      speakerRole: "Manager, Generative AI Consulting, EY (Big 4)",
      speakerImage: "/speakers/Vishnuprasad%20T%20V.jpeg",
      speakerCredentials: [
        "Certified Azure AI Engineer",
        "Enterprise Gen AI Specialist",
        "10+ Years in IT",
        "Driving AI-driven transformation for global clients",
        "Working with global banks on AI digital transformation"
      ],
      certificate: "Certificate of Participation",
      attendees: null,
      maxAttendees: null,
      description: "An insightful online session in the SUI-IEEE PATHX Series, 'From Campus to Enterprise: Building a Career in Generative AI & Digital Transformation.' Featuring Vishnuprasad T V, Manager, Generative AI Consulting at EY (Big 4), this session explored navigating the transition from campus to the enterprise world and career opportunities and professional development in Generative AI and digital transformation. Mode: Online via Google Meet. Certificate of Participation provided.",
      status: "Completed",
      youtubeUrl: "https://www.youtube.com/live/BVcnAatzazI?si=ZyqtSZU0qtDHPJ-e",
      speakerLinkedinUrl: "https://www.linkedin.com/in/vishnuprasad-cmd"
    },
    {
      id: 7,
      title: "From Campus to Career: How to Find Opportunities, Build Confidence & Stand Out",
      date: "16 October 2026",
      time: "6:00 PM onwards",
      location: "Online — Google Meet",
      type: "Expert Talk",
      attendees: "50+ Attendees",
      maxAttendees: null,
      description: "An expert talk focused on helping students transition from campus to career by understanding opportunities, building confidence, and standing out professionally. Deepika Sharma, CEO & Founder of CrftInfrai Softwares India LLP, will share practical perspectives on career development and professional growth. The session will also include an interactive Open Q&A.",
      status: "Completed",
      youtubeUrl: "https://www.youtube.com/live/s75kAsInCyw?si=iNinww-6Cd6FEk-h"
    },
    {
      id: 6,
      title: "Career Development and Role of Electromagnetic Simulations in Product Design",
      date: "15 October, 2026",
      time: "05:00 PM onwards",
      location: "Online — Google Meet",
      type: "Expert Talk",
      attendees: "60+ Attendees",
      maxAttendees: null,
      description: "An expert talk exploring career development and the role of electromagnetic simulations in modern product design. Dr. C. J. Reddy, Siemens Fellow at Siemens Digital Industries Software and 2026 IEEE AP-S President, will share insights from his extensive experience in computational electromagnetics, industry, research, and professional leadership. The session will also include an interactive Open Q&A.",
      status: "Completed",
      youtubeUrl: "https://youtu.be/oGlLHhQnXgg?si=ksntarcMcgxLbCiu"
    },
    {
      id: 5,
      title: "IEEE Day Celebration 2026",
      date: "13 October 2026",
      time: "10:30 AM – 12:00 Noon",
      location: "IMS Seminar Hall, SAGE University Indore",
      type: "Seminar & Celebration",
      attendees: "100+ Attendees",
      maxAttendees: null,
      description: "An IEEE Day special session focused on cybersecurity awareness, featuring Mr. Rajesh Dandotiya (ADCP), Additional Deputy Commissioner of Police, Crime Branch, Indore. The session covered emerging cyber threats, online scams, data protection, and practical ways to improve digital safety. Special highlight: IEEE Badge Distribution & Oath Ceremony.",
      status: "Completed"
    },
    {
      id: 1,
      title: "Staying Ahead in the K-Shaped Economy",
      date: "18 September, 2026",
      time: "06:00 PM - 07:00 PM",
      location: "Google Meet",
      type: "Webinar",
      attendees: "70+",
      maxAttendees: null,
      description: "An insightful webinar exploring emerging economic trends and the dynamics of a K-shaped economy.\nThe session offered perspectives on changing opportunities, challenges, and professional growth in a rapidly evolving landscape.\nParticipants gained practical insights into navigating uncertainty and staying prepared for the future.",
      status: "Completed",
      outcomes: "The session provided participants with valuable perspectives on economic transitions, emerging opportunities, and professional resilience. It encouraged thoughtful discussion on how students and young professionals can adapt and stay ahead in a changing economic environment.",
      youtubeUrl: "https://youtu.be/excgqydtYus?si=HKCqFPM64zyb60MW"
    },
    {
      id: 101,
      title: "Web Development Bootcamp",
      date: "November 15, 2024",
      time: "10:00 AM - 5:00 PM",
      location: "Computer Lab 2, Block A",
      type: "Bootcamp",
      attendees: 60,
      maxAttendees: 60,
      description: "Comprehensive bootcamp covering HTML, CSS, JavaScript, and React.js for modern web development.",
      status: "Completed",
      outcomes: "40 students completed final projects"
    },
    {
      title: "Tvishi 1.0",
      date: "March 29, 2025",
      time: "9:00 AM - 8:00 PM",
      location: "Innovation Lab",
      type: "Hackathon",
      attendees: 80,
      maxAttendees: 80,
      description: "24-hour hackathon focused on developing IoT solutions for smart cities and sustainable development.",
      status: "Completed",
      outcomes: "15 innovative projects developed, 3 winners selected"
    },
    {
      id: 103,
      title: "Ekatra",
      date: "April 4 & 5, 2025",
      time: "9:00 AM - 8:00 PM",
      location: "Seminar hall",
      type: "Meetup Event",
      attendees: 80,
      maxAttendees: 120,
      description: "Organized a 48-hour IEEE event featuring industry interactions, student and team engagement, and a memorable batch ceremony.",
      status: "Completed",
      outcomes: "Enhanced industry–student interaction, strengthened networking and teamwork, and provided participants with valuable exposure to professionals from diverse companies."
    },
    {
      id: 104,
      title: "IEEE PathX: Automated Analysis of Glucose",
      date: "May 23, 2025",
      time: "08:30 AM - 11:00 AM",
      location: "Online",
      type: "IEEE PathX",
      attendees: 60,
      maxAttendees: 60,
      description: "Conducted an online session on using Machine Learning and Computer Vision to analyze glucose response patterns in Type I Diabetes.",
      status: "Completed",
      outcomes: "Participants gained insights into healthcare applications of AI and learned how ML and computer vision can support diabetes monitoring and analysis."
    },
    {
      id: 107,
      title: "Outreach Visit to ISRO Exhibition at Symbiosis College",
      date: "August 23, 2025",
      time: "10:00 AM - 5:00 PM",
      location: "Symbiosis College Indore",
      type: "Educational Visit",
      attendees: 22,
      maxAttendees: 22,
      description: "Participated in an ISRO Exhibition at Symbiosis University, Indore, on National Space Day, exploring India’s space technology, satellite applications, missions, and engaging with experts.",
      status: "Completed",
      outcomes: "Students gained practical exposure to space science and technology, enhanced their understanding of ISRO’s achievements, and were inspired to explore careers in space research and innovation."
    },
    {
      id: 108,
      title: "WCCEST-25 International Conference",
      date: "September 24-25, 2026",
      time: "09:00 AM - 5:00 PM",
      location: "Sage University Indore",
      type: "International Conference ",
      attendees: 189,
      maxAttendees: 200,
      description: "bringing together global experts, academics, and professionals to exchange knowledge, research, and innovative ideas.",
      status: "Completed",
      outcomes: "Participants gained valuable insights from international experts, expanded their professional networks, and enhanced their understanding of emerging research and technological developments."
    },
    {
      id: 109,
      title: "BlockChain Workshop",
      date: "February 7, 2025",
      time: "11:00 AM - 3:00 PM",
      location: "S-10 B Block",
      type: "Bootcamp",
      attendees: 60,
      maxAttendees: 100,
      description: "Comprehensive bootcamp covering Block Chain, MetaMask and Soledity for Cyber Security.",
      status: "Completed",
      outcomes: "60 students completed final projects"
    },
    {
      id: 110,
      title: "RRCAT Visit",
      date: "March 01, 2026",
      time: "09:00 AM - 4:00 PM",
      location: "RRCAT Indore",
      type: "Educational Visit",
      attendees: 22,
      maxAttendees: 22,
      description: "providing students with exposure to advanced scientific research, technologies, and real-world applications through interactions and facility visits.",
      status: "Completed",
      outcomes: "Students gained practical exposure to advanced research and technology, enhanced their scientific awareness, and developed a better understanding of career opportunities in science, research, and technology."
    },
    {
      id: 111,
      title: "Empowerment of Women through Artificial Intelligence and Smart Technologies for Next Gen",
      date: "March 12, 2026",
      time: "10:00 AM - 3:00 PM",
      location: "Seminar Hall Block D, Institue of Sciences , Sage University Indore",
      type: "Expert Session",
      attendees: 40,
      maxAttendees: 50,
      description: "Organized EWAISTNG-2026, a workshop focused on women’s empowerment through AI and smart technologies, featuring expert sessions, competitions, project presentations, and creative activities.",
      status: "Completed",
      outcomes: "Participants gained awareness of AI-driven opportunities, leadership, innovation, and gender inclusion while developing their creativity, confidence, and interest in technology-driven careers."
    },
    {
      id: 112,
      title: "Towards 2050: Reimagining Crime and Criminal Justice System in the era of AI & ML",
      date: "April 3 & 4, 2026",
      time: "10:00 AM - 3:00 PM",
      location: "Seminar Hall Block B, Institue of Law , Sage University Indore",
      type: "National Conference",
      attendees: 100,
      maxAttendees: 100,
      description: "Organized a two-day National Conference on “Towards 2050: Reimagining Crime and Criminal Justice System in the Era of AI & ML,” exploring the impact of AI/ML on policing, cybercrime, investigation, and judicial processes.",
      status: "Completed",
      outcomes: "Gained interdisciplinary insights into AI-driven legal challenges, ethical concerns, cybercrime, and technology-responsive legal reforms, fostering awareness of the future intersection of law and technology."
    },
    {
      id: 113,
      title: "PathX Series: From Campus to Career",
      date: "May 15, 2026",
      time: "06:00 PM",
      location: "Online",
      type: "IEEE PathX",
      attendees: 30,
      maxAttendees: 50,
      description: "Conducted an IEEE PATHX Expert Series online session, “From Campus to Career: Skills, Opportunities, AI and 6G,” featuring insights on emerging technologies, career opportunities, and the skills required to succeed in the evolving tech industry.",
      status: "Completed",
      outcomes: "Participants gained valuable career guidance, industry insights, and awareness of AI, 6G, and emerging technologies, helping them better prepare for their transition from campus to professional careers."
    },
    {
      id: 114,
      title: "PathX Series: Introduction to Quantum Computing",
      date: "22 August, 2026",
      time: "06:00 PM - 07:00 PM",
      location: "Google Meet",
      type: "Seminar",
      attendees: 30,
      maxAttendees: 50,
      description: "An Expert Session on “Introduction to Quantum Computing,” providing participants with insights into quantum technologies, emerging applications, and the future of computing through expert interaction.",
      status: "Completed",
      outcomes : "The session enhanced participants’ understanding of the fundamentals of quantum computing, its emerging technologies, real-world applications, and future potential. It also encouraged curiosity and awareness about career and research opportunities in the rapidly evolving field of quantum technology."
    } 
  ];

  const upcomingEvents = [
    ...getActiveUpcomingEvents(now),
    ...staticUpcomingEvents,
  ];

  const pastEvents = [
    ...getExpiredEvents(now),
    ...staticPastEvents,
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Registration Open":
        return "bg-green-100 text-green-800";
      case "Coming Soon":
        return "bg-blue-100 text-blue-800";
      case "Completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Workshop":
        return "bg-purple-100 text-purple-800";
      case "Seminar":
        return "bg-blue-100 text-blue-800";
      case "Competition":
        return "bg-red-100 text-red-800";
      case "Hackathon":
        return "bg-orange-100 text-orange-800";
      case "National Conference":
        return "bg-green-300 text-red-800";
      case "Bootcamp":
        return "bg-indigo-100 text-indigo-800";
      case "IEEE PathX":
        return "bg-yellow-100 text-yellow-800";
      case "Educational Visit":
        return "bg-yellow-100 text-blue-800";
      case "International Conference":
        return "bg-green-300 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            Events
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join our hands-on workshops, inspiring seminars, and exciting competitions designed to
            enhance your engineering and networking skills.
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-10">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 rounded-xl bg-gray-200 dark:bg-gray-800 p-1">
            <TabsTrigger
              value="upcoming"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300"
            >
              Upcoming Events
            </TabsTrigger>
            <TabsTrigger
              value="past"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg text-gray-700 dark:text-gray-300"
            >
              Past Events
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Events */}
          <TabsContent value="upcoming" className="space-y-6">
            {upcomingEvents.length > 0 ? (
              <div className={`grid grid-cols-1 ${upcomingEvents.length > 1 ? "lg:grid-cols-2" : "max-w-2xl mx-auto"} gap-8`}>
                {upcomingEvents.map((event) => (
                <Card
                  key={event.id}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge className={getTypeColor(event.type)}>{event.type}</Badge>
                        <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                        {"series" in event && event.series && (
                          <Badge variant="outline" className="text-xs font-semibold border-blue-500/40 text-blue-600 dark:text-blue-400">
                            {event.series}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                      {event.title}
                    </CardTitle>
                    {"subtitle" in event && event.subtitle && (
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                        {event.subtitle}
                      </p>
                    )}

                    {"registrationUrl" in event && event.registrationUrl && event.status === "Registration Open" && (
                      <div className="pt-2 pb-2">
                        <Button
                          asChild
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all font-semibold shadow-md"
                        >
                          <a
                            href={event.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Register Now
                          </a>
                        </Button>
                      </div>
                    )}

                    <CardDescription className="text-base text-gray-700 dark:text-gray-300">
                      {event.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                      {"topics" in event && <EventTopics topics={event.topics} />}
                      {"speaker" in event && event.speaker && (
                        <SpeakerInfo
                          speaker={event.speaker}
                          speakerRole={"speakerRole" in event ? event.speakerRole : undefined}
                          speakerOrganization={"speakerOrganization" in event ? event.speakerOrganization : undefined}
                          speakerImage={"speakerImage" in event ? event.speakerImage : undefined}
                          speakerCredentials={"speakerCredentials" in event ? event.speakerCredentials : undefined}
                        />
                      )}
                      {"posterImage" in event && (
                        <EventPosterPreview posterImage={event.posterImage} title={event.title} />
                      )}
                      <EventMetaRows
                        date={event.date}
                        time={event.time}
                        location={event.location}
                        organizer={"organizer" in event ? event.organizer : undefined}
                        studentCoordinator={"studentCoordinator" in event ? event.studentCoordinator : undefined}
                        certificate={"certificate" in event ? event.certificate : undefined}
                      />
                      {(event.attendees || event.maxAttendees) && (
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-500 flex-shrink-0" />
                          <span>
                            {event.attendees}/{event.maxAttendees} registered
                          </span>
                        </div>
                      )}

                      {"registrationOpens" in event && "registrationCloses" in event && event.registrationOpens && event.registrationCloses ? (
                        <RegistrationButton
                          registrationUrl={event.registrationUrl}
                          opensAt={event.registrationOpens}
                          closesAt={event.registrationCloses}
                        />
                      ) : null}

                      {("speakerLinkedinUrl" in event && event.speakerLinkedinUrl || "whatsappCommunityUrl" in event && event.whatsappCommunityUrl) && (
                        <div className={`grid grid-cols-1 ${"speakerLinkedinUrl" in event && event.speakerLinkedinUrl && "whatsappCommunityUrl" in event && event.whatsappCommunityUrl ? "sm:grid-cols-2" : ""} gap-2 pt-2`}>
                          {"speakerLinkedinUrl" in event && event.speakerLinkedinUrl && (
                            <Button
                              variant="outline"
                              asChild
                              className="w-full border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all"
                            >
                              <a
                                href={event.speakerLinkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2"
                              >
                                <FaLinkedin className="h-4 w-4 text-[#0077B5]" />
                                <span>Connect with Speaker</span>
                              </a>
                            </Button>
                          )}
                          {"whatsappCommunityUrl" in event && event.whatsappCommunityUrl && (
                            <Button
                              variant="outline"
                              asChild
                              className="w-full border-green-500/30 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 transition-all"
                            >
                              <a
                                href={event.whatsappCommunityUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2"
                              >
                                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                                <span>Join WhatsApp</span>
                              </a>
                            </Button>
                          )}
                        </div>
                      )}

                      {event.status === "Registration closed" && (
                        <div className="pt-4">
                          <Button
                            onClick={() => {
                              window.location.href = "https://docs.google.com/forms/d/e/1FAIpQLScd5PxHnqQvA0JJId7TpDfEqLEUEkBp7GjdCBcKplhcOSor6Q/closedform";
                            }}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all">
                            Feedback
                          </Button>
                        </div>
                      )}

                      {event.status === "Coming Soon" && (
                        <div className="pt-4">
                          <Button
                            variant="outline"
                            className="w-full border-gray-400 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                            disabled
                          >
                            Registration Opens Soon
                          </Button>
                        </div>
                      )}
                      {event.status === "Expired" && (
                        <div className="pt-4">
                          <Button
                            disabled
                            className="w-full bg-gray-400 text-white cursor-not-allowed opacity-80"
                          >
                            Registration Closed
                          </Button>
                        </div>
                      )}

                      {"feedbackOpens" in event && "feedbackCloses" in event && "feedbackUrl" in event && event.feedbackOpens && event.feedbackCloses && event.feedbackUrl && (
                        <FeedbackButton
                          id={event.feedbackId}
                          feedbackUrl={event.feedbackUrl}
                          opensAt={event.feedbackOpens}
                          closesAt={event.feedbackCloses}
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              </div>
            ) : (
              <Card className="max-w-2xl mx-auto text-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-6">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                    New Events Coming Soon
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                    Stay tuned for upcoming SUI-IEEE sessions and workshops, or explore our recent sessions in the Past Events tab.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}
          </TabsContent>

          {/* Past Events */}
          <TabsContent value="past" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {pastEvents.map((event) => (
                <Card
                  key={event.id ?? event.title}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge className={getTypeColor(event.type)}>{event.type}</Badge>
                        <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                        {"series" in event && event.series && (
                          <Badge variant="outline" className="text-xs font-semibold border-blue-500/40 text-blue-600 dark:text-blue-400">
                            {event.series}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-white mb-1">
                      {event.title}
                    </CardTitle>
                    {"subtitle" in event && event.subtitle && (
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
                        {event.subtitle}
                      </p>
                    )}
                    <CardDescription className="text-base text-gray-700 dark:text-gray-300">
                      {event.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      {"topics" in event && <EventTopics topics={event.topics} />}
                      {"speaker" in event && event.speaker && (
                        <SpeakerInfo
                          speaker={event.speaker}
                          speakerRole={"speakerRole" in event ? event.speakerRole : undefined}
                          speakerOrganization={"speakerOrganization" in event ? event.speakerOrganization : undefined}
                          speakerImage={"speakerImage" in event ? event.speakerImage : undefined}
                          speakerCredentials={"speakerCredentials" in event ? event.speakerCredentials : undefined}
                        />
                      )}
                      {"posterImage" in event && (
                        <EventPosterPreview posterImage={event.posterImage} title={event.title} />
                      )}
                      <EventMetaRows
                        date={event.date}
                        time={event.time}
                        location={event.location}
                        organizer={"organizer" in event ? event.organizer : undefined}
                        studentCoordinator={"studentCoordinator" in event ? event.studentCoordinator : undefined}
                        certificate={"certificate" in event ? event.certificate : undefined}
                      />
                      {event.attendees && (
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-500 flex-shrink-0" />
                          <span>
                            {typeof event.attendees === "string" && event.attendees.toLowerCase().includes("attendee")
                              ? event.attendees
                              : `${event.attendees} attendees`}
                          </span>
                        </div>
                      )}

                      {event.outcomes && (
                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <h4 className="font-medium text-sm mb-1 text-gray-800 dark:text-gray-200">
                            Outcomes:
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {event.outcomes}
                          </p>
                        </div>
                      )}

                      {"youtubeUrl" in event && event.youtubeUrl && "feedbackUrl" in event && event.feedbackUrl ? (
                        <EventRecordingAndFeedback
                          youtubeUrl={event.youtubeUrl}
                          feedbackUrl={event.feedbackUrl}
                        />
                      ) : (("youtubeUrl" in event && event.youtubeUrl) || ("feedbackUrl" in event && event.feedbackUrl)) && (
                        <div className="grid grid-cols-1 gap-2 pt-4">
                          {"youtubeUrl" in event && event.youtubeUrl && (
                            <Button
                              asChild
                              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all font-semibold"
                            >
                              <a
                                href={event.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Watch on YouTube
                              </a>
                            </Button>
                          )}
                          {"feedbackUrl" in event && event.feedbackUrl && (
                            <Button
                              variant="outline"
                              asChild
                              className="w-full border-purple-500/40 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-all font-semibold"
                            >
                              <a
                                href={event.feedbackUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Feedback Form
                              </a>
                            </Button>
                          )}
                        </div>
                      )}

                      {"speakerLinkedinUrl" in event && event.speakerLinkedinUrl && (
                        <div className="pt-1">
                          <Button
                            variant="outline"
                            asChild
                            className="w-full border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all"
                          >
                            <a
                              href={event.speakerLinkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-2"
                            >
                              <FaLinkedin className="h-4 w-4 text-[#0077B5]" />
                              <span>Connect with Speaker</span>
                            </a>
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Subscribe CTA */}
        <Card className="mt-16 text-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white">
              Stay Updated 🚀
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400 text-base max-w-lg mx-auto">
              Subscribe to our newsletter and never miss an update on upcoming events,
              workshops, and opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-all"
              onClick={() => navigate('/contact')}
            >
              Subscribe to Newsletter
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>

  );
}
