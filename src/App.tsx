import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, Compass, BookOpen, Users, Play, Download, 
  Flame, Skull, Award, Terminal, ChevronRight, CheckCircle2, 
  MapPin, CloudRain, Zap, RefreshCw, Sparkles, AlertTriangle, 
  Menu, X, MessageSquare, Video, Globe, Copy, Check, Settings, 
  Shield, Sword, Heart, Volume2, VolumeX, Pause, PlayCircle, Search, Calendar, Filter, Globe2
} from 'lucide-react';
import { fetchServerStats, ServerStats } from './services/statsService';
import logoImg from './assets/logo.png';
import heroVideo from './assets/hero.mp4';

// --- 8 Languages i18n Dictionaries ---
const translations = {
  de: {
    brand: "Ashvale Tribes",
    tagline: "Glut & Basalt — Urzeit-Siedlung",
    nav: {
      news: "Aktuelles & Feed",
      compendium: "Dino Compendium",
      servers: "Server & Patches",
      community: "Community & Links"
    },
    hero: {
      badge: "Alpha v0.8.4 Live auf dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Zähme urzeitliche Giganten, errichte uneinnehmbare Festungen aus Vulkangestein und führe deinen Stamm zum Sieg in einer kompromisslosen Multiplayer-Welt.",
      playBtn: "Jetzt spielen",
      discordBtn: "Discord beitreten",
      statsPlayers: "Aktive Stammesführer"
    },
    feed: {
      title: "Was aktuell passiert",
      subtitle: "Der offizielle Live-Entwicklungs- und Server-Feed für alle Überlebenden.",
      searchPlaceholder: "Feed durchsuchen...",
      allCategories: "Alle Kategorien",
      categories: {
        devlog: "Devlog / Update",
        server: "Server & Welt",
        event: "Event / Community",
        fix: "Fix"
      }
    },
    compendium: {
      title: "Dino Compendium",
      subtitle: "Wähle eine Spezies aus, um Statistiken, Rollen und Zähmungs-Tipps einzusehen.",
      diet: "Ernährung",
      hp: "Gesundheit",
      stamina: "Ausdauer",
      danger: "Gefahr",
      taming: "Zähmungs-Anleitung & Tipps"
    },
    servers: {
      title: "Server Status & Patch Notes",
      subtitle: "Echtzeit-Spielerzahlen direkt aus unserer Firestore-Datenbank.",
      activeServers: "Aktive Spielserver",
      registeredPlayers: "Registrierte Spieler",
      refresh: "Aktualisieren",
      giftTitle: "Alpha Gift-Code einlösen",
      giftDesc: "Kopiere den Code und löse ihn im Ingame-Shop ein für 500 Obsidian-Münzen.",
      copy: "Kopieren",
      copied: "Kopiert!",
      patchTitle: "Patch Notes (ab v0.8.4)"
    },
    community: {
      title: "Community Hub & Link-Konfigurator",
      subtitle: "Verbinde dich mit Tausenden Überlebenden. Passe die offiziellen Links bei Bedarf direkt an.",
      discordCard: "Offizieller Discord",
      discordDesc: "Tausche Zähmungs-Tipps aus und finde neue Stammesmitglieder.",
      tiktokCard: "TikTok Clips",
      tiktokDesc: "Epische T-Rex Kämpfe und Base-Build Highlights im Kurzformat.",
      domainCard: "Domain Hub",
      domainDesc: "Offizielle Startadresse: dinosurvival.dpdns.org",
      configTitle: "Link-Konfigurator (localStorage)",
      configDesc: "Passe die Community-Links für deinen Browser an.",
      edit: "Bearbeiten",
      cancel: "Abbrechen",
      save: "Speichern"
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      admin: "Admin Panel"
    }
  },
  en: {
    brand: "Ashvale Tribes",
    tagline: "Embers & Basalt — Primeval Settlement",
    nav: {
      news: "News & Feed",
      compendium: "Dino Compendium",
      servers: "Servers & Patches",
      community: "Community & Links"
    },
    hero: {
      badge: "Alpha v0.8.4 Live at dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Tame prehistoric giants, build impregnable volcanic stone fortresses, and lead your tribe to victory in an uncompromising multiplayer world.",
      playBtn: "Play Now",
      discordBtn: "Join Discord",
      statsPlayers: "Active Tribal Leaders"
    },
    feed: {
      title: "What's Happening Now",
      subtitle: "The official live development and server feed for all survivors.",
      searchPlaceholder: "Search feed...",
      allCategories: "All Categories",
      categories: {
        devlog: "Devlog / Update",
        server: "Server & World",
        event: "Event / Community",
        fix: "Fix"
      }
    },
    compendium: {
      title: "Dino Compendium",
      subtitle: "Select a species to view stats, combat roles, and taming guides.",
      diet: "Diet",
      hp: "Health",
      stamina: "Stamina",
      danger: "Danger",
      taming: "Taming Guide & Tips"
    },
    servers: {
      title: "Server Status & Patch Notes",
      subtitle: "Real-time player stats directly from our Firestore database.",
      activeServers: "Active Game Servers",
      registeredPlayers: "Registered Players",
      refresh: "Refresh",
      giftTitle: "Redeem Alpha Gift Code",
      giftDesc: "Copy the code and redeem it in the in-game shop for 500 Obsidian Coins.",
      copy: "Copy",
      copied: "Copied!",
      patchTitle: "Patch Notes (from v0.8.4)"
    },
    community: {
      title: "Community Hub & Link Configurator",
      subtitle: "Connect with thousands of survivors. Customize official links if needed.",
      discordCard: "Official Discord",
      discordDesc: "Exchange taming tips and find new tribe members.",
      tiktokCard: "TikTok Clips",
      tiktokDesc: "Epic T-Rex battles and base-building highlights in short format.",
      domainCard: "Domain Hub",
      domainDesc: "Official address: dinosurvival.dpdns.org",
      configTitle: "Link Configurator (localStorage)",
      configDesc: "Customize community links for your browser.",
      edit: "Edit",
      cancel: "Cancel",
      save: "Save"
    },
    footer: {
      rights: "All rights reserved.",
      admin: "Admin Panel"
    }
  },
  tr: {
    brand: "Ashvale Tribes",
    tagline: "Köz & Bazalt — İlkel Yerleşim",
    nav: {
      news: "Haberler & Akış",
      compendium: "Dino Ansiklopedisi",
      servers: "Sunucular & Yama Notları",
      community: "Topluluk & Bağlantılar"
    },
    hero: {
      badge: "Alpha v0.8.4 Yayında: dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Tarih öncesi devleri ehlileştirin, volkanik kayalardan geçilmez kaleler inşa edin ve kabilenizi zafere taşıyın.",
      playBtn: "Şimdi Oyna",
      discordBtn: "Discord'a Katıl",
      statsPlayers: "Aktif Kabile Lideri"
    },
    feed: {
      title: "Şu Anda Neler Oluyor?",
      subtitle: "Tüm hayatta kalanlar için resmi canlı geliştirme ve sunucu akışı.",
      searchPlaceholder: "Akışta ara...",
      allCategories: "Tüm Kategoriler",
      categories: {
        devlog: "Devlog / Güncelleme",
        server: "Sunucu & Dünya",
        event: "Etkinlik / Topluluk",
        fix: "Düzeltme"
      }
    },
    compendium: {
      title: "Dino Ansiklopedisi",
      subtitle: "İstatistikleri, rolleri ve evcilleştirme rehberlerini incelemek için bir tür seçin.",
      diet: "Diyet",
      hp: "Sağlık",
      stamina: "Dayanıklılık",
      danger: "Tehlike",
      taming: "Evcilleştirme Rehberi & İpuçları"
    },
    servers: {
      title: "Sunucu Durumu & Yama Notları",
      subtitle: "Firestore veritabanımızdan doğrudan gerçek zamanlı oyuncu istatistikleri.",
      activeServers: "Aktif Oyun Sunucuları",
      registeredPlayers: "Kayıtlı Oyuncu",
      refresh: "Yenile",
      giftTitle: "Alfa Hediye Kodunu Kullan",
      giftDesc: "Kodu kopyalayın ve oyun içi mağazada 500 Obsidyen Sikkesi için kullanın.",
      copy: "Kopyala",
      copied: "Kopyalandı!",
      patchTitle: "Yama Notları (v0.8.4'ten itibaren)"
    },
    community: {
      title: "Topluluk Merkezi & Bağlantı Yapılandırıcı",
      subtitle: "Binlerce hayatta kalanla bağlantı kurun. Resmi bağlantıları özelleştirin.",
      discordCard: "Resmi Discord",
      discordDesc: "Evcilleştirme ipuçlarını paylaşın ve yeni kabile üyeleri bulun.",
      tiktokCard: "TikTok Klipleri",
      tiktokDesc: "Destansı T-Rex savaşları ve kısa formatta üs inşa vurguları.",
      domainCard: "Alan Adı Merkezi",
      domainDesc: "Resmi adres: dinosurvival.dpdns.org",
      configTitle: "Bağlantı Yapılandırıcı (localStorage)",
      configDesc: "Tarayıcınız için topluluk bağlantılarını özelleştirin.",
      edit: "Düzenle",
      cancel: "İptal",
      save: "Kaydet"
    },
    footer: {
      rights: "Tüm hakları saklıdır.",
      admin: "Yönetici Paneli"
    }
  },
  fr: {
    brand: "Ashvale Tribes",
    tagline: "Braises & Basalte — Colonie Primitive",
    nav: {
      news: "Actualités & Flux",
      compendium: "Compendium Dino",
      servers: "Serveurs & Correctifs",
      community: "Communauté & Liens"
    },
    hero: {
      badge: "Alpha v0.8.4 En direct sur dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Domptez des géants préhistoriques, bâtissez des forteresses imprenables en roche volcanique et menez votre tribu à la victoire.",
      playBtn: "Jouer Maintenant",
      discordBtn: "Rejoindre Discord",
      statsPlayers: "Chefs de Tribu Actifs"
    },
    feed: {
      title: "Ce qui se passe actuellement",
      subtitle: "Le flux officiel de développement en direct et des serveurs pour tous les survivants.",
      searchPlaceholder: "Rechercher dans le flux...",
      allCategories: "Toutes les catégories",
      categories: {
        devlog: "Devlog / Mise à jour",
        server: "Serveur & Monde",
        event: "Événement / Communauté",
        fix: "Correctif"
      }
    },
    compendium: {
      title: "Compendium Dino",
      subtitle: "Sélectionnez une espèce pour afficher les statistiques, les rôles et les guides de dressage.",
      diet: "Régime",
      hp: "Santé",
      stamina: "Endurance",
      danger: "Danger",
      taming: "Guide de Dressage & Astuces"
    },
    servers: {
      title: "État des Serveurs & Notes de Patch",
      subtitle: "Statistiques de joueurs en temps réel directement depuis notre base de données Firestore.",
      activeServers: "Serveurs de Jeu Actifs",
      registeredPlayers: "Joueurs Inscrits",
      refresh: "Actualiser",
      giftTitle: "Utiliser le Code Cadeau Alpha",
      giftDesc: "Copiez le code et échangez-le dans la boutique en jeu contre 500 Pièces d'Obsidienne.",
      copy: "Copier",
      copied: "Copié !",
      patchTitle: "Notes de Patch (à partir de v0.8.4)"
    },
    community: {
      title: "Hub Communautaire & Configurateur de Liens",
      subtitle: "Connectez-vous avec des milliers de survivants. Personnalisez les liens officiels.",
      discordCard: "Discord Officiel",
      discordDesc: "Échangez des astuces de dressage et trouvez de nouveaux membres.",
      tiktokCard: "Clips TikTok",
      tiktokDesc: "Combats de T-Rex épiques et points forts de construction de base.",
      domainCard: "Hub de Domaine",
      domainDesc: "Adresse officielle : dinosurvival.dpdns.org",
      configTitle: "Configurateur de Liens (localStorage)",
      configDesc: "Personnalisez les liens communautaires pour votre navigateur.",
      edit: "Modifier",
      cancel: "Annuler",
      save: "Enregistrer"
    },
    footer: {
      rights: "Tous droits réservés.",
      admin: "Panneau Admin"
    }
  },
  pl: {
    brand: "Ashvale Tribes",
    tagline: "Żar i Bazalt — Osada Pierwotna",
    nav: {
      news: "Aktualności",
      compendium: "Kompendium Dino",
      servers: "Serwery i Łatki",
      community: "Społeczność"
    },
    hero: {
      badge: "Alpha v0.8.4 Na żywo na dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Oswajaj prehistoryczne giganty, buduj niezdobyte twierdze z wulkanicznej skały i poprowadź swoje plemię do zwycięstwa.",
      playBtn: "Graj Teraz",
      discordBtn: "Dołącz do Discorda",
      statsPlayers: "Aktywnych Przywódców Plemion"
    },
    feed: {
      title: "Co się teraz dzieje",
      subtitle: "Oficjalny strumień aktualizacji i statusu serwerów na żywo.",
      searchPlaceholder: "Szukaj w aktualnościach...",
      allCategories: "Wszystkie kategorie",
      categories: {
        devlog: "Devlog / Aktualizacja",
        server: "Serwer i Świat",
        event: "Wydarzenie / Społeczność",
        fix: "Poprawka"
      }
    },
    compendium: {
      title: "Kompendium Dino",
      subtitle: "Wybierz gatunek, aby zobaczyć statystyki, role bojowe i poradniki oswajania.",
      diet: "Dieta",
      hp: "Zdrowie",
      stamina: "Wytrzymałość",
      danger: "Niebezpieczeństwo",
      taming: "Poradnik Oswajania i Wskazówki"
    },
    servers: {
      title: "Status Serwerów i Patch Notes",
      subtitle: "Statystyki graczy w czasie rzeczywistym bezpośrednio z bazy Firestore.",
      activeServers: "Aktywne Serwery Gry",
      registeredPlayers: "Zarejestrowanych Graczy",
      refresh: "Odśwież",
      giftTitle: "Odbierz Kod Prezentu Alpha",
      giftDesc: "Skopiuj kod i wymień go w sklepie w grze na 500 Monet Obsydianu.",
      copy: "Kopiuj",
      copied: "Skopiowano!",
      patchTitle: "Patch Notes (od v0.8.4)"
    },
    community: {
      title: "Centrum Społeczności i Konfigurator",
      subtitle: "Połącz się z tysiącami ocalałych. Dostosuj oficjalne linki.",
      discordCard: "Oficjalny Discord",
      discordDesc: "Wymieniaj się wskazówkami i znajdź członków plemienia.",
      tiktokCard: "Klip TikTok",
      tiktokDesc: "Epickie walki T-Rexa i budowanie baz w pigułce.",
      domainCard: "Centrum Domeny",
      domainDesc: "Oficjalny adres: dinosurvival.dpdns.org",
      configTitle: "Konfigurator Linków (localStorage)",
      configDesc: "Dostosuj linki społecznościowe dla swojej przeglądarki.",
      edit: "Edytuj",
      cancel: "Anuluj",
      save: "Zapisz"
    },
    footer: {
      rights: "Wszelkie prawa zastrzeżone.",
      admin: "Panel Admina"
    }
  },
  nl: {
    brand: "Ashvale Tribes",
    tagline: "Gloed & Basalt — Oer-nederzetting",
    nav: {
      news: "Laatste Nieuws & Feed",
      compendium: "Dino Compendium",
      servers: "Servers & Patches",
      community: "Community & Links"
    },
    hero: {
      badge: "Alpha v0.8.4 Live op dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "Tem prehistorische giganten, bouw onoverwinnelijke vulkanische forten en leid je stam naar de overwinning.",
      playBtn: "Nu Spelen",
      discordBtn: "Word Lid van Discord",
      statsPlayers: "Actieve Stamleiders"
    },
    feed: {
      title: "Wat er nu gebeurt",
      subtitle: "De officiële live ontwikkelings- en serverfeed voor alle overlevenden.",
      searchPlaceholder: "Zoek in feed...",
      allCategories: "Alle Categorieën",
      categories: {
        devlog: "Devlog / Update",
        server: "Server & Wereld",
        event: "Event / Community",
        fix: "Fix"
      }
    },
    compendium: {
      title: "Dino Compendium",
      subtitle: "Selecteer een soort om statistieken, rollen en temgidsen te bekijken.",
      diet: "Dieet",
      hp: "Gezondheid",
      stamina: "Uithoudingsvermogen",
      danger: "Gevaar",
      taming: "Temgids & Tips"
    },
    servers: {
      title: "Serverstatus & Patch Notes",
      subtitle: "Realtime spelersstatistieken rechtstreeks uit onze Firestore-database.",
      activeServers: "Actieve Game Servers",
      registeredPlayers: "Geregistreerde Spelers",
      refresh: "Vernieuwen",
      giftTitle: "Alpha Cadeaucode Inwisselen",
      giftDesc: "Kopieer de code en wissel deze in de in-game shop in voor 500 Obsidiaan Munten.",
      copy: "Kopiëren",
      copied: "Gekopieerd!",
      patchTitle: "Patch Notes (vanaf v0.8.4)"
    },
    community: {
      title: "Community Hub & Link Configurator",
      subtitle: "Verbind met duizenden overlevenden. Pas officiële links aan indien nodig.",
      discordCard: "Officiële Discord",
      discordDesc: "Wissel temtips uit en vind nieuwe stamleden.",
      tiktokCard: "TikTok Clips",
      tiktokDesc: "Epische T-Rex gevechten en base-building hoogtepunten.",
      domainCard: "Domein Hub",
      domainDesc: "Officiële adres: dinosurvival.dpdns.org",
      configTitle: "Link Configurator (localStorage)",
      configDesc: "Pas community-links aan voor je browser.",
      edit: "Bewerken",
      cancel: "Annuleren",
      save: "Opslaan"
    },
    footer: {
      rights: "Alle rechten voorbehouden.",
      admin: "Admin Paneel"
    }
  },
  ko: {
    brand: "Ashvale Tribes",
    tagline: "불씨와 현무암 — 태고의 정착지",
    nav: {
      news: "소식 및 피드",
      compendium: "공룡 도감",
      servers: "서버 및 패치",
      community: "커뮤니티"
    },
    hero: {
      badge: "Alpha v0.8.4 라이브 (dinosurvival.dpdns.org)",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "선사 시대 거대 생물을 길들이고, 화산석으로 난공불락의 요새를 건설하여 부족을 승리로 이끄세요.",
      playBtn: "지금 플레이",
      discordBtn: "디스코드 참여",
      statsPlayers: "활성 부족장 수"
    },
    feed: {
      title: "실시간 업데이트 및 소식",
      subtitle: "생존자들을 위한 공식 실시간 개발 및 서버 피드입니다.",
      searchPlaceholder: "피드 검색...",
      allCategories: "모든 카테고리",
      categories: {
        devlog: "개발일지 / 업데이트",
        server: "서버 및 월드",
        event: "이벤트 / 커뮤니티",
        fix: "수정사항"
      }
    },
    compendium: {
      title: "공룡 도감",
      subtitle: "공룡을 선택하여 스탯, 전투 역할 및 길들이기 가이드를 확인하세요.",
      diet: "식성",
      hp: "체력",
      stamina: "스태미너",
      danger: "위험도",
      taming: "길들이기 가이드 및 팁"
    },
    servers: {
      title: "서버 상태 및 패치노트",
      subtitle: "Firestore 데이터베이스에서 제공하는 실시간 플레이어 통계.",
      activeServers: "활성 게임 서버",
      registeredPlayers: "등록된 플레이어",
      refresh: "새로고침",
      giftTitle: "알파 선물 코드 교환",
      giftDesc: "코드를 복사하여 게임 내 상점에서 흑요석 코인 500개로 교환하세요.",
      copy: "복사",
      copied: "복사됨!",
      patchTitle: "패치 노트 (v0.8.4 이상)"
    },
    community: {
      title: "커뮤니티 허브 및 링크 설정",
      subtitle: "수많은 생존자들과 소통하세요. 공식 링크를 맞춤 설정할 수 있습니다.",
      discordCard: "공식 디스코드",
      discordDesc: "길들이기 팁을 공유하고 부족원을 모집하세요.",
      tiktokCard: "틱톡 클립",
      tiktokDesc: "웅장한 티라노사우루스 전투 및 기지 건설 하이라이트.",
      domainCard: "도메인 허브",
      domainDesc: "공식 주소: dinosurvival.dpdns.org",
      configTitle: "링크 설정기 (localStorage)",
      configDesc: "브라우저용 커뮤니티 링크를 맞춤 설정하세요.",
      edit: "편집",
      cancel: "취소",
      save: "저장"
    },
    footer: {
      rights: "판권 소유.",
      admin: "관리자 패널"
    }
  },
  zh: {
    brand: "Ashvale Tribes",
    tagline: "熔岩与玄武岩 — 原始聚落",
    nav: {
      news: "动态与资讯",
      compendium: "恐龙图鉴",
      servers: "服务器与更新",
      community: "社区与链接"
    },
    hero: {
      badge: "Alpha v0.8.4 现已上线 dinosurvival.dpdns.org",
      title: "ASHVALE TRIBES: PRIMEVAL SURVIVAL",
      subtitle: "驯服史前巨兽，用火山岩建造坚不可摧的堡垒，在残酷的多人世界中带领你的部落走向胜利。",
      playBtn: "立即游戏",
      discordBtn: "加入 Discord",
      statsPlayers: "活跃部落首领"
    },
    feed: {
      title: "实时动态",
      subtitle: "为所有幸存者准备的官方实时开发与服务器动态播报。",
      searchPlaceholder: "搜索动态...",
      allCategories: "全部分类",
      categories: {
        devlog: "开发日志 / 更新",
        server: "服务器与世界",
        event: "活动 / 社区",
        fix: "修复日志"
      }
    },
    compendium: {
      title: "恐龙图鉴",
      subtitle: "选择一个物种以查看其属性、战斗定位与驯服指南。",
      diet: "食性",
      hp: "生命值",
      stamina: "耐力",
      danger: "危险度",
      taming: "驯服指南与技巧"
    },
    servers: {
      title: "服务器状态与更新日志",
      subtitle: "直接来自 Firestore 数据库的实时玩家统计数据。",
      activeServers: "活跃游戏服务器",
      registeredPlayers: "已注册玩家",
      refresh: "刷新",
      giftTitle: "兑换 Alpha 礼包码",
      giftDesc: "复制代码并在游戏内商店兑换 500 黑曜石硬币。",
      copy: "复制",
      copied: "已复制！",
      patchTitle: "更新日志 (v0.8.4 及以上)"
    },
    community: {
      title: "社区中心与链接配置",
      subtitle: "与成千上万的幸存者建立联系。按需自定义官方链接。",
      discordCard: "官方 Discord",
      discordDesc: "交流驯服技巧并寻找新的部落成员。",
      tiktokCard: "TikTok 剪辑",
      tiktokDesc: "史诗级的霸王龙战斗与基地建造高光时刻。",
      domainCard: "域名中心",
      domainDesc: "官方地址：dinosurvival.dpdns.org",
      configTitle: "链接配置器 (localStorage)",
      configDesc: "为您的浏览器自定义社区链接。",
      edit: "编辑",
      cancel: "取消",
      save: "保存"
    },
    footer: {
      rights: "版权所有。",
      admin: "管理面板"
    }
  }
};

