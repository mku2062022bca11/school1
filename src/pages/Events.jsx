import React, { useState } from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  Calendar,
  Users,
  Award,
  Music,
  BookOpen,
  Globe,
  Palette,
  Trophy,
} from "lucide-react";

const Events = ({ accentColor }) => {
  const [hoveredEvent, setHoveredEvent] = useState(null);

  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const events = [
    {
      id: 1,
      title: "Harmony Annual Day",
      month: "December",
      icon: Music,
      category: "Cultural",
      image: "./Imagefile/Events/EventImg1.jpeg",
      description:
        "Our most celebrated event of the year brings together the entire school community for spectacular performances showcasing student talents in music, dance, drama, and arts. The evening celebrates creativity, culture, and the unique spirit of QB365 Public School.",
      highlights: [
        "200+ student performers across all grades",
        "Multicultural dance and music performances",
        "Student-designed costumes and sets",
        "Special alumni performance segment",
      ],
      studentQuote:
        "Annual Day is when our school truly comes alive. Seeing my little sister perform alongside seniors creates this beautiful sense of unity.",
    },
    {
      id: 2,
      title: "Science Exhibition",
      month: "February",
      icon: Award,
      category: "Academic",
      image: "./Imagefile/Events/EventImg2.webp",
      description:
        "Students from all grades present innovative science projects, research findings, and technological solutions. This exhibition encourages scientific thinking, creativity, and practical application of theoretical knowledge learned in classrooms.",
      highlights: [
        "150+ student projects across all science disciplines",
        "Interactive demonstrations and experiments",
        "Guest judges from local universities",
        "Awards for innovation and sustainability",
      ],
      studentQuote:
        "Building my robotics project taught me more about engineering than any textbook could. The exhibition gives us a platform to show real innovation.",
    },
    {
      id: 3,
      title: "International Day",
      month: "March",
      icon: Globe,
      category: "Cultural",
      image: "./Imagefile/Events/EventImg3.webp",
      description:
        "Celebrating our diverse community, International Day features cultural pavilions, traditional foods, performances, and exhibitions representing the 50+ countries in our school family. It's a beautiful celebration of global citizenship and cultural exchange.",
      highlights: [
        "Cultural pavilions from 25+ countries",
        "Traditional costume parade",
        "International food festival",
        "Language workshops and cultural performances",
      ],
      studentQuote:
        "International Day taught me that despite our different backgrounds, we all share the same dreams and values. It's beautiful to see our diversity as strength.",
    },
    {
      id: 4,
      title: "Sports Festival",
      month: "October",
      icon: Trophy,
      category: "Sports",
      image: " ./Imagefile/Events/EventImg4.webp",
      description:
        "Three days of athletic competition featuring track and field events, team sports, swimming championships, and inter-house competitions. The festival promotes sportsmanship, healthy competition, and physical fitness across all age groups.",
      highlights: [
        "Track and field championships",
        "Swimming galas and water sports",
        "Inter-house team competitions",
        "Special adaptive sports categories",
      ],
      studentQuote:
        "Sports Festival brings out the best in everyone. Even those who don't usually play sports find something they love and cheer for their house with incredible energy.",
    },
    {
      id: 5,
      title: "Literary Fest",
      month: "August",
      icon: BookOpen,
      category: "Academic",
      image: "./Imagefile/Events/EventImg4.webp",
      description:
        "A celebration of language, literature, and creative expression featuring poetry recitations, storytelling sessions, creative writing workshops, and book discussions. Students showcase their literary talents and meet published authors.",
      highlights: [
        "Poetry slams and storytelling competitions",
        "Creative writing workshops",
        "Meet-the-author sessions",
        "Student publication launches",
      ],
      studentQuote:
        "Literary Fest opened my eyes to the power of words. Writing my first poem and sharing it with the school was terrifying but incredibly rewarding.",
    },
    {
      id: 6,
      title: "Arts Showcase",
      month: "November",
      icon: Palette,
      category: "Arts",
      image: "./Imagefile/Events/EventImg6.webp",
      description:
        "Our visual arts students transform the campus into a living gallery with paintings, sculptures, digital art, and installations. The showcase includes live art demonstrations, workshops, and collaborative community art projects.",
      highlights: [
        "Student art gallery exhibition",
        "Live painting and sculpting demonstrations",
        "Digital art and photography displays",
        "Community collaborative mural project",
      ],
      studentQuote:
        "Arts Showcase gives us the freedom to express our deepest thoughts and emotions. Seeing my painting displayed alongside seniors' work was an incredible confidence boost.",
    },
    {
      id: 7,
      title: "Community Service Week",
      month: "January",
      icon: Users,
      category: "Service",
      image: "./Imagefile/Events/EventImg7.webp",
      description:
        "Students engage in meaningful community service projects including environmental cleanup, teaching in local schools, elderly care visits, and fundraising for charitable causes. This week reinforces our commitment to social responsibility.",
      highlights: [
        "Environmental conservation projects",
        "Teaching programs in local schools",
        "Elderly care and community visits",
        "Fundraising for local charities",
      ],
      studentQuote:
        "Community Service Week taught me that education is not just about personal growth, but about using our privileges to help others and make a positive impact.",
    },
    {
      id: 8,
      title: "Founders' Day",
      month: "September",
      icon: Award,
      category: "Celebration",
      image: "./Imagefile/Events/EventImg8.jpeg",
      description:
        "Commemorating the vision of our founders, this day includes award ceremonies recognizing academic excellence, character development, and community contribution. Alumni share their journeys and inspire current students.",
      highlights: [
        "Academic and character excellence awards",
        "Alumni achievement recognition",
        "Inspirational speaker sessions",
        "Time capsule traditions",
      ],
      studentQuote:
        "Founders' Day reminds us of the legacy we're part of and the responsibility we have to carry forward the values of excellence and integrity.",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Moments That Matter
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Throughout the academic year, our calendar is filled with
              meaningful events that bring our community together, celebrate
              achievements, showcase talents, and create lasting memories. These
              moments define the QB365 Public School experience and build
              lifelong connections.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Timeline Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Our Annual Calendar
            </h2>
          </ScrollAnimation>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gray-200"></div>

            <div className="space-y-16">
              {events.map((event, index) => (
                <ScrollAnimation
                  key={event.id}
                  animation={
                    index % 2 === 0 ? "slide-in-left" : "slide-in-right"
                  }
                  delay={index * 100}
                >
                  <div
                    className={`relative flex items-center ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline Node */}
                    <div
                      className={`absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full ${getAccentColor()
                        .split(" ")[0]
                        .replace(
                          "text-",
                          "bg-"
                        )} border-4 border-white shadow-lg z-10`}
                    ></div>

                    {/* Content */}
                    <div
                      className={`ml-12 md:ml-0 md:w-1/2 ${
                        index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                      }`}
                    >
                      <div
                        className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                        onMouseEnter={() => setHoveredEvent(event.id)}
                        onMouseLeave={() => setHoveredEvent(null)}
                      >
                        <div className="relative">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 left-4">
                            <div
                              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full ${
                                getAccentColor().split(" ")[2]
                              } text-sm font-medium`}
                            >
                              <Calendar
                                className={`h-4 w-4 ${
                                  getAccentColor().split(" ")[0]
                                }`}
                              />
                              <span className={getAccentColor().split(" ")[0]}>
                                {event.month}
                              </span>
                            </div>
                          </div>
                          <div className="absolute top-4 right-4">
                            <div
                              className={`p-2 rounded-full ${
                                getAccentColor().split(" ")[2]
                              }`}
                            >
                              <event.icon
                                className={`h-5 w-5 ${
                                  getAccentColor().split(" ")[0]
                                }`}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-serif text-xl font-bold text-gray-900">
                              {event.title}
                            </h3>
                            <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">
                              {event.category}
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            {event.description}
                          </p>

                          {hoveredEvent === event.id && (
                            <div className="space-y-4 animate-fade-in">
                              <div>
                                <h4 className="font-semibold text-gray-900 mb-2">
                                  Event Highlights:
                                </h4>
                                <div className="space-y-1">
                                  {event.highlights.map((highlight, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-start space-x-2"
                                    >
                                      <div
                                        className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${getAccentColor()
                                          .split(" ")[0]
                                          .replace("text-", "bg-")}`}
                                      ></div>
                                      <span className="text-xs text-gray-600">
                                        {highlight}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="border-t pt-4">
                                <blockquote className="text-xs italic text-gray-500 leading-relaxed">
                                  "{event.studentQuote}"
                                </blockquote>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Diverse Experiences
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Academic Events",
                count: "12+ Annual",
                description:
                  "Science exhibitions, literary festivals, mathematics olympiads, and academic competitions that celebrate intellectual achievement.",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: Palette,
                title: "Cultural Programs",
                count: "15+ Events",
                description:
                  "Art shows, music concerts, drama productions, and cultural celebrations that showcase creative talents and diversity.",
                color: "bg-purple-50 text-purple-600",
              },
              {
                icon: Trophy,
                title: "Sports Competitions",
                count: "20+ Tournaments",
                description:
                  "Inter-house competitions, district championships, swimming galas, and athletic meets promoting fitness and teamwork.",
                color: "bg-green-50 text-green-600",
              },
              {
                icon: Users,
                title: "Community Events",
                count: "8+ Initiatives",
                description:
                  "Service projects, fundraising events, environmental drives, and social awareness campaigns fostering civic responsibility.",
                color: "bg-orange-50 text-orange-600",
              },
            ].map((category, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 150}
              >
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div
                    className={`inline-flex p-3 rounded-lg ${category.color} mb-4`}
                  >
                    <category.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      getAccentColor().split(" ")[0]
                    }`}
                  >
                    {category.count}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Memories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold mb-8">
              Lasting Memories
            </h2>
            <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
              Years later, our alumni still speak fondly of the events that
              shaped their school experience. These moments create bonds that
              last a lifetime and memories that inspire future generations.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "The Annual Day performance where I played the lead role gave me the confidence to pursue theater professionally. Those stage lights still inspire me today.",
                name: "Priya Sharma, Class of 2018",
                achievement: "Professional Theater Artist",
              },
              {
                quote:
                  "Our Science Exhibition project on renewable energy sparked my passion for sustainable engineering. I'm now working with solar technology companies.",
                name: "Karan Patel, Class of 2016",
                achievement: "Renewable Energy Engineer",
              },
              {
                quote:
                  "International Day taught me to celebrate differences and find unity in diversity. This perspective has been invaluable in my diplomatic career.",
                name: "Sarah Chen, Class of 2015",
                achievement: "Foreign Service Officer",
              },
            ].map((memory, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
              >
                <div className="bg-gray-800 p-6 rounded-lg">
                  <blockquote className="text-gray-300 italic mb-4 leading-relaxed">
                    "{memory.quote}"
                  </blockquote>
                  <div className="border-t border-gray-700 pt-4">
                    <p className="font-semibold">{memory.name}</p>
                    <p className={`text-sm ${getAccentColor().split(" ")[0]}`}>
                      {memory.achievement}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-8">
              Join Our Next Event
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Experience the energy and excitement of QB365 Public School
              events. Check our calendar for upcoming events open to prospective
              families and community members.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                className={`px-8 py-3 ${getAccentColor()
                  .split(" ")[0]
                  .replace(
                    "text-",
                    "bg-"
                  )} text-white rounded-lg hover:opacity-90 transition-opacity`}
              >
                View Event Calendar
              </button>
              <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Subscribe to Updates
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Events;
