import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequestDto } from '../models/LoginRequest';
import { LoginResponseDto } from '../models/LoginResponse';

@Injectable({
  providedIn: 'root',
})
export class UserServiceService {
  apiUrl: string = 'https://localhost:7064/api/Auth';

  constructor(private http: HttpClient) {}

  //All the methods for User
  loginUser(loginRequestDto: LoginRequestDto) : Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(this.apiUrl + '/login', loginRequestDto);
  }

  saveToken(loginResponseDto: LoginResponseDto) {
    //Get the Payload from the Token - save token
    localStorage.setItem('token', loginResponseDto.token);

    //decode the token
    const payloadBase64 = loginResponseDto.token.split('.')[1];
    const decodedPayload = JSON.parse(atob(payloadBase64));

    console.log('token saved!')
    console.log(decodedPayload)
    console.log(decodedPayload["role"]);

    //save the role in localStorage
    localStorage.setItem('role', decodedPayload["role"] )
    console.log(decodedPayload["email"]);
    console.log(decodedPayload["name"]);
    console.log(decodedPayload["MyClaim"]);
  }

  getRole() {
    let role = localStorage.getItem('role');
    return role;
  }

  getToken(): string | null {
    let token = localStorage.getItem('token');
    return token;
  }
}
