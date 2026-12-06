import { Input, Spinner } from "reactstrap";
import { UserCheck } from "react-feather";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateScheduleStatus } from "../../../../core/services/schedule/schedule.service";

const SessionAttendance = ({ sessionId, attendanceStatus }) => {
  const queryClient = useQueryClient();

  const { mutate: updateStatus, isPending } = useMutation({
    mutationFn: updateScheduleStatus,

    onSuccess: (response) => {
      toast.success(response?.data?.message);

      return queryClient.invalidateQueries({
        queryKey: ["schedules"],
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message ?? "خطا در تغییر وضعیت");
    },
  });

  return (
    <div className="border rounded p-1 mb-2 d-flex align-items-center gap-1">
      <UserCheck size={26} className="text-primary flex-shrink-0" />
      <div className="flex-grow-1">
        <h5 className="mb-50">وضعیت حضور و غیاب</h5>
        <small className="text-muted">مدیریت وضعیت ثبت حضور دانشجویان</small>
      </div>
      {isPending && <Spinner size="sm" color="primary" />}
      <Input
        type="select"
        className="w-auto"
        style={{ minWidth: "100px" }}
        value={String(attendanceStatus)}
        disabled={isPending || typeof attendanceStatus !== "boolean"}
        onChange={(e) =>
          updateStatus({
            active: e.target.value === "true",
            id: sessionId,
          })
        }
      >
        <option value="true">فعال</option>
        <option value="false">غیرفعال</option>
      </Input>
    </div>
  );
};

export default SessionAttendance;
