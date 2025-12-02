import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-notification',
  imports: [],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {

  private _paragraph = '';

  /**
   *
   */
  @Input()
  public get paragraph(): string {
    return this._paragraph;
  }
  public set paragraph(paragraph: string | null) {
    if (paragraph === null) {
      this._paragraph = '';
    } else {
      this._paragraph = paragraph.trim();
    }
  }
}
