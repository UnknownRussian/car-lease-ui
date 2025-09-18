import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StyleService } from 'src/app/services/style.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  barProps = {
    color: "black"
  }

  constructor(private styleService: StyleService, private router: Router){}

  burgerMenuClicked(){
    if(this.styleService.isMenuOpen){
      this.barProps.color = "black";
      this.styleService.isMenuOpen = false;
      this.styleService.sidebar.width = "0px";
      this.styleService.body.left = "0";
    } else {
      this.barProps.color = "gray";
      this.styleService.isMenuOpen = true;
      this.styleService.sidebar.width = "200px";
      this.styleService.body.left = "200px";
    }
  }

  goHome(){
    this.styleService.menuBtns.filter(btn => btn.isOnPage == true).forEach(btn => {
      btn.isOnPage = false;
      btn.classes = ["btn"];
    });
    this.styleService.menuBtns.filter(btn => btn.path == "/").forEach(btn => {
      btn.isOnPage = true;
      btn.classes = ["btn", "selected"];
    });
    this.router.navigate(['/']);
  }

  goToProfilePage(){
    this.styleService.menuBtns.filter(btn => btn.isOnPage == true).forEach(btn => {
      btn.isOnPage = false;
      btn.classes = ["btn"];
    });
    this.styleService.menuBtns.filter(btn => btn.path == "/profile").forEach(btn => {
      btn.isOnPage = true;
      btn.classes = ["btn", "selected"];
    });
    this.router.navigate(['/profile']);
  }
}
