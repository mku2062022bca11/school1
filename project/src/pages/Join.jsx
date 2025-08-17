import React from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  Users,
  Heart,
  Award,
  BookOpen,
  Globe,
  Lightbulb,
  Mail,
  GraduationCap,
} from "lucide-react";

const Join = ({ accentColor }) => {
  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const testimonials = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Physics Teacher & Head of Sciences",
      years: "15 years at Harmony",
      image: "./Imagefile/Careers/CareersImg1.jpeg",
      quote:
        "Every day at QB365 Public School brings new opportunities to inspire young minds. The collaborative environment among faculty, the innovative teaching resources, and the genuine care for student development make this more than just a workplace—it's a calling fulfilled.",
      highlight: "Led 3 students to National Science Olympiad victories",
    },
    {
      name: "Ms. Jennifer Wong",
      role: "English Literature Teacher & Drama Director",
      years: "8 years at Harmony",
      image: "./Imagefile/Careers/CareersImg2.webp",
      quote:
        "The creative freedom here is extraordinary. From designing interdisciplinary projects to directing annual productions, Harmony encourages teachers to be innovators. Watching students discover their love for literature and self-expression is incredibly rewarding.",
      highlight: "Published research on multilingual literature education",
    },
    {
      name: "Coach Sarah Thompson",
      role: "Sports Coordinator & Wellness Director",
      years: "12 years at Harmony",
      image: "./Imagefile/Careers/CareersImg3.webp",
      quote:
        "At Harmony, we don't just teach sports—we build character, resilience, and teamwork. The holistic approach to student development means every coach contributes to academic success too. Our students become confident leaders both on and off the field.",
      highlight: "State championship victories in 4 different sports",
    },
    {
      name: "Mr. David Chen",
      role: "Mathematics Department Head & Technology Integration Specialist",
      years: "10 years at Harmony",
      image: "./Imagefile/Careers/CareersImg4.jpeg",
      quote:
        "The emphasis on innovation and technology integration keeps me constantly learning and growing. Harmony provides cutting-edge tools and supports professional development, making it possible to deliver world-class mathematics education.",
      highlight: "Developed award-winning digital math curriculum",
    },
  ];

  const openPositions = [
    {
      title: "Primary Mathematics Teacher",
      department: "Mathematics",
      type: "Full-time",
      experience: "3-5 years",
      description:
        "Seeking an enthusiastic mathematics educator to inspire young learners in grades 1-5. The ideal candidate will have experience with activity-based learning, manipulatives, and technology integration in mathematics instruction.",
      requirements: [
        "B.Ed in Mathematics or M.Sc in Mathematics with B.Ed",
        "Minimum 3 years primary teaching experience",
        "Familiarity with CBSE curriculum",
        "Strong communication and classroom management skills",
      ],
    },
    {
      title: "Science Laboratory Coordinator",
      department: "Sciences",
      type: "Full-time",
      experience: "5-8 years",
      description:
        "Lead our state-of-the-art science laboratories and support inquiry-based learning across Physics, Chemistry, and Biology. This role involves lab management, safety protocols, and collaborative teaching with science faculty.",
      requirements: [
        "M.Sc in Science with specialized laboratory experience",
        "Knowledge of laboratory safety protocols",
        "Experience with modern scientific equipment",
        "Ability to work with students across grade levels",
      ],
    },
    {
      title: "School Counselor",
      department: "Student Support Services",
      type: "Full-time",
      experience: "4-7 years",
      description:
        "Provide comprehensive counseling services to support student emotional, social, and academic development. Work closely with teachers, parents, and administration to create supportive learning environments.",
      requirements: [
        "M.A in Psychology/Counseling Psychology",
        "Licensed counselor with school experience",
        "Crisis intervention training",
        "Excellent interpersonal skills",
      ],
    },
    {
      title: "Digital Learning Specialist",
      department: "Technology",
      type: "Full-time",
      experience: "2-4 years",
      description:
        "Support technology integration across all subjects and grade levels. Provide professional development for faculty, manage learning management systems, and help create digital learning experiences.",
      requirements: [
        "Degree in Educational Technology or related field",
        "Experience with LMS platforms and educational apps",
        "Training and workshop facilitation skills",
        "Understanding of age-appropriate technology use",
      ],
    },
    {
      title: "Arts Integration Coordinator",
      department: "Creative Arts",
      type: "Part-time",
      experience: "5+ years",
      description:
        "Develop and implement arts integration programs that connect visual arts, music, and drama with core academic subjects. Lead community arts events and student exhibitions.",
      requirements: [
        "MFA or equivalent in Fine Arts",
        "Experience in arts education and integration",
        "Event planning and coordination skills",
        "Portfolio of community arts projects",
      ],
    },
    {
      title: "Library Media Specialist",
      department: "Learning Resources",
      type: "Full-time",
      experience: "3-6 years",
      description:
        "Manage our modern Learning Commons, develop information literacy programs, and support research skills across all grade levels. Coordinate digital resources and reading promotion activities.",
      requirements: [
        "Master's in Library Science or related field",
        "Experience with digital cataloging systems",
        "Knowledge of children's and young adult literature",
        "Information literacy curriculum development",
      ],
    },
  ];

  const cultureHighlights = [
    {
      icon: Heart,
      title: "Collaborative Environment",
      description:
        "Our faculty works as an interdisciplinary team, sharing ideas, resources, and best practices to create cohesive learning experiences for students.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Encouraged",
      description:
        "We support teachers in trying new approaches, integrating technology, and developing creative solutions to educational challenges.",
    },
    {
      icon: Award,
      title: "Professional Growth",
      description:
        "Comprehensive professional development opportunities, conference attendance, higher education support, and leadership development programs.",
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description:
        "Exchange programs with partner schools, international curriculum development, and a diverse community that enriches every educator's experience.",
    },
    {
      icon: Users,
      title: "Work-Life Balance",
      description:
        "Competitive benefits, flexible scheduling options, wellness programs, and a supportive administration that values faculty well-being.",
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description:
        "Access to educational resources, research opportunities, sabbatical programs, and a culture that values lifelong learning for both students and staff.",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Careers & Culture
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join a community of passionate educators who are shaping the
              future. At QB365 Public School, teaching is more than a
              profession—it's an opportunity to make a lasting impact on young
              minds while growing professionally in a supportive, innovative
              environment.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Faculty Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-4">
              Voices from Our Faculty
            </h2>
            <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
              Hear from our dedicated educators about their experiences,
              challenges, and the rewards of being part of the QB365 Public
              School community.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
                className="group"
              >
                <div className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start space-x-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900">
                        {testimonial.name}
                      </h3>
                      <p
                        className={`text-sm font-medium ${
                          getAccentColor().split(" ")[0]
                        } mb-1`}
                      >
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-gray-500">
                        {testimonial.years}
                      </p>
                    </div>
                  </div>

                  <blockquote className="text-gray-600 italic mb-4 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Notable Achievement:</span>{" "}
                      {testimonial.highlight}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-4">
              Current Opportunities
            </h2>
            <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
              We're always looking for passionate educators who share our
              commitment to excellence, innovation, and student-centered
              learning. Explore our current openings and find your place in our
              academic community.
            </p>
          </ScrollAnimation>

          <div className="space-y-8">
            {openPositions.map((position, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 100}
              >
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div className="mb-4 md:mb-0">
                        <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">
                          {position.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full ${
                              getAccentColor().split(" ")[2]
                            } ${getAccentColor().split(" ")[0]} font-medium`}
                          >
                            {position.department}
                          </span>
                          <span className="text-gray-600">{position.type}</span>
                          <span className="text-gray-600">
                            Experience: {position.experience}
                          </span>
                        </div>
                      </div>
                      <button
                        className={`px-6 py-2 ${getAccentColor()
                          .split(" ")[0]
                          .replace(
                            "text-",
                            "bg-"
                          )} text-white rounded-lg hover:opacity-90 transition-opacity flex-shrink-0`}
                      >
                        Apply Now
                      </button>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {position.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">
                        Requirements:
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {position.requirements.map((requirement, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <div
                              className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getAccentColor()
                                .split(" ")[0]
                                .replace("text-", "bg-")}`}
                            ></div>
                            <span className="text-sm text-gray-600">
                              {requirement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Why Educators Choose Harmony
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cultureHighlights.map((highlight, index) => (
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
                    <highlight.icon
                      className={`h-8 w-8 ${getAccentColor().split(" ")[0]}`}
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Compensation */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold text-gray-900">
                  Comprehensive Benefits Package
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We believe that taking care of our faculty translates to
                  better outcomes for our students. Our competitive compensation
                  and benefits package reflects our commitment to attracting and
                  retaining the best educators.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Competitive salary with annual reviews",
                    "Comprehensive health and dental coverage",
                    "Professional development fund ($3,000/year)",
                    "Tuition assistance for children",
                    "Sabbatical leave opportunities",
                    "Retirement planning support",
                    "Flexible work arrangements",
                    "Wellness and mental health programs",
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getAccentColor()
                          .split(" ")[0]
                          .replace("text-", "bg-")}`}
                      ></div>
                      <span className="text-sm text-gray-600">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="relative">
                <img
                  src="./Imagefile/Careers/CareersImg5.webp"
                  alt="Faculty collaboration"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Application Process
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Submit Application",
                description:
                  "Complete our online application with your resume, cover letter, and teaching philosophy.",
              },
              {
                step: "2",
                title: "Initial Review",
                description:
                  "Our hiring committee reviews applications and contacts qualified candidates within one week.",
              },
              {
                step: "3",
                title: "Interview Process",
                description:
                  "Participate in interviews with department heads, administrators, and a teaching demonstration.",
              },
              {
                step: "4",
                title: "Welcome Aboard",
                description:
                  "Successful candidates receive offers and begin our comprehensive onboarding process.",
              },
            ].map((step, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
              >
                <div className="text-center">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${
                      getAccentColor().split(" ")[2]
                    } font-bold text-lg ${getAccentColor().split(" ")[0]} mb-4`}
                  >
                    {step.step}
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <GraduationCap
              className={`h-16 w-16 ${
                getAccentColor().split(" ")[0]
              } mx-auto mb-8`}
            />
            <h2 className="font-serif text-4xl font-bold mb-8">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join our community of dedicated educators and help shape the next
              generation of leaders, thinkers, and innovators. Your expertise
              and passion can make a lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                className={`inline-flex items-center space-x-2 px-8 py-3 ${getAccentColor()
                  .split(" ")[0]
                  .replace(
                    "text-",
                    "bg-"
                  )} text-white rounded-lg hover:opacity-90 transition-opacity`}
              >
                <Mail className="h-5 w-5" />
                <span>careers@harmonyacademy.edu.in</span>
              </button>
              <button className="px-8 py-3 border border-gray-300 text-white rounded-lg hover:bg-gray-800 transition-colors">
                Schedule a Campus Visit
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-6">
              Equal opportunity employer committed to diversity and inclusion
            </p>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Join;
