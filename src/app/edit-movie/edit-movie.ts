import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IMovie } from '../models/movie';
import { Movie } from '../services/movie';

@Component({
  selector: 'app-edit-movie',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-movie.html',
  styleUrl: './edit-movie.css',
})
export class EditMovie implements OnInit {
   id!: number;
    movie!: IMovie;
    movieForm: FormGroup = new FormGroup({
  movieId: new FormControl(0),
  movieTitle: new FormControl('', Validators.required),
  movieGenre: new FormControl('', Validators.required),
  movieRating: new FormControl(0),
  movieReleaseDate: new FormControl('', Validators.required),
  movieEarnings: new FormControl(0)
});
constructor(
    private activatedRoute: ActivatedRoute,
    private service: Movie,
    private router: Router
  ) {}
  ngOnInit(): void {
// Get the id from the Route
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
// Check if any genre exists with the id
    this.movie = this.service.getMovies().find(
      m => m.movieId === this.id
    )!;
// if genre exits,intialize the form values teh formValues with the genre details
    if (this.movie) {
      this.movieForm.setValue({
        movieId: this.movie.movieId,
        movieTitle:this.movie.movieTitle,
        movieGenre:this.movie.movieGenre,
        movieRating:this.movie.movieRating,
        movieReleaseDate:this.movie.movieReleaseDate,
        movieEarnings:this.movie.movieEarnings
      });
    }
  }
  editMovie() {
  
      this.service.editMovie(
        this.id,
        this.movieForm.value as IMovie
      );
  
      alert("Movie Updated Successfully");
  
      this.router.navigate(['/Viewmovie']);
    }
     get movieId(): FormControl {
    return this.movieForm.controls['movieId'] as FormControl;
  }

  get movieTitle(): FormControl {
    return this.movieForm.controls['movieTitle'] as FormControl;
  }

  get movieGenre(): FormControl {
    return this.movieForm.controls['movieGenre'] as FormControl;
  }
  get movieRating(): FormControl {
    return this.movieForm.controls['movieRating'] as FormControl;
  }
get movieReleaseDate(): FormControl {
    return this.movieForm.controls['movieReleaseDate'] as FormControl;
  }
  get movieEarnings(): FormControl {
    return this.movieForm.controls['movieEarnings'] as FormControl;
  }
}
