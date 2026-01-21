// Initialize app data if localStorage is empty
import usersData from '../mock/admin/users.json';
import approvalsData from '../mock/admin/approvals.json';
import auditLogsData from '../mock/admin/auditLogs.json';
import securityStatsData from '../mock/admin/securityStats.json';
import dashboardStatsData from '../mock/admin/dashboardStats.json';

export const initializeAppData = () => {
    try {
        // Check and initialize users
        if (!localStorage.getItem('cvs_users')) {
            localStorage.setItem('cvs_users', JSON.stringify(usersData));
            console.log('✅ Initialized users data');
        }

        // Check and initialize approvals
        if (!localStorage.getItem('cvs_approvals')) {
            localStorage.setItem('cvs_approvals', JSON.stringify(approvalsData));
            console.log('✅ Initialized approvals data');
        }

        // Check and initialize audit logs
        if (!localStorage.getItem('cvs_audit_logs')) {
            localStorage.setItem('cvs_audit_logs', JSON.stringify(auditLogsData));
            console.log('✅ Initialized audit logs');
        }

        // Check and initialize security stats
        if (!localStorage.getItem('cvs_security')) {
            localStorage.setItem('cvs_security', JSON.stringify(securityStatsData));
            console.log('✅ Initialized security stats');
        }

        // Check and initialize dashboard stats
        if (!localStorage.getItem('cvs_dashboard_stats')) {
            localStorage.setItem('cvs_dashboard_stats', JSON.stringify(dashboardStatsData));
            console.log('✅ Initialized dashboard stats');
        }

        // Initialize permissions if not present
        if (!localStorage.getItem('cvs_permissions')) {
            const defaultPermissions = {
                Admin: {
                    viewEmployees: true,
                    editEmployees: true,
                    approveLeaves: true,
                    approveAttendance: true,
                    viewCRM: true,
                    exportReports: true,
                    editSettings: true,
                    viewSecurityLogs: true
                },
                HR: {
                    viewEmployees: true,
                    editEmployees: true,
                    approveLeaves: true,
                    approveAttendance: true,
                    viewCRM: false,
                    exportReports: true,
                    editSettings: false,
                    viewSecurityLogs: false
                },
                Manager: {
                    viewEmployees: true,
                    editEmployees: false,
                    approveLeaves: true,
                    approveAttendance: false,
                    viewCRM: true,
                    exportReports: false,
                    editSettings: false,
                    viewSecurityLogs: false
                },
                Sales: {
                    viewEmployees: false,
                    editEmployees: false,
                    approveLeaves: false,
                    approveAttendance: false,
                    viewCRM: true,
                    exportReports: false,
                    editSettings: false,
                    viewSecurityLogs: false
                },
                Employee: {
                    viewEmployees: false,
                    editEmployees: false,
                    approveLeaves: false,
                    approveAttendance: false,
                    viewCRM: false,
                    exportReports: false,
                    editSettings: false,
                    viewSecurityLogs: false
                }
            };
            localStorage.setItem('cvs_permissions', JSON.stringify(defaultPermissions));
            console.log('✅ Initialized permissions');
        }

        console.log('🚀 App data initialization complete!');
        return true;
    } catch (error) {
        console.error('❌ Failed to initialize app data:', error);
        return false;
    }
};
