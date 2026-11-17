import { Card, CardHeader, Spinner } from "reactstrap";
import { ChevronDown } from "react-feather";
import DataTable from "react-data-table-component";
import "@styles/react/libs/tables/react-dataTable-component.scss";

const UserProjectsList = ({ title, columns, data , isPending = false }) => {
  return (
    <Card>
      <CardHeader tag="h4">{title}</CardHeader>
      <div className="react-dataTable user-view-account-projects">
        <DataTable
          noHeader
          responsive
          columns={columns}
          data={data}
          className="react-dataTable"
          sortIcon={<ChevronDown size={10} />}
          progressPending={isPending}
          progressComponent={
            <div className="py-3">
              <Spinner color="primary" />
            </div>
          }
        />
      </div>
    </Card>
  );
};

export default UserProjectsList;
