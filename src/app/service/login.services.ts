import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiUrl = environment.API_BASE_URL;

  // BehaviorSubject to track login state
  private loggedIn = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, passwordHash: password })
      .pipe(
        tap((res: any) => {
          localStorage.setItem('token', res.token);
          this.loggedIn.next(true); // update login state
        })
      );
  }

  logout() {
    localStorage.removeItem('token');
    this.loggedIn.next(false); // update login state
  }
}
