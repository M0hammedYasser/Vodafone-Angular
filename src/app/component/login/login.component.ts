import { Component } from '@angular/core';
import {AuthenticationRequest} from "../../model/authentication-request";
import {Router, RouterLink} from "@angular/router";
import {AuthenticationService} from "../../service/authentication/authentication.service";
import Swal from 'sweetalert2'
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  auth: AuthenticationRequest = {} as AuthenticationRequest;

  constructor(private service: AuthenticationService, private router: Router) {
  }


  login() {
    this.service.signIn(this.auth).subscribe({
        next: (response) => {
          this.service.login(`Bearer ${response.token}`);
          this.router.navigateByUrl('/employees')
        },
        error: (err) => {
          Swal.fire({
            icon: "error",
            title: `${err.error.message}`,
          });
        }
      }
    )
  }
}
