import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { IGenre } from '../models/genre';
import { GenreService } from '../services/genre';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-genre',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-genre.html',
  styleUrl: './add-genre.css'
})
export class AddGenre {

  constructor(private genreService: GenreService, private router: Router) {}

  genreForm: FormGroup = new FormGroup({
    genreId: new FormControl(0),
    genreCode: new FormControl('', [
      Validators.required,
      Validators.pattern('^[A-Za-z]{3}$')
    ]),
    genreDesc: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ])
  });

  addGenre() {
    if (this.genreForm.valid) {

      const newGenre = this.genreForm.value as IGenre;

      // ✅ IMPORTANT LINE
      this.genreService.addGenre(newGenre);

      console.log('Added Genre:', newGenre);

      alert("Genre Added Successfully");

      this.genreForm.reset({
        genreId: 0,
        genreCode: '',
        genreDesc: ''
      });

      // Navigate to View Genre to show the newly added genre
      this.router.navigate(['/Viewgenre']);
    }
  }

  get genreCode(): FormControl {
    return this.genreForm.controls['genreCode'] as FormControl;
  }

  get genreDesc(): FormControl {
    return this.genreForm.controls['genreDesc'] as FormControl;
  }
}