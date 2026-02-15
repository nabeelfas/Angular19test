import { Injectable } from '@angular/core';
import { Post } from './post';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class PostService {

  private apiurl=""
  private httpoption={
   headers:new HttpHeaders(
    {
      'Content-type':'application/json'
    }
   )
  }
 
 
  constructor(private httpclient:HttpClient) { }

  getall():Observable<any>
  {
    return this.httpclient.get(this.apiurl);
  }
  getbyid(id:number):Observable<any>
  {
    return this.httpclient.get(this.apiurl+id);
  }
  createpost(post:Post):Observable<any>
  {
    return this.httpclient.post(this.apiurl,JSON.stringify(post),this.httpoption)
  }
  updatepost(id:number,post:Post):Observable<any>
  {
    return this.httpclient.put(this.apiurl+id,JSON.stringify(post),this.httpoption)
  }
  deletepost(id:number):Observable<any>
  {
    return this.httpclient.delete(this.apiurl+id,this.httpoption)
  }
}
