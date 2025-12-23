/**
 * Validates an email address using a standard regex.
 * @param {string} email 
 * @returns {boolean}
 */
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

/**
 * Validates a phone number (min 10 chars, allows +, -, space).
 * @param {string} phone 
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
    const re = /^\+?[\d\s-]{10,}$/;
    return re.test(String(phone));
};

/**
 * Checks if a value is present (not null, undefined, or empty string).
 * @param {any} value 
 * @returns {boolean}
 */
export const validateRequired = (value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
};

/**
 * Validates that end date is after start date.
 * @param {string|Date} start 
 * @param {string|Date} end 
 * @returns {boolean}
 */
export const validateDateRange = (start, end) => {
    if (!start || !end) return true; // Delegate to required check if missing
    return new Date(end) > new Date(start);
};

/**
 * Validates that a number is positive.
 * @param {number|string} amount 
 * @returns {boolean}
 */
export const validateAmount = (amount) => {
    const val = parseFloat(amount);
    return !isNaN(val) && val > 0;
};

/**
 * Generic form validator.
 * @param {Object} formData - Key-value pairs of form data
 * @param {Object} rules - Object where keys are fields and values are arrays of rule objects
 * Rule object structure: { validator: Function, message: string, args?: any[] }
 * @returns {Object} { isValid: boolean, errors: Object }
 */
export const validateForm = (formData, rules) => {
    const errors = {};
    let isValid = true;

    Object.keys(rules).forEach((field) => {
        const fieldRules = rules[field];
        const value = formData[field];

        for (const rule of fieldRules) {
            // rule.validator is one of the functions above or custom
            // It should return false if invalid
            const args = rule.args || [];
            const isRulePassed = rule.validator(value, ...args, formData);

            if (!isRulePassed) {
                errors[field] = rule.message;
                isValid = false;
                break; // Stop at the first error for this field
            }
        }
    });

    return { isValid, errors };
};
