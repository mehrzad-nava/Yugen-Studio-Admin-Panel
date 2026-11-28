import { useState } from "react";
import { Row, Col, Card, Spinner } from "reactstrap";

import ScheduleSidebar from "../components/ScheduleSidebar";
import ScheduleCalendar from "../components/ScheduleCalender";
import AddScheduleModal from "../components/add-schedule-modal/AddScheduleModal";

import { useAdminSchedules } from "../../../hooks/schedule-hooks/useAdminSchedules";
import { mapSchedulesToEvents } from "../../../utility/utils/mapSchedulesToEvents";

import "@styles/react/apps/app-calendar.scss";
import { useQuery } from "@tanstack/react-query";
import { courseList } from "../../../core/services/course/course.service";
import { formFieldOptions } from "../../../utility/utils/selectOptions";
import SessionDetailsModal from "../components/session-details-modal/SessionDetailsModal";

const AdminSchedulePage = () => {
  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: "",
  });

  const [courseId, setCourseId] = useState("");
  const [addScheduleModal, setAddScheduleModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const {
    data: schedules,
    isFetching,
    isError,
  } = useAdminSchedules({
    ...dateRange,
    courseId,
  });

  const {
    data: courses,
    isPending: isCoursesPending,
    isError: isCoursesError,
  } = useQuery({
    queryKey: ["courses", "list"],
    queryFn: () =>
      courseList({
        PageNumber: 1,
        RowsOfPage: 1000,
      }),
    select: (response) => response.data.courseDtos,
    staleTime: 1000 * 60 * 5,
  });

  const courseOptions = formFieldOptions(courses, "title", "courseId");

  const events = mapSchedulesToEvents(schedules);

  const openAddScheduleModal = () => {
    setAddScheduleModal((prev) => !prev);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const closeSessionDetailsModal = () => {
    setSelectedEvent(null);
  };

  return (
    <Card className="app-calendar overflow-hidden border mb-0">
      <Row className="g-0">
        <Col lg={2} xs={12} className="border-end">
          <ScheduleSidebar
            courseOptions={courseOptions}
            courses={courses}
            isCoursesPending={isCoursesPending}
            onAddSchedule={openAddScheduleModal}
            courseId={courseId}
            setCourseId={setCourseId}
          />
        </Col>
        <Col lg={10} xs={12}>
          {!courseId && (
            <div className="text-center text-muted p-1">
              برای مشاهده جلسات، ابتدا یک دوره انتخاب کنید
            </div>
          )}
          {isFetching && (
            <div className="text-center p-1">
              <Spinner size="sm" color="primary" />
              <span className="ms-50">در حال دریافت جلسات...</span>
            </div>
          )}
          {isError && (
            <div className="text-danger text-center p-1">
              خطا در دریافت جلسات
            </div>
          )}
          <ScheduleCalendar
            events={events}
            onEventClick={handleEventClick}
            onDatesSet={setDateRange}
          />
        </Col>
      </Row>
      {addScheduleModal && (
        <AddScheduleModal
          courseOptions={courseOptions}
          courses={courses}
          isCoursesPending={isCoursesPending}
          isCoursesError={isCoursesError}
          open={addScheduleModal}
          toggle={openAddScheduleModal}
          defaultCourseId={courseId}
        />
      )}
      {selectedEvent && (
        <SessionDetailsModal
          event={selectedEvent}
          toggle={closeSessionDetailsModal}
        />
      )}
    </Card>
  );
};

export default AdminSchedulePage;
