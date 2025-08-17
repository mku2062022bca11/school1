import React from "react";
import ScrollAnimation from "../components/ScrollAnimation";
import {
  Search,
  Calendar,
  FileText,
  CheckCircle,
  Heart,
  Download,
  ArrowRight,
} from "lucide-react";

const Admissions = ({ accentColor }) => {
  const getAccentColor = () => {
    const colors = {
      blue: "text-blue-500 border-blue-500 bg-blue-50",
      green: "text-emerald-500 border-emerald-500 bg-emerald-50",
      lavender: "text-violet-500 border-violet-500 bg-violet-50",
      amber: "text-amber-500 border-amber-500 bg-amber-50",
    };
    return colors[accentColor] || colors.blue;
  };

  const admissionSteps = [
    {
      icon: Search,
      title: "Inquiry",
      subtitle: "Explore & Discover",
      description:
        "Begin your journey by exploring our programmes, facilities, and community. Attend our virtual information sessions, download our prospectus, and get a feel for what makes QB365 Public School special. Our admissions team is available to answer any questions and guide you through the process.",
      details: [
        "Virtual school tours available daily",
        "One-on-one consultation sessions",
        "Programme-specific information packets",
        "Connect with current families",
      ],
    },
    {
      icon: Calendar,
      title: "Visit",
      subtitle: "Experience Our Campus",
      description:
        "Schedule a personalized campus visit to experience our learning environment firsthand. Meet our teachers, interact with current students, observe classes in session, and get a real sense of our school culture. We also offer shadow days for prospective students to spend a full day with us.",
      details: [
        "Personalized campus tours",
        "Meet teachers and students",
        "Observe classes in session",
        "Shadow day opportunities",
      ],
    },
    {
      icon: FileText,
      title: "Apply",
      subtitle: "Submit Your Application",
      description:
        "Complete our comprehensive application process, which includes academic records, letters of recommendation, and a personal statement. We look for students who demonstrate academic potential, character, and alignment with our values. The application process is designed to understand each child holistically.",
      details: [
        "Online application portal",
        "Academic transcripts required",
        "Two letters of recommendation",
        "Personal statement essay",
      ],
    },
    {
      icon: CheckCircle,
      title: "Confirm",
      subtitle: "Assessment & Interview",
      description:
        "Participate in age-appropriate assessments and interviews designed to understand your child's learning style, interests, and potential. This is not just about academic ability—we want to ensure our school is the right fit for your child's unique needs and aspirations.",
      details: [
        "Age-appropriate assessments",
        "Student and family interviews",
        "Portfolio review for creative programmes",
        "English proficiency evaluation",
      ],
    },
    {
      icon: Heart,
      title: "Welcome",
      subtitle: "Join Our Family",
      description:
        "Once accepted, you'll receive your welcome package and begin the exciting process of joining our community. Our orientation programme helps new families integrate smoothly, and our buddy system pairs new students with established community members.",
      details: [
        "Comprehensive welcome package",
        "Family orientation programme",
        "Student buddy system",
        "Academic placement guidance",
      ],
    },
  ];

  const admissionRequirements = [
    {
      grade: "Kindergarten (Age 3-4)",
      requirements: [
        "Birth certificate",
        "Medical examination report",
        "Parent interaction session",
        "Play-based assessment",
      ],
    },
    {
      grade: "Primary Years (Grades 1-5)",
      requirements: [
        "Previous school records",
        "English and Math assessment",
        "Student interview",
        "Transfer certificate",
      ],
    },
    {
      grade: "Middle Years (Grades 6-8)",
      requirements: [
        "Last two years' report cards",
        "Written assessments in core subjects",
        "Student and parent interview",
        "Teacher recommendation letters",
      ],
    },
    {
      grade: "Senior Years (Grades 9-12)",
      requirements: [
        "Complete academic transcripts",
        "Entrance examination",
        "Personal statement essay",
        "Subject-specific assessments",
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
              Begin the Journey
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Joining QB365 Public School is more than just enrollment—it's the
              beginning of a transformative educational journey. Our admissions
              process is designed to be thorough yet welcoming, ensuring the
              best fit for both students and families.
            </p>
            <ScrollAnimation animation="slide-up" delay={400}>
              <button
                className={`inline-flex items-center space-x-2 px-8 py-3 ${getAccentColor()
                  .split(" ")[0]
                  .replace(
                    "text-",
                    "bg-"
                  )} text-white rounded-lg hover:opacity-90 transition-opacity`}
              >
                <Download className="h-5 w-5" />
                <span>Download Prospectus</span>
              </button>
            </ScrollAnimation>
          </ScrollAnimation>
        </div>
      </section>

      {/* Horizontal Admission Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Your Admission Journey
            </h2>
          </ScrollAnimation>

          <div className="flex space-x-8 pb-8 min-w-max">
            {admissionSteps.map((step, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 200}
                className="flex-shrink-0 w-80"
              >
                <div className="bg-white border-2 border-gray-100 rounded-lg p-6 h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`inline-flex p-3 rounded-full ${
                        getAccentColor().split(" ")[2]
                      }`}
                    >
                      <step.icon
                        className={`h-6 w-6 ${getAccentColor().split(" ")[0]}`}
                      />
                    </div>
                    {index < admissionSteps.length - 1 && (
                      <ArrowRight className="h-5 w-5 text-gray-300" />
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-1">
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      getAccentColor().split(" ")[0]
                    }`}
                  >
                    {step.subtitle}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getAccentColor()
                            .split(" ")[0]
                            .replace("text-", "bg-")}`}
                        ></div>
                        <span className="text-xs text-gray-500 leading-relaxed">
                          {detail}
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

      {/* Grade-wise Requirements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-4">
              Admission Requirements
            </h2>
            <p className="text-center text-gray-600 mb-16 max-w-3xl mx-auto">
              Our admission requirements vary by grade level to ensure
              age-appropriate assessment and proper academic placement. Here's
              what you need to know for each stage.
            </p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {admissionRequirements.map((grade, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 150}
              >
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">
                    {grade.grade}
                  </h3>
                  <div className="space-y-3">
                    {grade.requirements.map((requirement, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle
                          className={`h-4 w-4 ${
                            getAccentColor().split(" ")[0]
                          } flex-shrink-0`}
                        />
                        <span className="text-gray-600 text-sm">
                          {requirement}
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

      {/* Important Dates */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold text-gray-900">
                  Important Dates & Deadlines
                </h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-gray-200 pl-4">
                    <h3 className="font-semibold text-gray-900">
                      Application Window Opens
                    </h3>
                    <p className="text-sm text-gray-600">October 1, 2024</p>
                  </div>
                  <div className="border-l-4 border-gray-200 pl-4">
                    <h3 className="font-semibold text-gray-900">
                      Campus Visits Begin
                    </h3>
                    <p className="text-sm text-gray-600">November 1, 2024</p>
                  </div>
                  <div className="border-l-4 border-gray-200 pl-4">
                    <h3 className="font-semibold text-gray-900">
                      Application Deadline
                    </h3>
                    <p className="text-sm text-gray-600">January 31, 2025</p>
                  </div>
                  <div className="border-l-4 border-gray-200 pl-4">
                    <h3 className="font-semibold text-gray-900">
                      Assessment Period
                    </h3>
                    <p className="text-sm text-gray-600">February 1-28, 2025</p>
                  </div>
                  <div
                    className={`border-l-4 ${
                      getAccentColor().split(" ")[1]
                    } pl-4`}
                  >
                    <h3 className="font-semibold text-gray-900">
                      Admission Results
                    </h3>
                    <p className="text-sm text-gray-600">March 15, 2025</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  *Dates may vary for international applicants and transfer
                  students. Please contact our admissions office for specific
                  timelines.
                </p>
              </div>
            </ScrollAnimation>

            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="relative">
                <img
                  src="./Imagefile/Admissions/AdmissionImg1.jpeg"
                  alt="Students and families"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Frequently Asked Questions
            </h2>
          </ScrollAnimation>

          <div className="space-y-6">
            {[
              {
                question:
                  "What is the student-teacher ratio at QB365 Public School?",
                answer:
                  "We maintain a low student-teacher ratio of 15:1 across all grades, ensuring personalized attention and meaningful learning relationships between students and faculty.",
              },
              {
                question: "Do you offer financial aid or scholarships?",
                answer:
                  "Yes, we offer need-based financial aid and merit scholarships. Approximately 20% of our students receive some form of financial assistance. Applications are reviewed confidentially by our financial aid committee.",
              },
              {
                question: "What is your school's language policy?",
                answer:
                  "English is our primary language of instruction, with Hindi as a mandatory second language. We also offer French, Spanish, and Mandarin as additional language options from Grade 6 onwards.",
              },
              {
                question:
                  "How do you support students with different learning needs?",
                answer:
                  "Our Learning Support Team includes special educators, counselors, and therapists who work closely with classroom teachers to provide individualized support plans for students with diverse learning needs.",
              },
              {
                question: "What is the transportation facility like?",
                answer:
                  "We provide safe, GPS-tracked bus services covering major areas of the city. All buses are equipped with safety features and have trained attendants. Route details are provided after admission confirmation.",
              },
            ].map((faq, index) => (
              <ScrollAnimation
                key={index}
                animation="slide-up"
                delay={index * 100}
              >
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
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
            <h2 className="font-serif text-4xl font-bold mb-8">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              We're here to support you through every step of the admission
              process. Contact our dedicated admissions team for personalized
              guidance.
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
                Schedule a Visit
              </button>
              <button className="px-8 py-3 border border-gray-300 text-white rounded-lg hover:bg-gray-800 transition-colors">
                Contact Admissions
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
