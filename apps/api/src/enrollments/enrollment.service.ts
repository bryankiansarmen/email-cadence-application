import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { Connection, Client, WorkflowClient } from '@temporalio/client';
import { CadenceService } from '../cadences/cadence.service';
import { Enrollment, Step } from '@email-cadence/types';

@Injectable()
export class EnrollmentService implements OnModuleInit {
    private client: WorkflowClient;
    private enrollmentIds = new Set<string>();

    constructor(private readonly cadenceService: CadenceService) { }

    async onModuleInit() {
        console.log('Connecting to Temporal...');
        try {
            // Connect to local Temporal server
            const connection = await Connection.connect();
            this.client = new WorkflowClient({
                connection,
            });
            console.log('Connected to Temporal!');
        } catch (err) {
            console.error('Failed to connect to Temporal', err);
            throw err;
        }
    }

    async findAll(): Promise<string[]> {
        return Array.from(this.enrollmentIds);
    }


    async create(cadenceId: string, contactEmail: string): Promise<{ id: string; status: string }> {
        const cadence = this.cadenceService.findOne(cadenceId);

        const handle = await this.client.start('emailCadenceWorkflow', {
            taskQueue: 'email-cadence-tasks',
            workflowId: 'enrollment-' + Date.now(),
            args: [{ cadence, contactEmail }],
        });

        this.enrollmentIds.add(handle.workflowId);

        return { id: handle.workflowId, status: 'RUNNING' };
    }

    async findOne(id: string): Promise<Enrollment> {
        const handle = this.client.getHandle(id);
        try {
            // "getState" must match the query name in worker
            return await handle.query<Enrollment>('getState');
        } catch (e) {
            console.error('Error querying workflow:', e);
            throw new NotFoundException(`Enrollment ${id} not found or workflow closed`);
        }
    }

    async updateCadence(id: string, cadenceId: string): Promise<void> {
        const cadence = this.cadenceService.findOne(cadenceId);
        const handle = this.client.getHandle(id);
        try {
            // "updateCadence" must match the signal name in worker
            await handle.signal('updateCadence', cadence.steps);
        } catch (e) {
            throw new NotFoundException(`Enrollment ${id} not found or workflow closed`);
        }
    }
}
