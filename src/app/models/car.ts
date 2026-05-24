export class Make {
  constructor(
    public id: string,
    public name: string
  ) {}
}

export class Model {
  constructor(
    public id?: string,
    public name?: string
  ) {}
}

// Para cachear los modelos por marca
export interface ModelsCache {
    [makeId: string]: Model[];
}