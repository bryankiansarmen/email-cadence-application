import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { CadenceService } from './cadence.service';
import { Cadence, Step } from '@email-cadence/types';

@Controller('cadences')
export class CadenceController {
    constructor(private readonly cadenceService: CadenceService) { }

    @Post()
    create(@Body() body: { name: string; steps: Step[] }): Cadence {
        return this.cadenceService.create(body.name, body.steps);
    }

    @Get()
    findAll(): Cadence[] {
        return this.cadenceService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Cadence {
        return this.cadenceService.findOne(id);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() body: { name: string; steps: Step[] }
    ): Cadence {
        return this.cadenceService.update(id, body.name, body.steps);
    }
}
