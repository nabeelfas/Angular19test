import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post.service';
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-index',
  imports: [RouterLink, CommonModule],
  templateUrl: './index.component.html',
  styleUrl: './index.component.css'
})
export class IndexComponent {
post:Post[]=[];
constructor(private service:PostService){}

ngOnInit():void{
this.load();
}
load()
{
  this.service.getall().subscribe((data:Post[])=>
  {
    this.post=data;
  },
(error)=>
{
  console.log(error);
})
  
}

deletepost(id:number)
{
  this.service.deletepost(id).subscribe((res)=>
  {
    this.load();
  },
(error)=>
{
  console.log(error);
})
}
}
