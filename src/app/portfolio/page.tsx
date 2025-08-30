import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HiAcademicCap, HiTrendingUp, HiStar, HiUsers, HiChartBar } from 'react-icons/hi';

export default function Portfolio() {
  const caseStudies = [
    {
      icon: HiAcademicCap,
      title: 'Vision Premier League (VPL)',
      description: 'Complete branding, schedule design, cinematic promos, and social media marketing for one of the biggest cricket leagues in NCR.',
      results: ['10x Brand Recognition', '50K+ Social Reach', 'Cinematic Promos', 'Complete Brand Identity']
    },
    {
      icon: HiTrendingUp,
      title: 'Corporate Branding Campaigns',
      description: 'Designed and managed campaigns that helped businesses scale their online presence by 10x.',
      results: ['10x Online Presence', 'Increased Engagement', 'Brand Recognition', 'Lead Generation']
    },
    {
      icon: HiUsers,
      title: 'Influencer Collaborations',
      description: 'Managed successful influencer campaigns that boosted follower growth and engagement.',
      results: ['500% Follower Growth', 'High Engagement Rate', 'Viral Content', 'Brand Partnerships']
    }
  ];

  const showcaseStats = [
    { label: 'Engagement Rate', value: '15.2%', icon: HiChartBar },
    { label: 'Follower Growth', value: '500%', icon: HiTrendingUp },
    { label: 'ROI', value: '320%', icon: HiStar },
    { label: 'Happy Clients', value: '100+', icon: HiUsers }
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom right, #f9fafb, #eff6ff)' }}>
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Our Work Speaks Louder Than Words
            </h1>
            <p className="text-xl text-gray-600">
              Discover how we&apos;ve transformed brands and delivered exceptional results
            </p>
          </div>

          {/* Case Studies */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
                    <study.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {study.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {study.results.map((result, resultIndex) => (
                    <div key={resultIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700 font-medium">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Elements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Results That Matter
            </h2>
            <p className="text-xl text-gray-600">
              Before/After screenshots of social media pages, Logo & Graphic design samples, Campaign results
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {showcaseStats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Before/After Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Before</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Before Screenshot</span>
              </div>
            </div>
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">After</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">After Screenshot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-12 text-white text-center animate-fade-in" style={{ background: 'linear-gradient(to right, #2563eb, #9333ea)' }}>
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className="w-8 h-8 text-yellow-300 mx-1" />
              ))}
            </div>
            
            <blockquote className="text-xl md:text-2xl font-medium mb-6 leading-relaxed">
              &quot;GetBestSMM completely transformed our social media game. From zero presence to thousands of followers – they made it happen.&quot;
            </blockquote>
            
            <div className="text-lg opacity-90">
              — Satisfied Client
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
