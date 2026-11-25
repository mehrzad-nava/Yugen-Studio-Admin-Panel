import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  Button,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "reactstrap";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import {
  getCourseStatuses,
  updateCourseDetailStatus,
} from "../../../../../core/services/course/course-status/courseStatus.service";
import toast from "react-hot-toast";

const CourseStatusModal = ({ open, toggle, detail }) => {
  const queryClient = useQueryClient();
  const { mutate: updateStatus, isPending: isUpdating } = useMutation({
    mutationFn: updateCourseDetailStatus,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت دوره تغییر کرد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "details", detail?.courseId],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "تغییر وضعیت دوره ناموفق بود",
      );
    },
  });

  const [selectedStatus, setSelectedStatus] = useState(null);

  const { data: statuses, isPending } = useQuery({
    queryKey: ["courseStatus", "list"],
    queryFn: getCourseStatuses,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const options =
    statuses?.map((status) => ({
      label: status.statusName,
      value: status.id,
    })) ?? [];

  const currentStatus = options.find(
    (status) => status.value === detail?.statusId,
  );

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="md"
      onClosed={() => setSelectedStatus(null)}
    >
      <ModalHeader toggle={toggle}>وضعیت دوره</ModalHeader>

      <ModalBody>
        <p className="text-muted">وضعیت دوره را انتخاب کنید</p>

        <Label className="fw-bolder">وضعیت دوره</Label>

        <Select
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={options}
          value={selectedStatus ?? currentStatus ?? null}
          onChange={(value) => setSelectedStatus(value)}
          isLoading={isPending}
          placeholder="انتخاب وضعیت دوره..."
        />
      </ModalBody>

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          انصراف
        </Button>

        <Button
          color="primary"
          disabled={
            !selectedStatus ||
            selectedStatus.value === detail?.statusId ||
            isUpdating
          }
          onClick={() =>
            updateStatus({
              CourseId: detail.courseId,
              StatusId: selectedStatus.value,
            })
          }
        >
          {isUpdating ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CourseStatusModal;
