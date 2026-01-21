// Validation utilities

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const validateRequired = (value) => {
    return value && value.trim().length > 0;
};

export const validateIP = (ip) => {
    // Supports both single IP and CIDR notation
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/;
    if (!ipRegex.test(ip)) return false;

    // Validate each octet
    const parts = ip.split('/')[0].split('.');
    return parts.every(part => {
        const num = parseInt(part, 10);
        return num >= 0 && num <= 255;
    });
};

export const validatePhoneNumber = (phone) => {
    // Indian phone number format
    const regex = /^[+]?[\d\s-()]{10,}$/;
    return regex.test(phone);
};

export const validatePassword = (password, policy = 'Strong') => {
    const policies = {
        'Weak': {
            minLength: 6,
            requireUppercase: false,
            requireNumber: false,
            requireSpecial: false
        },
        'Medium': {
            minLength: 8,
            requireUppercase: true,
            requireNumber: true,
            requireSpecial: false
        },
        'Strong': {
            minLength: 8,
            requireUppercase: true,
            requireNumber: true,
            requireSpecial: true
        },
        'Very Strong': {
            minLength: 12,
            requireUppercase: true,
            requireNumber: true,
            requireSpecial: true
        }
    };

    const rules = policies[policy] || policies['Strong'];

    if (password.length < rules.minLength) return false;
    if (rules.requireUppercase && !/[A-Z]/.test(password)) return false;
    if (rules.requireNumber && !/\d/.test(password)) return false;
    if (rules.requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;

    return true;
};

export const checkDuplicateEmail = (email, existingUsers = []) => {
    return existingUsers.some(user => user.email.toLowerCase() === email.toLowerCase());
};

export const validateUserForm = (formData, existingUsers = []) => {
    const errors = {};

    if (!validateRequired(formData.name)) {
        errors.name = 'Name is required';
    }

    if (!validateRequired(formData.email)) {
        errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
        errors.email = 'Invalid email format';
    } else if (checkDuplicateEmail(formData.email, existingUsers)) {
        errors.email = 'Email already exists';
    }

    if (!validateRequired(formData.role)) {
        errors.role = 'Role is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
