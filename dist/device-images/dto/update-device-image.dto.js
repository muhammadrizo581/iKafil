"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateDeviceImageDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_device_image_dto_1 = require("./create-device-image.dto");
class UpdateDeviceImageDto extends (0, swagger_1.PartialType)(create_device_image_dto_1.CreateDeviceImageDto) {
}
exports.UpdateDeviceImageDto = UpdateDeviceImageDto;
//# sourceMappingURL=update-device-image.dto.js.map