import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IGenre } from '../models/genre';
import { Api } from '../services/api';

@Component({
  selector: 'app-edit-genre-api',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './edit-genre-api.html',
  styleUrl: './edit-genre-api.css'
})
export class EditGenreApi implements OnInit {
  id!: number;
  
  genreForm = new FormGroup({
    genreId: new FormControl(0),
    genreCode: new FormControl('', [Validators.required]),
    genreDesc: new FormControl('', [Validators.required])
  });

  constructor(
    private activatedRoute: ActivatedRoute,
    private service: Api,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.service.getGenreById(this.id).subscribe({
      next: (data: any) => {
        console.log('Fetched genre:', data);
        const genreId = data.genreId !== undefined ? data.genreId : data.GenreId;
        const genreCode = data.genreCode !== undefined ? data.genreCode : data.GenreCode;
        const genreDesc = data.genreDesc !== undefined ? data.genreDesc : data.GenreDesc;
        
        this.genreForm.setValue({
          genreId: genreId,
          genreCode: genreCode,
          genreDesc: genreDesc
        });
      },
      error: (err) => {
        console.error('Error fetching genre', err);
      }
    });
  }

  save() {
    if (this.genreForm.valid) {
      this.service.updateGenre(this.id, this.genreForm.value as IGenre).subscribe({
        next: () => {
          alert("Genre Updated Successfully");
          this.router.navigate(['/ViewgenreApi']);
        },
        error: (err) => {
          console.error('Error updating genre', err);
        }
      });
    }
  }

  get genreCode(): FormControl {
    return this.genreForm.controls['genreCode'] as FormControl;
  }

  get genreDesc(): FormControl {
    return this.genreForm.controls['genreDesc'] as FormControl;
  }
}
