import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  desabilitaBotao = false;

  cardList = [
    {
      planType: 'Pro',
      planPrice: 29.90,
      cardStyle: 'green' as 'green'
    },
    {
      planType: 'Plus',
      planPrice: 49.90,
      cardStyle: 'blue' as 'blue'
    }
  ]

  handleClick() {
    alert('Botão clicado!');
  }

  onButtonClicked() {
    alert('Inscrito com sucesso!');
  }
}
