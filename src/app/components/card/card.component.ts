import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
@Input({required: true}) planType: string = '';
@Input({required: true}) planPrice: number = 0;

@Input({required: true})
cardStyle: 'blue' | 'green' = 'blue'

@Output() buttonClicked = new EventEmitter<void>();

onSubscribe() {
  this.buttonClicked.emit();
}
}
