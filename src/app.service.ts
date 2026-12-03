import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EnvVars } from './config/env.validation.js';

@Injectable()
export class AppService {
  private readonly school: string;
  private readonly environment: string;
  constructor(configService: ConfigService<EnvVars, true>) {
    this.school = configService.getOrThrow("SCHOOL_NAME", {
      infer: true,
    })
    this.environment = configService.getOrThrow("NODE_ENV", {
      infer: true,
    })
  }


  getInfo() {
    return {
      school: this.school,
      environment: this.environment,
      status: 'ok',
    };
  }
}
