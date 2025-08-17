import React from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import { Quote, Users, Heart, Star, Globe, BookOpen } from "lucide-react";

const Tribe = ({ accentColor }) => {
  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const communityMembers = [
    {
      name: "Ananya Sharma",
      role: "Grade 11 Student",
      image: " ./Imagefile/Community/CommunityImg1.jpeg",
      quote:
        "QB365 Public School taught me that learning isn't confined to classrooms. The diverse perspectives here have shaped my worldview.",
      achievement: "National Science Olympiad Winner",
    },
    {
      name: "Dr. Rajesh Kumar",
      role: "Physics Teacher & Head of Sciences",
      image: "./Imagefile/Community/CommunityImg2.jpeg",
      quote:
        "Teaching here for 15 years has been incredibly rewarding. Watching students discover their passion for science never gets old.",
      achievement: "Excellence in Teaching Award 2023",
    },
    {
      name: "Maya Patel",
      role: "Grade 8 Student",
      image: "./Imagefile/Community/CommunityImg3.webp",
      quote:
        "The creative arts program here helped me find my voice. I've learned that art can change the world, one painting at a time.",
      achievement: "Young Artist of the Year",
    },
    {
      name: "Ms. Jennifer Wong",
      role: "English Literature Teacher",
      image: " ./Imagefile/Community/CommunityImg4.webp",
      quote:
        "Literature connects us across cultures and time. My students constantly amaze me with their insights and creativity.",
      achievement: "Published Author & Educator",
    },
    {
      name: "Arjun Mehta",
      role: "Grade 12 Student Council President",
      image: "./Imagefile/Community/CommunityImg5.webp",
      quote:
        "Leadership isn't about being in charge—it's about taking care of those in your charge. That's what I learned here.",
      achievement: "Outstanding Leadership Award",
    },
    {
      name: "Coach Sarah Thompson",
      role: "Sports Coordinator",
      image: "./Imagefile/Community/CommunityImg6.webp",
      quote:
        "Sports teach life lessons that go beyond winning and losing. Every student athlete here learns resilience and teamwork.",
      achievement: "State Championship Coach",
    },
    {
      name: "Zara Ali",
      role: "Grade 10 Student",
      image: "./Imagefile/Community/CommunityImg7.webp",
      quote:
        "The multicultural environment here is incredible. I have friends from 20 different countries, and we all learn from each other.",
      achievement: "Cultural Ambassador",
    },
    {
      name: "Mr. David Chen",
      role: "Mathematics Department Head",
      image: "./Imagefile/Community/CommunityImg8.jpeg",
      quote:
        "Mathematics is the universal language. Here, we don't just teach formulas—we teach students to think logically and solve problems.",
      achievement: "Mathematics Excellence Award",
    },
  ];

  const communityStats = [
    { icon: Users, number: "1,200+", label: "Students from 50+ Countries" },
    { icon: BookOpen, number: "120+", label: "Dedicated Faculty Members" },
    { icon: Heart, number: "95%", label: "Student Satisfaction Rate" },
    { icon: Globe, number: "40+", label: "Partner Schools Worldwide" },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Community
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              A school is more than buildings and books—it's the people who
              bring it to life. Our community is a vibrant tapestry of students,
              teachers, parents, and staff who together create an environment
              where learning thrives and friendships flourish.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in" delay={200}>
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              A Global Learning Community
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 150}
              >
                <div className="text-center">
                  <div
                    className={`inline-flex p-4 rounded-full ${
                      getAccentColor().split(" ")[2]
                    } mb-4`}
                  >
                    <stat.icon
                      className={`h-8 w-8 ${getAccentColor().split(" ")[0]}`}
                    />
                  </div>
                  <div className="font-serif text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Community Members Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-4">
              Voices from Our Community
            </h2>
            <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
              Each member of our community brings unique perspectives, talents,
              and stories. Here are just a few of the amazing individuals who
              make QB365 Public School special.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {communityMembers.map((member, index) => (
              <ScrollAnimation
                key={index}
                animation="fade-in"
                delay={index * 100}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p
                      className={`text-sm font-medium mb-2 ${
                        getAccentColor().split(" ")[0]
                      }`}
                    >
                      {member.role}
                    </p>
                    <p className="text-xs text-gray-500 mb-4">
                      {member.achievement}
                    </p>

                    <div className="relative">
                      <Quote
                        className={`h-6 w-6 ${
                          getAccentColor().split(" ")[0]
                        } mb-2`}
                      />
                      <blockquote className="text-gray-600 text-sm italic leading-relaxed">
                        "{member.quote}"
                      </blockquote>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Community Spirit Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold text-gray-900">
                  The Spirit of Togetherness
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  What makes our community truly special isn't just our
                  diversity—it's how we come together despite our differences.
                  Students from over 50 countries learn side by side, sharing
                  their cultures, languages, and perspectives. Our teachers,
                  many of whom are alumni themselves, bring decades of
                  experience and genuine care for each student's growth.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Beyond academics, we foster connections through house systems,
                  peer mentoring programs, cultural celebrations, and community
                  service projects. Whether it's a first-grader helping a
                  classmate with reading or seniors mentoring middle schoolers,
                  the spirit of mutual support runs deep in our school culture.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Parents are integral partners in our educational journey.
                  Through parent-teacher collaborations, volunteer programs, and
                  family events, we create a extended community that supports
                  not just individual students, but all students. This network
                  continues long after graduation, with our alumni community
                  spanning across continents and careers.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="relative">
                <img
                  src="./Imagefile/Community/CommunityImg9.webp"
                  alt="Community gathering"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Alumni Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold mb-8">
              Where Our Community Goes
            </h2>
            <p className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto">
              Our graduates carry the Harmony spirit with them as they make
              their mark on the world. They become doctors, engineers, artists,
              entrepreneurs, teachers, and leaders in every field imaginable.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                achievement: "Harvard Medical School",
                description:
                  "Class of 2019 graduate pursuing pediatric medicine",
                icon: Star,
              },
              {
                achievement: "UN Youth Ambassador",
                description: "Leading climate change initiatives globally",
                icon: Globe,
              },
              {
                achievement: "Tech Startup Founder",
                description: "Created educational apps used by millions",
                icon: BookOpen,
              },
            ].map((story, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
              >
                <div className="bg-gray-800 p-8 rounded-lg">
                  <story.icon
                    className={`h-12 w-12 ${
                      getAccentColor().split(" ")[0]
                    } mx-auto mb-4`}
                  />
                  <h3 className="font-bold text-xl mb-2">
                    {story.achievement}
                  </h3>
                  <p className="text-gray-300">{story.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tribe;
