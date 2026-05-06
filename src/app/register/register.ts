import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../Services/api';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  code = '';
  email = '';
  showInput = false; // თავიდან დამალულია

  constructor(private api: Api) {}

  register(data: any) {
    this.api.register(data).subscribe({
      next: (res: any) => {
        this.showInput = true; // გამოჩნდება კოდის ველი
        alert('Verification code sent to your email.');
      },
      error: error => {
        alert(error.error?.message || 'Registration failed');
      }
    });
  }

  verify() {
    this.api.verify({ email: this.email, code: this.code }).subscribe({
      next: (res: any) => {
        alert('User verified successfully. You can now log in.');
      },
      error: error => {
        alert(error.error?.message || 'Verification failed');
      }
    });
  }
}