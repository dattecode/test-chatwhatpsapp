export const filterTimeMessage = (time) => {
  const theTime = time
    .split("T")[1]
    .split(".")[0]
    .split(":")
    .slice(0, 2)
    .join(":");
  return theTime;
};
