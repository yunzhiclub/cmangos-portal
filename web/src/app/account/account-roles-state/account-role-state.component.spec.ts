import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountRoleStateComponent } from './account-role-state.component';

describe('AccountRoleStateComponent', () => {
  let component: AccountRoleStateComponent;
  let fixture: ComponentFixture<AccountRoleStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountRoleStateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountRoleStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
