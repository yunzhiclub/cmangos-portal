import { TestBed } from '@angular/core/testing';

import { MyTaskService } from './my-task.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('MyTaskService', () => {
  let service: MyTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports:[
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(MyTaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
