export const formatArrayValue = (val: any) => {
  if (!val) return "";
  // If it's already a stringified array
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.join(", ");
      }
    } catch {
      return val; // fallback to original string
    }
  }
  // If it's an array
  if (Array.isArray(val)) {
    return val.join(", ");
  }
  return val; // normal string/number
};
