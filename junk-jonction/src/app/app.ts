import { Component } from '@angular/core';
import { DeclarePollutionComponent } from '../components/declare-pollution/declare-pollution.component';
import { SignupFormComponent } from '../components/signup-form/signup-form.component';
import { PollutionList } from '../components/pollution-list/pollution-list';

@Component({
  selector: 'app-root',
  imports: [DeclarePollutionComponent, PollutionList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = 'Junk Junction';
  showPollutionList: boolean = false;

  togglePollutionList() {
    this.showPollutionList = !this.showPollutionList;
  }
}
