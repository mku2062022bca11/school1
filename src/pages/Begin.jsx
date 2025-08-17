import React from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  Heart,
  Users,
  BookOpen,
  Award,
  Compass,
  Lightbulb,
} from "lucide-react";

const Begin = ({ accentColor }) => {
  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const sections = [
    {
      icon: Heart,
      title: "Our Roots",
      content:
        "Founded in 1985 by visionary educators Dr. Sarah and Dr. Michael Harmony, our school began as a dream to create an educational environment where every child could flourish. What started as a small institution with just 50 students has grown into a thriving community of over 1,200 learners, yet we've never lost sight of our founding principle: that education is not just about academic excellence, but about nurturing the whole child.",
      image: "./Imagefile/Ourstory/OurstoryImg1.jpeg",
    },
    {
      icon: Compass,
      title: "Our Values",
      content:
        "At QB365 Public School, we believe that true education goes beyond textbooks and examinations. Our core values of Integrity, Compassion, Excellence, Innovation, and Global Citizenship form the foundation of everything we do. We foster an environment where students are encouraged to question, explore, and think critically about the world around them. Our commitment to character development ensures that our graduates are not just academically prepared, but also morally grounded and socially responsible citizens.",
      image: "./Imagefile/Ourstory/OurstoryImg2.webp",
      reverse: true,
    },
    {
      icon: Users,
      title: "Our Students",
      content:
        "The heart of QB365 Public School beats in the dreams and aspirations of our students. From the curious kindergartener asking endless questions to the confident senior preparing for university, each student brings unique talents and perspectives that enrich our community. We celebrate diversity in all its forms and create inclusive spaces where every child feels valued and heard. Our students consistently excel not just in academics, but in sports, arts, community service, and leadership roles.",
      image: "./Imagefile/Ourstory/OurstoryImg3.webp",
    },
    {
      icon: Lightbulb,
      title: "Our Vision",
      content:
        "We envision a world where education empowers every individual to reach their fullest potential while contributing meaningfully to society. Our approach to learning is holistic, innovative, and student-centered. We prepare our students not just for the next grade or the next exam, but for life itself. In an rapidly evolving world, we equip them with critical thinking skills, emotional intelligence, creativity, and the confidence to face any challenge with grace and determination.",
      image: "./Imagefile/Ourstory/OurstoryImg4.webp",
      reverse: true,
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh]">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute min-w-full min-h-full object-cover"
          >
            <source src="/vediofile/Hero.mp4" type="video/mp4" />

            {/* Fallback for browsers that don't support video */}
            <img
              src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg"
              alt="School background"
              className="absolute min-w-full min-h-full object-cover"
            />
          </video>
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center min-h-[80vh] px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollAnimation animation="fade-in">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
                Our First Steps
              </h1>
              <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                Every great journey begins with a single step. At Harmony
                Academy, we've been taking those steps together with our
                students, families, and community for nearly four decades. This
                is the story of who we are, what we believe, and why we do what
                we do.
              </p>
              <button
                className={`px-8 py-3 rounded-full ${getAccentColor()
                  .split(" ")[0]
                  .replace(
                    "text",
                    "bg"
                  )} text-white font-medium hover:opacity-90 transition-opacity`}
              >
                Learn More
              </button>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Story Sections */}
      {sections.map((section, index) => (
        <section key={index} className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                section.reverse ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              <ScrollAnimation
                animation={section.reverse ? "slide-in-right" : "slide-in-left"}
                delay={200}
                className={section.reverse ? "lg:col-start-2" : ""}
              >
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-3 rounded-full ${
                        getAccentColor().split(" ")[2]
                      }`}
                    >
                      <section.icon
                        className={`h-6 w-6 ${getAccentColor().split(" ")[0]}`}
                      />
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </ScrollAnimation>

              <ScrollAnimation
                animation={section.reverse ? "slide-in-left" : "slide-in-right"}
                delay={400}
                className={section.reverse ? "lg:col-start-1" : ""}
              >
                <div className="relative">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      ))}

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in" delay={200}>
            <h2 className="font-serif text-4xl font-bold text-center mb-16">
              Our Journey in Numbers
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "39", label: "Years of Excellence", icon: Award },
              { number: "1,200+", label: "Current Students", icon: Users },
              { number: "95%", label: "University Placement", icon: BookOpen },
              { number: "50+", label: "Countries Represented", icon: Compass },
            ].map((stat, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 100}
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
                  <div className="font-serif text-3xl md:text-4xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <blockquote className="font-serif text-2xl md:text-3xl text-gray-700 italic leading-relaxed">
              "Education is not preparation for life; education is life itself.
              At QB365 Public School, we don't just prepare students for the
              future – we help them create it."
            </blockquote>
            <cite className="block mt-8 text-gray-500 font-medium">
              — Dr. Sarah Harmony, Founder & Educational Director
            </cite>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Begin;
