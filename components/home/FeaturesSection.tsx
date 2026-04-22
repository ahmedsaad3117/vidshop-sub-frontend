'use client';

import { 
  Sparkles, 
  Palette, 
  Zap, 
  Shield, 
  BarChart3, 
  Globe,
  Timer,
  CheckCircle 
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Generation',
    description: 'Create professional product videos in seconds using our advanced AI engine trained on e-commerce best practices.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'Curated Templates',
    description: 'Choose from dozens of professionally designed video templates optimized for different product categories.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate high-quality videos in under 30 seconds. No video editing skills required.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Embed Anywhere',
    description: 'Easily embed your subscription tiers on any website with our simple iframe integration.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Usage Analytics',
    description: 'Track video performance, usage quotas, and ROI with comprehensive analytics dashboard.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime SLA and automatic backups.',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: Timer,
    title: 'Flexible Quotas',
    description: 'Scale from 3 videos per month on the free tier to unlimited on Enterprise.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: CheckCircle,
    title: 'Custom Prompts',
    description: 'Pro and Enterprise users can craft custom AI prompts for unique video styles.',
    color: 'from-violet-500 to-purple-500',
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Powerful Features for
            <span className="mt-2 block bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
              Every Business Need
            </span>
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to create, manage, and distribute AI-generated product videos at scale.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-xl"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 transition-opacity group-hover:opacity-5`} />
                
                {/* Icon */}
                <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}>
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>

                {/* Hover Indicator */}
                <div className={`mt-4 h-1 w-0 rounded-full bg-gradient-to-r ${feature.color} transition-all group-hover:w-full`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600">
            Ready to see it in action?{' '}
            <a href="/dashboard" className="font-semibold text-brand-600 hover:text-brand-700">
              Try the dashboard →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
