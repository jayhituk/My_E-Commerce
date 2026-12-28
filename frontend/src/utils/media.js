export const getImgUrl = (img) =>
  typeof img === 'string' ? img : img?.url || img?.secure_url || '';
