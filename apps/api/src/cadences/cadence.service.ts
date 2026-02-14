import { Injectable, NotFoundException } from '@nestjs/common';
import { Cadence, Step } from '@email-cadence/types';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CadenceService {
    private cadences = new Map<string, Cadence>();

    create(name: string, steps: Step[]): Cadence {
        const id = uuidv4();
        const cadence: Cadence = { id, name, steps };
        this.cadences.set(id, cadence);
        return cadence;
    }

    findAll(): Cadence[] {
        return Array.from(this.cadences.values());
    }

    findOne(id: string): Cadence {
        const cadence = this.cadences.get(id);
        if (!cadence) {
            throw new NotFoundException(`Cadence with ID ${id} not found`);
        }
        return cadence;
    }

    update(id: string, name: string, steps: Step[]): Cadence {
        const existing = this.findOne(id);
        const updated: Cadence = { ...existing, name, steps };
        this.cadences.set(id, updated);
        return updated;
    }
}
