export const roleConfig = {
  "parent": { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Parent" },
  "principal": { color: "bg-green-50 text-green-700 border-green-200", label: "Principal" },
  "officer": { color: "bg-purple-50 text-purple-700 border-purple-200", label: "Admin Officer" },
  "teacher": { color: "bg-orange-50 text-orange-700 border-orange-200", label: "Teacher" },
  "chairman": { color: "bg-red-50 text-red-700 border-red-200", label: "Chairman" },
  // Fallbacks
  "Parent": { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Parent" },
  "Principal": { color: "bg-green-50 text-green-700 border-green-200", label: "Principal" },
};

export const formatKey = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
};

export const formatId = (id) => {
  if (!id && id !== 0) return "0";
  const num = Number(id);
  if (isNaN(num)) return "0";
  return String(num);
};
