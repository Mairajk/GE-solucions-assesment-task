import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Checkbox,
} from "@mui/material";
import useRoleContext from "../contexts/role/useRoleContext";

/**
 * PermissionsTable component displays the permissions for selected modules and submodules.
 * Users can select/deselect permissions using checkboxes.
 */
const PermissionsTable = () => {
  /**
   * Get selected permissions, modules, and update function from context
   */
  const {
    selectedPermissionIds,
    updateSelectedPermissionIds,
    modules,
    selectedModules,
  } = useRoleContext();

  /**
   * Filter modules to only show those selected by the user
   */
  const filteredModules = modules.filter((module) =>
    selectedModules.includes(module.moduleName)
  );

  /**
   * Handle permission checkbox change
   * Adds/removes permissionId from selectedPermissionIds
   */
  const handleCheckboxChange = (permissionId, checked) => {
    updateSelectedPermissionIds(
      checked
        ? [...selectedPermissionIds, permissionId]
        : selectedPermissionIds.filter((id) => id !== permissionId)
    );
  };

  /**
   * Render the permissions table
   */
  return (
    <Table className="mt-4" sx={{ minWidth: 650, background: "#fafafa" }}>
      <TableHead>
        <TableRow>
          <TableCell
            sx={{
              border: "1px solid #ccc",
              textAlign: "center",
              fontWeight: "bold",
              background: "#f5f5f5",
            }}
          >
            Modules
          </TableCell>
          <TableCell
            sx={{
              border: "1px solid #ccc",
              textAlign: "center",
              fontWeight: "bold",
              background: "#f5f5f5",
            }}
          >
            Sub Modules
          </TableCell>
          <TableCell
            sx={{
              border: "1px solid #ccc",
              fontWeight: "bold",
              background: "#f5f5f5",
            }}
          >
            Permissions
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {filteredModules.map((module) =>
          module.subModules.map((submodule, subIdx) => (
            <TableRow key={submodule.moduleID}>
              {/**
               * Only show module name once per group using rowSpan
               */}
              {subIdx === 0 && (
                <TableCell
                  sx={{
                    border: "1px solid #ccc",
                    verticalAlign: "middle",
                    textAlign: "center",
                    fontWeight: "bold",
                    background: "#fff",
                  }}
                  rowSpan={module.subModules.length}
                >
                  {module.moduleName}
                </TableCell>
              )}
              <TableCell
                sx={{
                  border: "1px solid #ccc",
                  verticalAlign: "middle",
                  textAlign: "center",
                  fontWeight: "bold",
                  background: "#fff",
                }}
              >
                {submodule.moduleName}
              </TableCell>

              <TableCell sx={{ border: "1px solid #ccc", background: "#fff" }}>
                {/**
                 * Render checkboxes for each permission in the submodule
                 */}
                {submodule.permissions.map((perm) => (
                  <span
                    key={perm.permissionId}
                    style={{ display: "inline-block", marginRight: 16 }}
                  >
                    <Checkbox
                      checked={selectedPermissionIds.includes(
                        perm.permissionId
                      )}
                      onChange={(e) =>
                        handleCheckboxChange(
                          perm.permissionId,
                          e.target.checked
                        )
                      }
                    />
                    {perm.actionName}
                  </span>
                ))}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default PermissionsTable;
