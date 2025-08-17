import React from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  BookOpen,
  Users,
  Globe,
  Award,
  Microscope,
  Palette,
  Calculator,
  Music,
  Laptop,
  Languages,
} from "lucide-react";

const Academy = ({ accentColor }) => {
  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const subjects = [
    {
      icon: Calculator,
      name: "Mathematics",
      description:
        "From basic arithmetic to advanced calculus, we build strong mathematical foundations through problem-solving and real-world applications.",
      grades: "K-12",
      highlights: [
        "Advanced Placement courses",
        "Math Olympiad training",
        "Statistical analysis projects",
      ],
    },
    {
      icon: Microscope,
      name: "Sciences",
      description:
        "Hands-on laboratory experiences in Physics, Chemistry, Biology, and Environmental Science foster scientific inquiry and critical thinking.",
      grades: "K-12",
      highlights: [
        "State-of-the-art labs",
        "Research projects",
        "Science fair participation",
      ],
    },
    {
      icon: Languages,
      name: "Languages",
      description:
        "English, Hindi, French, Spanish, and Mandarin programs develop communication skills and cultural understanding.",
      grades: "K-12",
      highlights: [
        "Native speaker teachers",
        "Exchange programs",
        "Multilingual assessments",
      ],
    },
    {
      icon: Globe,
      name: "Social Studies",
      description:
        "History, Geography, Economics, and Civics courses prepare students to be informed global citizens.",
      grades: "K-12",
      highlights: [
        "Model UN participation",
        "Historical research",
        "Community engagement",
      ],
    },
    {
      icon: Palette,
      name: "Creative Arts",
      description:
        "Visual arts, drama, dance, and creative writing programs nurture artistic expression and creativity.",
      grades: "K-12",
      highlights: [
        "Art exhibitions",
        "Theater productions",
        "Creative writing contests",
      ],
    },
    {
      icon: Music,
      name: "Music",
      description:
        "Vocal and instrumental music programs, including Indian classical, Western, and contemporary genres.",
      grades: "K-12",
      highlights: [
        "Orchestra and choir",
        "Individual instruction",
        "Annual concerts",
      ],
    },
    {
      icon: Laptop,
      name: "Technology",
      description:
        "Computer science, robotics, and digital literacy prepare students for the digital age.",
      grades: "3-12",
      highlights: [
        "Coding bootcamps",
        "Robotics competitions",
        "Digital citizenship",
      ],
    },
    {
      icon: Users,
      name: "Physical Education",
      description:
        "Sports, fitness, and health education promote physical wellness and teamwork.",
      grades: "K-12",
      highlights: [
        "Multiple sports teams",
        "Fitness assessments",
        "Health education",
      ],
    },
  ];

  const programs = [
    {
      title: "Primary Years Programme (K-5)",
      description:
        "Our youngest learners embark on their educational journey through inquiry-based learning, play-based activities, and integrated subjects. We focus on developing fundamental skills in literacy, numeracy, and social interaction while nurturing curiosity and creativity. The curriculum emphasizes hands-on experiences, storytelling, and exploration of the world around them.",
      features: [
        "Play-based learning",
        "Integrated curriculum",
        "Multilingual instruction",
        "Creative expression",
      ],
    },
    {
      title: "Middle Years Programme (6-8)",
      description:
        "The middle school years are crucial for identity formation and intellectual development. Our programme balances academic rigor with emotional support, helping students navigate the challenges of adolescence while building strong academic foundations. Interdisciplinary projects and collaborative learning prepare students for more advanced studies.",
      features: [
        "Interdisciplinary projects",
        "Leadership opportunities",
        "Peer mentoring",
        "Career exploration",
      ],
    },
    {
      title: "Senior Years Programme (9-12)",
      description:
        "Our high school programme prepares students for university and beyond through challenging coursework, research projects, and real-world applications. Students can choose from various streams including Science, Commerce, Humanities, and Arts, all while maintaining a broad-based education that includes co-curricular activities and community service.",
      features: [
        "CBSE curriculum",
        "Advanced placement",
        "Research projects",
        "University counseling",
      ],
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Academic Ecosystem
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Our comprehensive curriculum goes beyond traditional subjects,
              integrating critical thinking, creativity, and character
              development. We prepare students not just for examinations, but
              for lifelong learning and success in an ever-changing world.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* CBSE Affiliation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Award
                    className={`h-8 w-8 ${getAccentColor().split(" ")[0]}`}
                  />
                  <h2 className="font-serif text-4xl font-bold text-gray-900">
                    CBSE Excellence
                  </h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  As a proud affiliate of the Central Board of Secondary
                  Education (CBSE), QB365 Public School follows the nationally
                  recognized curriculum while adding our own innovative
                  approaches to teaching and learning. Our CBSE affiliation
                  number 123456 represents decades of maintaining high
                  educational standards and producing outstanding results.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We consistently achieve above-average results in CBSE
                  examinations, with 98% of our students securing first division
                  and 85% achieving distinction. However, we believe that true
                  education extends far beyond exam scores, which is why we
                  emphasize holistic development alongside academic excellence.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="font-serif text-2xl font-bold text-gray-900">
                      98%
                    </div>
                    <div className="text-sm text-gray-600">
                      First Division Rate
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="font-serif text-2xl font-bold text-gray-900">
                      85%
                    </div>
                    <div className="text-sm text-gray-600">
                      Distinction Rate
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="relative">
                <img
                  src="./Imagefile/Academics/AcademicsImg1.webp"
                  alt="Students in classroom"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Subject Areas */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-4">
              Subject Excellence
            </h2>
            <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
              Our curriculum spans eight core subject areas, each designed to
              develop specific skills while contributing to overall intellectual
              growth and character development.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {subjects.map((subject, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 100}
                className="group"
              >
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div
                    className={`inline-flex p-3 rounded-full ${
                      getAccentColor().split(" ")[2]
                    } mb-4`}
                  >
                    <subject.icon
                      className={`h-6 w-6 ${getAccentColor().split(" ")[0]}`}
                    />
                  </div>

                  <h3 className="font-bold text-xl text-gray-900 mb-2">
                    {subject.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    Grades {subject.grades}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {subject.description}
                  </p>

                  <div className="space-y-2">
                    {subject.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${getAccentColor()
                            .split(" ")[0]
                            .replace("text-", "bg-")}`}
                        ></div>
                        <span className="text-xs text-gray-500">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programmes */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Learning Journey by Stage
            </h2>
          </ScrollAnimation>

          <div className="space-y-16">
            {programs.map((program, index) => (
              <ScrollAnimation
                key={index}
                animation="fade-in"
                delay={index * 200}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  <div className="lg:col-span-2">
                    <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {program.description}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-4">
                      Key Features:
                    </h4>
                    <div className="space-y-3">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${getAccentColor()
                              .split(" ")[0]
                              .replace("text-", "bg-")}`}
                          ></div>
                          <span className="text-sm text-gray-600">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Interdisciplinary Projects */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center mb-8">
              Beyond Traditional Boundaries
            </h2>
            <p className="text-center text-gray-300 mb-16 max-w-3xl mx-auto text-lg">
              Real-world challenges don't fit neatly into subject categories.
              Our interdisciplinary projects teach students to think across
              boundaries and apply knowledge holistically.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainable Cities Project",
                subjects: "Science + Geography + Mathematics",
                description:
                  "Students design eco-friendly urban solutions using scientific principles, geographical data, and mathematical modeling.",
              },
              {
                title: "Cultural Heritage Documentation",
                subjects: "History + Technology + Arts",
                description:
                  "Combining historical research with digital tools to create multimedia presentations about local cultural heritage.",
              },
              {
                title: "Global Economics Simulation",
                subjects: "Mathematics + Social Studies + Languages",
                description:
                  "Students run virtual economies, analyzing market trends while communicating findings in multiple languages.",
              },
            ].map((project, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
              >
                <div className="bg-gray-800 p-6 rounded-lg">
                  <h3 className="font-bold text-xl mb-2">{project.title}</h3>
                  <p
                    className={`text-sm mb-4 ${getAccentColor().split(" ")[0]}`}
                  >
                    {project.subjects}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academy;
