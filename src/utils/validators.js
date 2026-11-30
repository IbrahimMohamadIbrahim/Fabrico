/**
 * Validate an email address.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/**
 * Validate checkout form fields.
 * Never collects or validates payment card numbers.
 * @param {Record<string, string>} values
 * @returns {Record<string, string>}
 */
export function validateCheckoutForm(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone?.trim() || values.phone.trim().length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.address?.trim() || values.address.trim().length < 5) {
    errors.address = 'Please enter your street address.';
  }
  if (!values.city?.trim()) {
    errors.city = 'Please enter your city.';
  }
  if (!values.postalCode?.trim() || values.postalCode.trim().length < 3) {
    errors.postalCode = 'Please enter a postal or ZIP code.';
  }
  if (!values.country?.trim()) {
    errors.country = 'Please select or enter your country.';
  }
  return errors;
}

/**
 * Validate admin product form fields.
 * @param {object} values
 * @returns {Record<string, string>}
 */
export function validateProductForm(values) {
  const errors = {};
  if (!values.name?.trim() || values.name.trim().length < 3) {
    errors.name = 'Product name must be at least 3 characters.';
  }
  if (!values.description?.trim() || values.description.trim().length < 15) {
    errors.description = 'Description must be at least 15 characters.';
  }
  const price = Number(values.price);
  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Price must be a positive number.';
  }
  if (!values.category?.trim()) {
    errors.category = 'Please choose a category.';
  }
  if (!['women', 'men'].includes(values.gender)) {
    errors.gender = 'Please choose Women or Men.';
  }
  if (!Array.isArray(values.sizes) || values.sizes.length === 0) {
    errors.sizes = 'Select at least one available size.';
  }
  if (!Array.isArray(values.colors) || values.colors.length === 0) {
    errors.colors = 'Select at least one color.';
  }
  const stock = Number(values.stock);
  if (!Number.isInteger(stock) || stock < 0) {
    errors.stock = 'Stock must be 0 or a positive whole number.';
  }
  if (!Array.isArray(values.images) || values.images.length === 0) {
    errors.images = 'Add at least one product image.';
  }
  return errors;
}
