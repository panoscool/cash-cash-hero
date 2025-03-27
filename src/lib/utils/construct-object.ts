export const constructUpdateObject = <T>(
  updateData: Partial<T>,
  prefix?: string
): Record<string, unknown> => {
  const updateObject = Object.entries(updateData).reduce((acc, [key, value]) => {
    const newKey = prefix ? `${prefix}.${key}` : key;
    acc[newKey] = value;
    return acc;
  }, {} as Record<string, unknown>);

  return updateObject;
};
