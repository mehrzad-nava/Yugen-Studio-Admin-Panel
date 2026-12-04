export const mapSchedulesToEvents = (schedules = [], courseGroups = []) =>
  schedules.map((schedule) => {
    const date = schedule.startDate.split("T")[0];

    const group = courseGroups.find(
      (group) => group.groupId === schedule.courseGroupId,
    );

    return {
      id: schedule.id,
      title:
        schedule.coursegroup?.groupName ??
        group?.groupName ??
        "جلسه بدون عنوان",

      start: `${date}T${schedule.startTime}`,
      end: `${date}T${schedule.endTime}`,

      classNames: ["bg-light-primary"],

      extendedProps: {
        courseGroupId: schedule.courseGroupId,
        AP: schedule.AP,
      },
    };
  });
