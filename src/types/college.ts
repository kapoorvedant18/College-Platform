export interface Placement {
  averagePackage: number;
  highestPackage: number;
  placementRate: number;
  topRecruiters: string[];
}

export interface College {
  id: string;
  name: string;
  location: string;
  state: string;
  fees: { min: number; max: number };
  rating: number;
  reviews: number;
  type: "Government" | "Private" | "Deemed";
  courses: string[];
  placements: Placement;
  overview: string;
  established: number;
  ranking: number;
  nirf: number;
}
