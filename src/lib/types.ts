export interface EstimateFormData {
  fullName: string;
  email: string;
  phone?: string;
  propertyType?: 'single-family' | 'townhome' | 'multi-unit' | 'other' | '';
  areaNeighborhood?: string;
  services: ('landscaping' | 'hardscaping' | 'snow-removal' | 'not-sure')[];
  projectDescription?: string;
  timeline?: 'asap' | 'this-season' | 'next-season' | 'flexible' | '';
  honeypot?: string;
  timestamp?: string;
}

export interface FormValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  propertyType?: string;
  areaNeighborhood?: string;
  services?: string;
  projectDescription?: string;
  timeline?: string;
  form?: string;
}

export interface FormSubmissionResult {
  success: boolean;
  outcome: 'ACCEPTED' | 'VALIDATION_ERROR' | 'TRANSMISSION_ERROR' | 'DEMO_REFUSAL';
  message: string;
  errors?: FormValidationErrors;
  data?: Partial<EstimateFormData>;
}

export interface ConfigState {
  isConfigured: boolean;
  hasEmailConfig: boolean;
  hasSecurityConfig: boolean;
}
