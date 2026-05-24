import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextToSpeechService } from '../../services/text-to-speech';

@Component({
  selector: 'app-text-to-speech',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './text-to-speech.html',
  styleUrls: ['./text-to-speech.css']
})
export class TextToSpeechComponent implements OnInit {
  texto = 'Hola, esta es una prueba del conversor de texto a voz.';
  voces: SpeechSynthesisVoice[] = [];
  vozSeleccionada = '';
  reproduciendo = false;

  constructor(private ttsService: TextToSpeechService) {}

  async ngOnInit() {
    this.voces = await this.ttsService.obtenerVoces();
    const vozEspanol = this.voces.find(v => v.lang.startsWith('es'));
    if (vozEspanol) this.vozSeleccionada = vozEspanol.name;
  }

  hablar() {
    this.reproduciendo = true;
    this.ttsService.generarVoz(this.texto, this.vozSeleccionada).subscribe({
      complete: () => this.reproduciendo = false,
      error: (err) => {
        console.error(err);
        this.reproduciendo = false;
      }
    });
  }

  detener() {
    this.ttsService.detener();
    this.reproduciendo = false;
  }
}