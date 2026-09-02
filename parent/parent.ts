import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-parent',
  styleUrl: 'parent.css',
  templateUrl: 'parent.html',
})
export class Parent {
name = "Laptop";
Price = 500;
imageUrl = "src/app/labtop-img.jpg";
count = 0;
increment(){
  this.count++;
}
decrement(){
  this.count--;
}
}