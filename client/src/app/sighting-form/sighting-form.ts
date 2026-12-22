import { Component } from '@angular/core';
import { ReactiveFormsModule,FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-sighting-form',
  imports: [ReactiveFormsModule],
  templateUrl: './sighting-form.html',
  styleUrl: './sighting-form.scss',
})
export class SightingForm {
  sightingForm = new FormGroup({
    sightingGuess: new FormControl('')
  });
  handleSubmit(){
      alert(this.sightingForm.value.sightingGuess)
    };
}
