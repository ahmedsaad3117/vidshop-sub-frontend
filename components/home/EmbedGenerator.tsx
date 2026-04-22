'use client';

import { useState, useEffect } from 'react';
import { Code2, Copy, Check, ExternalLink } from 'lucide-react';

type EmbedTheme = 'light' | 'dark' | 'auto';
type EmbedLayout = 'cards' | 'table' | 'compact';

export function EmbedGenerator() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<EmbedTheme>('light');
  const [layout, setLayout] = useState<EmbedLayout>('cards');
  const [showFreeTier, setShowFreeTier] = useState(true);
  const [baseUrl, setBaseUrl] = useState('https://your-domain.com');

  // Set the actual URL after component mounts on client to avoid hydration mismatch
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  // Generate embed code based on settings
  const generateEmbedCode = () => {
    const params = new URLSearchParams({
      theme,
      layout,
      showFree: showFreeTier.toString(),
    });
    
    return `<!-- WPCreatix VidShop Pricing Embed -->
<iframe
  src="${baseUrl}/embed/pricing?${params.toString()}"
  width="100%"
  height="auto"
  frameborder="0"
  style="min-height: 600px; border: none; border-radius: 12px;"
  title="VidShop Pricing Tiers"
></iframe>`;
  };

  const embedCode = generateEmbedCode();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/20 backdrop-blur-sm">
              <Code2 className="h-7 w-7 text-brand-400" />
            </div>
            <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              Embed Pricing on Any Website
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Share your subscription tiers anywhere with our customizable iframe embed. 
              Perfect for partner sites, landing pages, and documentation.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Configuration Panel */}
            <div className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm">
              <h3 className="mb-6 text-xl font-semibold text-white">
                Customize Embed
              </h3>

              <div className="space-y-6">
                {/* Theme Selection */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Theme
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['light', 'dark', 'auto'] as EmbedTheme[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all ${
                          theme === t
                            ? 'border-brand-500 bg-brand-500/20 text-brand-400'
                            : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layout Selection */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Layout
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['cards', 'table', 'compact'] as EmbedLayout[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => setLayout(l)}
                        className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all ${
                          layout === l
                            ? 'border-accent-500 bg-accent-500/20 text-accent-400'
                            : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {l.charAt(0).toUpperCase() + l.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Options */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Options
                  </label>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border-2 border-slate-600 bg-slate-700/50 p-4 transition-colors hover:border-slate-500">
                    <input
                      type="checkbox"
                      checked={showFreeTier}
                      onChange={(e) => setShowFreeTier(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-500 bg-slate-700 text-brand-500 focus:ring-2 focus:ring-brand-500"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-white">Show Free Tier</div>
                      <div className="text-sm text-slate-400">
                        Display the free plan in the embed
                      </div>
                    </div>
                  </label>
                </div>

                {/* Preview Link */}
                <a
                  href={`/embed/pricing?theme=${theme}&layout=${layout}&showFree=${showFreeTier}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-600 to-accent-600 px-6 py-3 font-semibold text-white transition-all hover:from-brand-700 hover:to-accent-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  Preview Embed
                </a>
              </div>
            </div>

            {/* Code Display */}
            <div className="flex flex-col rounded-2xl bg-slate-950 p-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">Embed Code</h3>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-white/20"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-green-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>

              <div className="flex-1 overflow-auto rounded-lg bg-slate-900 p-6">
                <pre className="text-sm leading-relaxed text-slate-300">
                  <code>{embedCode}</code>
                </pre>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-500/10 p-4">
                <div className="mt-0.5 text-blue-400">ℹ️</div>
                <div className="flex-1 text-sm text-blue-200">
                  <strong>Note:</strong> The iframe will automatically adjust its height based on content. 
                  Users can click tier cards to navigate to your signup page.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
