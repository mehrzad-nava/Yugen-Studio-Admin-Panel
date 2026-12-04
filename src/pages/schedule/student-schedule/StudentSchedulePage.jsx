import { useState, useRef } from "react";
import { Row, Col, Card, Spinner } from "reactstrap";
import ScheduleSidebar from "../components/ScheduleSidebar";
import ScheduleCalendar from "../components/ScheduleCalender";
import AddScheduleModal from "../components/add-schedule-modal/AddScheduleModal";
import { mapSchedulesToEvents } from "../../../utility/utils/mapSchedulesToEvents";
import "@styles/react/apps/app-calendar.scss";
import { useQuery } from "@tanstack/react-query";
import {
  courseGroup,
  courseList,
} from "../../../core/services/course/course.service";
import { formFieldOptions } from "../../../utility/utils/selectOptions";
import SessionDetailsModal from "../components/session-details-modal/SessionDetailsModal";
import { useStudentSchedule } from "../../../hooks/schedule-hooks/useStudentSchedule";
import { useUsers } from "../../../hooks/useUsers";

const StudentSchedulePage = () => {
  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: "",
  });
  const [addScheduleModal, setAddScheduleModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [studentId, setStudentId] = useState("");
  const calendarRef = useRef(null);

  const {
    data: schedules,
    isFetching,
    isError,
  } = useStudentSchedule({ ...dateRange, studentId });

  const { data: users, isPending: isStudentsPending } = useUsers({
    PageNumber: 1,
    RowsOfPage: 1000,
  });

  const studentOptions = (users?.listUser ?? []).map((user) => ({
    value: user.id,
    label:
      `${user.fName ?? ""} ${user.lName ?? ""}`.trim() ||
      user.phoneNumber ||
      user.id,
  }));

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

  const { data: courseGroups } = useQuery({
    queryKey: ["course", "group", "reserve"],
    queryFn: courseGroup,
    select: (response) => response.data.courseGroupDtos,
    staleTime: 1000 * 60 * 10,
  });

  const courseOptions = formFieldOptions(courses, "title", "courseId");

  const events = mapSchedulesToEvents(schedules, courseGroups);

  const openAddScheduleModal = () => {
    setAddScheduleModal((prev) => !prev);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const closeSessionDetailsModal = () => {
    setSelectedEvent(null);
  };

  const selectedSchedule = schedules?.find(
    (schedule) => schedule.id === selectedEvent?.id,
  );

  const calender = calendarRef.current?.getApi();

  const handleApplyDateRange = ({ startDate, endDate }) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    end.setDate(end.getDate() + 1);
    calender?.changeView("listRange", {
      start,
      end,
    });
  };

  const handleResetDateRange = () => {
    calender?.changeView("dayGridMonth");
  };

  return (
    <Card className="app-calendar overflow-hidden border mb-0">
      <Row className="g-0">
        <Col lg={2} xs={12} className="border-end">
          <ScheduleSidebar
            showCourseFilter={false}
            showStudentFilter
            studentOptions={studentOptions}
            studentId={studentId}
            setStudentId={setStudentId}
            isStudentsPending={isStudentsPending}
            onAddSchedule={openAddScheduleModal}
            onApplyDateRange={handleApplyDateRange}
            onResetDateRange={handleResetDateRange}
          />
        </Col>
        <Col lg={10} xs={12}>
          {!studentId && (
            <div className="text-center text-muted p-1">
              برای مشاهده جلسات، ابتدا یک دانشجو انتخاب کنید
            </div>
          )}
          {isFetching && (
            <div className="text-center p-1">
              <Spinner size="sm" color="primary" />
              <span className="ms-50">در حال دریافت دانشجویان...</span>
            </div>
          )}
          {isError && (
            <div className="text-danger text-center p-1">
              خطا در دریافت دانشجویان
            </div>
          )}
          <ScheduleCalendar
            calendarRef={calendarRef}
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
        />
      )}
      {selectedEvent && (
        <SessionDetailsModal
          event={selectedEvent}
          attendanceStatus={selectedSchedule?.AP}
          toggle={closeSessionDetailsModal}
        />
      )}
    </Card>
  );
};

export default StudentSchedulePage;
