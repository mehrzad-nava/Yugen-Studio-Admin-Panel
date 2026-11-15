import DataTable from "react-data-table-component";
import { Card } from "reactstrap";
import { ChevronDown } from "react-feather";

import { columns } from "./columns";

import "@styles/react/libs/tables/react-dataTable-component.scss";

const UsersTable = ({ users = [], isPending = false }) => {
  return (
    <Card className="overflow-hidden">
      <div className="react-dataTable">
        <DataTable
          columns={columns}
          data={users}
          responsive
          pagination
          paginationPerPage={10}
          paginationRowsPerPageOptions={[10, 25, 50]}
          sortIcon={<ChevronDown size={14} />}
          progressPending={isPending}
          noDataComponent="کاربری یافت نشد"
          className="react-dataTable"
        />
      </div>
    </Card>
  );
};

export default UsersTable;
