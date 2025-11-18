import { Component,signal,effect ,OnInit} from '@angular/core';
import { Ebook } from '../ebook';
import { EbookService } from '../ebook-service';
import { Router, ActivatedRoute} from '@angular/router';
@Component({
  selector: 'app-ebooks-edit',
  standalone : false,
  templateUrl: './ebooks-edit.html',
  styleUrl: './ebooks-edit.css'
})
export class EbooksEdit implements OnInit {
  ebook: Ebook = { id: 0, title: '', author: '', price: 0 };
  navigateTo = signal('');
  

constructor(
    private route: ActivatedRoute,
    private service: EbookService,
    private router: Router
  ) {
    effect(() => {
      const route = this.navigateTo();
      if (route) this.router.navigate([route]);
    });
  }
  ngOnInit(): void {
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const found = this.service.getEbookById(id);

    if (found) {
      
      this.ebook = { ...found };
    }
}
editEbook(): void {
    
    this.service.editEbook(this.ebook);

  
    this.navigateTo.set('/ebooks');
  }
}
