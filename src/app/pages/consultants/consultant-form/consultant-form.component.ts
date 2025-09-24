import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ConsultantService } from '../../../core/services/consultant.service';
import { Consultant } from '../../../core/models/consultant.model';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './consultant-form.component.html'
})
export class ConsultantFormComponent implements OnInit {
  editing = false;
  id?: number;

  form!: FormGroup; // <<— declare sem inicializar

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: ConsultantService
  ){
    // <<— agora sim cria o form
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      speciality: ['', [Validators.required]],
      rate: [150, [Validators.required, Validators.min(0)]],
      active: [true]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editing = true;
      this.id = +idParam;
      const current = this.svc.getById(this.id);
      if (current) this.form.patchValue(current);
    }
  }

  save() {
    if (this.form.invalid) return;
    const value = this.form.value as Omit<Consultant,'id'>;
    if (this.editing && this.id != null) this.svc.update(this.id, value);
    else this.svc.add(value);
    this.router.navigate(['/consultores']);
  }
}
