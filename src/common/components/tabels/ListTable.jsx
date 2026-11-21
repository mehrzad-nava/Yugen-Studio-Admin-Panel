import DataTable from "react-data-table-component";
import { ChevronDown } from "react-feather";
import { Card, Spinner } from "reactstrap";
import "@styles/react/libs/tables/react-dataTable-component.scss";

const ListTable = ({columns=[] , users = [], isPending = false }) => {
  return (
    <Card className="overflow-hidden">
      <div className="react-dataTable">
        <DataTable
          columns={columns}
          data={users}
          responsive
          sortIcon={<ChevronDown size={14} />}
          progressPending={isPending}
          progressComponent={
            <div className="py-3">
              <Spinner color="primary" />
            </div>
          }
          noDataComponent="کاربری یافت نشد"
          className="react-dataTable"
        />
      </div>
    </Card>
  );
};
export default ListTable;
