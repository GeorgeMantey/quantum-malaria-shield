'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Language = 'en' | 'ar'

export interface TranslationKeys {
  // Common
  common: {
    loading: string
    error: string
    success: string
    warning: string
    info: string
    retry: string
    cancel: string
    confirm: string
    close: string
    save: string
    delete: string
    edit: string
    view: string
    search: string
    filter: string
    export: string
    import: string
    refresh: string
    settings: string
    help: string
    about: string
    logout: string
    login: string
    register: string
    profile: string
    dashboard: string
    home: string
    back: string
    next: string
    previous: string
    submit: string
    reset: string
    clear: string
    apply: string
  }
  
  // Navigation
  nav: {
    home: string
    dashboard: string
    quantumPredictor: string
    aiScreener: string
    admin: string
    mobile: string
    settings: string
    profile: string
    logout: string
    help: string
    about: string
  }
  
  // Home Page
  home: {
    title: string
    subtitle: string
    description: string
    heroTitle: string
    heroDescription: string
    accessDashboard: string
    mobileApp: string
    coreFeatures: string
    explore: string
    accessFeature: string
    keyCapabilities: string
    poweredByTech: string
    quantumComputing: string
    quantumComputingDesc: string
    artificialIntelligence: string
    artificialIntelligenceDesc: string
    globalIntelligence: string
    globalIntelligenceDesc: string
    realTimeMonitoring: string
    realTimeMonitoringDesc: string
    mobileIntegration: string
    mobileIntegrationDesc: string
    getStarted: string
    learnMore: string
    viewDemo: string
    downloadApp: string
    contactUs: string
    systemActive: string
    quantumPredictor: string
    aiScreener: string
    statistics: {
      countriesProtected: string
      dailyScreenings: string
      accuracyRate: string
      activeUsers: string
      uptime: string
    }
  }
  
  // Dashboard
  dashboard: {
    title: string
    subtitle: string
    welcome: string
    overview: string
    quickActions: string
    recentActivity: string
    systemStatus: string
    notifications: string
    alerts: string
    performance: string
    analytics: string
  }
}