// --- Activity Feed Data Structure (with realistic game examples) ---
interface FeedItem {
  id: string;
  category: 'devlog' | 'server' | 'event' | 'fix';
  date: string;
  title: { de: string; en: string; tr: string; fr: string; pl: string; nl: string; ko: string; zh: string };
  description: { de: string; en: string; tr: string; fr: string; pl: string; nl: string; ko: string; zh: string };
}

const initialFeedItems: FeedItem[] = [
  {
    id: 'feed-1',
    category: 'devlog',
    date: '2026-12-01',
    title: {
      de: 'Vorbereitung für Version v0.8.4 & Vulkan-Biom',
      en: 'Preparation for Version v0.8.4 & Volcano Biome',
      tr: 'Sürüm v0.8.4 ve Volkan Biyomu Hazırlığı',
      fr: 'Préparation de la version v0.8.4 & Biome Volcanique',
      pl: 'Przygotowanie do wersji v0.8.4 i biomu wulkanicznego',
      nl: 'Voorbereiding op Versie v0.8.4 & Vulkaan Bioom',
      ko: '버전 v0.8.4 및 화산 바이옴 준비',
      zh: 'v0.8.4 版本与火山生物群落准备工作'
    },
    description: {
      de: 'Wir bereiten die Veröffentlichung von v0.8.4 vor. Enthalten sind extreme Hitzezonen, Obsidian-Vorkommen und der amphibische Spinosaurus.',
      en: 'We are preparing the release of v0.8.4 featuring extreme heat zones, obsidian deposits, and the amphibious Spinosaurus.',
      tr: 'Aşırı sıcak bölgeleri, obsidyen yatakları ve amfibi Spinosaurus\'u içeren v0.8.4 sürümüne hazırlanıyoruz.',
      fr: 'Nous préparons la version v0.8.4 avec des zones de chaleur extrême, des gisements d\'obsidienne et le Spinosaure.',
      pl: 'Przygotowujemy wydanie v0.8.4 zawierające strefy upałów, złoża obsydianu i wodnego Spinozaura.',
      nl: 'We bereiden release v0.8.4 voor met extreme hittestzones, obsidiaanafzettingen en de Spinosaurus.',
      ko: '극심한 폭염 지대, 흑요석 광맥, 수중 스피노사우루스가 포함된 v0.8.4 출시를 준비하고 있습니다.',
      zh: '我们正在准备 v0.8.4 版本的发布，包含极端炎热区、黑曜石矿脉以及两栖棘龙。'
    }
  },
  {
    id: 'feed-2',
    category: 'server',
    date: '2026-11-28',
    title: {
      de: 'Siedlungsausbau mit Signalfeuer & Krankenzelt',
      en: 'Settlement Expansion with Signal Fires & Medical Tents',
      tr: 'Sinyal Ateşleri ve Tıbbi Çadırlarla Yerleşim Genişlemesi',
      fr: 'Extension de Colonie avec Feux de Signalisation & Tentes Médicales',
      pl: 'Rozbudowa Osady o Ogniska Sygnałowe i Namioty Medyczne',
      nl: 'Nederzettingsuitbreiding met Signaalvuren & Medische Tenten',
      ko: '신호 화재 및 의무실 텐트를 통한 정착지 확장',
      zh: '通过信号火堆与医疗帐篷进行聚落扩建'
    },
    description: {
      de: 'Neue Bauoptionen für Stämme: Signalfeuer warnen vor Raubzügen, während das Krankenzelt Infektionskrankheiten im Dschungel lindert.',
      en: 'New building options for tribes: Signal fires warn against raids, while the medical tent alleviates jungle infections.',
      tr: 'Kabileler için yeni bina seçenekleri: Sinyal ateşleri baskınlara karşı uyarır, tıbbi çadır ise enfeksiyonları hafifletir.',
      fr: 'Nouvelles options de construction : les feux de signalisation alertent contre les raids.',
      pl: 'Nowe opcje budowlane dla plemion: ogniska ostrzegają przed rajdami, a namiot medyczny leczy infekcje.',
      nl: 'Nieuwe bouwmopties voor stammen: signaalvuren waarschuwen voor raids.',
      ko: '부족을 위한 새로운 건축 옵션: 신호 화재는 습격을 경고하고 의무실은 정글 감염을 완화합니다.',
      zh: '部族的新建筑选项：信号火堆可警示突袭，医疗帐篷可缓解热带雨林感染。'
    }
  },
  {
    id: 'feed-3',
    category: 'event',
    date: '2026-11-25',
    title: {
      de: 'Ausdauer-Balancing für die Weltkartenjagd',
      en: 'Stamina Balancing for World Map Hunts',
      tr: 'Dünya Haritası Avları İçin Dayanıklılık Dengelemesi',
      fr: 'Équilibrage de l\'Endurance pour les Chasses sur la Carte du Monde',
      pl: 'Zbalansowanie Wytrzymałości podczas Polowań na Mapie Świata',
      nl: 'Uithoudingsvermogen Balancering voor Wereldkaart Jacht',
      ko: '월드맵 사냥을 위한 스태미너 밸런싱',
      zh: '世界地图狩猎的耐力平衡调整'
    },
    description: {
      de: 'Basierend auf eurem Feedback wurde der Ausdauerverbrauch beim Sprinten durch dichten Farn und Sumpfgebiete um 15% optimiert.',
      en: 'Based on your feedback, sprinting stamina consumption through dense ferns and swamps has been optimized by 15%.',
      tr: 'Geri bildirimleriniz doğrultusunda sık eğrelti otları ve bataklıklardaki depar dayanıklılığı %15 optimize edildi.',
      fr: 'Grâce à vos retours, la consommation d\'endurance dans les fougères denses a été optimisée de 15%.',
      pl: 'Na podstawie Waszych opinii zużycie wytrzymałości podczas sprintu zostało zoptymalizowane o 15%.',
      nl: 'Op basis van jullie feedback is het uithoudingsvermogen geoptimaliseerd.',
      ko: '여러분의 피드백을 바탕으로 덤불과 늪지대 질주 시 스태미너 소모가 15% 최적화되었습니다.',
      zh: '根据您的反馈，穿过茂密蕨类植物和沼泽时的冲刺耐力消耗已优化 15%。'
    }
  },
  {
    id: 'feed-4',
    category: 'fix',
    date: '2026-11-20',
    title: {
      de: 'Hotfix: Kollisionsfehler bei Baumkronen-Brücken',
      en: 'Hotfix: Tree Canopy Bridge Collision Bug',
      tr: 'Düzeltme: Ağaç Tepesi Köprüsü Çarpışma Hatası',
      fr: 'Correctif : Bug de collision des ponts de canopée',
      pl: 'Poprawka: Błąd kolizji mostów w koronach drzew',
      nl: 'Hotfix: Botsingsfout bij boomkroonbruggen',
      ko: '핫픽스: 나무 캐노피 다리 충돌 버그 수정',
      zh: '热修复：树冠桥梁碰撞错误'
    },
    description: {
      de: 'Behoben: Spieler konnten bei schnellem Reiten durch Seilbrücken fallen. Stabilität der Holzbauten wurde erhöht.',
      en: 'Fixed: Players could fall through rope bridges when riding fast. Timber structure stability increased.',
      tr: 'Düzeltildi: Hızlı sürüş sırasında oyuncuların ip köprülerden düşmesi engellendi.',
      fr: 'Corrigé : Les joueurs pouvaient tomber des ponts de singe lors de chevauchées rapides.',
      pl: 'Naprawiono: Gracze mogli spadać przez mosty linowe podczas szybkiego jazdy.',
      nl: 'Opgelost: Spelers konden door touwbruggen vallen.',
      ko: '수정됨: 빠르게 이동할 때 로프 다리를 통과해 떨어지던 현상 수정.',
      zh: '修复：快速骑行时玩家可能从绳桥上掉落的问题，木结构稳定性已提升。'
    }
  }
];

