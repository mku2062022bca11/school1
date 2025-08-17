import React, { useState } from 'react';
import ScrollAnimation from '../components/ScrollAnimation';
import { 
  Microscope, 
  Book, 
  Dumbbell, 
  Bus, 
  Shield, 
  Utensils,
  Palette,
  Music,
  Monitor,
  TreePine
} from 'lucide-react';

const Campus = ({ accentColor }) => {
  const [activeTab, setActiveTab] = useState(0);

  const getAccentColor = () => {
    const colors = {
      blue: 'text-blue-500 border-blue-500 bg-blue-50',
      green: 'text-emerald-500 border-emerald-500 bg-emerald-50',
      lavender: 'text-violet-500 border-violet-500 bg-violet-50',
      amber: 'text-amber-500 border-amber-500 bg-amber-50'
    };
    return colors[accentColor] || colors.blue;
  };

  const facilities = [
    {
      icon: Microscope,
      title: "Science Laboratories",
      subtitle: "State-of-the-Art Research Facilities",
      image: "./Imagefile/Campus/CampusImg1.webp",
      description: "Our science complex houses six fully equipped laboratories for Physics, Chemistry, Biology, and Environmental Science. Each lab features modern equipment, safety systems, and digital microscopy stations. Students conduct hands-on experiments from basic observations to advanced research projects, fostering scientific inquiry and critical thinking.",
      features: [
        "Digital microscopy and imaging systems",
        "Fume hoods and safety equipment",
        "Spectrometers and analytical instruments",
        "Greenhouse for botanical studies",
        "3D models and interactive displays",
        "Research project spaces"
      ]
    },
    {
      icon: Book,
      title: "Learning Commons",
      subtitle: "Modern Library & Resource Center",
      image: "https://images.pexels.com/photos/1181403/pexels-photo-1181403.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our Learning Commons is more than a traditional library—it's a vibrant hub for research, collaboration, and creativity. With over 50,000 books, digital resources, quiet study areas, and collaborative spaces, it supports diverse learning styles and academic needs across all grade levels.",
      features: [
        "50,000+ books and digital resources",
        "Silent study pods and group work areas",
        "Research assistance and information literacy programs",
        "Maker space with 3D printers",
        "Digital archives and online databases",
        "Reading gardens and comfortable seating"
      ]
    },
    {
      icon: Dumbbell,
      title: "Sports Complex",
      subtitle: "Excellence in Physical Education",
      image: "https://images.pexels.com/photos/1181346/pexels-photo-1181346.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our comprehensive sports facilities promote physical fitness, teamwork, and healthy competition. From indoor gymnasiums to outdoor fields, swimming pools to specialized courts, we provide opportunities for students to excel in various sports and develop lifelong fitness habits.",
      features: [
        "Olympic-size swimming pool",
        "Multi-purpose gymnasium",
        "Football and cricket fields",
        "Basketball and tennis courts",
        "Dedicated fitness center",
        "Rock climbing wall"
      ]
    },
    {
      icon: Monitor,
      title: "Technology Centers",
      subtitle: "Digital Learning Environments",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our technology infrastructure prepares students for the digital age through coding labs, robotics workshops, and multimedia production studios. Every classroom is equipped with interactive displays, and our 1:1 device program ensures seamless integration of technology in learning.",
      features: [
        "Computer labs with latest software",
        "Robotics and coding workshops",
        "Media production studios",
        "Interactive whiteboards in every classroom",
        "High-speed internet throughout campus",
        "Device repair and technical support"
      ]
    },
    {
      icon: Palette,
      title: "Creative Arts Studios",
      subtitle: "Inspiring Artistic Expression",
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our arts facilities nurture creativity across visual arts, drama, dance, and crafts. Purpose-built studios provide optimal lighting, ventilation, and equipment for various artistic mediums, while our gallery spaces showcase student work and host community exhibitions.",
      features: [
        "Painting and sculpture studios",
        "Pottery and ceramics workshop",
        "Digital art and design lab",
        "Photography darkroom and studio",
        "Student art gallery",
        "Outdoor sculpture garden"
      ]
    },
    {
      icon: Music,
      title: "Music Facilities",
      subtitle: "Harmonious Learning Spaces",
      image: "https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "From individual practice rooms to concert halls, our music facilities support both Western and Indian classical traditions. Students have access to a wide range of instruments, recording equipment, and performance spaces that nurture musical talent and appreciation.",
      features: [
        "Individual and ensemble practice rooms",
        "Concert hall with professional acoustics",
        "Recording studio and editing suite",
        "Instrument library and maintenance",
        "Piano lab with digital keyboards",
        "Traditional and contemporary instruments"
      ]
    },
    {
      icon: Utensils,
      title: "Dining Facilities",
      subtitle: "Nutritious & Delicious Meals",
      image: "https://images.pexels.com/photos/1181292/pexels-photo-1181292.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our dining facilities prioritize nutrition, taste, and cultural diversity. The cafeteria serves fresh, balanced meals prepared by trained nutritionists, accommodating various dietary requirements and cultural preferences while promoting healthy eating habits.",
      features: [
        "Nutritionally balanced meal plans",
        "Vegetarian and non-vegetarian options",
        "Special dietary accommodations",
        "Fresh salad and fruit bars",
        "Cooking classes and nutrition education",
        "Sustainable and local sourcing"
      ]
    },
    {
      icon: Bus,
      title: "Transportation",
      subtitle: "Safe & Reliable School Transport",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our comprehensive transportation network serves major areas across the city with GPS-tracked buses, trained drivers, and safety attendants. Each route is carefully planned for efficiency and safety, ensuring students arrive refreshed and ready to learn.",
      features: [
        "GPS tracking and real-time updates",
        "Trained drivers and safety attendants",
        "Air-conditioned buses with safety equipment",
        "Multiple pickup and drop-off points",
        "Emergency communication systems",
        "Regular vehicle maintenance and safety checks"
      ]
    },
    {
      icon: Shield,
      title: "Safety & Security",
      subtitle: "Comprehensive Campus Protection",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Student safety is our top priority. Our multi-layered security system includes trained personnel, surveillance technology, access controls, and emergency protocols. We maintain a secure yet welcoming environment that allows learning to flourish.",
      features: [
        "24/7 security personnel",
        "CCTV monitoring throughout campus",
        "Controlled access points",
        "Emergency response protocols",
        "Medical room with trained nurse",
        "Regular safety drills and training"
      ]
    },
    {
      icon: TreePine,
      title: "Green Spaces",
      subtitle: "Nature-Integrated Learning",
      image: "https://images.pexels.com/photos/1181269/pexels-photo-1181269.jpeg?auto=compress&cs=tinysrgb&w=1200",
      description: "Our campus features extensive green spaces, gardens, and outdoor learning areas that connect students with nature. These spaces serve as outdoor classrooms, quiet reflection areas, and venues for environmental education and sustainability projects.",
      features: [
        "Botanical gardens with native plants",
        "Outdoor classroom amphitheaters",
        "Vegetable gardens and composting areas",
        "Bird watching and wildlife observation points",
        "Rain water harvesting systems",
        "Solar panels and renewable energy displays"
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Living Campus
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Our 25-acre campus is thoughtfully designed to inspire learning, creativity, and growth. 
              Every facility serves a purpose in our holistic educational approach, creating an 
              environment where students can explore their passions and reach their potential.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Interactive Facility Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Explore Our Facilities
            </h2>
          </ScrollAnimation>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {facilities.map((facility, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === index 
                    ? `${getAccentColor().split(' ')[0]} ${getAccentColor().split(' ')[2]}` 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <facility.icon className="h-4 w-4" />
                <span className="text-sm font-medium">{facility.title}</span>
              </button>
            ))}
          </div>

          {/* Active Facility Content */}
          <ScrollAnimation key={activeTab} animation="fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-full ${getAccentColor().split(' ')[2]}`}>
                    {React.createElement(facilities[activeTab].icon, {
                      className: `h-6 w-6 ${getAccentColor().split(' ')[0]}`
                    })}
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl font-bold text-gray-900">
                      {facilities[activeTab].title}
                    </h3>
                    <p className={`text-sm font-medium ${getAccentColor().split(' ')[0]}`}>
                      {facilities[activeTab].subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-lg leading-relaxed">
                  {facilities[activeTab].description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {facilities[activeTab].features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${getAccentColor().split(' ')[0].replace('text-', 'bg-')}`}></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src={facilities[activeTab].image} 
                  alt={facilities[activeTab].title}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Campus Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold text-center text-gray-900 mb-16">
              Campus by Numbers
            </h2>
          </ScrollAnimation>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "25", label: "Acres of Campus", suffix: "" },
              { number: "60", label: "Classrooms", suffix: "+" },
              { number: "15", label: "Specialized Labs", suffix: "" },
              { number: "3", label: "Sports Fields", suffix: "" },
              { number: "2", label: "Libraries", suffix: "" },
              { number: "1", label: "Swimming Pool", suffix: "" },
              { number: "50", label: "Bus Routes", suffix: "+" },
              { number: "100", label: "Green Coverage", suffix: "%" }
            ].map((stat, index) => (
              <ScrollAnimation key={index} animation="slide-up" delay={index * 100}>
                <div className="text-center">
                  <div className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}{stat.suffix}
                  </div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation animation="slide-in-left">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold text-gray-900">
                  Sustainable Campus Design
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Environmental stewardship is woven into our campus design and daily operations. 
                  We believe in teaching sustainability through example, demonstrating how modern 
                  facilities can coexist harmoniously with nature while minimizing our ecological footprint.
                </p>
                <div className="space-y-4">
                  {[
                    "Solar panels generate 40% of campus energy needs",
                    "Rainwater harvesting system with 500,000L capacity",
                    "Waste segregation and composting programs",
                    "Native plant landscaping requires minimal water",
                    "Energy-efficient LED lighting throughout campus",
                    "Organic vegetable gardens for dining services"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <TreePine className={`h-5 w-5 ${getAccentColor().split(' ')[0]} flex-shrink-0 mt-0.5`} />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
            
            <ScrollAnimation animation="slide-in-right" delay={200}>
              <div className="relative">
                <img 
                  src="./Imagefile/Campus/CampusImg2.jpeg" 
                  alt="Sustainable campus features"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation animation="fade-in">
            <h2 className="font-serif text-4xl font-bold mb-8">Experience Our Campus</h2>
            <p className="text-xl text-gray-300 mb-8">
              The best way to understand our facilities is to experience them firsthand. 
              Schedule a personalized campus tour or explore our virtual tour from anywhere in the world.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className={`px-8 py-3 ${getAccentColor().split(' ')[0].replace('text-', 'bg-')} text-white rounded-lg hover:opacity-90 transition-opacity`}>
                Schedule Campus Visit
              </button>
              <button className="px-8 py-3 border border-gray-300 text-white rounded-lg hover:bg-gray-800 transition-colors">
                Take Virtual Tour
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Campus;