export interface ValidationResult {
  valid: boolean;
  message: string;
}

/**
 * Valida una cédula de ciudadanía ecuatoriana usando el algoritmo oficial Módulo 10.
 */
export function validateEcuadorianCedula(cedula: string): ValidationResult {
  const clean = cedula.trim();
  if (!clean) {
    return { valid: false, message: 'Ingrese un número de cédula de 10 dígitos.' };
  }
  if (!/^\d{10}$/.test(clean)) {
    return { valid: false, message: 'La cédula debe tener exactamente 10 dígitos numéricos.' };
  }

  const provinceCode = parseInt(clean.substring(0, 2), 10);
  if ((provinceCode < 1 || provinceCode > 24) && provinceCode !== 30) {
    return { valid: false, message: 'Código de provincia inválido (01–24 o 30).' };
  }

  const thirdDigit = parseInt(clean[2], 10);
  if (thirdDigit >= 6) {
    return { valid: false, message: 'El tercer dígito de persona natural debe ser menor a 6.' };
  }

  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let total = 0;
  for (let i = 0; i < 9; i++) {
    let val = parseInt(clean[i], 10) * coefficients[i];
    if (val >= 10) val -= 9;
    total += val;
  }

  const nextTen = Math.ceil(total / 10) * 10;
  const checkDigit = (nextTen - total) % 10;
  const lastDigit = parseInt(clean[9], 10);

  if (checkDigit !== lastDigit) {
    return {
      valid: false,
      message: `Dígito verificador incorrecto (esperado ${checkDigit}, ingresado ${lastDigit}).`,
    };
  }

  return { valid: true, message: 'Cédula ecuatoriana válida (Módulo 10).' };
}

/**
 * Valida el formato estándar de placa vehicular ecuatoriana (AAA-0000 o AAA-000).
 */
export function validateEcuadorianPlate(plate: string): ValidationResult {
  const clean = plate.trim().toUpperCase();
  if (!clean) {
    return { valid: false, message: 'Ingrese una placa vehicular.' };
  }
  if (!/^[A-Z]{3}-\d{3,4}$/.test(clean)) {
    return { valid: false, message: 'Formato esperado: ABC-1234 (3 letras, guion, 3 o 4 dígitos).' };
  }
  return { valid: true, message: 'Formato de placa ecuatoriana válido.' };
}

export function generateFolioNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 899999);
  return `SIM-EC-${year}-${randomDigits}`;
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Genera una cédula ecuatoriana ficticia matemáticamente válida para ejemplos educativos.
 */
export function generateSampleCedula(provincePrefix = '17'): string {
  const baseNine = `${provincePrefix}2458913`;
  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let total = 0;
  for (let i = 0; i < 9; i++) {
    let val = parseInt(baseNine[i], 10) * coefficients[i];
    if (val >= 10) val -= 9;
    total += val;
  }
  const checkDigit = (Math.ceil(total / 10) * 10 - total) % 10;
  return `${baseNine}${checkDigit}`;
}
