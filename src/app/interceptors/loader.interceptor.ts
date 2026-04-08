import { HttpInterceptorFn } from '@angular/common/http';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
import { Injectable } from '@angular/core';
import {
 HttpRequest,
 HttpHandler,
 HttpEvent,
 HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { delay, finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader/loader.service';
@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
 constructor(private loaderService: LoaderService) {
 }
 service_count=0;
 intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        this.service_count++; // increment the count for each intercepted http request.
    this.loaderService.show();
    return next.handle(request).pipe(
        delay(1000),
     finalize(() => {
         this.service_count--;
      // decrement when service is completed (success/failed both
         if (this.service_count === 0) {
             // hide spinner
             this.loaderService.hide();
         }
     })
 );
 }
}
