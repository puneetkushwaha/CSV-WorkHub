// Audit Logger - Automatically logs all admin actions
import { formatDateTime } from './helpers';

export const logAction = (action, module, details, user = null) => {
    try {
        // Get current user if not provided
        if (!user) {
            const savedUser = localStorage.getItem('cvs_user');
            user = savedUser ? JSON.parse(savedUser) : { name: 'Unknown User' };
        }

        // Get existing logs
        const existingLogs = JSON.parse(localStorage.getItem('cvs_audit_logs') || '[]');

        // Create new log entry
        const logEntry = {
            id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            user: user.name || 'Unknown',
            action,
            module,
            details,
            timestamp: new Date().toISOString(),
            ip: '192.168.1.100' // Mock IP, in real app would get actual IP
        };

        // Add to beginning of array (newest first)
        const updatedLogs = [logEntry, ...existingLogs];

        // Keep only last 500 logs to prevent localStorage overflow
        const limitedLogs = updatedLogs.slice(0, 500);

        // Save back to localStorage
        localStorage.setItem('cvs_audit_logs', JSON.stringify(limitedLogs));

        return logEntry;
    } catch (error) {
        console.error('Failed to log action:', error);
        return null;
    }
};

// Predefined action types for consistency
export const ACTIONS = {
    // User Management
    USER_CREATED: 'User Created',
    USER_UPDATED: 'User Updated',
    USER_DELETED: 'User Deleted',
    USER_DISABLED: 'User Disabled',
    USER_ENABLED: 'User Enabled',
    PASSWORD_RESET: 'Password Reset',

    // Approvals
    APPROVAL_APPROVED: 'Approval Approved',
    APPROVAL_REJECTED: 'Approval Rejected',

    // Security
    IP_ADDED: 'IP Restriction Added',
    IP_REMOVED: 'IP Restriction Removed',
    SECURITY_UPDATED: 'Security Settings Updated',

    // Settings
    SETTINGS_UPDATED: 'Settings Updated',
    THEME_CHANGED: 'Theme Changed',

    // Permissions
    PERMISSIONS_UPDATED: 'Permissions Updated',

    // Auth
    LOGIN: 'User Login',
    LOGOUT: 'User Logout',
    LOGIN_FAILED: 'Login Failed'
};

// Module names
export const MODULES = {
    USER_MANAGEMENT: 'User Management',
    APPROVALS: 'Approvals',
    SECURITY: 'Security',
    SETTINGS: 'Settings',
    PERMISSIONS: 'Roles & Permissions',
    AUTHENTICATION: 'Authentication'
};
