import { Component } from '@angular/core';
import { AsyncPipe, NgForOf } from '@angular/common';
import { Router } from '@angular/router';
import { Consultant } from '../../../core/models/consultant.model';
import { ConsultantService } from '../../../core/services/consultant.service';
import { AuthService } from '../../../core/services/auth.service';
import { ConsultantItemComponent } from '../../../shared/components/consultant-item/consultant-item.component';
import { Observable } from 'rxjs';

@Component({
  standalone: true,
  imports: [NgForOf, AsyncPipe, ConsultantItemComponent],
  templateUrl: './consultants-list.component.html'
})
export class ConsultantsListComponent {
  consultants$!: Observable<Consultant[]>;

  // faça isAdmin como getter para não inicializar antes
  get isAdmin() { return this.auth.isAdmin(); }

  constructor(
    private svc: ConsultantService,
    private router: Router,
    private auth: AuthService
  ) {
    this.consultants$ = this.svc.list$;
  }

  onEdit(c: Consultant) {
    if (!this.isAdmin) return;
    this.router.navigate(['/consultores', c.id, 'edit']);
  }

  onRemove(c: Consultant) {
    if (!this.isAdmin) return;
    if (confirm(`Excluir ${c.name}?`)) this.svc.remove(c.id);
  }
}
