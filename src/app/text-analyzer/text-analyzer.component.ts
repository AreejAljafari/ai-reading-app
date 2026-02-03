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

  // القاموس الذكي
  dictionary: any = {
    'مُتَواضِعٍ': { meaning: 'بسيط وغير فاخر.' },
    'يُرْهِقُهُمْ': { meaning: 'يسبب لهم التعب الشديد.' },
    'مُضْنِيًا': { meaning: 'شاقاً ومتعباً جداً.' },
    'جَبَروتِ': { meaning: 'قوة وظلم وقهر.' }
  };

  // محتوى الصفحات
  allPages: { content: string[]; imageUrl?: string }[] = [
    { content: [""], imageUrl: '' },
    { content: [""], imageUrl: 'assets/img-0.png' },
    // الصفحة 3: العناوين (ستظهر كأشطار بفضل تنسيق CSS والـ HTML)
    { content: ["آمون الفرعوني الصغير", "تأليف: هلا كيلي", "رسم: سيرين متى"], imageUrl: 'assets/img1.png' },
    { content: ["يُحْكَى", "مُنْذُ", "آلافِ", "السِّنينِ", "عن", "عائِلَةٍ", "فِرْعَوْنِيَّةٍ", "تعيشُ", "في", "كوخٍ", "مُتَواضِعٍ", "في", "وادٍ", "خَصْبٍ."], imageUrl: 'assets/img1.png' },
    { content: ["كانَ", "الفتى", "آمون", "مُزارِعًا", "نَشيطًا", "ومُثابِرًا", "يساعد", "والديه.", "لكنَّ", "أَكْثَرَ", "ما", "كانَ", "يُرْهِقُهُمْ", "هو", "شق", "القنوات."], imageUrl: 'assets/img2.png' },
    { content: ["كانَ", "العمل", "في", "بَيْتِ", "الحاكِمِ", "مُضْنِيًا" ], imageUrl: 'assets/img3.png' },
    { content: ["ومُرْهِقًا", "بسبب", "جَبَروتِ", "هذا", "الحاكِمِ."], imageUrl: 'assets/img3.png' },
    { content: [""], imageUrl: '' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    const voices = window.speechSynthesis.getVoices();
    this.arabicVoice = voices.find(v => v.lang === 'ar-SA') || 
                       voices.find(v => v.lang.includes('ar')) || 
                       null;
  }

  // دالة جلب الصفحات الحالية وتزويدها بالأرقام
  get currentView() {
    const start = this.currentPageIndex;
    return this.allPages.slice(start, start + 2).map((p, i) => ({ 
      ...p, 
      num: start + i + 1 
    }));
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
    return word.replace(/[.,!؟]/g, "").trim();
  }

  isHardWord(word: string): boolean {
    return !!this.dictionary[this.cleanWord(word)];
  }

  // نطق الكلمة عند الضغط على السماعة
  playAudio(word: string) {
    if (!this.isBrowser || !word) return;
    window.speechSynthesis.cancel();
    
    const textToSpeak = this.cleanWord(word);
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'ar-SA';
    
    if (this.arabicVoice) {
      utterance.voice = this.arabicVoice;
    }
    
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  // إظهار نافذة المعنى عند النقر على الكلمة (بدون صوت تلقائي)
  showMeaning(word: string, event: MouseEvent) {
    const cleaned = this.cleanWord(word);
    if (this.dictionary[cleaned]) {
      this.selectedWord = cleaned;
      
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      
      // تحديد موقع النافذة فوق الكلمة الملموسة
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
}