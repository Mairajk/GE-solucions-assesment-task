/**
 * useRoleContext is a custom hook to access RoleContext values easily in components.
 */
import { useContext } from "react";
import RoleContext from "./RoleContext";

/**
 * Returns the current RoleContext value
 */
const useRoleContext = () => useContext(RoleContext);

/**
 * Export the custom hook
 */
export default useRoleContext;
