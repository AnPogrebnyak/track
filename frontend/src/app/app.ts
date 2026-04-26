import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('frontend');
  message = signal<string | null>(null);

  constructor(private api: Api) {}

  ngOnInit() {
    this.api.getHello().subscribe({
      next: (res) => this.message.set(res.message),
      error: (err) => console.error('Error fetching data:', err),
    });
  }
}
