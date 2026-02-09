import { SuggestionDetailsComponent } from './core/suggestion-details/suggestion-details.component';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component';
import {HomeComponent } from './core/home/home.component';
import {NotFoundComponent } from './core/not-found/not-found.component';

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


//routes=[{path:'home',component:Homecomponent},{path:'',redirectTo:'home',pathMatch="full"}(redirection),{path:'**(qq soit le path ielzemha tji fil le5er bl kol)',component:NotFound}]
const routes: Routes = [

 {path:'', redirectTo:'home', pathMatch:'full'},

 {path:'home', component:HomeComponent},

 {path:'listsugg',component:ListSuggestionComponent},

 {path:'details/:id',component:SuggestionDetailsComponent},
 {path:'**',component:NotFoundComponent},



];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
