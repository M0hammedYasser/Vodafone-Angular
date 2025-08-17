import { Routes } from '@angular/router';
import {LoginComponent} from "./component/login/login.component";
import {RegisterComponent} from "./component/register/register.component";
import {ShowEmployeeComponent} from "./component/employee/show-employee/show-employee.component";
import {authGuard} from "./guards/auth-guard.guard";
import {EmployeeFormComponent} from "./component/employee/employee-form/employee-form.component";

export const routes: Routes = [

  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'employees', component: ShowEmployeeComponent , canActivate: [authGuard]},
  { path: 'employees/new', component: EmployeeFormComponent, canActivate: [authGuard] },
  { path: 'employees/edit/:id', component: EmployeeFormComponent, canActivate: [authGuard] },

  {path: '**', redirectTo: 'login'}
];
