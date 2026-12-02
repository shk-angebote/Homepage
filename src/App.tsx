import React, { useState, useEffect, useRef } from 'react';
import {
  Compass, BookOpen, Users, Play,
  Flame, Award, Terminal, ChevronRight,
  RefreshCw, Sparkles,
  Menu, X, Volume2, VolumeX, Copy, Check, Heart, ExternalLink,
  Swords, Globe, Settings
} from 'lucide-react';
import { fetchServerStats, ServerStats } from './services/statsService';
import { translations } from './i18n/translations';
import { GoFundMeWidget } from './components/GoFundMeWidget';
import { Dino3DViewer } from './components/Dino3DViewer';
import { ErrorBoundary } from './components/ErrorBoundary';

export function App() {
  const [lang, setLang] = useState<string>(() => {
    return localStorage.getItem('ashvale_lang') || 'de';
  });

  const [activeTab, setActiveTab] = useState<
    'overview' | 'feed' | 'bestiary' | 'support' | 'guide' | 'servers' | 'giftcodes' | 'community'
  >('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero video state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Server stats state (strictly driven by Firestore via statsService)
  const [servers, setServers] = useState<ServerStats[]>([]);
  const [totalPlayers, setTotalPlayers] = useState<number | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Feed category filter
  const [feedCategory, setFeedCategory] = useState<string>('all');

  // Gift codes copied state
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Community links config state in localStorage
  const [customLinks, setCustomLinks] = useState(() => {
    const saved = localStorage.getItem('ashvale_custom_links');
    return saved
      ? JSON.parse(saved)
      : {
          domain: 'https://dinosurvival.dpdns.org',
          discord: 'https://discord.gg/3CnhCWgtFq',
          tiktok: 'https://tiktok.com/@ashvaletribes',
        };
  });
  const [editingLinks, setEditingLinks] = useState(false);
  const [tempLinks, setTempLinks] = useState(customLinks);

  // Save language
  useEffect(() => {
    localStorage.setItem('ashvale_lang', lang);
  }, [lang]);

  // Load server stats on mount and on manual refresh
  const loadStats = async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const data = await fetchServerStats();
      setServers(data.servers || []);
      setTotalPlayers(typeof data.totalPlayers === 'number' ? data.totalPlayers : 0);
      if (data.error) {
        setStatsError(data.error);
      }
    } catch (err: any) {
      setStatsError(err?.message || 'Live-Daten momentan nicht verfügbar');
      setServers([]);
      setTotalPlayers(0);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const t = (key: string) => {
    return translations[lang]?.[key] || translations['de'][key] || key;
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleVideoMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomLinks(tempLinks);
    localStorage.setItem('ashvale_custom_links', JSON.stringify(tempLinks));
    setEditingLinks(false);
  };

  const handleResetLinks = () => {
    const defaults = {
      domain: 'https://dinosurvival.dpdns.org',
      discord: 'https://discord.gg/3CnhCWgtFq',
      tiktok: 'https://tiktok.com/@ashvaletribes',
    };
    setTempLinks(defaults);
    setCustomLinks(defaults);
    localStorage.removeItem('ashvale_custom_links');
  };

  // Dinosaurs data
  const dinosaurs = [
    {
      id: 'raptor',
      name: 'Utahraptor',
      roleKey: 'roleRolePack',
      diet: 'Karnivor',
      habitat: 'Dichte Urwälder & Schluchten',
      danger: 'Hoch (Rudel-Taktik)',
      stats: { speed: 'Sehr Hoch', attack: 'Hoch', hp: 'Mittel', defense: 'Mittel' },
      desc: 'Intelligente Rudeljäger mit tödlichen Sichelklauen. Perfekt für schnelle Angriffe und Flankenmanöver in den Vulkanschluchten.',
      loot: 'Raptor-Krallen, Urzeit-Leder, Fleisch',
    },
    {
      id: 'trex',
      name: 'Tyrannosaurus Rex',
      roleKey: 'roleRoleApex',
      diet: 'Karnivor',
      habitat: 'Vulkanhänge & Steppen',
      danger: 'Extrem (Apex)',
      stats: { speed: 'Hoch', attack: 'Verheerend', hp: 'Sehr Hoch', defense: 'Sehr Hoch' },
      desc: 'Der unbestrittene König von Ashvale. Sein gewaltiger Biss zerreißt selbst verstärkte Holzbarrikaden mit Leichtigkeit.',
      loot: 'T-Rex Schädel, Apex-Blut, Dickes Leder',
    },
    {
      id: 'triceratops',
      name: 'Triceratops',
      roleKey: 'roleRoleTank',
      diet: 'Herbivor',
      habitat: 'Flussauen & Farnebenen',
      danger: 'Mittel (Aggressiv bei Schutz)',
      stats: { speed: 'Mittel', attack: 'Hoch', hp: 'Sehr Hoch', defense: 'Extrem' },
      desc: 'Hervorragendes Lasttier und mächtiger Verteidiger in der urzeitlichen Wildnis. Sammelt tonnenweise Beeren und Holz.',
      loot: 'Hörner, Keratin, Rohfaser',
    },
    {
      id: 'pterosaur',
      name: 'Pteranodon',
      roleKey: 'roleRoleFlyer',
      diet: 'Piskivor',
      habitat: 'Klippen & Vulkanspitzen',
      danger: 'Gering',
      stats: { speed: 'Extrem Hoch', attack: 'Gering', hp: 'Gering', defense: 'Gering' },
      desc: 'Die Augen am Himmel. Unverzichtbar für Luftaufklärung, Basiserkundung und den Transport leichter Ressourcen.',
      loot: 'Flügelhaut, Knochen, Rohes Fleisch',
    },
    {
      id: 'spinosaurus',
      name: 'Spinosaurus',
      roleKey: 'roleRoleApex',
      diet: 'Omnivor (Fisch-Fokus)',
      habitat: 'Flussdeltas & Vulkansümpfe',
      danger: 'Extrem',
      stats: { speed: 'Hoch (im Wasser)', attack: 'Verheerend', hp: 'Sehr Hoch', defense: 'Hoch' },
      desc: 'Ein amphibischer Gigant, der im Wasser und an Land gleichermaßen tödlich ist. Erhält Buffs bei Wasserkontakt.',
      loot: 'Spino-Segel, Zähne, Premium Fleisch',
    },
    {
      id: 'ankylosaurus',
      name: 'Ankylosaurus',
      roleKey: 'roleRoleGatherer',
      diet: 'Herbivor',
      habitat: 'Vulkanischer Fels & Höhlen',
      danger: 'Mittel',
      stats: { speed: 'Langsam', attack: 'Hoch', hp: 'Sehr Hoch', defense: 'Extrem' },
      desc: 'Die lebende Festung. Seine Keule zerschmettert Obsidian, Metallerz und Basaltfelsen in Rekordzeit.',
      loot: 'Metallplatten, Obsidian, Keratin',
    },
  ];

  // Feed items
  const feedItems = [
    {
      id: 1,
      category: 'devlog',
      date: new Intl.DateTimeFormat(lang, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()),
      title: t('feedItemDevlogTitle'),
      content: t('feedItemDevlogContent'),
    },
    {
      id: 2,
      category: 'server',
      date: new Intl.DateTimeFormat(lang, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()),
      title: t('feedItemServerTitle'),
      content: t('feedItemServerContent'),
    },
    {
      id: 3,
      category: 'event',
      date: new Intl.DateTimeFormat(lang, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()),
      title: t('feedItemEventTitle'),
      content: t('feedItemEventContent'),
    },
    {
      id: 4,
      category: 'fix',
      date: new Intl.DateTimeFormat(lang, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date()),
      title: t('feedItemFixTitle'),
      content: t('feedItemFixContent'),
    },
  ];

  const filteredFeed =
    feedCategory === 'all'
      ? feedItems
      : feedItems.filter((item) => item.category === feedCategory);

  const displayedTotalPlayers =
    statsLoading || totalPlayers === null
      ? '...'
      : statsError
        ? '0'
        : new Intl.NumberFormat(lang).format(totalPlayers);

  return (
    <ErrorBoundary fallbackTitle="Ashvale Tribes — System-Fehler">
      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 relative overflow-x-hidden">
        {/* Background Volcanic Glow Gradients */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-orange-700/10 rounded-full blur-[140px] pointer-events-none" />

        {/* HEADER / NAVBAR */}
        <header className="sticky top-0 z-50 bg-stone-900/90 backdrop-blur-md border-b border-stone-800/80 px-4 sm:px-8 py-3.5 transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo & Brand */}
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setActiveTab('overview')}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center overflow-hidden border border-amber-400/30">
                <img
                  src="./assets/logo.png"
                  alt="Ashvale Tribes Logo"
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                  {t('title')}
                </span>
                <span className="hidden sm:block text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                  {t('subtitle')}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'overview'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navOverview')}
              </button>
              <button
                onClick={() => setActiveTab('feed')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'feed'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navFeed')}
              </button>
              <button
                onClick={() => setActiveTab('bestiary')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'bestiary'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navBestiary')}
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeTab === 'support'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-amber-400 hover:bg-amber-500/10 border border-amber-500/30'
                }`}
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{t('navSupport')}</span>
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'guide'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navGuide')}
              </button>
              <button
                onClick={() => setActiveTab('servers')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'servers'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navServers')}
              </button>
              <button
                onClick={() => setActiveTab('giftcodes')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'giftcodes'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navGiftcodes')}
              </button>
              <button
                onClick={() => setActiveTab('community')}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'community'
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                {t('navCommunity')}
              </button>
            </nav>

            {/* Language Selector & Admin Link */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="bg-stone-950 border border-stone-800 text-stone-200 text-xs font-mono font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500 cursor-pointer uppercase"
                >
                  <option value="de">DE</option>
                  <option value="en">EN</option>
                  <option value="tr">TR</option>
                  <option value="fr">FR</option>
                  <option value="pl">PL</option>
                  <option value="nl">NL</option>
                  <option value="ko">KO</option>
                  <option value="zh">ZH</option>
                </select>
              </div>

              <a
                href="./admin.html"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold uppercase border border-stone-700 transition-all"
                title="Admin Control Panel"
              >
                <Settings className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-stone-800 text-stone-300 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-stone-800 flex flex-col gap-2 pb-2">
              <button
                onClick={() => {
                  setActiveTab('overview');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'overview' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navOverview')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('feed');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'feed' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navFeed')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('bestiary');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'bestiary' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navBestiary')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('support');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2 ${
                  activeTab === 'support' ? 'bg-amber-500 text-stone-950' : 'text-amber-400'
                }`}
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{t('navSupport')}</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('guide');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'guide' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navGuide')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('servers');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'servers' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navServers')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('giftcodes');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'giftcodes' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navGiftcodes')}
              </button>
              <button
                onClick={() => {
                  setActiveTab('community');
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase ${
                  activeTab === 'community' ? 'bg-amber-500 text-stone-950' : 'text-stone-300'
                }`}
              >
                {t('navCommunity')}
              </button>
              <a
                href="./admin.html"
                className="text-left px-4 py-2.5 rounded-xl text-xs font-bold uppercase text-amber-400 bg-stone-900 border border-stone-800 flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                <span>Admin-Zentrale</span>
              </a>
            </div>
          )}
        </header>

        {/* MAIN CONTENT AREA */}
        <main>
          {activeTab === 'overview' && (
            <div>
              {/* HERO SECTION WITH VIDEO LOOP */}
              <section className="relative min-h-[85vh] flex items-center justify-center px-6 lg:px-16 overflow-hidden py-20">
                {/* Background Video with Dark Overlay */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-stone-950">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover opacity-60 scale-105"
                  >
                    <source src="./assets/hero.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
                  <div className="absolute inset-0 bg-stone-950/30 backdrop-blur-[1px]" />
                </div>

                {/* Video Controls (Play/Pause & Mute/Unmute) */}
                <div className="absolute bottom-6 right-6 z-30 flex items-center gap-2 bg-stone-900/80 border border-stone-800 p-2 rounded-xl backdrop-blur shadow-lg">
                  <button
                    onClick={toggleVideoPlay}
                    className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
                    title={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <span className="text-xs font-bold uppercase">Pause</span>
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>
                  <button
                    onClick={toggleVideoMute}
                    className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
                    title={isMuted ? 'Ton an' : 'Ton aus'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-stone-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                </div>

                {/* Hero Content */}
                <div className="relative z-20 max-w-5xl mx-auto text-center space-y-8">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-500/30 text-amber-400 backdrop-blur">
                    <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>{t('heroBadge')}</span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none drop-shadow-2xl">
                    {t('heroTitle')}
                  </h1>

                  <p className="max-w-2xl mx-auto text-stone-300 text-base sm:text-lg leading-relaxed font-medium">
                    {t('heroDesc')}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                    <button
                      onClick={() => setActiveTab('servers')}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-black uppercase text-xs sm:text-sm tracking-wider rounded-xl transition-all shadow-xl shadow-amber-500/25 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t('playDevVersion')}</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('support')}
                      className="inline-flex items-center gap-3 px-8 py-4 bg-stone-900/90 hover:bg-stone-800 text-amber-400 border border-amber-500/40 font-black uppercase text-xs sm:text-sm tracking-wider rounded-xl transition-all backdrop-blur hover:scale-105 cursor-pointer shadow-lg"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                      <span>{t('supportCampaign')}</span>
                    </button>
                  </div>

                  {/* Live Total Players Counter from Firestore */}
                  <div className="pt-8 flex flex-col items-center justify-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-stone-900/80 border border-stone-800/80 backdrop-blur shadow-xl">
                      <Users className="w-5 h-5 text-amber-400 animate-pulse" />
                      <div className="text-left">
                        <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono tracking-wider">
                          {displayedTotalPlayers}
                        </div>
                        <div className="text-[10px] sm:text-xs text-stone-400 uppercase font-bold tracking-wider">
                          {t('serverPlayersTotal')}
                        </div>
                      </div>
                    </div>
                    {statsError && (
                      <span className="text-[11px] text-amber-500/80 mt-2 font-mono">
                        ({statsError})
                      </span>
                    )}
                  </div>
                </div>
              </section>

              {/* GOFUNDME SUPPORT PROMINENT BANNER ON HOMEPAGE */}
              <GoFundMeWidget
                lang={lang}
                title={t('supportTitle')}
                subtitle={t('supportSubtitle')}
                ctaText={t('supportCampaign')}
                badgeText={t('supportBadge')}
                founderTitle={t('supportRewardFounderTitle')}
                founderDesc={t('supportRewardFounderDesc')}
                alphaTitle={t('supportRewardAlphaTitle')}
                alphaDesc={t('supportRewardAlphaDesc')}
                skinTitle={t('supportRewardSkinTitle')}
                skinDesc={t('supportRewardSkinDesc')}
              />

              {/* FEATURED FEED & HIGHLIGHTS PREVIEW */}
              <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>{t('feedTitle')}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                      Neueste Stammes-Chroniken
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab('feed')}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>Alle Aktivitäten ansehen</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {feedItems.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 hover:border-amber-500/40 transition-all shadow-xl group"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          {item.category}
                        </span>
                        <span className="text-xs text-stone-500 font-mono">{item.date}</span>
                      </div>
                      <h3 className="text-xl font-bold uppercase text-white mb-3 group-hover:text-amber-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-stone-300 text-sm leading-relaxed mb-6">
                        {item.content}
                      </p>
                      <button
                        onClick={() => setActiveTab('feed')}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase text-amber-400 hover:text-amber-300"
                      >
                        <span>Mehr lesen</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'feed' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-10">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>{t('feedTitle')}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                  {t('feedTitle')}
                </h1>
                <p className="text-stone-300 text-base leading-relaxed">
                  {t('feedSubtitle')}
                </p>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  onClick={() => setFeedCategory('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    feedCategory === 'all'
                      ? 'bg-amber-500 text-stone-950 shadow-lg'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {t('catAll')}
                </button>
                <button
                  onClick={() => setFeedCategory('devlog')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    feedCategory === 'devlog'
                      ? 'bg-amber-500 text-stone-950 shadow-lg'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {t('catDevlog')}
                </button>
                <button
                  onClick={() => setFeedCategory('server')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    feedCategory === 'server'
                      ? 'bg-amber-500 text-stone-950 shadow-lg'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {t('catServer')}
                </button>
                <button
                  onClick={() => setFeedCategory('event')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    feedCategory === 'event'
                      ? 'bg-amber-500 text-stone-950 shadow-lg'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {t('catEvent')}
                </button>
                <button
                  onClick={() => setFeedCategory('fix')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    feedCategory === 'fix'
                      ? 'bg-amber-500 text-stone-950 shadow-lg'
                      : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {t('catFix')}
                </button>
              </div>

              {/* Feed Items List */}
              <div className="space-y-6">
                {filteredFeed.map((item) => (
                  <div
                    key={item.id}
                    className="bg-stone-900/90 border border-stone-800 rounded-2xl p-8 hover:border-amber-500/40 transition-all shadow-xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-stone-500 font-mono">{item.date}</span>
                    </div>
                    <h2 className="text-2xl font-bold uppercase text-white mb-3">
                      {item.title}
                    </h2>
                    <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bestiary' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t('bestiaryTitle')}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                  {t('bestiaryTitle')}
                </h1>
                <p className="text-stone-300 text-base leading-relaxed">
                  {t('bestiarySubtitle')}
                </p>
              </div>

              {/* Dinosaurs Grid with 3D Viewers */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {dinosaurs.map((dino) => (
                  <div
                    key={dino.id}
                    className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
                          {t(dino.roleKey)}
                        </span>
                        <span className="text-xs font-mono text-stone-400">
                          Nahrung: {dino.diet}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-2">
                        {dino.name}
                      </h3>

                      <p className="text-stone-300 text-sm leading-relaxed mb-6">
                        {dino.desc}
                      </p>

                      {/* 3D Viewer Component */}
                      <ErrorBoundary fallbackTitle="3D-Viewer Ladefehler">
                        <div className="mb-6">
                          <Dino3DViewer dinoId={dino.id} dinoName={dino.name} lang={lang} />
                        </div>
                      </ErrorBoundary>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 text-center">
                          <div className="text-[10px] text-stone-500 uppercase font-bold">Tempo</div>
                          <div className="text-xs font-bold text-amber-400 mt-0.5">
                            {dino.stats.speed}
                          </div>
                        </div>
                        <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 text-center">
                          <div className="text-[10px] text-stone-500 uppercase font-bold">
                            Angriff
                          </div>
                          <div className="text-xs font-bold text-orange-400 mt-0.5">
                            {dino.stats.attack}
                          </div>
                        </div>
                        <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 text-center">
                          <div className="text-[10px] text-stone-500 uppercase font-bold">
                            Gesundheit
                          </div>
                          <div className="text-xs font-bold text-emerald-400 mt-0.5">
                            {dino.stats.hp}
                          </div>
                        </div>
                        <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 text-center">
                          <div className="text-[10px] text-stone-500 uppercase font-bold">
                            {t('bestiaryDefense')}
                          </div>
                          <div className="text-xs font-bold text-blue-400 mt-0.5">
                            {dino.stats.defense}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                      <div>
                        <strong className="text-stone-200">Habitat:</strong> {dino.habitat}
                      </div>
                      <div>
                        <strong className="text-stone-200">Gefahr:</strong>{' '}
                        <span className="text-red-400 font-bold">{dino.danger}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-16">
              {/* GoFundMe Widget Component */}
              <GoFundMeWidget
                lang={lang}
                title={t('supportTitle')}
                subtitle={t('supportSubtitle')}
                ctaText={t('supportCampaign')}
                badgeText={t('supportBadge')}
                founderTitle={t('supportRewardFounderTitle')}
                founderDesc={t('supportRewardFounderDesc')}
                alphaTitle={t('supportRewardAlphaTitle')}
                alphaDesc={t('supportRewardAlphaDesc')}
                skinTitle={t('supportRewardSkinTitle')}
                skinDesc={t('supportRewardSkinDesc')}
              />

              {/* Milestones Section */}
              <div className="space-y-8">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                    <Award className="w-3.5 h-3.5" />
                    <span>{t('milestonesTitle')}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-3">
                    {t('milestonesTitle')}
                  </h2>
                  <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                    {t('milestonesSubtitle')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 font-black text-lg">
                      01
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold uppercase text-white">
                          {t('milestone1Title')}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Aktiv / Priorität 1
                        </span>
                      </div>
                      <p className="text-stone-300 text-sm leading-relaxed">
                        {t('milestone1Desc')}
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 font-black text-lg">
                      02
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold uppercase text-white">
                          {t('milestone2Title')}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          In Arbeit
                        </span>
                      </div>
                      <p className="text-stone-300 text-sm leading-relaxed">
                        {t('milestone2Desc')}
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 font-black text-lg">
                      03
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold uppercase text-white">
                          {t('milestone3Title')}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-stone-800 text-stone-400 border border-stone-700">
                          Geplant
                        </span>
                      </div>
                      <p className="text-stone-300 text-sm leading-relaxed">
                        {t('milestone3Desc')}
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 font-black text-lg">
                      04
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold uppercase text-white">
                          {t('milestone4Title')}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          Langzeit
                        </span>
                      </div>
                      <p className="text-stone-300 text-sm leading-relaxed">
                        {t('milestone4Desc')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                  <Swords className="w-3.5 h-3.5" />
                  <span>{t('guideTitle')}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                  {t('guideTitle')}
                </h1>
                <p className="text-stone-300 text-base leading-relaxed">
                  {t('guideSubtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-black">
                    01
                  </div>
                  <h3 className="text-xl font-bold uppercase text-white">Stammesgründung</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    Schließe dich mit bis zu 50 Überlebenden zusammen. Errichte ein Totem als Stammeszentrum, um territoriale Ansprüche im Vulkangebiet zu sichern.
                  </p>
                </div>

                <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-black">
                    02
                  </div>
                  <h3 className="text-xl font-bold uppercase text-white">Basalt-Festungsbau</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    Nutze verstärkte Basaltmauern und Obsidian-Verteidigungsanlagen, um deine Basis gegen feindliche Stammesübergriffe und aggressive T-Rex-Horden zu schützen.
                  </p>
                </div>

                <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-xl space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-black">
                    03
                  </div>
                  <h3 className="text-xl font-bold uppercase text-white">Taktische Kriegführung</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    Setze berittene Triceratops-Einheiten als Rammböcke ein, während Flugsaurier feindliche Vorposten aus der Luft ausspähen.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'servers' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                    <Globe className="w-3.5 h-3.5" />
                    <span>{t('serversTitle')}</span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                    {t('serversTitle')}
                  </h1>
                  <p className="text-stone-300 text-base leading-relaxed">
                    {t('serversSubtitle')}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={loadStats}
                    disabled={statsLoading}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-stone-900 hover:bg-stone-800 text-amber-400 border border-stone-800 text-xs font-bold uppercase rounded-xl transition-all cursor-pointer shadow-lg disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${statsLoading ? 'animate-spin' : ''}`} />
                    <span>{t('refreshStats')}</span>
                  </button>
                  <a
                    href="./admin.html"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase rounded-xl transition-all shadow-lg shadow-amber-500/20"
                  >
                    <Settings className="w-4 h-4" />
                    <span>{t('adminPanelLink')}</span>
                  </a>
                </div>
              </div>

              {statsError && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium">
                  {statsError}
                </div>
              )}

              {/* Compact Patchnotes Section */}
              <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-4 max-w-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black uppercase text-white">
                    {t('patchnotesTitle')}
                  </h3>
                </div>
                <ul className="space-y-2.5 text-stone-300 text-sm font-medium pl-1">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                    <span>{t('patchnoteItem1')}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                    <span>{t('patchnoteItem2')}</span>
                  </li>
                </ul>
              </div>

              {/* Servers Grid - Exactly 1 Server: Dev-Server */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        Online
                      </span>
                      <span className="text-xs font-mono text-stone-500">v1.0.0</span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Dev-Server</h3>
                    <div className="text-[11px] font-mono text-stone-500">dev-main-01</div>
                  </div>

                  <div className="space-y-4">
                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                      <span className="text-xs text-stone-400 font-bold uppercase">
                        {t('registeredPlayersLabel')}
                      </span>
                      <span className="text-lg font-black text-amber-400 font-mono">
                        {displayedTotalPlayers}
                      </span>
                    </div>

                    <a
                      href={customLinks.discord}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase rounded-xl transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                    >
                      <span>{t('requestAccess')}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'giftcodes' && (
            <div className="py-16 px-6 lg:px-16 max-w-5xl mx-auto space-y-10">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('giftcodesTabTitle')}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                  {t('giftcodesTabTitle')}
                </h1>
              </div>

              {/* Volcanic Dark Survival Info Card */}
              <div className="bg-stone-900/90 border border-amber-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-2xl font-black uppercase text-white tracking-wide">
                      {t('giftcodesTabTitle')}
                    </h2>
                    <p className="text-stone-300 text-base leading-relaxed">
                      {t('giftcodesNotice')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs font-mono text-stone-400">
                    Ashvale Tribes — Closed Dev Alpha v1.0
                  </div>
                  <button
                    onClick={() => setActiveTab('community')}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-stone-950 font-black text-xs uppercase rounded-xl transition-all shadow-lg cursor-pointer"
                  >
                    {t('navCommunity')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                  <Users className="w-3.5 h-3.5" />
                  <span>{t('communityTitle')}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
                  {t('communityTitle')}
                </h1>
                <p className="text-stone-300 text-base leading-relaxed">
                  {t('communitySubtitle')}
                </p>
              </div>

              {/* Community Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Discord Card */}
                <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6 font-black text-xl">
                      DS
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white mb-2">
                      {t('discordCard')}
                    </h3>
                    <p className="text-stone-300 text-sm leading-relaxed mb-6">
                      Diskutiere mit der Community, suche nach Stammesmitgliedern und erhalte exklusive Alpha-News.
                    </p>
                    <div className="text-xs font-mono text-stone-500 bg-stone-950 p-3 rounded-xl border border-stone-800">
                      {customLinks.discord}
                    </div>
                  </div>
                  <a
                    href={customLinks.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-lg"
                  >
                    <span>Discord beitreten</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* TikTok Card */}
                <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-6 font-black text-xl">
                      TK
                    </div>
                    <h3 className="text-2xl font-black uppercase text-white mb-2">
                      {t('tiktokCard')}
                    </h3>
                    <p className="text-stone-300 text-sm leading-relaxed mb-6">
                      Folge unseren Devlogs, Cinematic Teasern und Dino-Zähmungsmomenten auf TikTok.
                    </p>
                    <div className="text-xs font-mono text-stone-500 bg-stone-950 p-3 rounded-xl border border-stone-800">
                      {customLinks.tiktok}
                    </div>
                  </div>
                  <a
                    href={customLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-black uppercase text-xs tracking-wider rounded-xl transition-all shadow-lg"
                  >
                    <span>TikTok folgen</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Link Configurator Section */}
              <div className="bg-stone-900/90 border border-stone-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <Settings className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black uppercase text-white">
                        Link-Konfigurator
                      </h2>
                      <p className="text-stone-400 text-xs">
                        Passe deine Domain- und Social-Media-Ziele lokal an.
                      </p>
                    </div>
                  </div>
                  {!editingLinks && (
                    <button
                      onClick={() => setEditingLinks(true)}
                      className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-amber-400 border border-stone-700 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer"
                    >
                      Bearbeiten
                    </button>
                  )}
                </div>

                {editingLinks ? (
                  <form
                    onSubmit={handleSaveLinks}
                    className="space-y-4 pt-4 border-t border-stone-800"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-400 mb-1">
                        Domain (dinosurvival.dpdns.org)
                      </label>
                      <input
                        type="text"
                        value={tempLinks.domain}
                        onChange={(e) => setTempLinks({ ...tempLinks, domain: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-400 mb-1">
                        Discord Invite URL
                      </label>
                      <input
                        type="text"
                        value={tempLinks.discord}
                        onChange={(e) => setTempLinks({ ...tempLinks, discord: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-400 mb-1">
                        TikTok Channel URL
                      </label>
                      <input
                        type="text"
                        value={tempLinks.tiktok}
                        onChange={(e) => setTempLinks({ ...tempLinks, tiktok: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase rounded-xl transition-all shadow-lg cursor-pointer"
                      >
                        Speichern
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTempLinks(customLinks);
                          setEditingLinks(false);
                        }}
                        className="px-6 py-3 bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                      >
                        Abbrechen
                      </button>
                      <button
                        type="button"
                        onClick={handleResetLinks}
                        className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer ml-auto"
                      >
                        Auf Standard zurücksetzen
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="pt-4 border-t border-stone-800 space-y-2 text-xs font-mono text-stone-300">
                    <div>
                      <strong className="text-stone-500 uppercase">Domain:</strong>{' '}
                      {customLinks.domain}
                    </div>
                    <div>
                      <strong className="text-stone-500 uppercase">Discord:</strong>{' '}
                      {customLinks.discord}
                    </div>
                    <div>
                      <strong className="text-stone-500 uppercase">TikTok:</strong>{' '}
                      {customLinks.tiktok}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* FOOTER */}
        <footer className="border-t border-stone-800/80 bg-stone-900/90 py-12 px-6 lg:px-16 mt-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 p-0.5 flex items-center justify-center overflow-hidden border border-amber-400/30">
                <img
                  src="./assets/logo.png"
                  alt="Logo"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <span className="font-black uppercase tracking-wider text-amber-500 text-sm">
                Ashvale Tribes
              </span>
            </div>

            <p className="text-stone-400 text-xs font-mono">{t('footerText')}</p>

            <div className="flex items-center gap-4 text-xs font-bold uppercase text-stone-400">
              <a href="./admin.html" className="hover:text-amber-400 transition-colors">
                Admin Zentrale
              </a>
              <button
                onClick={() => setActiveTab('support')}
                className="hover:text-amber-400 transition-colors"
              >
                GoFundMe Spenden
              </button>
              <button
                onClick={() => setActiveTab('servers')}
                className="hover:text-amber-400 transition-colors"
              >
                Server Status
              </button>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;
