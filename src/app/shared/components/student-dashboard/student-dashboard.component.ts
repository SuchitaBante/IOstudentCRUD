import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../models/IStudent';
import { SanckBarService } from '../../service/snackBar';


@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  editObj !:IStudent; 

  studArr: IStudent[]=[
    {
      id: 101,
      fname: 'suchita',
      email: 'suchi544252@gmail.com',
      contact: 9324354586,
      course: 'Angular',
      isActive: true

    },
    {
      id: 102,
      fname: 'priya',
      email: 'priya325@gmail.com',
      contact: 9288782488,
      course: 'Java',
      isActive: false
    },
    {
      id: 103,
      fname: 'rushi',
      email: 'rushi124@gmail.com',
      contact: 9288782488,
      course: 'Java',
      isActive: false
    },
    {id: 104,
      fname: 'rushi',
      email: 'rushi124@gmail.com',
      contact: 9288782488,
      course: 'Java',
      isActive: true}


  ];
  constructor(private _snackBar :SanckBarService){}
ngOnInit(): void {
  
}
getNewStudent(newStudentObj:IStudent){
 this.studArr.unshift(newStudentObj);
 this._snackBar.openSnackBar('Student Added Successfuly...!')

}
getUpdatedObj(updatedObj: IStudent){
  let getIndex = this.studArr.findIndex(s=>s.id===updatedObj.id);
  console.log(getIndex);
  this.studArr[getIndex]=updatedObj;

}

getRemoveId(stdId: number){
let  getIndex = this.studArr.findIndex(s=>s.id===stdId);
this.studArr.splice(getIndex,1)
this._snackBar.openSnackBar('Student Deleted Successfully...!')
}

getEditStudentObj(editStudentObj:IStudent){
  this.editObj =editStudentObj
  
}
}















