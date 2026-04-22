'use client';

import Link from 'next/link';
import { Sparkles, Video, Zap } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-500 via-accent-600 to-accent-700 py-20 sm:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute -left-4 top-0 h-72 w-72 animate-pulse rounded-full bg-accent-400 opacity-20 blur-3xl" />
      <div className="absolute -right-4 bottom-0 h-72 w-72 animate-pulse rounded-full bg-brand-400 opacity-20 blur-3xl delay-1000" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Logo/Brand */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <Video className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              WPCreatix
            </h1>
          </div>

          {/* Main Headline */}
          <h2 className="mb-6 text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
            Transform Products Into
            <span className="mt-2 block bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
              Stunning AI Videos
            </span>
          </h2>

          {/* Subheadline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 sm:text-xl">
            Power your WooCommerce store with VidShop's AI-powered video generation. 
            Choose your subscription tier and start creating engaging product videos in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-4 text-lg font-semibold text-accent-700 shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
            >
              <Sparkles className="h-5 w-5" />
              <span>Start Free Trial</span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-yellow-200 to-yellow-400 opacity-0 transition-opacity group-hover:opacity-20" />
            </Link>

            <Link
              href="/pricing"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20"
            >
              <Zap className="h-5 w-5" />
              <span>View Pricing</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/20 pt-10">
            <div>
              <div className="text-4xl font-bold text-white">1M+</div>
              <div className="mt-1 text-sm text-white/70">Videos Generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">50K+</div>
              <div className="mt-1 text-sm text-white/70">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">4x</div>
              <div className="mt-1 text-sm text-white/70">Sales Increase</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
