import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf } from '@angular/common';
import { Consultant } from '../../../core/models/consultant.model';

@Component({
  selector: 'app-consultant-item',
  standalone: true,
  imports: [NgIf],
  templateUrl: './consultant-item.component.html'
})
export class ConsultantItemComponent {
  @Input() consultant!: Consultant;
  @Input() canEdit = false;
  @Output() edit = new EventEmitter<Consultant>();
  @Output() remove = new EventEmitter<Consultant>();
}
