import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NbDialogService, NbThemeService , NbToastrService } from '@nebular/theme';
import { SharedModule } from './shared/shared.module';
import { UserComponent } from './components/user/user.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'admindashboard';
  currentTheme = 'default';

  constructor(private themeService : NbThemeService,  private toastr: NbToastrService , private dialogService : NbDialogService ){}

  menus = [
    { title: 'Dashboard', icon: 'home-outline' },
    { title: 'Profile', icon: 'person-outline' },
    { title: 'Settings', icon: 'settings-2-outline' },
  ]
  stats = [
    { title: 'Users', value: 25 },
    { title: 'Sales', value: '$3,200' },
    { title: 'Visits', value: '8,742' },
  ];
   users = [
    { name: 'John Doe', role: 'Admin', avatar: 'https://i.pravatar.cc/150?img=1' },
    { name: 'Jane Smith', role: 'Editor', avatar: 'https://i.pravatar.cc/150?img=2' },
    { name: 'Bob Johnson', role: 'Viewer', avatar: 'https://i.pravatar.cc/150?img=3' },
  ];

  toggleService(){
    this.currentTheme = this.currentTheme === 'default' ? 'dark' : 'default';
    this.themeService.changeTheme(this.currentTheme);
  }
  refreshStats(){
    this.stats = this.stats.map((s) =>({
      ...s,
      value : Math.floor(Math.random() *1000)
    }));
     this.toastr.success('Stats refreshed!', 'Success');
  }
  OpenDeatails(user:any){
    this.dialogService.open(UserComponent,{
      context : {user},
      autoFocus : true,
    })
  }
}
