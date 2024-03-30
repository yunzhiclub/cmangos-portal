import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {YzStatusPipe} from '../yz-common/yz-status.pipe';
import {ContainerStates} from '../../entity/account';

@Pipe({
  name: 'containerState'
})
export class ContainerStatePipe extends YzStatusPipe implements PipeTransform  {
  constructor(domSanitizer: DomSanitizer) {
    super(domSanitizer, ContainerStates);
  }
}
