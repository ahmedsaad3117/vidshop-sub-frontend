'use client';

import Link from 'next/link';
import { ArrowRight, Users, Video, TrendingUp } from 'lucide-react';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-accent-600 to-accent-700 py-20 sm:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
      
      {/* Animated Elements */}
      <div className="absolute left-10 top-10 h-64 w-64 animate-pulse rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-64 w-64 animate-pulse rounded-full bg-white/10 blur-3xl delay-1000" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Stats Row */}
          <div className="mb-12 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-2 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">50,000+</div>
              <div className="text-sm text-white/80">Active Users</div>
            </div>
            <div>
              <div className="mb-2 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Video className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">1M+</div>
              <div className="text-sm text-white/80">Videos Created</div>
            </div>
            <div>
              <div className="mb-2 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white">4x</div>
              <div className="text-sm text-white/80">Avg. Sales Boost</div>
            </div>
          </div>

          {/* Main CTA Content */}
          <div className="text-center">
            <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
              Ready to Transform Your
              <span className="mt-2 block bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                E-Commerce Success?
              </span>
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90">
              Join thousands of businesses using WPCreatix to create stunning product videos 
              that drive conversions and boost sales. Start your free trial today—no credit card required.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-semibold text-accent-700 shadow-2xl transition-all hover:scale-105 hover:bg-yellow-50"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20"
              >
                View Templates
              </Link>
            </div>

            {/* Trust Badge */}
            <div className="mt-10 flex items-center justify-center gap-2 text-white/80">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">No credit card required • Cancel anytime • 30-day money-back guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
