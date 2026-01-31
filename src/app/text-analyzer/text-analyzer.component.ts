import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-text-analyzer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-analyzer.component.html',
  styleUrls: ['./text-analyzer.component.css']
})
export class TextAnalyzerComponent implements OnInit {
  currentPageIndex: number = 0;
  selectedWord: string | null = null;
  popupStyle: any = {};
  isBrowser: boolean;
  private arabicVoice: SpeechSynthesisVoice | null = null;

  dictionary: any = {
    'مُتَواضِعٍ': { meaning: 'بسيط وغير فاخر.' },
    'يُرْهِقُهُمْ': { meaning: 'يسبب لهم التعب الشديد.' },
    'مُضْنِيًا': { meaning: 'شاقاً ومتعباً جداً.' },
    'جَبَروتِ': { meaning: 'قوة وظلم وقهر.' }
  };

  allPages: { content: string[]; imageUrl?: string }[] = [
      { content: [""], imageUrl: '' },
    { content: [""], imageUrl: 'assets/img-0.png' },
    { content: ["آمون الفرعوني الصغير", "تأليف: هلا كيلي", "رسم: سيرين متى"], imageUrl: 'assets/img1.png' },
    { content: ["يُحْكَى", "مُنْذُ", "آلافِ", "السِّنينِ", "عن", "عائِلَةٍ", "فِرْعَوْنِيَّةٍ", "تعيشُ", "في", "كوخٍ", "مُتَواضِعٍ", "في", "وادٍ", "خَصْبٍ."], imageUrl: 'assets/img1.png' },
    { content: ["كانَ", "الفتى", "آمون", "مُزارِعًا", "نَشيطًا", "ومُثابِرًا", "يساعد", "والديه.", "لكنَّ", "أَكْثَرَ", "ما", "كانَ", "يُرْهِقُهُمْ", "هو", "شق", "القنوات."], imageUrl: 'assets/img2.png' },
    { content: ["كانَ", "العمل", "في", "بَيْتِ", "الحاكِمِ", "مُضْنِيًا", ], imageUrl: 'assets/img3.png' },
    { content: ["ومُرْهِقًا", "بسبب", "جَبَروتِ", "هذا", "الحاكِمِ."], imageUrl: 'assets/img3.png' },

  ];

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      // 1. محاولة تحميل الأصوات فور التشغيل
      this.loadVoices();

      // 2. معالجة تأخر تحميل الأصوات في Chrome
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  // دالة مخصصة للبحث عن صوت عربي في المتصفح
  private loadVoices() {
    const voices = window.speechSynthesis.getVoices();
    // البحث عن صوت عربي (يفضل السعودي ar-SA أو المصري ar-EG)
    this.arabicVoice = voices.find(v => v.lang === 'ar-SA') || 
                       voices.find(v => v.lang.includes('ar')) || 
                       null;
  }

  get currentView() {
    const start = this.currentPageIndex;
    return this.allPages.slice(start, start + 2).map((p, i) => ({ ...p, num: start + i + 1 }));
  }

  nextPage() {
    if (this.currentPageIndex + 2 < this.allPages.length) {
      this.currentPageIndex += 2;
      this.selectedWord = null;
    }
  }

  prevPage() {
    if (this.currentPageIndex - 2 >= 0) {
      this.currentPageIndex -= 2;
      this.selectedWord = null;
    }
  }

  cleanWord(word: string): string {
    // تنظيف الكلمة من الرموز وعلامات الترقيم
    return word.replace(/[.,!؟]/g, "").trim();
  }

  isHardWord(word: string): boolean {
    return !!this.dictionary[this.cleanWord(word)];
  }

  playAudio(word: string) {
    if (!this.isBrowser) return;

    // إيقاف أي قراءة سابقة
    window.speechSynthesis.cancel();

    // إزالة التشكيل (الاختياري) لتحسين النطق في بعض المحركات
    const textToSpeak = this.cleanWord(word);
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'ar-SA';
    
    // استخدام الصوت العربي الذي عثرنا عليه
    if (this.arabicVoice) {
      utterance.voice = this.arabicVoice;
    }

    utterance.rate = 0.85; // سرعة هادئة لتناسب الأطفال
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  }

  showMeaning(word: string, event: MouseEvent) {
    const cleaned = this.cleanWord(word);
    if (this.dictionary[cleaned]) {
      this.selectedWord = cleaned;
      this.playAudio(cleaned); 

      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      this.popupStyle = {
        'top': `${rect.top - 15}px`,
        'left': `${rect.left + (rect.width / 2)}px`,
        'transform': 'translate(-50%, -100%)',
        'position': 'fixed',
        'display': 'block',
        'z-index': '1000'
      };
    }
  }

  closePopup() {
    this.selectedWord = null;
  }
}
