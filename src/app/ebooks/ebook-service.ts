import { Injectable } from '@angular/core';
import { Ebook } from './ebook';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class EbookService {
  private ebooks : Ebook[] = [
    {id : 1, title : 'Atomic Habits', author : 'James Clear', price : 30},
    {id : 2, title : 'The slight edge', author : 'Jeff Olsen', price : 25}
  ];
  ebooksUpdated = new Subject<Ebook[]>();
  getEbooks(){
    return [...this.ebooks];
  }

  getLastId(): number{
    return this.ebooks[this.ebooks.length - 1].id
  }

  addEbook(ebook : Ebook) : void{
    this.ebooks = [...this.ebooks, ebook];
  }
  getEbookById(id: number): Ebook | undefined {
    return this.ebooks.find(e => e.id === id);
  }

  editEbook(updated: Ebook): void {
  this.ebooks = this.ebooks.map(e =>
    e.id === updated.id ? updated : e
  );
}

  deleteEbook(id: number): void {
    this.ebooks = this.ebooks.filter(e => e.id !== id);
    this.ebooksUpdated.next([...this.ebooks]);
  }
}
