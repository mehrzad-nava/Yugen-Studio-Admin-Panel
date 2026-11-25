import { Sliders } from "react-feather";
import { Button, Card, CardBody } from "reactstrap";

const StatusSideCard = ({ courseStatuses, onAdd }) => {
  return (
    <Card>
      <CardBody>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="bg-light-primary text-primary rounded p-1">
            <Sliders size={24} />
          </div>

          <div className="text-end">
            <h2 className="fw-bolder mb-50">{courseStatuses?.length ?? 0}</h2>
            <span className="text-muted">مجموع وضعیت دوره‌ها</span>
          </div>
        </div>

        <hr className="my-2" />
        <Button color="primary" className="w-100" onClick={onAdd}>
          افزودن وضعیت دوره
        </Button>
      </CardBody>
    </Card>
  );
};

export default StatusSideCard;
