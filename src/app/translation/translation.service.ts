import { Injectable,Inject, InjectionToken } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

type Lang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })

export class TranslationService {
  readonly supported: Lang[] = ['en', 'ar'];
  readonly defaultLang: Lang = 'en';
  private storageKey = 'app.lang';

  constructor(
    private translate: TranslateService,
    @Inject(DOCUMENT) private doc: Document) {}

  private normalize(input?: string | null): Lang {
    if (!input) return this.defaultLang;
    const v = input.toLowerCase();
    if (v === '1' || v === 'ar' || v.startsWith('ar')) return 'ar';
    if (v === '0' || v === 'en' || v.startsWith('en')) return 'en';
    return this.defaultLang;
  }

  private applyDir(lang: Lang) {
    const html = this.doc.documentElement;
    const isRtl = lang === 'ar';
    html.setAttribute('lang', lang);
    html.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    this.doc.body.classList.toggle('rtl', isRtl);
  }

  /** Call once on app startup */
  async init(): Promise<void> {
    console.log('🔄 TranslationService.init() started');

    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    console.log('📋 URL lang param:', fromQuery);

    let lang: Lang | null = null;

    if (fromQuery !== null) {
      lang = this.normalize(fromQuery);
      console.log('🌐 Using lang from URL:', lang);
    } else {
      const stored = localStorage.getItem(this.storageKey);
      console.log('💾 Stored lang:', stored);
      if (stored) lang = this.normalize(stored);
    }

    if (!lang) {
      // fall back to browser language
      lang = this.normalize(navigator.language as string);
      console.log('🌍 Using browser lang:', navigator.language, '→', lang);
    }

    console.log('✅ Final selected lang:', lang);

    this.translate.addLangs(this.supported);
    this.translate.setDefaultLang(this.defaultLang);
    console.log('📚 Added supported langs:', this.supported);
    console.log('🎯 Set default lang:', this.defaultLang);

    try {
      console.log('🔄 Loading translation for:', lang);
      const result = await firstValueFrom(this.translate.use(lang));
      console.log('✅ Translation loaded successfully:', Object.keys(result || {}));
      localStorage.setItem(this.storageKey, lang);
      this.applyDir(lang);
      console.log('🎨 Applied direction and saved to storage');
    } catch (error) {
      console.error('❌ Error loading translation:', error);
      throw error;
    }
  }

  /** Switch language at runtime */
  async setLang(lang: string): Promise<void> {
    const normalized = this.normalize(lang);
    console.log('🔄 Switching to lang:', normalized);

    try {
      await firstValueFrom(this.translate.use(normalized));
      localStorage.setItem(this.storageKey, normalized);
      this.applyDir(normalized);
      console.log('✅ Language switched successfully');
    } catch (error) {
      console.error('❌ Error switching language:', error);
      throw error;
    }
  }

  get current(): Lang {
    return (this.translate.currentLang as Lang) || this.defaultLang;
  }
}

