import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { IStudent } from '../../models/IStudent';
import { Input } from '@angular/core';
import { ElementRef } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { ViewChild } from '@angular/core';
import { Output } from '@angular/core';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnChanges {
  isInEditMode: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {

    if (!!changes['editObjPatch'].currentValue) {

      this.isInEditMode = true;

      this.stuName.nativeElement.value =
        this.editObjPatch.fname;

      this.stuemail.nativeElement.value =
        this.editObjPatch.email;

      this.stucontact.nativeElement.value =
        this.editObjPatch.contact;

      this.stucourse.nativeElement.value =
        this.editObjPatch.course;

      this.stuisActive.nativeElement.checked =
        this.editObjPatch.isActive;
    }
  }
  @Input() editObjPatch!: IStudent;



  @ViewChild('stuName') stuName !: ElementRef;
  @ViewChild('stuemail') stuemail !: ElementRef;
  @ViewChild('stucontact') stucontact !: ElementRef;
  @ViewChild('stucourse') stucourse !: ElementRef;
  @ViewChild('stuisActive') stuisActive!: ElementRef;

  @Output() emitNewStudentObj: EventEmitter<IStudent> = new EventEmitter<IStudent>();
  @Output() emitUpdatedStd: EventEmitter<IStudent> =
    new EventEmitter<IStudent>();



  onAddStudent() {

    let val1 = this.stuName.nativeElement.value;
    let val2 = this.stuemail.nativeElement.value;
    let val3 = this.stucontact.nativeElement.value;
    let val4 = this.stucourse.nativeElement.value;

    if (
      val1.length > 0 &&
      val2.length > 0 &&
      val3.length > 0 &&
      val4.length > 0
    ) {

      let NEW_STUDENT: IStudent = {

        id: Date.now(),

        fname: this.stuName.nativeElement.value,

        email: this.stuemail.nativeElement.value,

        contact: this.stucontact.nativeElement.value,

        course: this.stucourse.nativeElement.value,

        isActive: this.stuisActive.nativeElement.checked
      }

      console.log(NEW_STUDENT);

      this.emitNewStudentObj.emit(NEW_STUDENT);

      this.stuName.nativeElement.value = '';
      this.stuemail.nativeElement.value = '';
      this.stucontact.nativeElement.value = '';
      this.stucourse.nativeElement.value = '';
      this.stuisActive.nativeElement.checked = false;

    } else{

      alert('All fields are mandatory...');
    }
  }

  onUpdateStudent() {

    let val1 = this.stuName.nativeElement.value;
    let val2 = this.stuemail.nativeElement.value;
    let val3 = this.stucontact.nativeElement.value;
    let val4 = this.stucourse.nativeElement.value;

    if (
      val1.length > 0 &&
      val2.length > 0 &&
      val3.length > 0 &&
      val4.length > 0
    ) {

      let UPDATED_OBJ: IStudent = {

        id: this.editObjPatch.id,

        fname: this.stuName.nativeElement.value,

        email: this.stuemail.nativeElement.value,

        contact: this.stucontact.nativeElement.value,

        course: this.stucourse.nativeElement.value,

        isActive: this.stuisActive.nativeElement.checked
      }

      console.log(UPDATED_OBJ);

      this.emitUpdatedStd.emit(UPDATED_OBJ);

      this.stuName.nativeElement.value = '';
      this.stuemail.nativeElement.value = '';
      this.stucontact.nativeElement.value = '';
      this.stucourse.nativeElement.value = '';
      this.stuisActive.nativeElement.checked = false;

      this.isInEditMode = false;

    } else {

      alert('All fields are mandatory...');
    }
  }
}