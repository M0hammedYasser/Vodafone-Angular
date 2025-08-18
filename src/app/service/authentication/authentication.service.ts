import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {AuthenticationRequest} from "../../model/authentication-request";
import {environment} from "../../../environments/environment";
import {User} from "../../model/user";

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private isLoggedIn = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {
    const token = sessionStorage.getItem('token');
    if (token) {
      this.isLoggedIn.next(true);
    }
  }

  isAuthenticated(): Observable<boolean> {
    return this.isLoggedIn.asObservable();
  }

  signIn(request: AuthenticationRequest) {
    return this.http.post<any>(`${environment.url}login`, request)
  }

  register(user: User) {
    return this.http.post<any>(`${environment.url}register`, user)
  }

  login(token: string) {
    sessionStorage.setItem('token', token);
    this.isLoggedIn.next(true);
  }

  logout() {
    sessionStorage.removeItem('token');
    this.isLoggedIn.next(false);
  }





}
