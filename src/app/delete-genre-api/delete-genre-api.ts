import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IGenre } from '../models/genre';
import { Api } from '../services/api';

@Component({
  selector: 'app-delete-genre-api',
  standalone: true,
  imports: [],
  templateUrl: './delete-genre-api.html',
  styleUrl: './delete-genre-api.css'
})
export class DeleteGenreApi implements OnInit {
  id!: number;
  genre: IGenre = { genreId: 0, genreCode: '', genreDesc: '' };

  constructor(
    private activatedRoute: ActivatedRoute,
    private service: Api,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.service.getGenreById(this.id).subscribe({
      next: (data) => {
        this.genre = data;
      },
      error: (err) => {
        console.error('Error fetching genre', err);
      }
    });
  }

  deleteGenre() {
    this.service.deleteGenre(this.id).subscribe({
      next: () => {
        alert("Genre Deleted Successfully");
        this.router.navigate(['/ViewgenreApi']);
      },
      error: (err) => {
        console.error('Error deleting genre', err);
        alert("Failed to delete genre: " + (err.error?.message || err.message || JSON.stringify(err)));
      }
    });
  }

  cancel() {
    this.router.navigate(['/ViewgenreApi']);
  }
}
