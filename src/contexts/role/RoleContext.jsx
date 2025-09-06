/**
 * RoleContext provides global state for role management, including modules, permissions, and role data.
 * It handles API integration, state updates, and error handling for the role management workflow.
 */
import React, { createContext, useState, useEffect } from "react";

/**
 * Create the RoleContext object
 */
const RoleContext = createContext();

/**
 * RoleProvider wraps the app and provides role-related state and functions via context.
 */
export const RoleProvider = ({ children }) => {
  /**
   * State for role data (name, loading status, etc.)
   */
  const [roleData, setRoleData] = useState({
    roleName: "",
    isLoading: false,
  });

  /**
   * State for selected permission IDs
   */
  const [selectedPermissionIds, setSelectedPermissionsIds] = useState([]);

  /**
   * State for all modules fetched from API
   */
  const [modules, setModules] = useState([]);

  /**
   * State for selected modules
   */
  const [selectedModules, setSelectedModules] = useState([]);

  useEffect(() => {
    /**
     * Set loading state when fetching modules
     */
    setRoleData((prev) => ({ ...prev, isLoading: true }));

    /**
     * Fetch modules from API based on role name
     */
    const fetchModules = async () => {
      setModules([]);
      try {
        const res = await fetch(
          `https://api.test.helpinglab.com/api/role/fetchtestrole?roleName=${roleData.roleName}`
        );
        const data = await res.json();

        setModules(data.modules || []);
        /**
         * If no modules returned, clear selections
         */
        if (!data.modules || data.modules.length === 0) {
          setSelectedModules([]);
          setSelectedPermissionsIds([]);
        }
      } catch (error) {
        /**
         * On error, clear modules and selections
         */
        console.error("Error fetching modules:", error);
        setModules([]);
        setSelectedModules([]);
        setSelectedPermissionsIds([]);
      }
    };

    fetchModules();
  }, [roleData.roleName]);

  /**
   * Update selected modules and permissions based on role object
   */
  const updateRolePermissions = (role) => {
    if (!role?.modules || role.modules.length === 0) {
      setSelectedModules([]);
      setSelectedPermissionsIds([]);
      return;
    }

    const modulesSet = [];
    const permissionsSet = [];

    for (const mod of role.modules) {
      if (mod.subModules?.length) {
        modulesSet.push(mod.moduleName);
        for (const sub of mod.subModules) {
          for (const perm of sub.permissions || []) {
            permissionsSet.push(perm.permissionId);
          }
        }
      }
    }

    setSelectedModules(modulesSet);
    setSelectedPermissionsIds(permissionsSet);
  };

  /**
   * Update role data and synchronize selected modules/permissions
   */
  const updateRoleData = ({ value }) => {
    setRoleData((prevData) => ({ ...prevData, ...value }));
    updateRolePermissions(value);
  };

  /**
   * Update selected permission IDs
   */
  const updateSelectedPermissionIds = (permissions) => {
    setSelectedPermissionsIds(permissions);
  };

  /**
   * Provide context values to children
   */
  return (
    <RoleContext.Provider
      value={{
        roleData,
        modules,
        updateRoleData,
        selectedPermissionIds,
        updateSelectedPermissionIds,
        selectedModules,
        setSelectedModules,
        updateRolePermissions,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

/**
 * Export RoleContext for use in custom hooks
 */
export default RoleContext;
