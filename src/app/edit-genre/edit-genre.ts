import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IGenre } from '../models/genre';
import { GenreService } from '../services/genre';

@Component({
  selector: 'app-edit-genre',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-genre.html',
  styleUrl: './edit-genre.css'
})
export class EditGenre implements OnInit {

  id!: number;
  genre!: IGenre;
 // Reactive Form
  genreForm = new FormGroup({
    genreId: new FormControl(0),
    genreCode: new FormControl('', [
      Validators.required,
      Validators.pattern('[A-Za-z]{3}')
    ]),
    genreDesc: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ])
  });

  constructor(
    private activatedRoute: ActivatedRoute,
    private service: GenreService,
    private router: Router
  ) {}

  ngOnInit(): void {
// Get the id from the Route
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
// Check if any genre exists with the id
    this.genre = this.service.getGenres().find(
      g => g.genreId === this.id
    )!;
// if genre exits,intialize the form values teh formValues with the genre details
    if (this.genre) {
      this.genreForm.setValue({
        genreId: this.genre.genreId,
        genreCode: this.genre.genreCode,
        genreDesc: this.genre.genreDesc
      });
    }
  }

  editGenre() {

    this.service.editGenre(
      this.id,
      this.genreForm.value as IGenre
    );

    alert("Genre Updated Successfully");

    this.router.navigate(['/Viewgenre']);
  }

  get genreId(): FormControl {
    return this.genreForm.controls['genreId'] as FormControl;
  }

  get genreCode(): FormControl {
    return this.genreForm.controls['genreCode'] as FormControl;
  }

  get genreDesc(): FormControl {
    return this.genreForm.controls['genreDesc'] as FormControl;
  }
}