import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfilePageComponent } from './components/profile-page/profile-page.component';
import { HomePageComponent } from './components/home-page/home-page.component';
import { CompanyPageComponent } from './components/company-page/company-page.component';
import { VehiclePageComponent } from './components/vehicle-page/vehicle-page.component';

const routes: Routes = [
  { path: '', component: HomePageComponent},
  { path: 'profile', component: ProfilePageComponent},
  { path: 'company', component: CompanyPageComponent},
  { path: 'vehicle', component: VehiclePageComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
