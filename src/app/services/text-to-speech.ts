import { Injectable } from '@angular/core';
import { Observable, Observer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TextToSpeechService {
  private synth = window.speechSynthesis;

  generarVoz(texto: string, vozSeleccionada?: string): Observable<void> {
    return new Observable((observer: Observer<void>) => {
      if (!texto || texto.trim() === '') {
        observer.error('No hay texto para leer');
        return;
      }

      // Detener cualquier reproducción en curso
      this.synth.cancel();

      const utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = 'es-ES';
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;

      if (vozSeleccionada) {
        const voces = this.synth.getVoices();
        const voz = voces.find(v => v.name === vozSeleccionada);
        if (voz) utterance.voice = voz;
      }

      utterance.onend = () => {
        observer.next();
        observer.complete();
      };

      utterance.onerror = (event) => {
        observer.error(event);
      };

      this.synth.speak(utterance);
    });
  }

  obtenerVoces(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      if (this.synth.getVoices().length) {
        resolve(this.synth.getVoices());
      } else {
        this.synth.onvoiceschanged = () => {
          resolve(this.synth.getVoices());
        };
      }
    });
  }

  detener(): void {
    this.synth.cancel();
  }
}