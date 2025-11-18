export interface Plant {
  id: number;
  name: string;
  species: string; // вид
  description?: string;
  location?: string;
  datePlanted: Date;
  status?: string;
}

export interface PlantViewModel {
  id: number;
  name: string;
  species: string;
  description?: string;
  location?: string;
  datePlanted: Date;
  status?: string;
}

export interface PlantCreateViewModel {
  name: string;
  species: string;
  description?: string;
  location?: string;
  datePlanted: Date;
  status?: string;
}
