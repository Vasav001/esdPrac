import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>hi. Welcome to {{ title }}!</h1>
    <nav>
      <a routerLink="/register"> Register </a>

      |

      <a routerLink="/login"> Login </a>
    </nav>
    <router-outlet />
  `,
  styles: [
    `
      p {
        background-color: red;
      }
    `,
  ],
})
export class AppComponent {
  title = 'angular-app';
}
