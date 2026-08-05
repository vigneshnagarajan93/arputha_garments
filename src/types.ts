export interface FabricSpec {
  id: string;
  name: string;
  category: string;
  composition: string;
  weightGsm: string;
  gauge: string;
  knitType: string;
  applications: string[];
  features: string[];
  textureUrl: string;
  finishOptions: string[];
  certifications: string[];
  stretch: 'Low' | 'Medium' | 'High' | '4-Way Elastic';
  breathability: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: string;
  gsm: number;
  composition: string;
  moq: string;
  image: string;
  features: string[];
  tags: string[];
  description: string;
  colors: string[];
}

export interface ProductCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  gsmRange: string;
  moq: string;
  materials: string[];
  itemsCount: number;
  description: string;
}

export interface ManufacturingStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  machineType: string;
  qualityCheck: string;
  image: string;
  keyStats: { label: string; value: string }[];
}

export interface RFQFormData {
  category: string;
  fabricType: string;
  gsm: number;
  volume: string;
  customizations: {
    screenPrint: boolean;
    puffPrint: boolean;
    highDensityEmbroidery: boolean;
    bioWash: boolean;
    mercerizedFinish: boolean;
    customLabels: boolean;
    ecoDyeing: boolean;
  };
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
  targetDeliveryWeeks: number;
}

export interface ComplianceBadge {
  id: string;
  name: string;
  organization: string;
  description: string;
  iconName: string;
  validUntil: string;
}
