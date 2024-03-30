import { TestBed } from '@angular/core/testing';

import { MinioService } from './minio.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('MinioService', () => {
  let service: MinioService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule
      ]
    });
    service = TestBed.inject(MinioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
