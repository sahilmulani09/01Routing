import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


 User = [
  {
    name: 'Sahil Mulani',
    img: 'assets/images/img1.jpeg',
    Proffesion:"Angular Devloper",
    MobileNo: 8956121007

  },
{
    name: 'Sanket Naik',
    img: 'assets/images/img3.jpeg',
    Proffesion:"Software Devloper",
    MobileNo: 9325703876
  },{
    name: 'Gajanand Kadam',
    img: 'assets/images/img2.jpeg',
    Proffesion:"BackEnd Devloper",
    MobileNo: 8552043307
  },

 ]


}
