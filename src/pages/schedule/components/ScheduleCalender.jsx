import "@fullcalendar/react/dist/vdom";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import faLocale from "@fullcalendar/core/locales/fa";

import { Card, CardBody } from "reactstrap";

const ScheduleCalendar = ({
  calendarRef,
  events = [],
  onEventClick,
  onDatesSet,
}) => {
  const calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],

    events,

    initialView: "dayGridMonth",

    headerToolbar: {
      start: "prev,next title",
      end: "dayGridMonth,timeGridWeek,timeGridDay,listMonth",
    },

    locale: faLocale,
    direction: "rtl",
    firstDay: 6,
    
    buttonText: {
      today: "امروز",
      month: "ماه",
      week: "هفته",
      day: "روز",
      list: "برنامه",
    },

    datesSet: ({ startStr, endStr }) => {
      onDatesSet?.({
        startDate: startStr,
        endDate: endStr,
      });
    },

    editable: false,
    navLinks: true,
    dayMaxEvents: 3,

    moreLinkContent: ({ num }) =>
      `نمایش ${num.toLocaleString("fa-IR")} جلسه دیگر`,

    eventClick: ({ event }) => {
      onEventClick?.(event);
    },
  };

  return (
    <Card className="shadow-none border-0 mb-0 rounded-0">
      <CardBody className="pb-0">
        <FullCalendar ref={calendarRef} {...calendarOptions} />
      </CardBody>
    </Card>
  );
};

export default ScheduleCalendar;
