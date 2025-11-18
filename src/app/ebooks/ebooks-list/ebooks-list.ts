import { Component, OnInit,signal,effect } from '@angular/core';
import { Ebook } from '../ebook';
import { EbookService } from '../ebook-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-ebooks-list',
  standalone : false,
  templateUrl: './ebooks-list.html',
  styleUrl: './ebooks-list.css'
})
export class EbooksList implements OnInit {
  ebooks : Ebook[] = [];
  

  navigateTo = signal<string>('');

  constructor(private ebookSrvc: EbookService, private router: Router) {
    
    effect(() => {
      const route = this.navigateTo();
      if (route) {
        this.router.navigate([route]);
      }
    });
  }

  goTo(route: string) {
    this.navigateTo.set(route);
  }

  ngOnInit(): void {
    this.ebooks = this.ebookSrvc.getEbooks();
    this.ebookSrvc.ebooksUpdated.subscribe((ebooks) => {
    this.ebooks = ebooks;
    });
  }
deleteEbook(id: number) {
  this.ebookSrvc.deleteEbook(id);
}
}