export default function App() {
  // Language state (localStorage with fallback to browser lang or DE)
  const [lang, setLang] = useState<'de' | 'en' | 'tr' | 'fr' | 'pl' | 'nl' | 'ko' | 'zh'>(() => {
    const saved = localStorage.getItem('ashvale_lang');
    if (saved && saved in translations) return saved as any;
    const browserLang = navigator.language.slice(0, 2);
    if (browserLang in translations) return browserLang as any;
    return 'de';
  });

  useEffect(() => {
    localStorage.setItem('ashvale_lang', lang);
  }, [lang]);

  const t = translations[lang] || translations.de;

  // Active tab state
  const [activeTab, setActiveTab] = useState<'home' | 'compendium' | 'servers' | 'community'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Server stats state
  const [servers, setServers] = useState<ServerStats[]>([]);
  const [totalPlayers, setTotalPlayers] = useState<number>(0);
  const [statsLoading, setStatsLoading] = useState<boolean>(true);
  const [statsError, setStatsError] = useState<string>('');

  // Activity feed state
  const [feedSearch, setFeedSearch] = useState('');
  const [feedCategory, setFeedCategory] = useState<string>('all');

  // Dino Compendium state
  const [selectedDinoId, setSelectedDinoId] = useState<string>('t-rex');

  // Gift code state
  const [copiedCode, setCopiedCode] = useState(false);

  // Video sound state
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Community Hub Links Configurator state (localStorage)
  const [discordLink, setDiscordLink] = useState(localStorage.getItem('ashvale_discord') || 'https://discord.gg/ashvaletribes');
  const [tiktokLink, setTiktokLink] = useState(localStorage.getItem('ashvale_tiktok') || 'https://tiktok.com/@ashvaletribes');
  const [domainLink, setDomainLink] = useState(localStorage.getItem('ashvale_domain') || 'https://dinosurvival.dpdns.org');
  const [isEditingLinks, setIsEditingLinks] = useState(false);

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('ashvale_discord', discordLink);
    localStorage.setItem('ashvale_tiktok', tiktokLink);
    localStorage.setItem('ashvale_domain', domainLink);
    setIsEditingLinks(false);
  };

  const loadStats = async () => {
    setStatsLoading(true);
    setStatsError('');
    try {
      const data = await fetchServerStats();
      setServers(data.servers);
      setTotalPlayers(data.totalPlayers);
    } catch (err: any) {
      setStatsError(lang === 'de' ? 'Live-Server-Daten konnten nicht geladen werden.' : 'Failed to load live server data.');
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const toggleVideoMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const dinosaurs = [
    {
      id: 't-rex',
      name: 'Tyrannosaurus Rex',
      role: { de: 'Apex-Prädator & Herrscher', en: 'Apex Predator & Territory Ruler', tr: 'Zirve Avcı', fr: 'Prédateur Apex', pl: 'Drapieżnik szczytowy', nl: 'Apex Roofdier', ko: '최상위 포식자', zh: '顶级掠食者' },
      diet: 'Carnivore',
      danger: 'Extreme (10/10)',
      hp: '3,200 HP',
      stamina: '450 Stamina',
      taming: {
        de: 'Erfordert Betäubungspfeile und rohes Spitzenfleisch. Verwundbar während der Verdauungsphase.',
        en: 'Requires high-tier tranquilizer arrows & prime raw meat. Vulnerable during digestion cycles.',
        tr: 'Yüksek seviye bayıltıcı oklar ve en iyi çiğ et gerektirir.',
        fr: 'Requiert des flèches soporifiques de haut niveau et de la viande crue supérieure.',
        pl: 'Wymaga wysokiej klasy strzał usypiających i surowego mięsa.',
        nl: 'Vereist hoogwaardige verdovingspijlen en prime rauw vlees.',
        ko: '고급 마취 화살과 최상급 생고기가 필요합니다.',
        zh: '需要高等级麻醉箭和优质生肉。消化期间较为脆弱。'
      },
      description: {
        de: 'Der unbestrittene König der Ashvale-Wälder. Mit seinem verheerenden Biss durchbricht er mühelos Holz- und Steinbarrikaden.',
        en: 'The undisputed king of the Ashvale forests. With its devastating bite, it effortlessly smashes wood and stone barricades.',
        tr: 'Ashvale ormanlarının tartışmasız kralı. Yıkıcı ısırığıyla odun ve taş bariyerleri kolayca parçalar.',
        fr: 'Le roi incontesté des forêts d\'Ashvale. Brise les barricades en bois et en pierre sans effort.',
        pl: 'Niekwestionowany król lasów Ashvale. Z łatwością miażdży drewniane i kamienne barykady.',
        nl: 'De onbetwiste koning van de Ashvale-bossen. Vernietigt houten en stenen barricades moeiteloos.',
        ko: '애쉬베일 숲의 틀림없는 제왕. 파괴적인 물기로 나무와 돌 바리케이드르 쉽게 부수니다.',
        zh: '阿什维尔森林无可争议之王。其毁灭性的撕咬能轻松摧毁木质与石质路障。'
      }
    },
    {
      id: 'raptor',
      name: 'Velociraptor Pack',
      role: { de: 'Scout & Flankeneinheit', en: 'Scout, Pouncer & Flank Unit', tr: 'Keşif ve Kanat Birimi', fr: 'Éclaireur & Unité de Flanc', pl: 'Zwiadowca i Jednostka Flankująca', nl: 'Verkenner & Flank Eenheid', ko: '정찰 및 측면 공격 유닛', zh: '侦察与侧翼单位' },
      diet: 'Carnivore',
      danger: 'Hoch (8/10)',
      hp: '950 HP',
      stamina: '600 Stamina',
      taming: {
        de: 'Mit rotem Fleisch und Bola-Fallen im Unterholz zu bändigen. Agieren in Rudeln von 3-5 Tieren.',
        en: 'With raw meat and bola traps in the undergrowth. They hunt in packs of 3-5.',
        tr: 'Çalılar arasında çiğ et ve bola tuzaklarıyla evcilleştirilir.',
        fr: 'Avec de la viande crue et des pièges bolas dans les sous-bois.',
        pl: 'Za pomocą surowego mięsa i pułapek z bolą w podszycie.',
        nl: 'Met rauw vlees en bola-vallen in het bosjes.',
        ko: '생고기와 볼라 덫으로 길들입니다. 3~5마리 무리로 사냥합니다.',
        zh: '在灌木丛中使用生肉和流星锤陷阱驯服。通常3-5只成群行动。'
      },
      description: {
        de: 'Extrem schnell und tödlich im Sprung. Perfekt, um feindliche Scouts auszuschalten oder Beute im Nebel aufzuspüren.',
        en: 'Extremely fast and deadly in pounce. Perfect for eliminating enemy scouts or hunting in the fog.',
        tr: 'Atlayışında aşırı hızlı ve ölümcül. Düşman keşiflerini avlamak için mükemmel.',
        fr: 'Extrêmement rapide et mortel en bond. Idéal pour éliminer les éclaireurs ennemis.',
        pl: 'Ekstremalnie szybki i śmiertelny w skoku. Idealny do eliminowania wrogich zwiadowców.',
        nl: 'Extreem snel en dodelijk in sprong. Perfect om vijandelijke verkenners uit te schakelen.',
        ko: '점프 공격이 매우 빠르고 치명적입니다. 적 정찰병 제거에 최적화되어 있습니다.',
        zh: '飞扑极快且致命。非常适合清除敌方侦察兵或在迷雾中搜寻猎物。'
      }
    },
    {
      id: 'triceratops',
      name: 'Triceratops',
      role: { de: 'Sammel- & Tank-Reittier', en: 'Heavy Gathering & Tank Mount', tr: 'Ağır Toplama ve Tank Bineği', fr: 'Monture de Collecte & Tank', pl: 'Ciężka Góra Zbierająca i Tank', nl: 'Zware Verzamel- & Tank-rijdier', ko: '채집 및 탱커 탈것', zh: '重型采集与肉盾坐骑' },
      diet: 'Herbivore',
      danger: 'Mittel (6/10)',
      hp: '2,800 HP',
      stamina: '500 Stamina',
      taming: {
        de: 'Sammle Beeren und verteidige dich hinter Palisaden, während du ihn mit Kopfschüssen mürbe machst.',
        en: 'Gather berries and defend behind palisades while wearing it down with headshots.',
        tr: 'Kafadan vuruşlarla zayıflatırken palisadların arkasında savunma yapın.',
        fr: 'Rassemblez des baies et défendez-vous derrière des palissades.',
        pl: 'Zbieraj jagody i bron się za palisadami, osłabiając go strzałami w głowę.',
        nl: 'Verzamel bessen en verdedig achter palissaden.',
        ko: '열매를 모으고 울타리 뒤에서 헤드샷으로 지치게 만드세요.',
        zh: '收集浆果并在栅栏后防御，同时用爆头将其磨垮。'
      },
      description: {
        de: 'Spezialisiert auf das effiziente Abbauen von Beeren, Holz und Stroh. Seine Sturmangriffe werfen Angreifer zu Boden.',
        en: 'Specialized in efficiently harvesting berries, wood, and thatch. Its charge knocks attackers down.',
        tr: 'Böğürtlen, odun ve saman toplamakta uzmanlaşmıştır. Şarj saldırıları düşmanları yere serer.',
        fr: 'Spécialisé dans la récolte efficace de baies, de bois et de chaume.',
        pl: 'Wyspecjalizowany w wydajnym zbieraniu jagód, drewna i słomy.',
        nl: 'Gespecialiseerd in het efficiënt oogsten van bessen, hout en stro.',
        ko: '베리, 나무, 지푸라기 채집에 특화되어 있습니다. 돌진 공격은 상대를 쓰러뜨립니다.',
        zh: '擅长高效采集浆果、木材和茅草。其冲锋能将攻击者撞倒。'
      }
    },
    {
      id: 'pterosaur',
      name: 'Flugsaurier (Pteranodon)',
      role: { de: 'Luftaufklärung & Transport', en: 'Air Recon & Aerial Transport', tr: 'Hava Keşfi & Ulaşım', fr: 'Reconnaissance & Transport Aérien', pl: 'Zwiad Lotniczy i Transport', nl: 'Luchtverkenning & Vervoer', ko: '공중 정찰 및 운송', zh: '空中侦察与运输' },
      diet: 'Carnivore',
      danger: 'Gering (4/10)',
      hp: '750 HP',
      stamina: '400 Stamina',
      taming: {
        de: 'Mit rohem Fleisch auf hohen Klippen anlocken und zähmen, bevor er abhebt.',
        en: 'Lure with raw meat on high cliffs and tame before it takes flight.',
        tr: 'Yüksek uçurumlarda çiğ et ile çekin ve uçmadan önce evcilleştirin.',
        fr: 'Appâtez avec de la viande crue sur les hautes falaises.',
        pl: 'Zwab surowym mięsem na wysokich klifach i oswój przed odlotem.',
        nl: 'Lok met rauw vlees op hoge kliffen en tem voordat hij opwekt.',
        ko: '높은 절벽에서 생고기로 유인하여 날아오르기 전에 길들이세요.',
        zh: '在高崖上用生肉引诱，在其起飞前将其驯服。'
      },
      description: {
        de: 'Unverzichtbar für die Luftaufklärung und den schnellen Transport über unwegsames Vulkangebiet.',
        en: 'Essential for aerial reconnaissance and rapid transport across rugged volcanic terrain.',
        tr: 'Engebeli volkanik arazide hava keşfi ve hızlı ulaşım için vazgeçilmezdir.',
        fr: 'Essentiel pour la reconnaissance aérienne et le transport rapide.',
        pl: 'Niezbędny do zwiadu lotniczego i szybkiego transportu.',
        nl: 'Essentieel voor luchtverkenning en snel transport over ruw terrein.',
        ko: '험난한 화산 지형을 가로지르는 공중 정찰과 신속한 이동에 필수적입니다.',
        zh: '对于复杂火山地形的空中侦察和快速运输至关重要。'
      }
    },
    {
      id: 'spinosaurus',
      name: 'Spinosaurus',
      role: { de: 'Amphibisches Belagerungsbiest', en: 'Amphibious Siege Beast', tr: 'Amfibik Kuşatma Canavarı', fr: 'Bête de Siège Amphibie', pl: 'Amfibijna Bestia Oblężnicza', nl: 'Amfibisch Belegbeest', ko: '수륙양용 공성 야수', zh: '水陆两栖攻城巨兽' },
      diet: 'Carnivore',
      danger: 'Extrem (9/10)',
      hp: '3,500 HP',
      stamina: '700 Stamina',
      taming: {
        de: 'Nur am Flussufer mit massiven Betäubungspfeilen zu bändigen. Erhält Buffs im Wasser.',
        en: 'Only tameable at riverbanks with massive tranquilizer arrows. Receives water buffs.',
        tr: 'Yalnızca nehir kıyısında devasa bayıltıcı oklarla evcilleştirilebilir.',
        fr: 'Domptable uniquement au bord de l\'eau avec des flèches soporifiques massives.',
        pl: 'Do oswojenia nad brzegiem rzeki za pomocą potężnych strzał usypiających.',
        nl: 'Alleen tembaar aan de rivieroever met zware verdovingspijlen.',
        ko: '강가에서 강력한 마취 화살로만 길들일 수 있으며 물가에서 버프를 받습니다.',
        zh: '只能在河畔用大量麻醉箭驯服。在水中可获得属性加成。'
      },
      description: {
        de: 'Ein gewaltiger zweibeiniger Jäger, der sowohl an Land als auch in Flüssen unaufhaltsam dominiert.',
        en: 'A massive bipedal hunter that dominates both on land and in rivers.',
        tr: 'Hem karada hem de nehirlerde durdurulamaz bir şekilde hüküm süren devasa avcı.',
        fr: 'Un chasseur bipède massif qui domine à la fois sur terre et dans les rivières.',
        pl: 'Potężny dwunożny drapieżnik domonujący na lądzie i w rzekach.',
        nl: 'Een massieve tweevoetige jager die zowel op land als in rivieren domineert.',
        ko: '육지와 강 모두에서 압도적인 군림하는 거대한 이족보행 사냥꾼.',
        zh: '庞大的两足猎手，在陆地和河流中都具有无可匹敌的统治力。'
      }
    },
    {
      id: 'ankylosaurus',
      name: 'Ankylosaurus',
      role: { de: 'Metall- & Erz-Sammler', en: 'Metal & Ore Harvester', tr: 'Metal ve Cevher Toplayıcı', fr: 'Collecteur de Métal & Minerai', pl: 'Zbieracz Metalu i Rud', nl: 'Metaal- & Erts-verzamelaar', ko: '금속 및 광물 채집가', zh: '金属与矿石采集者' },
      diet: 'Herbivore',
      danger: 'Mittel (5/10)',
      hp: '2,200 HP',
      stamina: '450 Stamina',
      taming: {
        de: 'Mit Gemüsekibble und präzisen Fernkampfangriffen zähmen. Achtung vor dem Keulenschwanz.',
        en: 'Tame with vegetable kibble and precise ranged attacks. Watch out for the club tail.',
        tr: 'Sebze maması ve hassas menzilli saldırılarla evcilleştirin.',
        fr: 'Domptez avec des croquettes de légumes et des attaques à distance.',
        pl: 'Oswój za pomocą warzywnych krokietów i precyzyjnych ataków dystansowych.',
        nl: 'Tem met groentekroketten en precieze afstandsbedieningen.',
        ko: '채소 키블과 정밀한 원거리 공격으로 길들이세요. 곤봉꼬리를 조심하세요.',
        zh: '用蔬菜饲料和精准的远程攻击驯服。小心它的棒状尾巴。'
      },
      description: {
        de: 'Der beste Panzer für den Abbau von Eisen, Obsidian und Metallen. Unverzichtbar für die Tek-Ära.',
        en: 'The ultimate armor for harvesting iron, obsidian, and metals. Essential for the Tek Era.',
        tr: 'Demir, obsidyen ve metalleri toplamak için mükemmel bir zırh.',
        fr: 'La meilleure armure pour récolter le fer, l\'obsidienne et les métaux.',
        pl: 'Najlepszy pancerz do wydobywania żelaza, obsydianu i metali.',
        nl: 'Het ultieme harnas voor het oogsten van ijzer en obsidiaan.',
        ko: '철, 흑요석, 금속 채집을 위한 최고의 장갑거북. 테크 시대를 위한 필수품.',
        zh: '采集铁矿、黑曜石和金属的终极装甲恐龙。通往科技时代不可或缺。'
      }
    }
  ];

  const currentDino = dinosaurs.find(d => d.id === selectedDinoId) || dinosaurs[0];

  const filteredFeed = initialFeedItems.filter(item => {
    const matchesCat = feedCategory === 'all' || item.category === feedCategory;
    const q = feedSearch.toLowerCase();
    const matchesSearch = item.title[lang].toLowerCase().includes(q) || item.description[lang].toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      
      {/* Top Bar: Logo, Brand, Nav, Language Switcher (8 langs), Primary CTA */}
      <header className="sticky top-0 z-50 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-16 py-4 border-b bg-stone-950/90 border-stone-800 backdrop-blur-md">
        
        {/* Brand & Logo */}
        <a href="#home" onClick={() => setActiveTab('home')} className="flex items-center gap-3 group shrink-0">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-amber-500/20 border border-amber-500/30 group-hover:scale-105 transition-transform">
            <img src={logoImg} alt="Ashvale Tribes Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-black tracking-wider uppercase text-amber-500 whitespace-nowrap">
              {t.brand}
            </span>
            <span className="text-[10px] uppercase font-mono text-stone-400 tracking-widest hidden lg:inline">
              {t.tagline}
            </span>
          </div>
        </a>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button onClick={() => setActiveTab('home')} className={`${activeTab === 'home' ? 'text-amber-400 font-bold' : 'text-stone-300 hover:text-amber-400'} transition-colors whitespace-nowrap shrink-0 cursor-pointer`}>{t.nav.news}</button>
          <button onClick={() => setActiveTab('compendium')} className={`${activeTab === 'compendium' ? 'text-amber-400 font-bold' : 'text-stone-300 hover:text-amber-400'} transition-colors whitespace-nowrap shrink-0 cursor-pointer`}>{t.nav.compendium}</button>
          <button onClick={() => setActiveTab('servers')} className={`${activeTab === 'servers' ? 'text-amber-400 font-bold' : 'text-stone-300 hover:text-amber-400'} transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.nav.servers} ({totalPlayers})
          </button>
          <button onClick={() => setActiveTab('community')} className={`${activeTab === 'community' ? 'text-amber-400 font-bold' : 'text-stone-300 hover:text-amber-400'} transition-colors whitespace-nowrap shrink-0 cursor-pointer`}>{t.nav.community}</button>
        </nav>

        {/* Right Actions: 8-Language Switcher, Admin, CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* 8-Language Dropdown Switcher */}
          <div className="relative flex items-center bg-stone-900 border border-stone-800 rounded-lg px-2 py-1.5 text-xs font-bold text-amber-400">
            <Globe2 className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as any)}
              className="bg-transparent text-xs font-bold uppercase text-stone-200 focus:outline-none cursor-pointer"
              title="Select Language"
            >
              <option value="de" className="bg-stone-900 text-stone-100">DE - Deutsch</option>
              <option value="en" className="bg-stone-900 text-stone-100">EN - English</option>
              <option value="tr" className="bg-stone-900 text-stone-100">TR - Türkçe</option>
              <option value="fr" className="bg-stone-900 text-stone-100">FR - Français</option>
              <option value="pl" className="bg-stone-900 text-stone-100">PL - Polski</option>
              <option value="nl" className="bg-stone-900 text-stone-100">NL - Nederlands</option>
              <option value="ko" className="bg-stone-900 text-stone-100">KO - 한국어</option>
              <option value="zh" className="bg-stone-900 text-stone-100">ZH - 简体中文</option>
            </select>
          </div>

          <a 
            href="/admin.html" 
            className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-stone-300 bg-stone-900 border border-stone-800 rounded-lg hover:bg-stone-800 transition-all hidden xl:flex items-center gap-1.5"
            title="Admin Panel"
          >
            <Settings className="w-3.5 h-3.5 text-amber-400" />
            <span>Admin</span>
          </a>

          <button 
            onClick={() => setActiveTab('servers')}
            className="px-3 sm:px-4 py-2 text-xs font-bold uppercase tracking-wider text-stone-950 bg-amber-500 rounded-lg hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">{t.hero.playBtn}</span>
            <span className="sm:hidden">Play</span>
          </button>

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-stone-300"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-800 px-6 py-4 flex flex-col gap-4 bg-stone-900 z-50">
          <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="text-left font-medium py-1">{t.nav.news}</button>
          <button onClick={() => { setActiveTab('compendium'); setMobileMenuOpen(false); }} className="text-left font-medium py-1">{t.nav.compendium}</button>
          <button onClick={() => { setActiveTab('servers'); setMobileMenuOpen(false); }} className="text-left font-medium py-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> {t.nav.servers} ({totalPlayers})
          </button>
          <button onClick={() => { setActiveTab('community'); setMobileMenuOpen(false); }} className="text-left font-medium py-1">{t.nav.community}</button>
          <a href="/admin.html" className="text-left font-medium py-1 text-amber-400">Admin Panel</a>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1">
        
        {/* TAB 1: HOME (Hero Video + Live Activity Feed as first focus section) */}
        {activeTab === 'home' && (
          <div>
            {/* Hero Section with Video Loop */}
            <section className="relative min-h-[85vh] flex items-center justify-center px-6 lg:px-16 py-20 overflow-hidden">
              <div className="absolute inset-0 z-0 overflow-hidden">
                <video 
                  ref={videoRef}
                  src={heroVideo} 
                  autoPlay 
                  loop 
                  muted={isVideoMuted} 
                  playsInline
                  className="w-full h-full object-cover object-center scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-stone-950/40 to-stone-950/90" />
              </div>

              {/* Video Audio & Play Controls */}
              <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 bg-stone-900/80 border border-stone-800 rounded-full p-2 backdrop-blur">
                <button 
                  onClick={toggleVideoMute}
                  className="p-2 text-amber-400 hover:text-amber-300 transition-colors rounded-full cursor-pointer"
                  title="Toggle Mute"
                >
                  {isVideoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button 
                  onClick={toggleVideoPlay}
                  className="p-2 text-amber-400 hover:text-amber-300 transition-colors rounded-full cursor-pointer"
                  title="Play/Pause"
                >
                  {isVideoPlaying ? <Pause className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                </button>
              </div>

              <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
                
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/30 border-2 border-amber-500/50 mb-8 animate-fade-in bg-stone-900">
                  <img src={logoImg} alt="Ashvale Tribes Emblem" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 border bg-stone-900/80 border-amber-500/30 text-amber-400 backdrop-blur">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {t.hero.badge}
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 uppercase text-balance drop-shadow-lg">
                  ASHVALE TRIBES: <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600">Primeval Survival</span>
                </h1>

                <p className="text-lg sm:text-xl text-stone-200 max-w-2xl mb-10 text-balance font-normal leading-relaxed drop-shadow">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button 
                    onClick={() => setActiveTab('servers')}
                    className="px-8 py-4 text-sm font-bold uppercase tracking-wider text-stone-950 bg-amber-500 rounded-xl hover:bg-amber-400 transition-all shadow-xl shadow-amber-500/30 flex items-center gap-3 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {t.hero.playBtn}
                  </button>
                  <a 
                    href={discordLink}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-8 py-4 text-sm font-bold uppercase tracking-wider text-stone-200 bg-stone-900/90 border border-stone-700 rounded-xl hover:bg-stone-800 transition-all flex items-center gap-3 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    {t.hero.discordBtn}
                  </a>
                </div>
              </div>
            </section>

            {/* "Was aktuell passiert" (Live Activity Feed / Devlog Timeline as first focus section) */}
            <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6 border-b border-stone-800 pb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2 block">Glut & Basalt Chronicle</span>
                  <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">{t.feed.title}</h2>
                  <p className="text-stone-400 mt-1 text-sm">{t.feed.subtitle}</p>
                </div>

                {/* Filter & Search Bar */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      value={feedSearch}
                      onChange={(e) => setFeedSearch(e.target.value)}
                      placeholder={t.feed.searchPlaceholder}
                      className="w-full pl-9 pr-4 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-xs font-medium text-stone-200 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <select 
                    value={feedCategory}
                    onChange={(e) => setFeedCategory(e.target.value)}
                    className="py-2.5 px-3 bg-stone-900 border border-stone-800 rounded-xl text-xs font-medium text-stone-200 focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    <option value="all">{t.feed.allCategories}</option>
                    <option value="devlog">{t.feed.categories.devlog}</option>
                    <option value="server">{t.feed.categories.server}</option>
                    <option value="event">{t.feed.categories.event}</option>
                    <option value="fix">{t.feed.categories.fix}</option>
                  </select>
                </div>
              </div>

              {/* Timeline Feed */}
              <div className="space-y-6">
                {filteredFeed.length === 0 ? (
                  <div className="text-center py-16 text-stone-500">
                    No activities found.
                  </div>
                ) : (
                  filteredFeed.map((item) => (
                    <div key={item.id} className="p-6 sm:p-8 rounded-2xl border bg-stone-900/80 border-stone-800 hover:border-amber-500/40 transition-all shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            item.category === 'devlog' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                            item.category === 'server' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                            item.category === 'event' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                            'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          }`}>
                            {t.feed.categories[item.category]}
                          </span>
                          <span className="text-xs font-mono text-stone-500 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {item.date}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">{item.title[lang]}</h3>
                        <p className="text-sm text-stone-300 leading-relaxed max-w-3xl">{item.description[lang]}</p>
                      </div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-widest shrink-0">Ashvale Net</span>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: DINO COMPENDIUM */}
        {activeTab === 'compendium' && (
          <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3 block">Glut & Basalt Archiv</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">{t.compendium.title}</h2>
              <p className="text-stone-400 mt-2 text-sm">{t.compendium.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Selector List */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                {dinosaurs.map((dino) => (
                  <button
                    key={dino.id}
                    onClick={() => setSelectedDinoId(dino.id)}
                    className={`p-4 rounded-xl border text-left font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedDinoId === dino.id 
                        ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-lg shadow-amber-500/20' 
                        : 'bg-stone-900 border-stone-800 hover:bg-stone-800 text-stone-200'
                    }`}
                  >
                    <div>
                      <div className="text-base">{dino.name}</div>
                      <div className={`text-xs ${selectedDinoId === dino.id ? 'text-stone-900 font-semibold' : 'text-stone-400'}`}>{dino.role[lang]}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>

              {/* Detail Card */}
              <div className="lg:col-span-8">
                <div className="p-8 sm:p-10 rounded-3xl border bg-stone-900 border-stone-800 shadow-xl h-full flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between border-b pb-4 border-stone-800 gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Spezies Dossier</span>
                        <h3 className="text-3xl font-black mt-1 text-white">{currentDino.name}</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        {t.compendium.danger}: {currentDino.danger}
                      </span>
                    </div>

                    <p className="text-stone-300 text-base leading-relaxed">{currentDino.description[lang]}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-xs uppercase text-stone-400 font-bold block mb-1">{t.compendium.diet}</span>
                        <span className="text-sm font-bold text-amber-400">{currentDino.diet}</span>
                      </div>
                      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-xs uppercase text-stone-400 font-bold block mb-1">{t.compendium.hp}</span>
                        <span className="text-sm font-bold font-mono text-amber-400">{currentDino.hp}</span>
                      </div>
                      <div className="p-4 rounded-xl bg-stone-950 border border-stone-800">
                        <span className="text-xs uppercase text-stone-400 font-bold block mb-1">{t.compendium.stamina}</span>
                        <span className="text-sm font-bold font-mono text-amber-400">{currentDino.stamina}</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                      <h4 className="text-xs font-bold uppercase text-amber-400 mb-2">{t.compendium.taming}</h4>
                      <p className="text-sm text-stone-300 leading-relaxed">{currentDino.taming[lang]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SERVER STATUS & PATCH NOTES */}
        {activeTab === 'servers' && (
          <div className="py-16 px-6 lg:px-16 max-w-7xl mx-auto space-y-16">
            
            {/* Live Server Overview Header */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2 block">Firestore Cloud Stats</span>
                  <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">{t.servers.title}</h2>
                  <p className="text-stone-400 mt-1 text-sm">
                    {t.servers.subtitle} <strong className="text-amber-400 font-mono text-base">{totalPlayers}</strong> {t.hero.statsPlayers}.
                  </p>
                </div>
                <button 
                  onClick={loadStats} 
                  disabled={statsLoading}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-400 text-xs font-bold uppercase rounded-lg border border-stone-800 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${statsLoading ? 'animate-spin' : ''}`} />
                  {t.servers.refresh}
                </button>
              </div>

              {statsError && (
                <div className="p-4 mb-6 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm">
                  {statsError}
                </div>
              )}

              {/* Server Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {servers.map((srv) => (
                  <div key={srv.id} className="p-6 rounded-2xl border bg-stone-900 border-stone-800 flex flex-col justify-between space-y-4 shadow-lg">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                          srv.status === 'online' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          srv.status === 'maintenance' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                          'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        }`}>
                          {srv.status}
                        </span>
                        <span className="text-xs font-mono text-stone-500">{srv.version}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{srv.name}</h3>
                      <div className="text-xs font-mono text-stone-500 mt-1">{srv.id}</div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                      <span className="text-xs text-stone-400 uppercase font-bold">{t.servers.registeredPlayers}:</span>
                      <span className="text-lg font-black font-mono text-amber-400">{srv.registeredPlayers ?? 0}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gift Code Section */}
            <div className="p-8 rounded-3xl border bg-stone-900 border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Exklusive Ingame-Prämie</span>
                <h3 className="text-2xl font-bold mt-1">{t.servers.giftTitle}</h3>
                <p className="text-stone-400 text-sm mt-1">{t.servers.giftDesc}</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <code className="px-4 py-3 bg-stone-950 border border-stone-800 rounded-xl font-mono font-bold text-amber-400 tracking-wider">
                  ASHVALE-ALPHA-2026
                </code>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText('ASHVALE-ALPHA-2026');
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 3000);
                  }}
                  className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedCode ? t.servers.copied : t.servers.copy}
                </button>
              </div>
            </div>

            {/* Patch Notes Section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-black uppercase tracking-tight">{t.servers.patchTitle}</h3>
              
              <div className="space-y-4">
                <div className="p-6 rounded-2xl border bg-stone-900 border-stone-800 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-bold text-amber-400">Version 0.8.4 — Vulkanische Vorherrschaft</h4>
                    <span className="text-xs font-mono text-stone-500">28. November 2026</span>
                  </div>
                  <ul className="space-y-2 text-sm text-stone-300 list-disc list-inside">
                    <li>Einführung des neuen Bioms "Vulkanische Caldera" mit extremen Hitze- und Meteoritengefahren.</li>
                    <li>Neuer zähmbarer Saurier: Spinosaurus mit verbesserten Amphibien-Angriffen.</li>
                    <li>Firestore-Anbindung für Live-Spielerzahlen und Server-Status direkt auf der Homepage.</li>
                    <li>Stabilitätsoptimierungen für dedizierte Server unter Linux & Windows.</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl border bg-stone-900 border-stone-800 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-bold text-stone-200">Version 0.8.3 — Redwood & Triebe</h4>
                    <span className="text-xs font-mono text-stone-500">14. November 2026</span>
                  </div>
                  <ul className="space-y-2 text-sm text-stone-300 list-disc list-inside">
                    <li>Baumkronen-Plattformen für vertikale Baumhaus-Festungen implementiert.</li>
                    <li>Raptor-KI optimiert: Rudel jagen nun koordiniert in dunklen Wäldern.</li>
                    <li>Admin-Panel zur schnellen Spieler- und Serververwaltung hinzugefügt.</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: COMMUNITY & LINKS */}
        {activeTab === 'community' && (
          <div className="py-16 px-6 lg:px-16 max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3 block">Stammesnetzwerk</span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">{t.community.title}</h2>
              <p className="text-stone-400 mt-2 text-sm">{t.community.subtitle}</p>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="p-8 rounded-2xl border bg-stone-900 border-stone-800 hover:border-amber-500/50 transition-all flex flex-col items-center text-center group shadow-lg">
                <MessageSquare className="w-12 h-12 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold uppercase mb-2">{t.community.discordCard}</h3>
                <p className="text-xs text-stone-400 mb-4">{t.community.discordDesc}</p>
                <span className="text-xs font-bold text-amber-400 underline">Beitreten →</span>
              </a>

              <a href={tiktokLink} target="_blank" rel="noopener noreferrer" className="p-8 rounded-2xl border bg-stone-900 border-stone-800 hover:border-amber-500/50 transition-all flex flex-col items-center text-center group shadow-lg">
                <Video className="w-12 h-12 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold uppercase mb-2">{t.community.tiktokCard}</h3>
                <p className="text-xs text-stone-400 mb-4">{t.community.tiktokDesc}</p>
                <span className="text-xs font-bold text-amber-400 underline">Ansehen →</span>
              </a>

              <a href={domainLink} target="_blank" rel="noopener noreferrer" className="p-8 rounded-2xl border bg-stone-900 border-stone-800 hover:border-amber-500/50 transition-all flex flex-col items-center text-center group shadow-lg">
                <Globe className="w-12 h-12 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold uppercase mb-2">{t.community.domainCard}</h3>
                <p className="text-xs text-stone-400 mb-4">{t.community.domainDesc}</p>
                <span className="text-xs font-bold text-amber-400 underline">Öffnen →</span>
              </a>
            </div>

            {/* Link Configurator Card */}
            <div className="p-8 rounded-3xl border bg-stone-900 border-stone-800 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold uppercase">{t.community.configTitle}</h3>
                  <p className="text-xs text-stone-400 mt-1">{t.community.configDesc}</p>
                </div>
                <button 
                  onClick={() => setIsEditingLinks(!isEditingLinks)}
                  className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-amber-400 text-xs font-bold uppercase rounded-lg border border-stone-700 transition-all cursor-pointer"
                >
                  {isEditingLinks ? t.community.cancel : t.community.edit}
                </button>
              </div>

              {isEditingLinks ? (
                <form onSubmit={handleSaveLinks} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Discord Invite URL</label>
                    <input type="url" value={discordLink} onChange={(e) => setDiscordLink(e.target.value)} className="w-full p-3 bg-stone-950 border border-stone-800 rounded-xl text-sm" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-400 mb-1">TikTok Channel URL</label>
                    <input type="url" value={tiktokLink} onChange={(e) => setTiktokLink(e.target.value)} className="w-full p-3 bg-stone-950 border border-stone-800 rounded-xl text-sm" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-400 mb-1">Domain (dinosurvival.dpdns.org)</label>
                    <input type="url" value={domainLink} onChange={(e) => setDomainLink(e.target.value)} className="w-full p-3 bg-stone-950 border border-stone-800 rounded-xl text-sm" required />
                  </div>
                  <button type="submit" className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase text-xs rounded-xl transition-all cursor-pointer">
                    {t.community.save}
                  </button>
                </form>
              ) : (
                <div className="space-y-2 text-xs font-mono text-stone-300">
                  <div>Discord: <span className="text-amber-400">{discordLink}</span></div>
                  <div>TikTok: <span className="text-amber-400">{tiktokLink}</span></div>
                  <div>Domain: <span className="text-amber-400">{domainLink}</span></div>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* Footer with Logo & Copyright */}
      <footer className="py-12 px-6 lg:px-16 border-t bg-stone-950 border-stone-900 text-stone-500 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-medium">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-amber-500/30 opacity-80">
              <img src={logoImg} alt="Ashvale Tribes Footer Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <span className="text-amber-500 font-bold uppercase tracking-wider">
              ASHVALE TRIBES (dinosurvival.dpdns.org) © 2026. {t.footer.rights}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/admin.html" className="text-amber-400 hover:underline flex items-center gap-1 font-bold">
              <Settings className="w-3.5 h-3.5" /> {t.footer.admin}
            </a>
            <button onClick={() => setActiveTab('home')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.nav.news}</button>
            <button onClick={() => setActiveTab('compendium')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.nav.compendium}</button>
            <button onClick={() => setActiveTab('servers')} className="hover:text-amber-400 transition-colors cursor-pointer">{t.nav.servers}</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
