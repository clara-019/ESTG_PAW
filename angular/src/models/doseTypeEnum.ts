export enum DoseType {
  Individual = "individual",
  HalfDose = "halfDose",
  OneDose = "oneDose"
}

export function getDoseType(type: string): DoseType | null {
  switch (type) {
    case 'individual':
      return DoseType.Individual;
    case 'halfDose':
      return DoseType.HalfDose;
    case 'oneDose':
      return DoseType.OneDose;
    default:
      return null;
  }
}
