export function validateItem(name: string, quantity: string): string | null {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Item name can't be empty.";
  }
  if (trimmedName.length > 40) {
    return "Item name must be 40 characters or less.";
  }
  if (!/^\d+$/.test(quantity.trim())) {
    return "Quantity must be a whole number.";
  }

  const parsedQuantity = parseInt(quantity, 10);
  if (parsedQuantity < 1 || parsedQuantity > 99) {
    return "Quantity must be between 1 and 99.";
  }

  return null;
}