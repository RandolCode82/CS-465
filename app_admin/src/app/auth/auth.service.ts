import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { User } from './user';



@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private tokenKey = 'travlr-token';
    private apiBase = 'http://localhost:3000/api';

    constructor(private http: HttpClient) {}

    setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    clearToken(): void {
        localStorage.removeItem(this.tokenKey);
    }

    isLoggedIn(): boolean {
        const token = this.getToken();
        return !!token;
    }

    getUser(): any {
        const token = this.getToken();
        if (!token) return null;

        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload;
    }

    login(credentials: { email: string; password: string }) {
        return this.http
          .post<{ token: string }>('${this.apiBase}/login', credentials)
          .pipe(
            tap(res => this.setToken(res.token))
          );
    }

    logout(): void {
        this.clearToken();
    }

    register(data: { name: string; email: string; password: string }) {
        return this.http
          .post<{ token: string }>('${this.apiBase}/register', data)
          .pipe(
            tap(res => this.setToken(res.token))
          );
    }
}

