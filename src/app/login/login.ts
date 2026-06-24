import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserServiceService } from '../services/user-service';
import { LoginResponseDto } from '../models/LoginResponse';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginResponseDto$: Observable<LoginResponseDto> = of();
  loginResponseDtoValue!: LoginResponseDto;

  loginForm: FormGroup = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private service: UserServiceService, private router: Router) {}

  loginUser()
  {
    this.loginResponseDto$ = this.service.loginUser(this.loginForm.value);

    this.loginResponseDto$.subscribe(
      data=>{this.loginResponseDtoValue = data;
        console.log(this.loginResponseDtoValue);
        //Save token
        this.service.saveToken(this.loginResponseDtoValue);
        this.router.navigate(['home']);}
       , err=> console.log(err)) ;
  }

  // Getters for the Form
  get userName(): FormControl {
    return this.loginForm.controls['userName'] as FormControl;
  }

  get password(): FormControl {
    return this.loginForm.controls['password'] as FormControl;
  }
}
