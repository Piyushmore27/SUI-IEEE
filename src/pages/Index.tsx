import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import HeroSection from "../components/HeroSection";
import { EventRecordingAndFeedback } from "../components/EventRecordingAndFeedback";
import { getHomeUpcomingEvents } from "@/data/eventsData";

export default function Index() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const upcomingEvents = getHomeUpcomingEvents(now);

  const achievements = [
    {
      title: "Best Student Branch Award",
      description:
        "Recognized as the top performing student branch in Central India",
      year: "2024",
    },
    {
      title: "Technical Paper Competition",
      description: "First place in national IEEE technical paper presentation",
      year: "2024",
    },
    {
      title: "Community Service Recognition",
      description: "Outstanding contribution to engineering education outreach",
      year: "2023",
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Quick Stats */}
      {/* <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-blue-600">200+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-blue-600">50+</div>
              <div className="text-gray-600">Events Organized</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-blue-600">8</div>
              <div className="text-gray-600">Active Chapters</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-blue-600">5+</div>
              <div className="text-gray-600">Years Active</div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Upcoming Events */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
              Upcoming Events
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              Join us for exciting technical events and hands-on workshops
            </p>
            <div className="mt-4 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className={`grid grid-cols-1 ${upcomingEvents.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-2xl mx-auto'} gap-8 mb-12`}>
              {upcomingEvents.map((event, index) => (
                <Card
                  key={index}
                  className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <CardHeader>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant={
                            event.type === "IEEE PathX" ? "default" : "secondary"
                          }
                          className="px-3 py-1 text-sm font-medium rounded-full"
                        >
                          {event.type}
                        </Badge>
                        {event.status === "Completed" && (
                          <Badge className="bg-gray-100 text-gray-800 px-3 py-1 text-xs font-medium rounded-full">
                            {event.status}
                          </Badge>
                        )}
                        {event.series && (
                          <Badge variant="outline" className="text-xs font-semibold border-blue-500/40 text-blue-600 dark:text-blue-400">
                            {event.series}
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                        {event.date}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                      {event.title}
                    </CardTitle>
                    {event.subtitle && (
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {event.subtitle}
                      </p>
                    )}
                  </CardHeader>

                  <CardContent className="flex flex-col justify-between flex-grow">
                    <div>
                      <CardDescription className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                        {event.description}
                      </CardDescription>
                      {event.speaker && (
                        <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mb-1.5">
                          Speaker: {event.speaker}
                          {event.speakerRole ? ` — ${event.speakerRole}` : ""}
                          {event.speakerOrganization ? `, ${event.speakerOrganization}` : ""}
                        </p>
                      )}
                      {(event.time || event.location || event.certificate) && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                          {[event.time, event.location, event.certificate].filter(Boolean).join(" • ")}
                        </p>
                      )}
                    </div>

                    {((event.registrationUrl && event.status === "Registration Open") ||
                      (event.youtubeUrl && event.feedbackUrl) ||
                      event.speakerLinkedinUrl ||
                      event.whatsappCommunityUrl) && (
                      <div className="pt-2 space-y-2">
                        {event.registrationUrl && event.status === "Registration Open" && (
                          <Button
                            asChild
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-all text-sm py-2 shadow-md"
                          >
                            <a
                              href={event.registrationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Register Now
                            </a>
                          </Button>
                        )}
                        {event.youtubeUrl && event.feedbackUrl && (
                          <EventRecordingAndFeedback
                            youtubeUrl={event.youtubeUrl}
                            feedbackUrl={event.feedbackUrl}
                          />
                        )}
                        {(event.speakerLinkedinUrl || event.whatsappCommunityUrl) && (
                          <div className={`grid ${event.speakerLinkedinUrl && event.whatsappCommunityUrl ? "grid-cols-2" : "grid-cols-1"} gap-2 pt-1`}>
                            {event.speakerLinkedinUrl && (
                              <Button
                                variant="outline"
                                size="sm"
                                asChild
                                className="w-full border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs"
                              >
                                <a
                                  href={event.speakerLinkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-center gap-1.5"
                                >
                                  <FaLinkedin className="h-3.5 w-3.5 text-[#0077B5]" />
                                  <span>{event.whatsappCommunityUrl ? "LinkedIn" : "Connect with Speaker"}</span>
                                </a>
                              </Button>
                            )}
                            {event.whatsappCommunityUrl && (
                              <Button
                                variant="outline"
                                size="sm"
                                asChild
                                className="w-full border-green-500/30 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 text-xs"
                              >
                                <a
                                  href={event.whatsappCommunityUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-center gap-1.5"
                                >
                                  <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
                                  <span>WhatsApp</span>
                                </a>
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="max-w-2xl mx-auto mb-12 text-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-6">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                  New Events Coming Soon
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300 text-base">
                  Our latest SUI-IEEE PATHX session has concluded. Watch the session recording and explore past events on the Events page.
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          <div className="text-center">
            <Button
              asChild
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:opacity-90 hover:scale-105 transition-transform duration-300 shadow-md"
            >
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      {/* <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <Link to="/events">
                <CardHeader>
                  <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Workshops, seminars, and technical events
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <Link to="/chapters">
                <CardHeader>
                  <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>Chapters</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Specialized technical societies and groups
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <Link to="/news">
                <CardHeader>
                  <Newspaper className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>News</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Latest updates and announcements
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <Link to="/gallery">
                <CardHeader>
                  <Image className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Photos and videos from our events
                  </CardDescription>
                </CardContent>
              </Link>
            </Card>
          </div>
        </div>
      </section> */}
    </div>
  );
}
