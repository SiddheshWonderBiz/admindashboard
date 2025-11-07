import { Component, Input } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { NbDialogRef } from '@nebular/theme';

@Component({
  selector: 'app-user',
  imports: [SharedModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  @Input() user:any ;

  constructor(private dialogRef : NbDialogRef<UserComponent>){}
  dismiss(){
    this.dialogRef.close();
  }
}
