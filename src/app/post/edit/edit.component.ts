import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post.service';
import { FormControl,FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent {
  myform!:FormGroup;
  id!:number;
  post!:Post;
constructor(private service:PostService,private route:ActivatedRoute,private router:Router){}
ngOnInit():void
{
this.id=this.route.snapshot.params['postId'];
this.service.getbyid(this.id).subscribe((data:Post)=>
{
  this.post=data;
},
(error)=>
{
  console.log(error);
})
 this.myform=new FormGroup(
    {
      customerCode:new FormControl('',Validators.required),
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
    this.service.updatepost(this.id,this.myform.value).subscribe((res)=>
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
