// The angular-cf-signals-nozone keyed implementation of js-framework-benchmark,
// by Stefan Krause and contributors, Apache License 2.0:
// https://github.com/krausest/js-framework-benchmark/blob/ee78ea9253dc57104e60c4450b74d8c656f6bb8c/frameworks/keyed/angular-cf-signals-nozone/src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { provideZonelessChangeDetection } from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection()
  ]
});
