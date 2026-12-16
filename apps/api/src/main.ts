import 'reflect-metadata'
import { Controller, Get, Module } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import type { Balance, Profile, Transfers } from '@portfolio/contracts'

@Controller('api')
class PortfolioController {
  @Get('profile')
  profile(): Profile {
    return {
      name: 'Eduardo Dallmann',
      role: 'Desenvolvedor frontend & fullstack',
      introduction:
        'Interfaces, serviços e experimentos que mostram como construo software de ponta a ponta.',
    }
  }

  @Get('loader-balance')
  balance(): Balance {
    return {
      requestsPerMinute: 12840,
      nodes: [
        { name: 'Servidor A', share: 48 },
        { name: 'Servidor B', share: 32 },
        { name: 'Servidor C', share: 20 },
      ],
    }
  }

  @Get('bank-value-transfers')
  transfers(): Transfers {
    return {
      currency: 'BRL',
      entries: [
        {
          reference: 'TR-1042',
          recipient: 'Estúdio Aurora',
          amountCents: 245000,
        },
        {
          reference: 'TR-1041',
          recipient: 'Oficina Norte',
          amountCents: 137090,
        },
      ],
    }
  }
}

@Module({ controllers: [PortfolioController] })
class PortfolioModule {}

async function bootstrap() {
  const app = await NestFactory.create(PortfolioModule)
  await app.listen(Number(process.env.API_PORT ?? 8000), '127.0.0.1')
}

void bootstrap()
