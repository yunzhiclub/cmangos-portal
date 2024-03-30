import {TestBed} from '@angular/core/testing';

import {AnnotationService} from './annotation.service';
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('AnnotationService', () => {
    let service: AnnotationService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [
                HttpClientTestingModule
            ]
        });
        service = TestBed.inject(AnnotationService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
