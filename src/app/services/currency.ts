import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  
  private apiKey = 'x4gjYYOGPbhAUq33zYh9a3fjZq6BvOYz';
  private baseUrl = 'https://api.apilayer.com/currency_data';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'apikey': this.apiKey
    });
  }

  // Obtener lista de monedas
  getCurrencies(): Observable<any> {
    return this.http.get(`${this.baseUrl}/list`, { headers: this.getHeaders() });
  }

  // Convertir moneda
  convertCurrency(from: string, to: string, amount: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/convert?from=${from}&to=${to}&amount=${amount}`,
      { headers: this.getHeaders() }
    );
  }
}