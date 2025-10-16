"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const globalPrefix = "api";
    app.setGlobalPrefix(globalPrefix);
    app.useGlobalPipes(new common_1.ValidationPipe({ transform: true }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle("Your Project API")
        .setDescription("API documentation for your project")
        .setVersion("1.0")
        .addBearerAuth({ type: "http", scheme: "bearer", bearerFormat: "JWT" })
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup(`${globalPrefix}/docs`, app, document);
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    common_1.Logger.log(`🚀 Server running at http://localhost:${port}/${globalPrefix}`, "Bootstrap");
    common_1.Logger.log(`📄 Swagger docs available at http://localhost:${port}/${globalPrefix}/docs`, "Swagger");
}
bootstrap();
//# sourceMappingURL=main.js.map