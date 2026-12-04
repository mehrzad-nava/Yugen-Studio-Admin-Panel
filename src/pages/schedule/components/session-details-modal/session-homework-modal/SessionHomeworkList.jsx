import { useState } from "react";
import { Button } from "reactstrap";
import { Clipboard, Eye } from "react-feather";
import { dateConversion } from "../../../../../utility/utils/dateConversion";
import HomeworkDetailsModal from "./HomeworkDetailsModal";

const SessionHomeworkList = ({ homework = [] }) => {
  const [selectedHomework, setSelectedHomework] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewHomework = (homework) => {
    setSelectedHomework(homework);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="d-flex mb-1 align-items-center justify-content-between">
        <h5 className="mb-0">لیست تکالیف</h5>
        <small className="text-muted">{homework.length} تکلیف</small>
      </div>
      {homework.length === 0 ? (
        <div className="p-3 text-muted text-center border rounded ">
          <Clipboard size={36} className="mb-1" />
          <p className="mb-0">هنوز تکلیفی برای این جلسه ثبت نشده است.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-1">
          {homework.map((item) => {
            return (
              <div key={item.homeWorkId} className="border rounded p-1">
                <div className="d-flex align-items-center gap-1">
                  <Clipboard size={26} className="text-primary flex-shrink-0" />
                  <div className="flex-grow-1 text-break">
                    <h5 className="mb-50">{item.hwTitle}</h5>

                    <span className="text-muted d-flex align-items-center gap-50">
                      تاریخ ایجاد: {dateConversion(item.homeWorkDate, "long")}
                    </span>
                  </div>
                  <Button
                    type="button"
                    color="flat-primary"
                    className="btn-icon flex-shrink-0"
                    title="مشاهده تکلیف"
                    onClick={() => handleViewHomework(item)}
                  >
                    <Eye size={18} />
                  </Button>
                </div>
              </div>
            );
          })}
          <HomeworkDetailsModal
            open={isModalOpen}
            homework={selectedHomework}
            toggle={() => setIsModalOpen(false)}
            onClosed={() => setSelectedHomework(null)}
          />
        </div>
      )}
    </div>
  );
};

export default SessionHomeworkList;
