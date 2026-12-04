export function validateCategory(
  name: string,
  existingNames: string[]
): string | null {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return "Category name can't be empty.";
  }
  if (trimmedName.length > 20) {
    return "Category name must be 20 characters or less.";
  }

  const alreadyExists = existingNames.some(
    (existing) => existing.trim().toLowerCase() === trimmedName.toLowerCase()
  );
  if (alreadyExists) {
    return "A category with this name already exists.";
  }

  return null;
}