import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // Sudah benar menggunakan domain utama tanpa sub-domain
  baseUrl ='https://smartkoritalk.my.id/api';

  constructor(private http: HttpClient, private router: Router) {}

  // Helper untuk mengambil token login global
  getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      })
    };
  }

  login(data: any) {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/register`, data);
  }
 
  forgotPassword(email: string) {
    return this.http.post(`${this.baseUrl}/forgot-password`, { email });
  }

  startQuiz(level: string) {
    return this.http.get(
      `${this.baseUrl}/quiz/start?level=${level}`,
      this.getHeaders()
    );
  }

  // PERBAIKAN: Ditambahkan this.getHeaders() agar kuis tidak terkena error 401 (Unauthorized)
  listeningQuiz(level: string) {
    return this.http.get(
      `${this.baseUrl}/quiz/listening?level=${level}`,
      this.getHeaders()
    );
  }
  
  submitQuiz(data: any) {
    return this.http.post(`${this.baseUrl}/quiz/submit`, data, this.getHeaders());
  }

  uploadPhoto(data: FormData) {
    return this.http.post(
      `${this.baseUrl}/upload-photo`,
      data,
      this.getHeaders() // Lebih ringkas menggunakan fungsi helper getHeaders()
    );
  }

  getProgress() {
    return this.http.get(`${this.baseUrl}/progress`, this.getHeaders());
  }

  getUser() {
    return this.http.get(`${this.baseUrl}/user`, this.getHeaders());
  }
}