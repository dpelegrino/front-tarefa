import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TarefaComponent } from './tarefa/tarefa.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TarefaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'api-tarefa';
}
