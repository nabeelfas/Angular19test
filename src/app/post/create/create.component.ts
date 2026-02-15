import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post.service';
import { FormControl,FormBuilder, FormGroup } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-create',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent {
myform!:FormGroup;
constructor(private service:PostService){}
ngOnInit():void
{
  this.myform=new FormGroup(
    {
name:new FormControl(''),
email:new FormControl(''),
address:new FormControl(''),
mobileNo:new FormControl(''),
geolocation:new FormControl('')
    }
  )
}
submit()
{
  if(this.myform.valid)
  {
    this.service.createpost(this.myform.value).subscribe((res)=>
    {
      console.log("Created successfully");
    },
  (error)=>
  {
    console.log(error);
  })
  }
}
}
