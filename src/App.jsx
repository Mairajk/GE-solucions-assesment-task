/**
 * App component is the main entry point for the role management UI.
 * It composes all major components and provides layout and notification support.
 */
import { useState } from "react";

import { Container, Box } from "@mui/material";

import Form from "./components/Form";
import RoleInput from "./components/RoleInput";
import ModuleDropdown from "./components/ModuleDropdown";
import PermissionsTable from "./components/PermissionsTable";
import { ToastContainer } from "react-toastify";

const App = () => {
  /**
   * Local state for role name, selected submodules, and permissions
   * (Note: Context is used for actual state management)
   */
  const [roleName, setRoleName] = useState("");
  const [submodules, setSubmodules] = useState([]);
  const [selectedPermissions] = useState([]);
  const [mode] = useState("add");

  /**
   * Handle form submission (for demonstration/logging)
   */
  const handleFormSubmit = () => {
    console.log("Form submitted:", { roleName, selectedPermissions });
    // Reset states or proceed further as needed
  };

  /**
   * Render main layout with all components and ToastContainer for notifications
   */
  return (
    <Container>
      <ToastContainer />
      <Box className="my-8 p-4 shadow-lg rounded-lg bg-white">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Role Management
        </h1>
        <RoleInput setRoleName={setRoleName} />
        <ModuleDropdown setSelectedModules={setSubmodules} />
        <PermissionsTable submodules={submodules} />
        <Form
          roleName={roleName}
          selectedPermissions={selectedPermissions}
          mode={mode}
          onSubmit={handleFormSubmit}
        />
      </Box>
    </Container>
  );
};

/**
 * Export the App component
 */
export default App;
