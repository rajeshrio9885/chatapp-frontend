export const isEmptyObject = (obj) => {
  if (Object.entries(obj).length) {
    return false;
  } else {
    return true;
  }
};
