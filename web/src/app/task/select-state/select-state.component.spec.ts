import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectStateComponent } from './select-state.component';
import {NzSelectComponent} from "ng-zorro-antd/select";
import {FormsModule} from "@angular/forms";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

describe('myTask => SelectStateComponent', () => {
  let component: SelectStateComponent;
  let fixture: ComponentFixture<SelectStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectStateComponent ],
      imports: [
        NzSelectComponent,
        FormsModule,
        BrowserAnimationsModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
