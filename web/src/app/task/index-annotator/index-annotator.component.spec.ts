import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexAnnotatorComponent } from './index-annotator.component';

describe('IndexAnnotatorComponent', () => {
  let component: IndexAnnotatorComponent;
  let fixture: ComponentFixture<IndexAnnotatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndexAnnotatorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexAnnotatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
