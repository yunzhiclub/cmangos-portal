import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyTaskSelectStateComponent } from './my-task-select-state.component';

describe('MyTaskSelectStateComponent', () => {
  let component: MyTaskSelectStateComponent;
  let fixture: ComponentFixture<MyTaskSelectStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyTaskSelectStateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyTaskSelectStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
