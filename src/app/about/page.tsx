import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HiStar, HiUsers, HiAcademicCap, HiShieldCheck } from 'react-icons/hi';

export default function About() {
  const whyChooseUs = [
    {
      icon: HiAcademicCap,
      title: 'Awarded Best Social Media Management Company in Delhi NCR',
      description: 'Recognized for excellence in digital marketing and social media management'
    },
    {
      icon: HiUsers,
      title: 'Trusted by Startups, Corporates, and Influencers',
      description: 'Building long-term partnerships with businesses of all sizes'
    },
    {
      icon: HiShieldCheck,
      title: 'In-house team of branding, design, and marketing experts',
      description: 'Dedicated professionals committed to your brand success'
    },
    {
      icon: HiStar,
      title: 'Proven track record of growing engagement & conversions',
      description: 'Measurable results that drive real business growth'
    }
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom right, #f9fafb, #eff6ff)' }}>
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Who We Are – Your Growth Partners in the Digital Era
            </h1>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-slide-up">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded with a vision to transform the way businesses grow online, GetBestSMM is a leading social media marketing and management company based in Delhi NCR.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                We believe every brand has a story worth telling – and our mission is to make sure the world hears yours. With a perfect blend of creativity, strategy, and technology, we design campaigns that not only look good but deliver measurable results.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
                  <span className="text-white font-bold text-3xl">G</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">GetBestSMM</h3>
                <p className="text-gray-600">
                  Transforming digital presence, one brand at a time
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600">
              We&apos;re not just another agency – we&apos;re your growth partners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              At GetBestSMM, we don&apos;t just manage accounts, we build legacies.
            </h2>
            <p className="text-xl text-gray-600">
              Join hundreds of successful brands who have transformed their digital presence with us.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
