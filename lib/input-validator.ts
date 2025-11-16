import { MALICIOUS_PATTERNS, SUSPICIOUS_SEQUENCES, VALIDATION_LIMITS } from "./security-patterns";

export class InputValidator {
  static validateText(input: any, fieldName: string, maxLength: number): string {
    // Type and existence check
    if (!input || typeof input !== "string") {
      throw new Error(`${fieldName} must be a non-empty string`);
    }
    
    const trimmed = input.trim();
    
    // Empty check
    if (trimmed.length === 0) {
      throw new Error(`${fieldName} cannot be empty`);
    }
    
    // Length check
    if (trimmed.length > maxLength) {
      throw new Error(`${fieldName} must be less than ${maxLength} characters`);
    }
    
    // Malicious pattern detection
    for (const pattern of MALICIOUS_PATTERNS) {
      if (pattern.test(trimmed)) {
        throw new Error(`SECURITY ALERT: ${fieldName} contains potentially malicious content. Your submission has been blocked for security reasons.`);
      }
    }
    
    // Suspicious sequence detection
    for (const sequence of SUSPICIOUS_SEQUENCES) {
      if (trimmed.toLowerCase().includes(sequence.toLowerCase())) {
        throw new Error(`SECURITY ALERT: ${fieldName} contains suspicious encoding. Your submission has been blocked for security reasons.`);
      }
    }
    
    return trimmed;
  }

  static validateRating(rating: any): number {
    const numRating = parseInt(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      throw new Error("Rating must be a number between 1 and 5");
    }
    return numRating;
  }

  static validateRequestSize(contentLength: string | null): void {
    if (contentLength && parseInt(contentLength) > VALIDATION_LIMITS.REQUEST_MAX_SIZE) {
      throw new Error("Request too large");
    }
  }
}
