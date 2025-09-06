/**
 * ModuleDropdown component allows users to select multiple modules from a dropdown.
 * Selected modules are managed via context and update the permissions table accordingly.
 */
import {
  Select,
  MenuItem,
  Checkbox,
  InputLabel,
  Box,
  Chip,
} from "@mui/material";
import useRoleContext from "../contexts/role/useRoleContext";

const ModuleDropdown = () => {
  /**
   * Get modules, selected modules, and setter from context
   */
  const { modules, selectedModules, setSelectedModules } = useRoleContext();

  /**
   * Handle change in selected modules
   * Updates context with selected module names
   */
  const handleChange = (event) => {
    const value = event.target.value;
    setSelectedModules(typeof value === "string" ? value.split(",") : value);
  };

  /**
   * Render the multi-select dropdown for modules
   */
  return (
    <>
      <InputLabel htmlFor="moduleSelect">
        <span className="mb-2 text-2xl">Select Modules</span>
      </InputLabel>
      <Select
        id="moduleSelect"
        name="moduleSelect"
        sx={{ width: 750 }}
        multiple
        value={selectedModules}
        onChange={handleChange}
        displayEmpty
        renderValue={(selected) =>
          selected.length === 0 ? (
            <span style={{ color: "#aaa" }}>Select modules</span>
          ) : (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )
        }
      >
        <MenuItem disabled value="">
          <em>Select modules</em>
        </MenuItem>
        {modules.map((module) => (
          <MenuItem
            key={module.id || module.moduleName}
            value={module.moduleName}
          >
            <Checkbox
              checked={selectedModules.indexOf(module.moduleName) > -1}
            />
            {module.moduleName}
          </MenuItem>
        ))}
      </Select>
    </>
  );
};

/**
 * Export the ModuleDropdown component
 */
export default ModuleDropdown;
