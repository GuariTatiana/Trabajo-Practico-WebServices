import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { QrService } from '../../services/qr';

@Component({
  selector: 'app-qr-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './qr-generator.html',
  styleUrls: ['./qr-generator.css']
})
export class QrGeneratorComponent {
  textToEncode = 'https://github.com/tu-usuario';
  qrCodeUrl: SafeUrl | null = null;
  loading = false;
  errorMessage = '';
  selectedSize = 200;

  sizes = [
    { value: 150, label: 'Pequeño (150x150)' },
    { value: 200, label: 'Mediano (200x200)' },
    { value: 300, label: 'Grande (300x300)' },
    { value: 500, label: 'Extra grande (500x500)' }
  ];

  constructor(
    private qrService: QrService,
    private sanitizer: DomSanitizer
  ) {}

  generateQR(): void {
    if (!this.textToEncode.trim()) {
      this.errorMessage = 'Por favor, ingresa un texto o URL';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.qrCodeUrl = null;

    this.qrService.generateQR(this.textToEncode, this.selectedSize).subscribe({
      next: (base64Image) => {
        this.qrCodeUrl = this.sanitizer.bypassSecurityTrustUrl(base64Image);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.errorMessage = 'Error al generar el código QR. Intenta nuevamente.';
        this.loading = false;
      }
    });
  }

  downloadQR(): void {
    if (this.qrCodeUrl) {
      const link = document.createElement('a');
      link.download = 'codigo-qr.png';
      link.href = this.qrCodeUrl as string;
      link.click();
    }
  }
}