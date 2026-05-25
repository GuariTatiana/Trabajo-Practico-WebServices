import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class QrService {
  private apiUrl = 'https://api.qrserver.com/v1/create-qr-code/';

  constructor(private http: HttpClient) { }

  private blobToBase64(blob: Blob): Observable<string> {
    return new Observable(observer => {
      const reader = new FileReader();
      reader.onloadend = () => {
        observer.next(reader.result as string);
        observer.complete();
      };
      reader.onerror = (err) => observer.error(err);
      reader.readAsDataURL(blob);
    });
  }

  generateQR(data: string, size: number = 200): Observable<string> {
    const params = new HttpParams()
      .set('size', `${size}x${size}`)
      .set('data', data)
      .set('format', 'png');

    return this.http.get(this.apiUrl, { params, responseType: 'blob' }).pipe(
      switchMap(blob => this.blobToBase64(blob))
    );
  }
}