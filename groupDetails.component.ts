import { Component } from '@angular/core';

@Component({
  selector: 'group-details',
  templateUrl: 'groupDetails.component.html',
  styleUrl: 'groupDetails.component.css',
})
export class GroupDetailComponent {
  showDescription = false;
  toggleDescription() {
    this.showDescription = !this.showDescription;
  }
}
