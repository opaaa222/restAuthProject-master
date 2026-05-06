import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Api } from '../Services/api';
import { FormsModule } from '@angular/forms';
import { Auth } from '../Services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private api: Api, private router: Router, private auth: Auth) {}
  
  login(data: any) {
    this.api.login(data).subscribe({
      next: (res: any) => {
        alert('User logged in successfully');
        localStorage.setItem('refreshToken', res.data.refreshToken);
        localStorage.setItem('accessToken', res.data.accessToken);
        this.auth.authorize();
        this.router.navigate(['/home']); 
      },
      error: error => {
        alert(error.error?.message || 'Login failed');
      }
    });  
  }
}