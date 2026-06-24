import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IGenre } from '../models/genre';
import { GenreService } from '../services/genre';

@Component({
  selector: 'app-delete-genre',
  standalone: true,
  imports: [],
  templateUrl: './delete-genre.html',
  styleUrl: './delete-genre.css'
})
export class DeleteGenre implements OnInit {

  id!: number;
  genre!: IGenre;

  constructor(
    private activatedRoute: ActivatedRoute,
    private service: GenreService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));

    this.genre = this.service.getGenres().find(
      g => g.genreId == this.id
    )!;
  }

  deleteGenre() {

    this.service.deleteGenre(this.id);

    alert("Genre Deleted Successfully");

    this.router.navigate(['/Viewgenre']);
  }

  cancel() {
    this.router.navigate(['/Viewgenre']);
  }
}