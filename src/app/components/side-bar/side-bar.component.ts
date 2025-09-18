import { Component } from '@angular/core';
import { StyleService } from 'src/app/services/style.service';

@Component({
  selector: 'side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent {
  constructor(public styleService: StyleService){}
}
