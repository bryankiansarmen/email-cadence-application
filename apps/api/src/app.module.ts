import { Module } from '@nestjs/common';
import { CadenceController } from './cadences/cadence.controller';
import { CadenceService } from './cadences/cadence.service';
import { EnrollmentController } from './enrollments/enrollment.controller';
import { EnrollmentService } from './enrollments/enrollment.service';

@Module({
    imports: [],
    controllers: [CadenceController, EnrollmentController],
    providers: [CadenceService, EnrollmentService],
})
export class AppModule { }
