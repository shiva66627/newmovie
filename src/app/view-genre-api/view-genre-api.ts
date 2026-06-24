import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IGenre } from '../models/genre';
import { Api } from '../services/api';
import { CommonModule } from '@angular/common';
// Add this import line:
import { Observable, of } from 'rxjs';
 
@Component({
  selector: 'app-view-genre-api',
  imports: [RouterLink, CommonModule],
  templateUrl: './view-genre-api.html',
  styleUrl: './view-genre-api.css',
})
export class ViewGenreApi implements OnInit {
  genres$: Observable<IGenre[]> = of([]);
 
  constructor(private service: Api) {}
 
  ngOnInit() {
    this.genres$ = this.service.getGenres();
  }
}