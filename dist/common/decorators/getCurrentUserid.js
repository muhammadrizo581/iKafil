"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCurrentUser = void 0;
const common_1 = require("@nestjs/common");
exports.GetCurrentUser = (0, common_1.createParamDecorator)((data, context) => {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (!user) {
        throw new common_1.ForbiddenException("Foydalanuvchi aniqlanmadi");
    }
    return data ? user[data] : user;
});
//# sourceMappingURL=getCurrentUserid.js.map