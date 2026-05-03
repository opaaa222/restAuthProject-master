import { Component, effect, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../Services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  constructor(private auth:Auth){
    effect(() => {
      this.isAuthorized.set(this.auth.authorized())
    }
  )
    
  }
  isAuthorized = signal(false)
  logout(){
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    this.auth.unauthorize()
  }
}
