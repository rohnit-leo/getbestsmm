import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

import { HiCheck, HiArrowRight } from 'react-icons/hi';

export default function Home() {
  const highlights = [
    {
      icon: HiCheck,
      text: 'End-to-End Social Media Solutions'
    },
    {
      icon: HiCheck,
      text: 'Creative Branding & Logo Design'
    },
    {
      icon: HiCheck,
      text: 'Paid Campaign Management (Meta, Google, LinkedIn, X)'
    },
    {
      icon: HiCheck,
      text: 'Influencer & Performance Marketing'
    },
    {
      icon: HiCheck,
      text: '24/7 Dedicated Support'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              🚀 Grow Your Brand With GetBestSMM – Delhi NCR&apos;s Best Social Media Management Company
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              We don&apos;t just manage your social media, we build your digital identity. From branding to marketing to complete online growth strategies – we do it all.
            </p>
            
            <p className="text-lg text-gray-700 mb-12 leading-relaxed">
              In today&apos;s fast-paced digital world, your brand needs more than just a presence – it needs an impact. At GetBestSMM, we specialize in creating powerful social media strategies, stunning graphics, and result-driven campaigns that turn followers into loyal customers.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <highlight.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-gray-800 font-medium">{highlight.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <a
              href="#contact"
              className="btn-primary text-xl px-8 py-4 inline-flex items-center space-x-2"
            >
              <HiArrowRight className="w-6 h-6" />
              <span>Let&apos;s Build Your Brand Together – Get Started Today</span>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Brand?
            </h2>
            <p className="text-xl text-gray-600">
              Get in touch with us and let&apos;s discuss how we can help you grow
            </p>
          </div>
          
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}
