

import { CallHandler, ExecutionContext, Injectable, NestInterceptor, SetMetadata } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { map, Observable } from "rxjs";
import {SucessResponse} from "./response.dto.js"


export const RESPONSE_MESSAGE_KEY = 'response_message';
export const ResponseMessage = (message: string) =>
  SetMetadata(RESPONSE_MESSAGE_KEY, message);

@Injectable()
export class ResponseInterceptor implements NestInterceptor{
    constructor (
        private readonly reflector: Reflector
    ){};

    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any>  {
        const message = this.reflector.getAllAndOverride<string>(RESPONSE_MESSAGE_KEY,[
            context.getHandler(),
            context.getClass()
        ]) ?? "Success";
        return next.handle().pipe(
            map((data): SucessResponse<unknown>=>({
                success: true,
                message,
                data
            }))
        )        
    }


}

