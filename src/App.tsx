/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, Star, Clock, ShieldCheck, ThumbsUp, Wrench, 
  ThermometerSun, Snowflake, Wind, CheckCircle2, 
  MapPin, Menu, X, ArrowRight, ChevronRight 
} from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="text-2xl font-extrabold text-blue-900 tracking-tight flex items-center gap-2">
              <Wind className="h-8 w-8 text-blue-600" />
              <span className="hidden sm:block">Central Valley <span className="text-blue-600">HVAC</span></span>
              <span className="sm:hidden">CV <span className="text-blue-600">HVAC</span></span>
            </div>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:5551234567" className="flex items-center text-gray-900 hover:text-blue-600 font-bold text-lg transition-colors">
              <Phone className="h-5 w-5 mr-2 text-blue-600" />
              (555) 123-4567
            </a>
            <a href="#estimate" className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
              Book Service
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <a href="tel:5551234567" className="mr-4 bg-blue-100 text-blue-700 p-2 rounded-full">
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Services</a>
            <a href="#why-us" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Why Us</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">Reviews</a>
            <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
              <a href="tel:5551234567" className="w-full flex justify-center items-center bg-blue-600 text-white px-4 py-3 rounded-md font-bold text-lg">
                <Phone className="h-5 w-5 mr-2" />
                Call (555) 123-4567
              </a>
              <a href="#estimate" onClick={() => setIsMenuOpen(false)} className="w-full flex justify-center items-center bg-orange-500 text-white px-4 py-3 rounded-md font-bold text-lg">
                Book Service Today
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative bg-blue-900 text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="HVAC Technician" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/80 border border-blue-400/30 text-blue-100 text-sm font-semibold mb-6">
            <span className="flex text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </span>
            <span>5-Star Rated HVAC Company</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Fast, Reliable <span className="text-orange-400">AC Repair</span> in Merced <br className="hidden sm:block" />
            <span className="text-3xl sm:text-4xl lg:text-5xl text-blue-200 block mt-2">– Same-Day Service Available</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-200 mb-10 max-w-2xl font-medium leading-relaxed">
            Don't suffer in extreme temperatures. Get trusted, professional HVAC service from local experts who fix it right the first time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="tel:5551234567" className="flex justify-center items-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1">
              <Phone className="h-6 w-6 mr-2" />
              Call Now: (555) 123-4567
            </a>
            <a href="#estimate" className="flex justify-center items-center bg-white hover:bg-gray-50 text-blue-900 px-8 py-4 rounded-lg font-bold text-xl shadow-lg transition-all transform hover:-translate-y-1">
              Book Service Today
            </a>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-blue-100 font-medium bg-blue-900/50 inline-flex px-4 py-2 rounded-lg backdrop-blur-sm border border-blue-700/50">
            <MapPin className="h-5 w-5 text-orange-400 flex-shrink-0" />
            <span>Trusted by homeowners in Merced, Atwater & Turlock</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  return (
    <section className="py-16 bg-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
          AC broke in 100° heat? Heater not working on a cold night?
        </h2>
        <p className="text-xl sm:text-2xl max-w-4xl mx-auto font-medium text-red-100 mb-8">
          We know how miserable it is when your HVAC system fails. You need a solution fast, not days from now. Our emergency response team is ready to restore your comfort today.
        </p>
        <a href="tel:5551234567" className="inline-flex items-center bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-xl shadow-lg transition-transform hover:scale-105">
          Get Emergency Service Now <ArrowRight className="ml-2 h-6 w-6" />
        </a>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "AC Repair",
      icon: <ThermometerSun className="h-10 w-10 text-blue-600" />,
      problem: "AC blowing warm air or making strange noises?",
      solution: "Our expert techs diagnose and fix the issue fast to get your home cool again.",
      cta: "Get AC Repair"
    },
    {
      title: "AC Installation",
      icon: <Wind className="h-10 w-10 text-blue-600" />,
      problem: "Old AC costing too much in energy bills and constantly breaking?",
      solution: "Upgrade to a high-efficiency system with our professional installation.",
      cta: "Get a Free Estimate"
    },
    {
      title: "Heating Repair",
      icon: <Snowflake className="h-10 w-10 text-blue-600" />,
      problem: "Furnace won't turn on or isn't heating evenly?",
      solution: "We repair all makes and models to keep your family warm and safe.",
      cta: "Get Heating Repair"
    },
    {
      title: "HVAC Maintenance",
      icon: <Wrench className="h-10 w-10 text-blue-600" />,
      problem: "Want to avoid unexpected breakdowns and expensive repairs?",
      solution: "Our comprehensive tune-ups keep your system running efficiently year-round.",
      cta: "Schedule Maintenance"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Comprehensive HVAC Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">From emergency repairs to full system replacements, we have the expertise to handle it all.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
              <div className="p-8 flex-grow flex flex-col">
                <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                
                <div className="mb-4">
                  <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">The Problem:</span>
                  <p className="text-gray-700 italic mt-1">{service.problem}</p>
                </div>
                
                <div className="mb-8 flex-grow">
                  <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">The Solution:</span>
                  <p className="text-gray-600 mt-1">{service.solution}</p>
                </div>
                
                <a href="#estimate" className="mt-auto inline-flex items-center text-blue-600 font-bold hover:text-blue-800 group">
                  {service.cta}
                  <ChevronRight className="ml-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Fast Response Times",
      description: "When your HVAC fails, you can't wait. We arrive promptly and get to work immediately.",
      icon: <Clock className="h-8 w-8 text-white" />
    },
    {
      title: "Honest Pricing",
      description: "No hidden fees or surprise charges. We provide clear, upfront quotes before any work begins.",
      icon: <ThumbsUp className="h-8 w-8 text-white" />
    },
    {
      title: "Highly Rated Service",
      description: "Hundreds of 5-star reviews from your neighbors in Merced, Atwater, and Turlock.",
      icon: <Star className="h-8 w-8 text-white" />
    },
    {
      title: "Reliable Technicians",
      description: "Our team is fully licensed, insured, background-checked, and highly trained.",
      icon: <ShieldCheck className="h-8 w-8 text-white" />
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              Why Central Valley Homeowners Trust Us
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We don't just fix HVAC systems; we build relationships. Our commitment to excellence ensures you get the best service possible, every single time.
            </p>
            <a href="tel:5551234567" className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold text-lg shadow-md transition-colors">
              <Phone className="mr-2 h-5 w-5" />
              Call For Service
            </a>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div key={index} className="flex gap-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                    {reason.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                  <p className="text-gray-600">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      quote: "Called them when our AC died in July. They were here within hours and had it fixed fast. Highly recommend!",
      name: "Sarah M.",
      location: "Merced, CA"
    },
    {
      quote: "Honest pricing and very professional. They explained everything clearly before starting work. Great experience.",
      name: "John D.",
      location: "Turlock, CA"
    },
    {
      quote: "The only HVAC company I'll use in Atwater. Always reliable, on-time, and they do the job right the first time.",
      name: "Mike T.",
      location: "Atwater, CA"
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Done Right The First Time. On-Time, Every Time.</h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">See what your neighbors are saying about our 5-star service.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-blue-800 p-8 rounded-xl border border-blue-700 shadow-lg flex flex-col h-full">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-lg italic text-blue-50 mb-6 flex-grow">"{review.quote}"</p>
              <div>
                <p className="font-bold text-white">{review.name}</p>
                <p className="text-blue-300 text-sm">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadCapture = () => {
  return (
    <section id="estimate" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="flex flex-col lg:flex-row">
            {/* Offer Side */}
            <div className="lg:w-5/12 bg-blue-600 text-white p-10 lg:p-12 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-700 rounded-full opacity-50 blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="inline-block bg-orange-500 text-white font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider mb-6">
                  Limited Time Offer
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                  Get $50 Off <br />Your First Service
                </h2>
                <p className="text-xl text-blue-100 mb-8">
                  Fill out the form for a free estimate and claim your discount on any repair or installation.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-lg">
                    <CheckCircle2 className="h-6 w-6 text-orange-400 mr-3 flex-shrink-0" />
                    Same-Day Service Available
                  </li>
                  <li className="flex items-center text-lg">
                    <CheckCircle2 className="h-6 w-6 text-orange-400 mr-3 flex-shrink-0" />
                    Upfront, Honest Pricing
                  </li>
                  <li className="flex items-center text-lg">
                    <CheckCircle2 className="h-6 w-6 text-orange-400 mr-3 flex-shrink-0" />
                    100% Satisfaction Guarantee
                  </li>
                </ul>
                <div className="mt-auto pt-8 border-t border-blue-500/50">
                  <p className="text-blue-200 mb-2">Need immediate assistance?</p>
                  <a href="tel:5551234567" className="flex items-center text-2xl font-bold text-white hover:text-orange-400 transition-colors">
                    <Phone className="h-6 w-6 mr-2" />
                    (555) 123-4567
                  </a>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-7/12 p-10 lg:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Request Your Free Estimate</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input type="text" id="firstName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors" placeholder="John" required />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input type="text" id="lastName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors" placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors" placeholder="(555) 123-4567" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Needed *</label>
                  <select id="service" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors bg-white" required>
                    <option value="">Select a service...</option>
                    <option value="ac-repair">AC Repair</option>
                    <option value="ac-install">AC Installation</option>
                    <option value="heating-repair">Heating Repair</option>
                    <option value="maintenance">Maintenance / Tune-up</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">How can we help? (Optional)</label>
                  <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-colors" placeholder="Describe your issue..."></textarea>
                </div>

                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex justify-center items-center">
                  Get My Free Estimate
                  <ArrowRight className="ml-2 h-6 w-6" />
                </button>
                <p className="text-center text-sm text-gray-500 mt-4">We respect your privacy. Your information is safe with us.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2 mb-6">
              <Wind className="h-6 w-6 text-blue-500" />
              <span>Central Valley <span className="text-blue-500">HVAC</span></span>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Providing top-rated AC Repair Merced, CA, and comprehensive HVAC Services. Proudly serving the Central Valley.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">AC Repair Merced</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">AC Installation</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Heating Repair</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">HVAC Maintenance</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Emergency Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Service Areas</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Merced, CA</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Atwater, CA</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Turlock, CA</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Livingston, CA</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Chowchilla, CA</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0" />
                <a href="tel:5551234567" className="hover:text-white text-lg font-bold text-blue-400">(555) 123-4567</a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>123 Main St, Suite 100<br />Merced, CA 95340</span>
              </li>
              <li className="flex items-start">
                <Clock className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                <span>24/7 Emergency Service<br />Available</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-sm text-center text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Central Valley HVAC Solutions. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-200 selection:text-blue-900">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <WhyChooseUs />
        <Testimonials />
        <LeadCapture />
      </main>
      <Footer />
    </div>
  );
}
