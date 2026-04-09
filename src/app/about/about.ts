import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  constructor(private router: Router) {}

  goToHome() {
    this.router.navigate(['/home']); // navigate to Home page
  }
  goToUserDetails()
    {

      this.router.navigate(['/user-details']);
    }
Name="Rahul yadav"
contactNumber=1234567890;
email="rahul.yadav@example.com";
address="123 Main Street, City, Country";


}
