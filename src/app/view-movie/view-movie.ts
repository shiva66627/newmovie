import { Component,OnInit} from '@angular/core';
import { IMovie } from '../models/movie';
import { Movie } from '../services/movie';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';


@Component({
  selector: 'app-view-movie',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './view-movie.html',
  styleUrl: './view-movie.css',
    providers: [DatePipe]

})
export class ViewMovie implements OnInit {
  lstmovie: IMovie[] = [];
  
    constructor(private genreService: Movie) {}
  
    ngOnInit(): void {
      this.lstmovie = this.genreService.getMovies();
    }
}
