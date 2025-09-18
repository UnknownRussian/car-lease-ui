import { Component } from '@angular/core';
import { StyleService } from 'src/app/services/style.service';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.scss']
})
export class BodyComponent {
  constructor(public styleService: StyleService){}
}
