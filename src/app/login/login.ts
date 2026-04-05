import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html'
})
export class Login {

  email = '';
  password = '';

  loginUser() {
    if (this.email === 'admin@gmail.com' && this.password === 'admin') {
      localStorage.setItem('role', 'admin');
      window.location.href = '/admin';
    } else {
      localStorage.setItem('role', 'user');
      window.location.href = '/form';
    }
  }
}