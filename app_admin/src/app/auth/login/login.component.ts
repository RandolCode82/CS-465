import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../auth.service";

@Component({
    selector: 'app-login',
    standalone: true,
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    imports: [CommonModule, FormsModule]
})

export class LoginComponent {

    email = '';
    password = '';
    errorMessage ='';

    constructor(
        private authService: AuthService,
        private router: Router
    ) {}

    login(): void {
        this.errorMessage = '';

        this.authService.login({
            email: this.email,
            password: this.password
        }).subscribe({
            next: () => {
                this.router.navigate(['/']);
            },
            error: () => {
                this.errorMessage = 'Invalid email or password';
            }
        });
    }
}