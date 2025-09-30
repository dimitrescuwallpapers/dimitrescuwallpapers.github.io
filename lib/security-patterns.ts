/**
 * Security patterns for input validation
 * These patterns help detect and prevent malicious content in user inputs
 */

// Patterns that detect potentially malicious content
export const MALICIOUS_PATTERNS = [
  /javascript:/gi, // javascript: protocol
  /on\w+\s*=/gi, // event handlers (onclick, onload, etc.)
  /data:/gi, // data: protocol
  /vbscript:/gi, // vbscript: protocol
  /<script/gi, // script tags
  /<\/script>/gi, // closing script tags
  /eval\s*\(/gi, // eval function calls
  /document\./gi, // document object access
  /window\./gi, // window object access
  /alert\s*\(/gi, // alert calls
  /confirm\s*\(/gi, // confirm calls
  /prompt\s*\(/gi, // prompt calls
  /fetch\s*\(/gi, // fetch API calls
  /XMLHttpRequest/gi, // XHR requests
  /\.innerHTML/gi, // innerHTML manipulation
  /\.outerHTML/gi, // outerHTML manipulation
  /document\.write/gi, // document.write calls
  /setTimeout\s*\(/gi, // setTimeout calls
  /setInterval\s*\(/gi, // setInterval calls
] as const;

// Suspicious character sequences that might be encoding attempts
export const SUSPICIOUS_SEQUENCES = [
  '\\x', // Hex encoding
  '\\u', // Unicode encoding
  '\\0', // Null byte
] as const;

// Input validation limits
export const VALIDATION_LIMITS = {
  NAME_MAX_LENGTH: 100,
  ROLE_MAX_LENGTH: 100,
  REVIEW_MAX_LENGTH: 1000,
  REQUEST_MAX_SIZE: 1024 * 1024, // 1MB
} as const;
