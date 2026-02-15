import { Component } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Component({
  selector: 'app-view',
  imports: [RouterLink],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent {
  id!:number;
  post!:Post;
constructor(private service:PostService,private route:ActivatedRoute){}
ngOnInit():void
{
this.id=this.route.snapshot.params['PostId'];
this.service.getbyid(this.id).subscribe((data:Post)=>
{
  this.post=data;
},
(error)=>
{
  console.log(error);
})
}
}
