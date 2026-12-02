import React, { useEffect, useRef } from 'react';
import { Heart, Flame, Sparkles, ExternalLink, Award, ShieldCheck } from 'lucide-react';

interface GoFundMeWidgetProps {
  lang?: string;
  title: string;
  subtitle: string;
  ctaText: string;
  badgeText: string;
}

export const GoFundMeWidget: React.FC<GoFundMeWidgetProps> = ({
  title,
  subtitle,
  ctaText,
  badgeText,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const campaignUrl = "https://www.gofundme.com/f/hilf-mit-unser-indiegame-zum-leben-zu-erwecken?attribution_id=sl%3A28125b44-8a8b-4ef0-abaf-770034fbcd36";
  const embedDataUrl = "https://www.gofundme.com/f/hilf-mit-unser-indiegame-zum-leben-zu-erwecken/widget/large?attribution_id=sl%3A28125b44-8a8b-4ef0-abaf-770034fbcd36";

  useEffect(() => {
    // Re-inject the GoFundMe embed script whenever this component mounts
    // so GoFundMe processes newly rendered .gfm-embed elements across React tab switches.
    const scriptId = 'gfm-embed-script';
    const oldScript = document.getElementById(scriptId);
    if (oldScript) {
      oldScript.remove();
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://www.gofundme.com/static/js/embed.js';
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Clean up script on unmount
      const s = document.getElementById(scriptId);
      if (s) {
        s.remove();
      }
    };
  }, []);

  return (
    <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto">
      <div className="relative rounded-3xl border border-amber-500/30 bg-gradient-to-b from-stone-900/95 to-stone-950 p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
        {/* Prehistoric ember ambient glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Column: Mission & Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{badgeText}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              {title}
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>

            {/* Perks list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 flex items-start gap-3">
                <Flame className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">Founder Titel</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Exklusiver Discord & Ingame Rang</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">Alpha Playtest</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Direkter Vorabzugang zu Updates</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">Ingame Monument</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Verewigung in der Urzeit-Welt</p>
                </div>
              </div>
            </div>

            {/* Direct Link CTA Button */}
            <div className="pt-2">
              <a
                href={campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black uppercase text-xs sm:text-sm tracking-wider rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{ctaText}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: GoFundMe Embed Container */}
          <div className="lg:col-span-5 flex justify-center w-full" ref={containerRef}>
            <div className="w-full max-w-md bg-stone-950/80 border border-stone-800/80 p-3 sm:p-5 rounded-2xl shadow-xl flex flex-col items-center">
              {/* GoFundMe Official Embed Tag */}
              <div 
                className="gfm-embed w-full min-h-[440px] flex items-center justify-center text-center text-xs text-stone-500" 
                data-url={embedDataUrl}
              >
                {/* Fallback while script compiles iframe */}
                <div className="p-6 text-center space-y-3">
                  <Flame className="w-8 h-8 text-amber-500 animate-pulse mx-auto" />
                  <p className="text-stone-300 font-bold text-sm">Ashvale Tribes Crowdfunding</p>
                  <a
                    href={campaignUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 bg-amber-500 text-stone-950 rounded-lg text-xs font-bold uppercase"
                  >
                    Kampagne ansehen
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
