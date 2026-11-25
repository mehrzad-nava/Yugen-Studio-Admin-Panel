import { Card, CardBody, Button, CardFooter } from "reactstrap";
import Avatar from "@components/avatar";
import { Layout, Plus } from "react-feather";

const ClassRoomSideCard = ({ total, onAdd }) => {
  return (
    <>
      <Card>
        <CardBody>
          <div className="d-flex justify-content-between align-items-center gap-1">
            <div className="bg-light-primary text-primary rounded p-1">
              <Layout size={24} />
            </div>

            <div className="text-end">
              <h2 className="fw-bolder mb-1">{total ?? 0}</h2>
              <span className="text-muted">مجموع کلاس‌ها</span>
            </div>
          </div>
        </CardBody>

        <CardFooter>
          <Button
            color="primary"
            className="w-100 d-flex align-items-center justify-content-center gap-50"
            onClick={onAdd}
          >
            <Plus size={16} />
            افزودن کلاس
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};

export default ClassRoomSideCard;
