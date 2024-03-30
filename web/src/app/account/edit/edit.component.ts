import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {Account} from "../../../entity/account";
import {AccountService} from "../../../service/account.service";
import {CommonService} from "../../../service/common.service";
import {BaseComponent} from "../../../share/base-component";
import {filter, takeUntil} from "rxjs";
import {ActivatedRoute, Router} from "@angular/router";
import {Role} from "../../../entity/role";

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent extends BaseComponent implements OnInit {
  account: Account;
  formGroup: FormGroup;
  id: number;

  constructor(private accountService: AccountService,
              private commonService: CommonService,
              private route: ActivatedRoute,
              private router: Router) {
    super();
  }

  ngOnInit(): void {
    this.initFormGroup();

    this.route.params.pipe(filter(v => !!v)).subscribe(params => {
      this.id = +params['id'];
      this.accountService.getById(this.id);
    });

    this.initData()
  }

  initData() {
    this.accountService.select(AccountService.getById).pipe(takeUntil(this.ngOnDestroy$), filter(v => !!v)).subscribe((v => {
       this.account = v as Account;
       this.setFormGroupValue();
    }))
  }

  setFormGroupValue() {
    this.formGroup.get('name').setValue(this.account.name);
    this.formGroup.get('wechatNum').setValue(this.account.wechatNum);
    this.formGroup.get('roles').setValue(this.account.roles)
  }

  initFormGroup() {
    this.formGroup = new FormGroup({
      name: new FormControl<string>('', [Validators.required]),
      wechatNum: new FormControl<string>('', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]),
      roles: new FormControl<Role[]>([], [Validators.required])
    });
  }

  onClose() {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }

  onSave() {
    this.account = this.formGroup.value;
    console.log(this.account)
    this.accountService.updateAction(this.id, this.account).subscribe(() => {
      this.commonService.success(() => {
        this.onClose();
      }, '编辑成功')
    }, error => {
      this.commonService.error(() => {}, '编辑失败')
    })
  }
}
