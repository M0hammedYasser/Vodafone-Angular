import {Component} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {RouterLink} from "@angular/router";
import Swal from "sweetalert2";
import {AuthenticationService} from "../../service/authentication/authentication.service";
import {User} from "../../model/user";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  user = {
    name: '',
    username: '',
    password: '',
    confirmPassword: '' // 👈 only frontend use
  };

  constructor(private authenticationService: AuthenticationService) {}

  register() {
    // Check required fields
    if (!this.user.name || !this.user.username || !this.user.password || !this.user.confirmPassword) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Information',
        text: 'Please fill in all fields before registering.',
        confirmButtonColor: '#007bff'
      });
      return;
    }

    // Check passwords match
    if (this.user.password !== this.user.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Password Mismatch',
        text: 'Passwords do not match!',
        confirmButtonColor: '#007bff'
      });
      return;
    }

    // Create a User object WITHOUT confirmPassword
    const newUser: User = {
      name: this.user.name,
      username: this.user.username,
      password: this.user.password
    };

    // Call API
    this.authenticationService.register(newUser).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Registered Successfully',
          text: `Welcome, ${this.user.name}!`,
          confirmButtonColor: '#007bff'
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Registration Failed',
          text: err.error?.message || 'Something went wrong. Please try again.',
          confirmButtonColor: '#007bff'
        });
      }
    });
  }

}
