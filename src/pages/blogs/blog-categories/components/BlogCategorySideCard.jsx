import { Layers, Plus } from "react-feather";
import { Card, CardBody, CardFooter, Button } from "reactstrap";

const BlogCategorySideCard = ({ total, onAdd }) => {
  return (
    <Card>
      <CardBody>
        <div className="avatar bg-light-primary p-50 mb-1">
          <div className="avatar-content">
            <Layers size={24} />
          </div>
        </div>

        <h2 className="fw-bolder">{total ?? 0}</h2>
        <span className="text-muted">کل دسته‌بندی‌ها</span>
      </CardBody>

      <CardFooter>
        <Button color="primary" className="w-100" onClick={onAdd}>
          <Plus size={16} className="me-50" />
          افزودن دسته‌بندی جدید
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BlogCategorySideCard;
