import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderOperatorComponent } from './header-operator.component';
import {ReactiveFormsModule} from '@angular/forms';
import { SharePipeModule } from 'src/share/share-pipe.module';



@NgModule({
  declarations: [
    HeaderOperatorComponent
  ],
  imports: [
    CommonModule,
    SharePipeModule,
    ReactiveFormsModule
  ],
  exports: [
    HeaderOperatorComponent
  ]
})
export class HeaderOperatorModule { }
