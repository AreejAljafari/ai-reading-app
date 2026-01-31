import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TextAnalyzerComponent } from './text-analyzer/text-analyzer.component'; // 1. استيراد المكون

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TextAnalyzerComponent], // 2. إضافته في المصفوفة
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ai-reading-app';
}