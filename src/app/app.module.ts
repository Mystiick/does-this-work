import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';          // [(ngModel)]
import { CommonModule } from '@angular/common';       // number pipe

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, FormsModule, CommonModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
