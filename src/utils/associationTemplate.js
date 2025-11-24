export const associationTemplate = ({ ids = [], associationTypeId, associationCategory}) => {
  if (!Array.isArray(ids) || ids.length === 0) {
    return null;
  }

  const validIds = ids.filter((id) => id !== null && id !== undefined && id !== "");

  if (validIds.length === 0) {
    return null;
  }

  return validIds.map((id) => ({
    to: { id },
    types: [
      {
        associationCategory,
        associationTypeId,
      },
    ],
  }));
};