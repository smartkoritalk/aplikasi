import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class MusicService {

  audio: HTMLAudioElement | null = null;

  play() {

    if (this.audio) return;

    this.audio = new Audio(
      'assets/audio/bg-music.mp3'
    );

    this.audio.loop = true;

    this.audio.volume = 0.3;

    this.audio.play().catch(err => {
      console.log('Autoplay blocked', err);
    });
  }

  stop() {

    if (!this.audio) return;

    this.audio.pause();

    this.audio.currentTime = 0;

    this.audio = null;
  }

}