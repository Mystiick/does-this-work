import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';          // [(ngModel)]
import { CommonModule } from '@angular/common';       // number pipe

import { App } from './app';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, FormsModule, CommonModule],
  bootstrap: [App]
})
export class AppModule {}
