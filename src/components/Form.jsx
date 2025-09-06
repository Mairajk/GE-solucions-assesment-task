import { Button } from "@mui/material";
import { toast } from "react-toastify";
import useRoleContext from "../contexts/role/useRoleContext";
import { useCallback } from "react";

const Form = () => {
  /**
   * Access context values for role data and selected permissions
   */
  const { updateRoleData, roleData, selectedPermissionIds } = useRoleContext();

  /**
   * Handles form submission for adding or modifying a role
   * Sends API request and shows toast notification on success/error
   */
  const handleSubmit = async () => {
    /**
     * Determine API endpoint based on whether roleID exists (modify or add)
     */
    const url = roleData.roleID
      ? `https://api.test.helpinglab.com/api/Role/modifytestrole/${roleData.roleName}`
      : "https://api.test.helpinglab.com/api/Role/addtestrole";

    /**
     * Prepare payload for API request
     */
    const payload = {
      name: roleData.roleName,
      permissions: selectedPermissionIds,
    };

    try {
      /**
       * Send API request to add/modify role
       */
      const response = await fetch(url, {
        method: roleData.roleID ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        /**
         * Show success toast if API returns OK
         */
        const data = await response.json();
        toast.success(data.message || "Role saved successfully!");
      } else {
        /**
         * Show error toast if API returns error
         */
        toast.error("Failed to save role.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);

      /**
       * Show error toast if fetch throws
       */
      toast.error("Error submitting form.");
    }

    /**
     * Refresh role data after submission
     */
    await fetchRoleData(roleData.roleName);
  };

  /**
   * Fetch role data from API and update context
   */
  const fetchRoleData = useCallback(async (roleName) => {
    let data = { roleName };
    try {
      if (roleName) {
        const response = await fetch(
          `https://api.test.helpinglab.com/api/role/fetchtestrole?roleName=${roleName}`
        );
        if (response.ok) {
          data = await response.json();
        }
        console.log(`API Response for role "${roleName}":`, data);
      }
    } catch (error) {
      /**
       * Log error if fetch fails
       */
      console.log(`error in role fetching: -----------------`, error);
    } finally {
      /**
       * Update context with fetched role data
       */
      updateRoleData({ value: data });
    }
  }, []);

  /**
   * Render submit button for form
   */
  return (
    <Button variant="contained" color="primary" onClick={handleSubmit}>
      {roleData.roleID ? "Modify Role" : "Add Role"}
    </Button>
  );
};

export default Form;
