export const createTask = (text) => {
  return {
    id: crypto.randomUUID(),
    text,
    status: "pending",
  };
};