const translations: Record<Language, TranslationKeys> = {
  en: {
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      warning: 'Warning',
      info: 'Information',
      retry: 'Retry',
      cancel: 'Cancel',
      confirm: 'Confirm',
      close: 'Close',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      search: 'Search',
      filter: 'Filter',
      export: 'Export',
      import: 'Import',
      refresh: 'Refresh',
      settings: 'Settings',
      help: 'Help',
      about: 'About',
      logout: 'Logout',
      login: 'Login',
      register: 'Register',
      profile: 'Profile',
      dashboard: 'Dashboard',
      home: 'Home',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      submit: 'Submit',
      reset: 'Reset',
      clear: 'Clear',
      apply: 'Apply',
    },
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      quantumPredictor: 'Quantum Predictor',
      aiScreener: 'AI Screener',
      admin: 'Admin',
      mobile: 'Mobile',
      settings: 'Settings',
      profile: 'Profile',
      logout: 'Logout',
      help: 'Help',
      about: 'About',
    },
    home: {
      title: 'Quantum Malaria Shield',
      subtitle: 'AI-Powered Protection System',
      description: 'Advanced AI-powered malaria detection and prevention system for Dubai International Airport',
      heroTitle: 'Quantum Malaria Shield',
      heroDescription: 'Advanced AI-powered malaria detection and prevention system for Dubai International Airport',
      accessDashboard: 'Access Dashboard',
      mobileApp: 'Mobile App',
      coreFeatures: 'Core Features',
      explore: 'Explore',
      accessFeature: 'Access Feature',
      keyCapabilities: 'Key Capabilities',
      poweredByTech: 'Powered by Cutting-Edge Technology',
      quantumComputing: 'Quantum Computing',
      quantumComputingDesc: 'Leveraging quantum algorithms for predictive modeling and outbreak prevention',
      artificialIntelligence: 'Artificial Intelligence',
      artificialIntelligenceDesc: 'Advanced AI for real-time screening and threat detection',
      globalIntelligence: 'Global Intelligence',
      globalIntelligenceDesc: 'Worldwide threat monitoring and intelligence sharing',
      realTimeMonitoring: 'Real-time Monitoring',
      realTimeMonitoringDesc: '24/7 surveillance and instant alert system',
      mobileIntegration: 'Mobile Integration',
      mobileIntegrationDesc: 'Seamless mobile experience for travelers and staff',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      viewDemo: 'View Demo',
      downloadApp: 'Download App',
      contactUs: 'Contact Us',
      systemActive: 'System Active',
      quantumPredictor: 'Quantum Predictor',
      aiScreener: 'AI Screener',
      statistics: {
        countriesProtected: '47+ Countries Protected',
        dailyScreenings: '10,000+ Daily Screenings',
        accuracyRate: '96.8% Accuracy Rate',
        activeUsers: '25,000+ Active Users',
        uptime: '99.9% System Uptime',
      },
    },
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Real-time monitoring and control center',
      welcome: 'Welcome to Quantum Malaria Shield',
      overview: 'Overview',
      quickActions: 'Quick Actions',
      recentActivity: 'Recent Activity',
      systemStatus: 'System Status',
      notifications: 'Notifications',
      alerts: 'Alerts',
      performance: 'Performance',
      analytics: 'Analytics',
    },
  },
  ar: {
    common: {
      loading: 'جاري التحميل...',
      error: 'خطأ',
      success: 'نجاح',
      warning: 'تحذير',
      info: 'معلومات',
      retry: 'إعادة المحاولة',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      close: 'إغلاق',
      save: 'حفظ',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      search: 'بحث',
      filter: 'تصفية',
      export: 'تصدير',
      import: 'استيراد',
      refresh: 'تحديث',
      settings: 'الإعدادات',
      help: 'مساعدة',
      about: 'حول',
      logout: 'تسجيل الخروج',
      login: 'تسجيل الدخول',
      register: 'التسجيل',
      profile: 'الملف الشخصي',
      dashboard: 'لوحة التحكم',
      home: 'الرئيسية',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      submit: 'إرسال',
      reset: 'إعادة تعيين',
      clear: 'مسح',
      apply: 'تطبيق',
    },
    nav: {
      home: 'الرئيسية',
      dashboard: 'لوحة التحكم',
      quantumPredictor: 'التنبؤ الكمي',
      aiScreener: 'الفحص بالذكاء الاصطناعي',
      admin: 'المسؤول',
      mobile: 'المحمول',
      settings: 'الإعدادات',
      profile: 'الملف الشخصي',
      logout: 'تسجيل الخروج',
      help: 'مساعدة',
      about: 'حول',
    },
    home: {
      title: 'درع الملاريا الكمي',
      subtitle: 'نظام الحماية المدعوم بالذكاء الاصطناعي',
      description: 'نظام متقدم للكشف عن الملاريا والوقاية منها مدعوم بالذكاء الاصطناعي لمطار دبي الدولي',
      heroTitle: 'درع الملاريا الكمي',
      heroDescription: 'نظام متقدم للكشف عن الملاريا والوقاية منها مدعوم بالذكاء الاصطناعي لمطار دبي الدولي',
      accessDashboard: 'الدخول إلى لوحة التحكم',
      mobileApp: 'تطبيق الموبايل',
      coreFeatures: 'الميزات الأساسية',
      explore: 'استكشف',
      accessFeature: 'الدخول إلى الميزة',
      keyCapabilities: 'القدرات الرئيسية',
      poweredByTech: 'مدعوم بتكنولوجيا متطورة',
      quantumComputing: 'الحوسبة الكمية',
      quantumComputingDesc: 'الاستفادة من الخوارزميات الكمية للنمذجة التنبؤية والوقاية من التفشي',
      artificialIntelligence: 'الذكاء الاصطناعي',
      artificialIntelligenceDesc: 'ذكاء اصطناعي متقدم للفحص الفوري وكشف التهديدات',
      globalIntelligence: 'الاستخبارات العالمية',
      globalIntelligenceDesc: 'مراقبة التهديدات العالمية ومشاركة المعلومات الاستخباراتية',
      realTimeMonitoring: 'المراقبة الفورية',
      realTimeMonitoringDesc: 'مراقبة على مدار الساعة ونظام تنبيه فوري',
      mobileIntegration: 'تكامل الموبايل',
      mobileIntegrationDesc: 'تجربة موبايل سلسة للمسافرين والموظفين',
      getStarted: 'ابدأ الآن',
      learnMore: 'تعلم المزيد',
      viewDemo: 'عرض تجريبي',
      downloadApp: 'تحميل التطبيق',
      contactUs: 'اتصل بنا',
      systemActive: 'النشاط النظام',
      quantumPredictor: 'التنبؤ الكمي',
      aiScreener: 'الفحص بالذكاء الاصطناعي',
      statistics: {
        countriesProtected: '47+ دولة محمية',
        dailyScreenings: '10,000+ فحص يومي',
        accuracyRate: '96.8% معدل الدقة',
        activeUsers: '25,000+ مستخدم نشط',
        uptime: '99.9% وقت التشغيل',
      },
    },
    dashboard: {
      title: 'لوحة التحكم',
      subtitle: 'مركز المراقبة والتحكم الفوري',
      welcome: 'مرحباً بكم في درع الملاريا الكمي',
      overview: 'نظرة عامة',
      quickActions: 'إجراءات سريعة',
      recentActivity: 'النشاط الأخير',
      systemStatus: 'حالة النظام',
      notifications: 'الإشعارات',
      alerts: 'التنبيهات',
      performance: 'الأداء',
      analytics: 'التحليلات',
    },
  },
}

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: TranslationKeys
  translate: (text: string) => Promise<string>
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    if (isClient) {
      localStorage.setItem('language', lang)
      // Update document direction for RTL support
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = lang
    }
  }

  const translate = async (text: string): Promise<string> => {
    if (language === 'en') return text
    
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          targetLanguage: language
        }),
      })
      
      if (!response.ok) {
        throw new Error('Translation request failed')
      }
      
      const data = await response.json()
      return data.translatedText || text
    } catch (error) {
      console.error('Translation error:', error)
      return text
    }
  }

  const value: I18nContextType = {
    language,
    setLanguage: handleSetLanguage,
    t: translations[language],
    translate
  }

  return React.createElement(
    I18nContext.Provider,
    { value },
    children
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}

export function useTranslation() {
  const { t, language, setLanguage } = useI18n()
  return { t, language, setLanguage }
}