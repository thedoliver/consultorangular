import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  // RouterLink não é usado no template: remova para tirar o warning
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {}

  submit() {
    if (this.form.invalid) return;
    const { email, password } = this.form.value as any;
    try {
      this.auth.login(email, password).subscribe(() =>
        this.router.navigate(['/consultores'])
      );
    } catch (e: any) {
      this.error = e.message ?? 'Falha no login';
    }
  }
}
