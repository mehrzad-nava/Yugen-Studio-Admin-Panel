export const mapSchedulesToEvents = (schedules = []) =>
  schedules.map((schedule) => {
    const date = schedule.startDate.split("T")[0];

    return {
      id: schedule.id,
      title: schedule.coursegroup?.groupName ?? "جلسه بدون عنوان",

      start: `${date}T${schedule.startTime}`,
      end: `${date}T${schedule.endTime}`,

      classNames: ["bg-light-primary"],

      extendedProps: {
        courseGroupId: schedule.courseGroupId,
        AP: schedule.AP,
      },
    };
  });
