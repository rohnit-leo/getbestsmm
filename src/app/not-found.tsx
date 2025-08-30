'use client';

import Link from 'next/link';

import { HiHome, HiArrowLeft } from 'react-icons/hi';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="animate-fade-in">
          {/* 404 Number */}
          <div className="text-9xl font-bold gradient-text mb-8">404</div>
          
          {/* Error Message */}
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Page Not Found
          </h1>
          
                      <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved, deleted, or you entered the wrong URL.
            </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <HiHome className="w-5 h-5" />
              <span>Go Home</span>
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <HiArrowLeft className="w-5 h-5" />
              <span>Go Back</span>
            </button>
          </div>
          
          {/* Contact Info */}
          <div className="mt-12 p-6 bg-white rounded-xl shadow-lg">
            <p className="text-gray-600 mb-4">
              Need help? Get in touch with us:
            </p>
            <a
              href="https://wa.me/918920558773"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              +91 8920558773
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
