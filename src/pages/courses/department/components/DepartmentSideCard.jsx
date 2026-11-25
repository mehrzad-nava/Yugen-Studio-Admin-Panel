import { Grid } from "react-feather";
import { Button, Card, CardBody } from "reactstrap";

const DepartmentSideCard = ({ departments, onAdd }) => {
  return (
    <Card>
      <CardBody>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="bg-light-primary text-primary rounded p-1">
            <Grid size={24} />
          </div>

          <div className="text-end">
            <h2 className="fw-bolder mb-50">{departments?.length ?? 0}</h2>
            <span className="text-muted">مجموع دپارتمان‌ها</span>
          </div>
        </div>

        <hr className="my-2" />

        <Button color="primary" className="w-100" onClick={onAdd}>
          افزودن دپارتمان
        </Button>
      </CardBody>
    </Card>
  );
};

export default DepartmentSideCard;
