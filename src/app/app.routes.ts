import { Routes } from '@angular/router';
import { Movies } from './components/movies/movies';
import { CarMakesComponent } from './components/car-makes/car-makes';
import { CurrencyConverterComponent } from './components/currency-converter/currency-converter';
import { TextToSpeechComponent } from './components/text-to-speech/text-to-speech';
import { QrGeneratorComponent } from './components/qr-generator/qr-generator';

export const routes: Routes = [
  { path: '', redirectTo: '/peliculas', pathMatch: 'full' },
  { path: 'peliculas', component: Movies },
  { path: 'car-makes', component: CarMakesComponent },
  { path: 'conversor', component: CurrencyConverterComponent },
  { path: 'texto-audio', component: TextToSpeechComponent },
  { path: 'qr-generator', component: QrGeneratorComponent },
];
