import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';


@Component({
  selector: 'app-eye-candy',
  imports: [MatFormFieldModule, MatSelectModule],
  templateUrl: './eye-candy.html',
  styleUrl: './eye-candy.css',
})
export class EyeCandy {

}
