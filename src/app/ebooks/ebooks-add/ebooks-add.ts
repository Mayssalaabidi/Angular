import { Component ,signal,effect} from '@angular/core';
import { NgForm } from '@angular/forms';
import { EbookService } from '../ebook-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ebooks-add',
  standalone : false,
  templateUrl: './ebooks-add.html',
  styleUrl: './ebooks-add.css'
})
export class EbooksAdd {

  navigateTo = signal('');

constructor(private ebooksSrvc: EbookService, private router: Router) {
  effect(() => {
    const route = this.navigateTo();
    if (route) this.router.navigate([route]);
  });
}

addEbook(f: NgForm){
  const newEbook = {
    id: this.ebooksSrvc.getLastId() + 1,
    title: f.value.title,
    author: f.value.author,
    price: +f.value.price
  };
  this.ebooksSrvc.addEbook(newEbook);

  this.navigateTo.set('/ebooks');

}
}
