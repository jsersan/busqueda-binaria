import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { BusquedaDicotomicaComponent } from './components/busqueda-dicotomica/busqueda-dicotomica.component';

@NgModule({
  declarations: [
    AppComponent,
    BusquedaDicotomicaComponent
  ],
  imports: [
    FormsModule,
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
