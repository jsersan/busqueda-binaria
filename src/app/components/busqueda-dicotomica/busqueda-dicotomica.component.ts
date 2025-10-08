import { Component } from '@angular/core';

@Component({
  selector: 'app-busqueda-dicotomica',
  templateUrl: './busqueda-dicotomica.component.html',
  styles: [],
})
export class BusquedaDicotomicaComponent {
  
  arr:number[] = [2,6,7,12,13,24,44,45,50,60,82,99,101];
  encontrado: boolean = false;
  posicion!:number;
  numero!: number;
  mensaje: string='';

  busquedaBinaria(target:number){
    console.log('Entrando en busquedaBinaria');
    this.posicion= this.binarySearch(Number(target));
    if(this.posicion < 0 ){
      this.mensaje = "Número no encontrado";
    }else{
      this.mensaje = "Número encontrado en la posición "+ (this.posicion+1);
    }
  }

  binarySearch(target: number): number {

    console.log(target);

    let left = 0;
    let right = this.arr.length - 1;
  
    while (left <= right) {
      let middle = Math.floor((left + right) / 2);
  
      if (this.arr[middle] === target) {
        this.encontrado = true; 
        return middle;
      } else if (this.arr[middle] < target) {
        left = middle + 1;
      } else {
        right = middle - 1;
      }
    }
  
    return -1;
  }

}
