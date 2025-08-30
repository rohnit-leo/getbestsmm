'use client';

import Link from 'next/link';
import { HiCheckCircle, HiChat, HiPhone } from 'react-icons/hi';

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="animate-fade-in">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <HiCheckCircle className="w-16 h-16 text-green-600" />
          </div>
          
          {/* Thank You Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Thank You!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Your message has been sent successfully! We&apos;ve received your inquiry and our team will get back to you shortly.
          </p>
          
          {/* Next Steps */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              What Happens Next?
            </h2>
            
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  1
                </div>
                <div>
                  <p className="font-medium text-gray-900">We&apos;ll review your requirements</p>
                  <p className="text-gray-600 text-sm">Our team will analyze your needs and prepare a customized proposal</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  2
                </div>
                <div>
                  <p className="font-medium text-gray-900">You&apos;ll receive a detailed proposal</p>
                  <p className="text-gray-600 text-sm">We&apos;ll send you a comprehensive plan with pricing and timeline</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                  3
                </div>
                <div>
                  <p className="font-medium text-gray-900">Let&apos;s start building your brand</p>
                  <p className="text-gray-600 text-sm">Once approved, we&apos;ll begin working on your project immediately</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Options */}
          <div className="space-y-4">
            <p className="text-gray-600">
              Can&apos;t wait? Contact us directly:
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918920558773"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 inline-flex items-center space-x-2"
              >
                <HiChat className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              
              <a
                href="tel:+918920558773"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 inline-flex items-center space-x-2"
              >
                <HiPhone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
          
          {/* Back to Home */}
          <div className="mt-8">
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center space-x-2"
            >
              <span>← Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
