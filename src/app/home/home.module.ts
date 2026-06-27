import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    HomeComponent
  ],
  imports: [
    CommonModule,
    RouterModule 
  ],
  exports: [
    // Export HomeComponent so it can be used in other modules
    HomeComponent
  ]
})

export class HomeModule { }
