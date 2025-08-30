import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  HiHashtag, 
  HiPencil, 
  HiTrendingUp, 
  HiVideoCamera, 
  HiUserGroup, 
  HiCalendar,
  HiLightBulb
} from 'react-icons/hi';

export default function Services() {
  const services = [
    {
      icon: HiHashtag,
      title: 'Social Media Management',
      description: 'Daily posting, creative designs, reels, and engagement handling across all platforms.',
      features: ['Content Strategy', 'Daily Posting', 'Community Management', 'Analytics & Reporting']
    },
    {
      icon: HiPencil,
      title: 'Branding & Logo Design',
      description: 'Professional logos, brand kits, and designs that give your business a unique identity.',
      features: ['Logo Design', 'Brand Identity', 'Visual Guidelines', 'Marketing Collaterals']
    },
    {
      icon: HiTrendingUp,
      title: 'Paid Marketing Campaigns',
      description: 'Facebook Ads, Instagram Ads, Google Ads, LinkedIn Ads – we ensure ROI-driven results.',
      features: ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'Performance Tracking']
    },
    {
      icon: HiVideoCamera,
      title: 'Content Creation & Editing',
      description: 'High-quality video editing, graphics, motion creatives, and reels production.',
      features: ['Video Editing', 'Graphic Design', 'Motion Graphics', 'Reels Production']
    },
    {
      icon: HiUserGroup,
      title: 'Influencer Marketing',
      description: 'Connecting your brand with the right influencers for maximum reach.',
      features: ['Influencer Discovery', 'Campaign Management', 'Content Collaboration', 'ROI Measurement']
    },
    {
      icon: HiCalendar,
      title: 'Corporate & Sports Event Marketing',
      description: 'From cricket leagues to corporate branding, we design campaigns that leave a mark.',
      features: ['Event Branding', 'Social Media Campaigns', 'Sponsorship Activation', 'Audience Engagement']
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
              Our Services – Complete Social Media & Digital Growth Solutions
            </h1>
            <p className="text-xl text-gray-600">
              Comprehensive digital marketing solutions tailored to your brand&apos;s unique needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="rounded-2xl p-12 text-white animate-fade-in" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
            <HiLightBulb className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              💡 Ready to take your brand viral?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Book a free consultation and discover how we can transform your digital presence
            </p>
            <a
              href="https://wa.me/918920558773?text=Hello%20GetBestSMM!%20I%20would%20like%20to%20book%20a%20free%20consultation%20for%20my%20brand."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Book a Free Consultation</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
