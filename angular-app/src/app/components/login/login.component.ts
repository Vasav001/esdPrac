import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  name = '';
  password = '';
  message = '';

  constructor(private auth: AuthService){}

  login(){
    const success = this.auth.login(this.name, this.password)
    if(success) this.message = 'Login successful'
    else this.message = 'invalid creds' 
  }
}
