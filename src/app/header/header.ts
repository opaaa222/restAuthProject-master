import { Component, computed } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../Services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isAuthorized = computed(() => this.auth.authorized());

  constructor(private auth: Auth, private router: Router) {}

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.auth.unauthorize();
    this.router.navigate(['/login']);
  }
}