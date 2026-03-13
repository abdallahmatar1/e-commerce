import { log } from 'node:console';
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import {
  FormControl,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-forget',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forget.component.html',
  styleUrl: './forget.component.css',
})
export class ForgetComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  step = signal<number>(1);
  email: FormControl = new FormControl('', [Validators.required, Validators.email]);
  code: FormControl = new FormControl('', Validators.required);
  password: FormControl = new FormControl('', Validators.required);
  submitEmail(e: Event): void {
    e.preventDefault();
    if (this.email.valid) {
      const data = {
        email: this.email.value,
      };
      this.authService.forgetPassword(data).subscribe({
        next: (res) => {
          if (res.statusMsg === 'success') {
            this.step.set(2);
          }
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
  submitCode(e: Event): void {
    e.preventDefault();

    if (this.code.valid) {
      const data = {
        resetCode: this.code.value,
      };
      this.authService.verifyPassword(data).subscribe({
        next: (res) => {
          if (res.status === 'Success') {
            this.step.set(3);
          }
        },
      });
    }
  }
  submitPassword(e: Event): void {
    e.preventDefault();
    if (this.password.valid) {
      const data = {
        email: this.email.value,
        newPassword: this.password.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          console.log(res);

          this.router.navigate(['/login']);
        },
      });
    }
  }
}
