import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewStateSelectComponent } from './review-state-select.component';
import {NzSelectComponent} from "ng-zorro-antd/select";
import {FormsModule} from "@angular/forms";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

describe('ReviewStateSelectComponent', () => {
  let component: ReviewStateSelectComponent;
  let fixture: ComponentFixture<ReviewStateSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviewStateSelectComponent ],
      imports: [
        NzSelectComponent,
        FormsModule,
        BrowserAnimationsModule,
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewStateSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
