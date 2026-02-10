import { useEffect, useState } from 'react';
import { 
  Armchair, 
  ChevronRight, 
  Star, 
  Check, 
  Zap, 
  Heart, 
  Shield, 
  Award,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// Massage Chair Data
const CHAIRS = [
  {
    id: 1,
    name: "Osaki Pro Maestro",
    brand: "Osaki",
    price: "$8,999",
    rating: 4.8,
    reviews: 234,
    features: ["4D Massage", "Zero Gravity", "Heated Rollers", "Body Scan"],
    image: "https://images.unsplash.com/photo-1519973344572-288480798439?w=600&h=400&fit=crop",
    bestFor: "Full Body Relief"
  },
  {
    id: 2,
    name: "Kahuna LM-6800",
    brand: "Kahuna",
    price: "$2,499",
    rating: 4.6,
    reviews: 189,
    features: ["L-Track", "Zero Gravity", "Heat Therapy", "Yoga Stretching"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop",
    bestFor: "Budget Friendly"
  },
  {
    id: 3,
    name: "Human Touch Novo",
    brand: "Human Touch",
    price: "$7,499",
    rating: 4.7,
    reviews: 156,
    features: ["SL-Track", "Cloud Touch", "38 Programs", "Bluetooth"],
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&h=400&fit=crop",
    bestFor: "Advanced Features"
  },
  {
    id: 4,
    name: "Infinity IT-8500",
    brand: "Infinity",
    price: "$5,999",
    rating: 4.5,
    reviews: 312,
    features: ["3D Massage", "Spinal Correction", "Heat Therapy", "USB Port"],
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&h=400&fit=crop",
    bestFor: "Spinal Health"
  },
  {
    id: 5,
    name: "Luraco i7 Plus",
    brand: "Luraco",
    price: "$9,490",
    rating: 4.9,
    reviews: 89,
    features: ["Medical Grade", "Made in USA", "5 User Memory", "Noise Reduction"],
    image: "https://images.unsplash.com/photo-1519973344572-288480798439?w=600&h=400&fit=crop",
    bestFor: "Medical Grade"
  },
  {
    id: 6,
    name: "Titan Pro Jupiter",
    brand: "Titan",
    price: "$4,299",
    rating: 4.4,
    reviews: 267,
    features: ["3D Massage", "L-Track", "Foot Rollers", "Space Saving"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop",
    bestFor: "Value Pick"
  }
];

// Quiz Questions
const QUIZ_QUESTIONS = [
  {
    question: "What's your primary goal for a massage chair?",
    options: [
      { text: "Pain relief and therapy", value: "therapeutic" },
      { text: "Relaxation and stress relief", value: "relaxation" },
      { text: "Post-workout recovery", value: "recovery" },
      { text: "General wellness", value: "wellness" }
    ]
  },
  {
    question: "What's your budget range?",
    options: [
      { text: "Under $3,000", value: "budget" },
      { text: "$3,000 - $6,000", value: "mid" },
      { text: "$6,000 - $9,000", value: "premium" },
      { text: "Price is not a concern", value: "luxury" }
    ]
  },
  {
    question: "Which feature matters most to you?",
    options: [
      { text: "Zero Gravity positioning", value: "zerog" },
      { text: "Heat therapy", value: "heat" },
      { text: "Full body massage coverage", value: "fullbody" },
      { text: "Advanced body scanning", value: "scan" }
    ]
  }
];

// Benefits Data
const BENEFITS = [
  {
    icon: Heart,
    title: "Stress Relief",
    description: "Reduce cortisol levels and promote relaxation with targeted massage programs."
  },
  {
    icon: Zap,
    title: "Pain Management",
    description: "Alleviate chronic pain, muscle tension, and soreness with therapeutic massage."
  },
  {
    icon: Shield,
    title: "Improved Circulation",
    description: "Enhance blood flow and oxygen delivery throughout your body."
  },
  {
    icon: Award,
    title: "Better Sleep",
    description: "Promote deeper, more restful sleep through relaxation and tension release."
  }
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [selectedChair, setSelectedChair] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleQuizAnswer = (value: string) => {
    const newAnswers = [...quizAnswers, value];
    setQuizAnswers(newAnswers);
    
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizComplete(true);
      // Recommend chair based on answers
      if (newAnswers.includes('luxury') || newAnswers.includes('premium')) {
        setSelectedChair(4); // Luraco
      } else if (newAnswers.includes('budget')) {
        setSelectedChair(1); // Kahuna
      } else if (newAnswers.includes('therapeutic')) {
        setSelectedChair(3); // Infinity
      } else {
        setSelectedChair(0); // Osaki
      }
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizComplete(false);
    setSelectedChair(null);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0d1117]">
      {/* Navigation */}
      <nav className={`nav-medical ${scrolled ? 'scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Armchair className="w-7 h-7 text-[#2dd4bf]" />
              <span className="text-xl font-semibold text-white">
                Massage<span className="text-[#2dd4bf]">Chair</span>.com
              </span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('chairs')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors">Chairs</button>
              <button onClick={() => scrollToSection('quiz')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors">Matchmaker</button>
              <button onClick={() => scrollToSection('benefits')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors">Benefits</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors">About</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-800">
              <div className="flex flex-col gap-4 pt-4">
                <button onClick={() => scrollToSection('chairs')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors text-left">Chairs</button>
                <button onClick={() => scrollToSection('quiz')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors text-left">Matchmaker</button>
                <button onClick={() => scrollToSection('benefits')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors text-left">Benefits</button>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-[#2dd4bf] transition-colors text-left">About</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 medical-gradient" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 mb-6">
              <Star className="w-4 h-4 text-[#2dd4bf]" />
              <span className="text-sm text-[#2dd4bf]">#1 Massage Chair Resource</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your Perfect
              <span className="text-[#2dd4bf]"> Massage Chair</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Expert reviews, detailed comparisons, and personalized recommendations 
              to help you discover the ideal massage chair for your needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('quiz')}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Armchair className="w-5 h-5" />
                Take the Quiz
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => scrollToSection('chairs')}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                Browse All Chairs
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl font-bold text-[#2dd4bf]">50+</div>
                <div className="text-sm text-gray-500">Chairs Reviewed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#2dd4bf]">10k+</div>
                <div className="text-sm text-gray-500">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#2dd4bf]">4.9</div>
                <div className="text-sm text-gray-500">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section id="quiz" className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <div className="glass-card">
            {!quizStarted ? (
              <div className="text-center py-8">
                <Armchair className="w-16 h-16 text-[#2dd4bf] mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-white mb-4">
                  Massage Chair Matchmaker
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                  Answer a few simple questions and we'll recommend the perfect massage chair 
                  based on your needs and preferences.
                </p>
                <button 
                  onClick={() => setQuizStarted(true)}
                  className="btn-primary"
                >
                  Start Quiz
                </button>
              </div>
            ) : quizComplete ? (
              <div className="text-center py-8">
                <Check className="w-16 h-16 text-[#2dd4bf] mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-white mb-4">
                  Your Perfect Match
                </h2>
                {selectedChair !== null && (
                  <div className="mt-8">
                    <div className="product-card max-w-md mx-auto">
                      <img 
                        src={CHAIRS[selectedChair].image} 
                        alt={CHAIRS[selectedChair].name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="feature-badge">{CHAIRS[selectedChair].bestFor}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-gray-400">{CHAIRS[selectedChair].rating}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-1">{CHAIRS[selectedChair].name}</h3>
                        <p className="text-gray-500 text-sm mb-3">{CHAIRS[selectedChair].brand}</p>
                        <p className="text-2xl font-bold text-[#2dd4bf] mb-4">{CHAIRS[selectedChair].price}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {CHAIRS[selectedChair].features.map((feature, i) => (
                            <span key={i} className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                        <button className="btn-primary w-full">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <button 
                  onClick={resetQuiz}
                  className="mt-8 text-gray-400 hover:text-[#2dd4bf] transition-colors"
                >
                  Retake Quiz
                </button>
              </div>
            ) : (
              <div className="py-8">
                {/* Progress */}
                <div className="flex items-center gap-2 mb-8">
                  {QUIZ_QUESTIONS.map((_, index) => (
                    <div 
                      key={index}
                      className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                        index <= quizStep ? 'bg-[#2dd4bf]' : 'bg-gray-700'
                      }`}
                    />
                  ))}
                </div>

                <h3 className="text-xl text-white mb-6">
                  {QUIZ_QUESTIONS[quizStep].question}
                </h3>

                <div className="grid gap-3">
                  {QUIZ_QUESTIONS[quizStep].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuizAnswer(option.value)}
                      className="quiz-option text-left text-gray-300 hover:text-white"
                    >
                      {option.text}
                      <ChevronRight className="w-5 h-5 float-right text-gray-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-[#161b22]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Benefits of Massage Therapy
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Regular massage therapy offers numerous health benefits for both body and mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="glass-card text-center">
                  <div className="w-14 h-14 rounded-full bg-[#2dd4bf]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-[#2dd4bf]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-400">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Chairs Section */}
      <section id="chairs" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">
                Featured Massage Chairs
              </h2>
              <p className="text-gray-400">
                Top-rated chairs handpicked by our experts
              </p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-[#2dd4bf] hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHAIRS.map((chair) => (
              <div key={chair.id} className="product-card">
                <div className="relative">
                  <img 
                    src={chair.image} 
                    alt={chair.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="feature-badge">{chair.bestFor}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">{chair.brand}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-400">{chair.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{chair.name}</h3>
                  <p className="text-2xl font-bold text-[#2dd4bf] mb-4">{chair.price}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {chair.features.map((feature, i) => (
                      <span key={i} className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <button className="btn-primary w-full">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <button className="flex items-center gap-2 text-[#2dd4bf] hover:underline mx-auto">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#161b22]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Why Trust MassageChair.com?
          </h2>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed">
            We're dedicated to helping you find the perfect massage chair. Our team of experts 
            thoroughly tests and reviews each chair, providing unbiased recommendations based on 
            real-world experience. With over a decade in the industry, we've helped thousands 
            of customers discover the benefits of massage therapy at home.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-[#2dd4bf] mb-2">Expert</div>
              <div className="text-gray-500">Reviews & Testing</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#2dd4bf] mb-2">Unbiased</div>
              <div className="text-gray-500">Recommendations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#2dd4bf] mb-2">Trusted</div>
              <div className="text-gray-500">By Thousands</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Find Your Perfect Chair?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Take our quick quiz and get personalized recommendations in minutes.
          </p>
          <button 
            onClick={() => scrollToSection('quiz')}
            className="btn-primary text-lg px-8 py-4"
          >
            <Armchair className="w-5 h-5 inline mr-2" />
            Start the Quiz
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Armchair className="w-6 h-6 text-[#2dd4bf]" />
              <span className="text-lg font-semibold text-white">
                Massage<span className="text-[#2dd4bf]">Chair</span>.com
              </span>
            </div>
            <p className="text-sm text-gray-500">
              Your trusted source for massage chair reviews and recommendations
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-[#2dd4bf] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#2dd4bf] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#2dd4bf] transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-600">
            © 2026 MassageChair.com — All rights reserved
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
