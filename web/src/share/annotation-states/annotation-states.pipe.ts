import { Pipe, PipeTransform } from '@angular/core';
import {YzStatusPipe} from '../yz-common/yz-status.pipe';
import {DomSanitizer} from '@angular/platform-browser';
import {AnnotationStates} from '../../entity/Annotation';

@Pipe({
  name: 'annotationStates'
})
export class AnnotationStatesPipe extends YzStatusPipe implements PipeTransform  {
  constructor(domSanitizer: DomSanitizer) {
    super(domSanitizer, AnnotationStates);
  }
}
