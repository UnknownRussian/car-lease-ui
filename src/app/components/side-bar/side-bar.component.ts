import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StyleService } from 'src/app/services/style.service';

@Component({
  selector: 'side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent {

  constructor(public styleService: StyleService, private router: Router){}

  goTo(btn: any){
    this.styleService.menuBtns.filter(btn => btn.isOnPage = true).forEach(btn => {
      btn.classes = ["btn"];
      btn.isOnPage = false;
    })

    btn.classes = ["btn", "selected"];
    btn.isOnPage = true;
    this.router.navigate([btn.path]);
  }
}
