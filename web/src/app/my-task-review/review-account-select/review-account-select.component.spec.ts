import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewAccountSelectComponent } from './review-account-select.component';
import {NzSelectComponent} from "ng-zorro-antd/select";
import {FormsModule} from "@angular/forms";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('ReviewAccountSelectComponent', () => {
  let component: ReviewAccountSelectComponent;
  let fixture: ComponentFixture<ReviewAccountSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReviewAccountSelectComponent ],
      imports: [
        NzSelectComponent,
        FormsModule,
        BrowserAnimationsModule,
        HttpClientTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewAccountSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
