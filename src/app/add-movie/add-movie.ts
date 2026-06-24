import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { IMovie} from '../models/movie';
import { Movie } from '../services/movie';
import { Router } from '@angular/router';
@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css',
})
export class AddMovie {
  constructor(private movieService: Movie, private router: Router) {}
movieForm: FormGroup = new FormGroup({
  movieId: new FormControl(0),
  movieTitle: new FormControl('', Validators.required),
  movieGenre: new FormControl('', Validators.required),
  movieRating: new FormControl(0),
  movieReleaseDate: new FormControl('', Validators.required),
  movieEarnings: new FormControl(0)
});
 addMovie() {
    if (this.movieForm.valid) {

      const newMovie = this.movieForm.value as IMovie;

      // ✅ IMPORTANT LINE
      this.movieService.addMovie(newMovie);

      console.log('Added Movie:', newMovie);

      alert("Movie Added Successfully");

      this.movieForm.reset({
        movieId: 0,
  movieTitle: '',
  movieGenre: '',
  movieRating: 0,
  movieReleaseDate: '',
  movieEarnings: 0,
}
      );

      // Navigate to View Genre to show the newly added genre
      this.router.navigate(['/Viewmovie']);
    }
  }
}