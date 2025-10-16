import { JwtPayloadWithRefreshToken } from "../../jwt/jwt.service";
export declare const GetCurrentUser: (...dataOrPipes: (import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | keyof JwtPayloadWithRefreshToken | undefined)[]) => ParameterDecorator;
