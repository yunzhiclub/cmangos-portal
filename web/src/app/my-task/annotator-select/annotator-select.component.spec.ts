import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnotatorSelectComponent } from './annotator-select.component';
import {NzSelectModule} from "ng-zorro-antd/select";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('AnnotatorSelectComponent', () => {
  let component: AnnotatorSelectComponent;
  let fixture: ComponentFixture<AnnotatorSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnnotatorSelectComponent ],
      imports: [
        NzSelectModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnotatorSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
