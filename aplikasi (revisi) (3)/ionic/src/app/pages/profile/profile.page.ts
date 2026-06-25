import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {

  user: any;
  progress: any;
  
  // URL Produksi Backend Laravel (Sudah diubah ke Domain Utama)
  private baseUrl = 'https://smartkoritalk.my.id/storage/'; 

  constructor(
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef // Memaksa render UI secara instan & real-time
  ) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    // Ambil data user login
    this.api.getUser().subscribe({
      next: (res: any) => {
        if (res && res.photo) {
          // 1. Cek jika photo dari backend belum berformat URL penuh (http:// atau https://)
          if (!res.photo.startsWith('http://') && !res.photo.startsWith('https://')) {
            
            // Bersihkan prefix 'storage/' di awal string jika Laravel mengembalikannya (misal: 'storage/profiles/abc.png')
            const cleanPath = res.photo.replace(/^storage\//, '');
            
            // Gabungkan menjadi URL mutlak yang valid dengan domain utama
            res.photo = this.baseUrl + cleanPath;
          } else {
            // JAGA-JAGA: Jika Laravel mengirimkan URL utuh tetapi masih membawa subdomain 'api.', 
            // kita ganti secara realtime di frontend agar seragam memakai domain utama.
            res.photo = res.photo.replace('https://api.smartkoritalk.my.id', 'https://smartkoritalk.my.id');
          }
        }
        
        this.user = res;
        this.cdr.detectChanges(); // Pastikan UI langsung memperbarui elemen <img>
      },
      error: (err) => {
        console.error('Gagal memuat profil user:', err);
      }
    });

    // Ambil data progress belajar
    this.api.getProgress().subscribe({
      next: (res: any) => {
        this.progress = res;
        this.cdr.detectChanges(); // Sinkronisasi stats (Level, XP, Streak) ke layar
      },
      error: (err) => {
        console.error('Gagal memuat progress belajar:', err);
      }
    });
  }

  // PROSES UNGGAH FOTO
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    // 1. TAMPILKAN PRATINJAU SECARA INSTAN (Sisi Klien menggunakan Base64)
    const reader = new FileReader();
    reader.onload = () => {
      if (!this.user) {
        this.user = {};
      }
      this.user.photo = reader.result as string; // Set gambar ke Base64 lokal
      this.cdr.detectChanges(); // Paksa lingkaran foto langsung memuat gambar baru
    };
    reader.readAsDataURL(file);

    // 2. KIRIM FILE KE SERVER (Latar Belakang)
    const formData = new FormData();
    formData.append('photo', file);

    this.api.uploadPhoto(formData).subscribe({
      next: (res: any) => {
        alert('Foto berhasil diperbarui!');
        
        // Beri jeda 1.5 detik untuk memastikan server selesai menulis file ke disk 
        // sebelum Ionic meminta data profil yang baru.
        setTimeout(() => {
          this.loadProfile();
        }, 1500);
      },
      error: (err) => {
        console.error('Error saat upload ke hosting:', err);
        alert('Gagal mengunggah foto ke server hosting.');
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('is_logged_in');
    this.router.navigate(['/login']);
  }
}