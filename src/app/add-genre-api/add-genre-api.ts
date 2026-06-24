import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IGenre } from '../models/genre';
import { Api } from '../services/api';

@Component({
  selector: 'app-add-genre-api',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './add-genre-api.html',
  styleUrl: './add-genre-api.css'
})
export class AddGenreApi {
  genre: IGenre = { genreId: 0, genreCode: '', genreDesc: '' };

  constructor(private service: Api, private router: Router) {}

  addGenre() {
    this.service.addGenre(this.genre).subscribe({
      next: () => {
        alert("Genre Added Successfully");
        this.router.navigate(['/ViewgenreApi']);
      },
      error: (err) => {
        console.error('Error adding genre', err);
        alert("Failed to add genre");
      }
    });
  }
}
