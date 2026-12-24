import type { EstimateFormData, FormValidationErrors } from './types';

const EMAIL_CUSTOM_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CLEAN_REGEX = /^[0-9\s\-().+]+$/;

export function validateEstimateForm(data: Partial<EstimateFormData>): { isValid: boolean; errors: FormValidationErrors } {
  const errors: FormValidationErrors = {};

  const name = data.fullName?.trim() || '';
  if (!name) {
    errors.fullName = 'Please enter your full name.';
  } else if (name.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.fullName = 'Name cannot exceed 100 characters.';
  }

  const email = data.email?.trim() || '';
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_CUSTOM_REGEX.test(email) || email.length > 254) {
    errors.email = 'Please provide a valid email address (e.g. name@example.com).';
  }

  const phone = data.phone?.trim() || '';
  if (phone) {
    if (!PHONE_CLEAN_REGEX.test(phone) || phone.length > 30) {
      errors.phone = 'Please enter a valid phone number containing only numbers and standard formatting.';
    } else {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        errors.phone = 'Phone number must contain between 7 and 15 digits.';
      }
    }
  }

  const allowedPropertyTypes = ['single-family', 'townhome', 'multi-unit', 'other', ''];
  if (data.propertyType && !allowedPropertyTypes.includes(data.propertyType)) {
    errors.propertyType = 'Please select a recognized property type.';
  }

  const area = data.areaNeighborhood?.trim() || '';
  if (area.length > 100) {
    errors.areaNeighborhood = 'Area/Neighborhood cannot exceed 100 characters.';
  }

  const allowedServices = ['landscaping', 'hardscaping', 'snow-removal', 'not-sure'];
  if (!data.services || !Array.isArray(data.services) || data.services.length === 0) {
    errors.services = 'Please select at least one service.';
  } else {
    const invalidService = data.services.some(s => !allowedServices.includes(s));
    if (invalidService) {
      errors.services = 'One or more selected services are invalid.';
    }
  }

  const desc = data.projectDescription?.trim() || '';
  if (desc.length > 1000) {
    errors.projectDescription = 'Project description cannot exceed 1000 characters.';
  }

  const allowedTimelines = ['asap', 'this-season', 'next-season', 'flexible', ''];
  if (data.timeline && !allowedTimelines.includes(data.timeline)) {
    errors.timeline = 'Please select a valid timeline option.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
