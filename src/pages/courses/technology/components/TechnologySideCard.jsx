import { useState } from "react";
import { BookOpen } from "react-feather";
import { Button, Card, CardBody } from "reactstrap";
import AddTechnologyModal from "./AddTechnologyModal";

const TechnologySideCard = ({ technologies }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const toggleAddModal = () => setShowAddModal((prev) => !prev);

  return (
    <>
      <Card>
        <CardBody>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <div className="bg-light-primary text-primary rounded p-1">
              <BookOpen size={24} />
            </div>

            <div className="text-end">
              <h2 className="fw-bolder mb-50">{technologies?.length ?? 0}</h2>

              <span className="text-muted">مجموع تکنولوژی‌ها</span>
            </div>
          </div>

          <hr className="my-2" />

          <Button color="primary" className="w-100" onClick={toggleAddModal}>
            افزودن تکنولوژی
          </Button>
        </CardBody>
      </Card>

      <AddTechnologyModal open={showAddModal} toggle={toggleAddModal} />
    </>
  );
};

export default TechnologySideCard;
