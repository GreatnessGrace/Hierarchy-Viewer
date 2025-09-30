import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree-view',
  templateUrl: './tree-view.component.html',
  styleUrls: ['./tree-view.component.scss']
})
export class TreeViewComponent {
  @Input() data!: { [key: string]: string[] };
  @Input() root!: string;

  // recursive helper
  getChildren(node: string): string[] {
    return this.data[node] || [];
  }
}
