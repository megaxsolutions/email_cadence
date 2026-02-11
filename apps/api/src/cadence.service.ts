import { Injectable } from '@nestjs/common';
import { Cadence, CadenceStep } from './types';

@Injectable()
export class CadenceService {
  private cadences: Map<string, Cadence> = new Map();
  private idCounter = 1;

  create(name: string, steps: CadenceStep[]): Cadence {
    const id = `cad_${this.idCounter++}`;
    const cadence: Cadence = { id, name, steps };
    this.cadences.set(id, cadence);
    return cadence;
  }

  findOne(id: string): Cadence | undefined {
    return this.cadences.get(id);
  }

  update(id: string, name?: string, steps?: CadenceStep[]): Cadence | undefined {
    const cadence = this.cadences.get(id);
    if (!cadence) return undefined;

    if (name !== undefined) cadence.name = name;
    if (steps !== undefined) cadence.steps = steps;

    this.cadences.set(id, cadence);
    return cadence;
  }
}
