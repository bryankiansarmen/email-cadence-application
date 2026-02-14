import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { Enrollment } from '@email-cadence/types';

@Controller('enrollments')
export class EnrollmentController {
    constructor(private readonly enrollmentService: EnrollmentService) { }

    @Post()
    async create(@Body() body: { cadenceId: string; contactEmail: string }) {
        return this.enrollmentService.create(body.cadenceId, body.contactEmail);
    }

    @Get()
    async findAll(): Promise<string[]> {
        return this.enrollmentService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<Enrollment> {
        return this.enrollmentService.findOne(id);
    }

    @Post(':id/update-cadence')
    async updateCadence(
        @Param('id') id: string,
        @Body() body: { cadenceId: string }
    ) {
        return this.enrollmentService.updateCadence(id, body.cadenceId);
    }
}
