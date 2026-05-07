import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  name = '';
  password = '';
  message = '';

  constructor(private auth: AuthService){}

  register(){
    const success = this.auth.register({name: this.name, password: this.password})
    if(success){
      this.message = "Registered successfully"
    }
    else{
      this.message = "Registration failed"
    }
  }
}
