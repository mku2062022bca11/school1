import React, { useState } from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Bus,
  GraduationCap,
  Users,
  Calendar,
} from "lucide-react";

const Connect = ({ accentColor }) => {
  const [activeSection, setActiveSection] = useState("contact");
  const [openFAQ, setOpenFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    category: "general",
  });

  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
    alert(
      "Thank you for your message! We will get back to you within 24 hours."
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      category: "general",
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: [
        "123 Education Street",
        "Learning District, City 560001",
        "Karnataka, India",
      ],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "Main Office: +91 98765 43210",
        "Admissions: +91 98765 43211",
        "Transportation: +91 98765 43212",
      ],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "General: hello@harmonyacademy.edu.in",
        "Admissions: admissions@harmonyacademy.edu.in",
        "Careers: careers@harmonyacademy.edu.in",
      ],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 5:00 PM",
        "Saturday: 9:00 AM - 1:00 PM",
        "Sunday: Closed",
      ],
    },
  ];

  const faqs = [
    {
      category: "Admissions",
      icon: GraduationCap,
      questions: [
        {
          question: "What is the admission process and timeline?",
          answer:
            "Our admission process consists of five steps: Inquiry, Campus Visit, Application Submission, Assessment & Interview, and Welcome. The process typically begins in October with applications due by January 31st. Assessments occur in February, and results are announced by March 15th.",
        },
        {
          question: "What documents are required for admission?",
          answer:
            "Required documents vary by grade level but generally include: previous school records, birth certificate, medical examination report, transfer certificate (if applicable), passport-size photographs, and parent identity proofs. Specific requirements are detailed in our admissions packet.",
        },
        {
          question: "Do you offer financial aid or scholarships?",
          answer:
            "Yes, we offer need-based financial aid and merit scholarships. Approximately 20% of our students receive some form of financial assistance. Financial aid applications are reviewed confidentially, and awards are based on both need and academic merit.",
        },
        {
          question: "What is the student-teacher ratio?",
          answer:
            "We maintain a low student-teacher ratio of 15:1 across all grades to ensure personalized attention and meaningful relationships between students and faculty. In specialized subjects and laboratory settings, the ratio is even lower.",
        },
      ],
    },
    {
      category: "Academics",
      icon: Users,
      questions: [
        {
          question: "What curriculum does the school follow?",
          answer:
            "QB365 Public School follows the CBSE (Central Board of Secondary Education) curriculum while incorporating innovative teaching methodologies, interdisciplinary projects, and international perspectives. We also offer additional languages and specialized programs.",
        },
        {
          question:
            "How do you support students with different learning needs?",
          answer:
            "Our Learning Support Team includes special educators, counselors, and therapists who work with classroom teachers to create individualized support plans. We also offer remedial classes, advanced learning opportunities, and assistive technologies as needed.",
        },
        {
          question: "What extracurricular activities are available?",
          answer:
            "We offer over 40 extracurricular activities including sports teams, music ensembles, drama productions, debate clubs, science olympiads, community service groups, and various hobby clubs. Students are encouraged to explore multiple interests.",
        },
        {
          question:
            "How is student progress assessed and communicated to parents?",
          answer:
            "We use continuous assessment methods including projects, presentations, practical work, and periodic examinations. Progress reports are issued quarterly, and parent-teacher conferences are held twice a year. Our online portal provides real-time updates on assignments and progress.",
        },
      ],
    },
    {
      category: "Campus Life",
      icon: Calendar,
      questions: [
        {
          question: "What safety measures are in place on campus?",
          answer:
            "Student safety is our top priority. We have 24/7 security personnel, CCTV monitoring, controlled access points, emergency response protocols, and a medical room with trained staff. All staff undergo background checks and safety training.",
        },
        {
          question: "What meal options are available?",
          answer:
            "Our cafeteria provides nutritious, freshly prepared meals with both vegetarian and non-vegetarian options. We accommodate special dietary requirements and cultural preferences. Nutritionists plan our menus to ensure balanced, healthy meals.",
        },
        {
          question: "How does the house system work?",
          answer:
            "Students are assigned to one of four houses that promote inter-grade bonding, healthy competition, and leadership opportunities. Houses compete in academics, sports, and cultural activities throughout the year, fostering school spirit and teamwork.",
        },
        {
          question: "What technology resources are available to students?",
          answer:
            "We provide comprehensive technology resources including computer labs, interactive whiteboards in every classroom, a 1:1 device program for certain grades, high-speed internet, digital libraries, and coding/robotics workshops.",
        },
      ],
    },
    {
      category: "Transportation",
      icon: Bus,
      questions: [
        {
          question: "What areas does the school bus service cover?",
          answer:
            "Our fleet of GPS-tracked buses covers major residential areas within a 25km radius of the school. We have over 50 routes with multiple pickup and drop-off points. Route details and timings are provided after admission confirmation.",
        },
        {
          question: "What safety features do the buses have?",
          answer:
            "All buses are equipped with GPS tracking, first aid kits, fire extinguishers, speed governors, and two-way communication systems. Each bus has a trained attendant in addition to the driver, and all vehicles undergo regular safety inspections.",
        },
        {
          question: "Can parents track the bus location?",
          answer:
            "Yes, parents can track their child's bus in real-time through our mobile app. The app provides estimated arrival times, route information, and instant notifications about any delays or changes in schedule.",
        },
        {
          question: "What happens if a student misses the bus?",
          answer:
            "If a student misses the morning bus, parents are responsible for transportation to school. For the return journey, we have a late bus service at 4:30 PM for students involved in after-school activities. Emergency transportation assistance is available when needed.",
        },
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
              Reach & Inquire
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              We're here to answer your questions, provide information, and help
              you connect with our community. Whether you're a prospective
              family, current parent, or community member, we welcome your
              inquiries and feedback.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Interactive Dual Panel */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 p-1 rounded-lg">
              {[
                { id: "contact", label: "Contact Info", icon: MapPin },
                { id: "faqs", label: "FAQs", icon: MessageCircle },
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                    activeSection === section.id
                      ? `${getAccentColor().split(" ")[0]} ${
                          getAccentColor().split(" ")[2]
                        }`
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <section.icon className="h-4 w-4" />
                  <span>{section.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Panel - Contact Info or FAQs */}
            <div>
              {activeSection === "contact" ? (
                <ScrollAnimation animation="slide-in-left">
                  <div className="space-y-8">
                    <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
                      Get in Touch
                    </h2>

                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div
                          className={`p-3 rounded-full ${
                            getAccentColor().split(" ")[2]
                          } flex-shrink-0`}
                        >
                          <info.icon
                            className={`h-5 w-5 ${
                              getAccentColor().split(" ")[0]
                            }`}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 mb-2">
                            {info.title}
                          </h3>
                          <div className="space-y-1">
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-gray-600 text-sm">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Map Placeholder */}
                    <div className="mt-8">
                      <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500">Interactive Map</p>
                          <p className="text-sm text-gray-400">
                            Campus Location & Directions
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              ) : (
                <ScrollAnimation animation="slide-in-left">
                  <div className="space-y-6">
                    <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
                      Frequently Asked Questions
                    </h2>

                    {faqs.map((category, categoryIndex) => (
                      <div key={categoryIndex} className="space-y-4">
                        <div className="flex items-center space-x-2 mb-4">
                          <category.icon
                            className={`h-5 w-5 ${
                              getAccentColor().split(" ")[0]
                            }`}
                          />
                          <h3 className="font-semibold text-lg text-gray-900">
                            {category.category}
                          </h3>
                        </div>

                        {category.questions.map((faq, faqIndex) => {
                          const faqId = `${categoryIndex}-${faqIndex}`;
                          return (
                            <div
                              key={faqIndex}
                              className="border border-gray-200 rounded-lg"
                            >
                              <button
                                onClick={() =>
                                  setOpenFAQ(openFAQ === faqId ? null : faqId)
                                }
                                className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                              >
                                <span className="font-medium text-gray-900 text-sm">
                                  {faq.question}
                                </span>
                                {openFAQ === faqId ? (
                                  <ChevronUp className="h-4 w-4 text-gray-500 flex-shrink-0" />
                                ) : (
                                  <ChevronDown className="h-4 w-4 text-gray-500 flex-shrink-0" />
                                )}
                              </button>
                              {openFAQ === faqId && (
                                <div className="px-4 pb-3 border-t border-gray-100">
                                  <p className="text-gray-600 text-sm leading-relaxed">
                                    {faq.answer}
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </ScrollAnimation>
              )}
            </div>

            {/* Right Panel - Contact Form */}
            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Inquiry Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="admissions">Admissions</option>
                        <option value="academics">Academics</option>
                        <option value="transportation">Transportation</option>
                        <option value="careers">Careers</option>
                        <option value="feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className={`w-full px-6 py-3 ${getAccentColor()
                      .split(" ")[0]
                      .replace(
                        "text-",
                        "bg-"
                      )} text-white rounded-lg hover:opacity-90 transition-opacity font-medium`}
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    We typically respond within 24 hours during business days.
                  </p>
                </form>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Quick Access
            </h2>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Schedule a Visit",
                description: "Book a personalized campus tour",
                icon: Calendar,
                action: "Book Now",
              },
              {
                title: "Admission Inquiry",
                description: "Get information about our admission process",
                icon: GraduationCap,
                action: "Learn More",
              },
              {
                title: "Parent Portal",
                description: "Access student information and resources",
                icon: Users,
                action: "Login",
              },
              {
                title: "Emergency Contact",
                description: "24/7 emergency contact information",
                icon: Phone,
                action: "View Details",
              },
            ].map((link, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 150}
              >
                <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center">
                  <div
                    className={`inline-flex p-4 rounded-full ${
                      getAccentColor().split(" ")[2]
                    } mb-4`}
                  >
                    <link.icon
                      className={`h-6 w-6 ${getAccentColor().split(" ")[0]}`}
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">
                    {link.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {link.description}
                  </p>
                  <button
                    className={`px-4 py-2 ${
                      getAccentColor().split(" ")[0]
                    } border-2 ${
                      getAccentColor().split(" ")[1]
                    } rounded-lg hover:${
                      getAccentColor().split(" ")[2]
                    } transition-colors text-sm font-medium`}
                  >
                    {link.action}
                  </button>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Connect;
