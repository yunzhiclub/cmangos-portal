import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderOperatorComponent } from './header-operator.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('HeaderOperaterComponent', () => {
  let component: HeaderOperatorComponent;
  let fixture: ComponentFixture<HeaderOperatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeaderOperatorComponent ],
      imports: [
        HttpClientTestingModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderOperatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
