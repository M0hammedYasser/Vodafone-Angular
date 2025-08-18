import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";
import {EmployeesService} from "../../../service/employees/employees.service";
import {Employee} from "../../../model/employee";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent {

  employee: Employee = {
    firstName: '',
    lastName: '',
    email: '',
    position: ''
  };
  isEdit: boolean = false;
  id?: number;

  constructor(
    private employeeService: EmployeesService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.employeeService.getById(this.id).subscribe({
        next: (data) => this.employee = data,
        error: (err) => console.error('Error fetching employee:', err)
      });
    }
  }

  onSubmit() {
    if (this.isEdit && this.id) {
      this.employeeService.update(this.id, this.employee).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: (err) => console.error('Error updating employee:', err)
      });
    } else {
      this.employeeService.create(this.employee).subscribe({
        next: () => this.router.navigate(['/employees']),
        error: (err) => console.error('Error creating employee:', err)
      });
    }
  }

}
