import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tarefa } from '../model/Tarefa';
import { TarefaService } from '../servico/tarefa.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { Projeto } from '../model/Projeto';
import { Status } from '../model/Status';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { TarefaPage } from '../model/TarefaPage';


@Component({
  selector: 'app-tarefa',
  imports: [CommonModule, FormsModule, MatTableModule, MatSelectModule, MatIconModule, MatPaginator, MatPaginatorModule],
  templateUrl: './tarefa.component.html',
  styleUrl: './tarefa.component.css'
})
export class TarefaComponent implements AfterViewInit {
  displayedColumns = ['id', 'titulo', 'descricao', 'status', 'dataCriacao', 'projeto', 'actions'];
  dataSource = new MatTableDataSource<Tarefa>();

  tarefas: TarefaPage | undefined;

  projetos: Projeto[] = [
    {id: 1, nome: 'Projeto A'},
    {id: 2, nome: 'Projeto B'},

  ];

  statusList: Status[] = [
    {nome: 'ABERTA'},
    {nome: 'CONCLUIDA'}
  ]


  @ViewChild(MatPaginator) paginator!: MatPaginator;

  pageIndex = 0;
  pageSize = 10;
  idProjeto = 0;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  tarefa = new Tarefa();

  constructor(private servico:TarefaService) {
    this.servico.all().subscribe(t => {
      this.dataSource = new MatTableDataSource<Tarefa>(t.tarefas)
      this.tarefas = t});
  }

  save():void {
    if(this.tarefa.status == '') {
      alert('Status deve ser selecionado!')
    } else if(this.tarefa.idProjeto == 0) {
      alert('Projeto deve ser selecionado!')
    } else if(this.tarefa.titulo == '') {
      alert('Titulo deve ser selecionado!')
    } else {
       this.servico.save(this.tarefa)
    .subscribe(retorno => {
      this.tarefa = new Tarefa();
      alert('Tarefa cadastrada com sucesso!');
      this.refresh();
    });
    }
  }

  delete(tarefa: Tarefa):void {
    this.servico.delete(tarefa.id)
    .subscribe(retorno => {
      alert('Tarefa removida com sucesso!');
      this.refresh();
    });
  }

  filtrar(pageEvent: PageEvent = {length: 0, pageIndex: 0, pageSize: 10}) {
     this.servico.all(this.idProjeto, pageEvent.pageIndex, pageEvent.pageSize).subscribe(t => {
      this.dataSource = new MatTableDataSource<Tarefa>(t.tarefas)
      this.tarefas = t});
  }

  refresh(pageEvent: PageEvent = {length: 0, pageIndex: 0, pageSize: 10}) {
    this.tarefa = new Tarefa();
    this.servico.all(pageEvent.pageIndex, pageEvent.pageSize).subscribe(t => this.dataSource = new MatTableDataSource<Tarefa>(t.tarefas));

  }
}
