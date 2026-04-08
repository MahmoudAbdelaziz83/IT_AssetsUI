import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../../../services/loader/loader.service';


@Component({
  selector: 'app-spinner',
  standalone: false,
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css'],
  encapsulation: ViewEncapsulation.None

})
export class SpinnerComponent {
  isLoading: any;

  constructor(public loader: LoaderService) {
    this.isLoading = this.loader.$isLoading;
  }
}
