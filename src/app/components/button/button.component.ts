import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input({required: true, alias: 'text'}) buttonText: string = '';
  @Input({required: true, alias: 'buttonStyle'}) buttonStyle: 'primary' | 'secondary' = 'primary';
  @Input({alias: 'disabled'}) isDisabled: boolean = false;

  @Output() onClick = new EventEmitter<void>();

  onButtonClick() {
    this.onClick.emit()
  }
}
