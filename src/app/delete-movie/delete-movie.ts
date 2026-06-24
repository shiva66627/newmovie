import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IMovie } from '../models/movie';
import { Movie} from '../services/movie';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-delete-movie',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './delete-movie.html',
  styleUrl: './delete-movie.css',
})
export class DeleteMovie implements OnInit {

    id!: number;
    movie!: IMovie;
  
    constructor(
      private activatedRoute: ActivatedRoute,
      private service: Movie,
      private router: Router
    ) {}
      ngOnInit(): void {

    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));

    this.movie= this.service.getMovies().find(
      m => m.movieId == this.id
    )!;
  }
deleteMovie() {

    this.service.deleteMovie(this.id);

    alert("Genre Deleted Successfully");

    this.router.navigate(['/Viewmovie']);
  }

  cancel() {
    this.router.navigate(['/Viewmovie']);
  }
}
