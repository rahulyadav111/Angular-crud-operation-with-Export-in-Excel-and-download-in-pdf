import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `<h1>Angular 21 Routing Demo</h1><router-outlet></router-outlet>`
})

  export class AppComponent {
  protected readonly title = signal('AngularRouting');
}
