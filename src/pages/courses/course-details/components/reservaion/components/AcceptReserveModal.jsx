import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
} from "reactstrap";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import {
  getCourseGroups,
  sendReserveToCourse,
} from "../../../../../../core/services/course/course.service";
import toast from "react-hot-toast";

const AcceptReserveModal = ({ open, toggle, reserve, TeacherId }) => {
  const queryClient = useQueryClient();

  const { mutate: acceptReserve, isPending: isAccepting } = useMutation({
    mutationFn: sendReserveToCourse,
    onSuccess: async (response, variables) => {
      toast.success(response?.data?.message || "رزرو با موفقیت تأیید شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "students", variables.courseId],
      });

      await queryClient.invalidateQueries({
        queryKey: ["course", "details", variables.courseId],
      });

      await queryClient.invalidateQueries({
        queryKey: ["course", "reserves", variables.courseId],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "تأیید رزرو ناموفق بود");
    },
  });

  const [selectedGroup, setSelectedGroup] = useState(null);

  const { data: groups, isPending } = useQuery({
    queryKey: ["course", "groups", reserve?.courseId, TeacherId],
    queryFn: () => getCourseGroups(reserve.courseId, TeacherId),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const options =
    groups?.map((group) => ({
      label: `${group.groupName ?? "نامشخص"} (ظرفیت: ${group.groupCapacity})`,
      value: group.groupId,
    })) ?? [];

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="md"
      onClosed={() => setSelectedGroup(null)}
    >
      <ModalHeader toggle={toggle}>گروه‌های دوره</ModalHeader>

      <ModalBody>
        <Label className="fw-bolder">انتخاب گروه</Label>
        <Select
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={options}
          value={selectedGroup}
          onChange={(value) => setSelectedGroup(value)}
          isLoading={isPending}
          isDisabled={isAccepting}
          placeholder="گروه موردنظر را انتخاب کنید"
          noOptionsMessage={() => "گروهی برای این دوره وجود ندارد"}
        />
      </ModalBody>

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          انصراف
        </Button>

        <Button
          color="primary"
          disabled={!selectedGroup || isAccepting}
          onClick={() =>
            acceptReserve({
              courseId: reserve.courseId,
              courseGroupId: selectedGroup.value,
              studentId: reserve.studentId,
            })
          }
        >
          {isAccepting ? "در حال تأیید..." : "تأیید رزرو"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default AcceptReserveModal;
