import { Routes,provideRouter} from '@angular/router';
import { SightingForm } from './sighting-form/sighting-form';

export const routes: Routes = [
    {
        path:'',
        title:'Submit Sighting',
        component: SightingForm 
    }
];