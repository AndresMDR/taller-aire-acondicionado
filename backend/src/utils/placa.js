// "abc-123" o "abc 123" se convierten en "ABC123"
export function normalizarPlaca(texto = '') {
  return String(texto).trim().toUpperCase().replace(/[\s-]/g, '');
}