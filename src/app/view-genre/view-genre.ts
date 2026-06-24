import { Component, OnInit } from '@angular/core';
import { IGenre } from '../models/genre';
import { GenreService } from '../services/genre';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-genre',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './view-genre.html',
  styleUrl: './view-genre.css'
})
export class ViewGenre implements OnInit {

  lstGenre: IGenre[] = [];

  constructor(private genreService: GenreService) {}

  ngOnInit(): void {
    this.lstGenre = this.genreService.getGenres();
  }
}