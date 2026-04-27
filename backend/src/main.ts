import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
  });
  app.setGlobalPrefix("api");

  const port = process.env.PORT ?? 3001;
  await app.listen(port, "0.0.0.0"); // ajoute '0.0.0.0'
  console.log(`🚀 API running on http://localhost:${port}/api`);
}

bootstrap();
