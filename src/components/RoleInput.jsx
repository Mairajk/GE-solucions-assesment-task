/**
 * RoleInput component allows users to input a role name.
 * It fetches role data from API and updates context, with debounced input and validation.
 */
import { useState, useCallback, useEffect } from "react";
import { TextField, Box, InputLabel } from "@mui/material";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useDebounce } from "use-debounce";
import useRoleContext from "../contexts/role/useRoleContext";

const RoleInput = () => {
  /**
   * Get context functions and state for modules and permissions
   */
  const { updateRoleData } = useRoleContext();

  /**
   * Local state for role name input
   */
  const [roleName, setRoleName] = useState("");

  /**
   * Debounced role name for API calls
   */
  const [debouncedRole] = useDebounce(roleName, 1000);

  /**
   * Loading state for API fetch
   */
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Validation schema for role name input
   */
  const validationSchema = Yup.object({
    roleName: Yup.string().required("Role name is required"),
  });

  /**
   * Formik for input validation and state
   */
  const formik = useFormik({
    initialValues: { roleName: "" },
    validationSchema: validationSchema,
  });

  /**
   * Handle change in role name input
   * Updates context and local state
   */
  const handleRoleChange = (e) => {
    updateRoleData({ value: { roleName: e.target.value, roleID: null } });
    setRoleName(e.target.value);
    formik.handleChange(e);
  };

  /**
   * Fetch role data from API and update context
   */
  const fetchRoleData = useCallback(
    async (roleName) => {
      setIsLoading(true);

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
        setIsLoading(false);
      }
    },
    [updateRoleData]
  );

  /**
   * Effect to fetch role data when debounced role name changes
   */
  useEffect(() => {
    if (debouncedRole) {
      fetchRoleData(debouncedRole);
    }
  }, [debouncedRole, fetchRoleData]);

  /**
   * Render role name input field and loading indicator
   */
  return (
    <Box className="mb-4">
      <InputLabel
        size="medium"
        htmlFor="roleName"
        id="role-name-label"
        className="mb-2 text-2xl text-black"
      >
        Enter Role Name <span className="text-red-500">*</span>
      </InputLabel>
      <TextField
        sx={{ width: 300 }}
        name="roleName"
        variant="outlined"
        onBlur={formik.handleBlur}
        onChange={handleRoleChange}
        placeholder="Enter Role Name"
        value={roleName || ""}
        error={formik.touched.roleName && !!formik.errors.roleName}
        helperText={formik.touched.roleName && formik.errors.roleName}
      />
      {isLoading && <div className="text-gray-500">Checking...</div>}
    </Box>
  );
};

/**
 * Export the RoleInput component
 */
export default RoleInput;
