import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink} from '@angular/router';
import { RouterModule } from '@angular/router'

@Component({
  selector: 'app-signup',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    CommonModule,
    RouterLink,
    RouterModule
  ],
  templateUrl: './signup.component.html',
  })
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],              
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    
  }
  onSubmit(): void {
    console.log('Submit button clicked');
  
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
  
    const user = this.signupForm.value;
    localStorage.setItem('user', JSON.stringify(user));
  
    alert('Account created successfully!');
    this.router.navigate(['/login']);
  }
}  















