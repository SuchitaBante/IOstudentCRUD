import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IStudent } from '../../models/IStudent';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent{
  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>()
  @Output() emitEditStudent: EventEmitter<IStudent>= new EventEmitter<IStudent>();
  
@Input() getAllStudents! : IStudent[];

onRemoveStudent(stdId:number){
this.emitRemoveId.emit(stdId);
}
 onEditStudent(editStudent:IStudent){

    this.emitEditStudent.emit(editStudent)
}

}



 

  

  