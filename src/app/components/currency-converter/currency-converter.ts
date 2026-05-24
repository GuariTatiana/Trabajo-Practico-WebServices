import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyService } from '../../services/currency';

interface Currency {
  code: string;
  name: string;
}

@Component({
  selector: 'app-currency-converter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './currency-converter.html',
  styleUrls: ['./currency-converter.css']
})
export class CurrencyConverterComponent implements OnInit {
  currencies: Currency[] = [];
  loading = true;
  errorMessage = '';

  fromCurrency = 'USD';
  toCurrency = 'EUR';
  amount = 1;
  result: number | null = null;
  rate: number | null = null;
  converting = false;

  constructor(private currencyService: CurrencyService) {}

  ngOnInit(): void {
    this.loadCurrencies();
  }

  loadCurrencies(): void {
    console.log('🔍 Cargando monedas...');
    
    this.currencyService.getCurrencies().subscribe({
      next: (data: any) => {
        console.log('📦 Respuesta:', data);
        
        
        if (data.success && data.currencies) {
          this.currencies = Object.entries(data.currencies).map(([code, name]) => ({
            code: code,
            name: name as string
          })).sort((a, b) => a.code.localeCompare(b.code));
          
          console.log(`✅ ${this.currencies.length} monedas cargadas`);
          console.log('📋 Primeras:', this.currencies.slice(0, 5));
          
          this.loading = false;
          this.convert();
        } else {
          this.errorMessage = 'No se pudieron cargar las monedas';
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('❌ Error:', err);
        this.errorMessage = `Error: ${err.status} - ${err.message}`;
        this.loading = false;
      }
    });
  }

  convert(): void {
    if (!this.amount || this.amount <= 0) {
      this.result = null;
      return;
    }

    this.converting = true;
    
    this.currencyService.convertCurrency(this.fromCurrency, this.toCurrency, this.amount).subscribe({
      next: (data) => {
        console.log('📦 Conversión:', data);
        
        if (data.success) {
          this.result = data.result;
          this.rate = data.info?.rate;
        } else {
          this.errorMessage = 'Error en la conversión';
        }
        this.converting = false;
      },
      error: (err) => {
        console.error('❌ Error conversión:', err);
        this.errorMessage = 'Error al convertir';
        this.converting = false;
      }
    });
  }

  swapCurrencies(): void {
    const temp = this.fromCurrency;
    this.fromCurrency = this.toCurrency;
    this.toCurrency = temp;
    this.convert();
  }
}