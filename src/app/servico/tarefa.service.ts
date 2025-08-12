import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { first, Observable, tap } from 'rxjs';

import { Tarefa } from '../model/Tarefa';
import { TarefaPage } from '../model/TarefaPage';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private url:string = 'http://localhost:8080/tarefas';

  constructor(private http:HttpClient) { }

  all(idProjeto = 0, page = 0, size = 10) {
    if(idProjeto > 0) {
      return this.http.get<TarefaPage>(this.url, {params: { idProjeto, page, size }});
    } else {
      return this.http.get<TarefaPage>(this.url, {params: { page, size }});
    }
  }

  save(obj:Tarefa):Observable<Tarefa> {
    console.log(obj);
    return this.http.post<Tarefa>(this.url, obj);
  }

  delete(id:number) {
    return this.http.delete(this.url + "/" + id);
  }

}

