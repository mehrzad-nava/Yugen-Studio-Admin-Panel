import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  addCourseTechnology,
  getTechnologyList,
} from "../../../../../core/services/technology/technology.service";
import {
  Badge,
  Button,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "reactstrap";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import toast from "react-hot-toast";

const CourseTechnologyModal = ({ open, toggle, detail }) => {
  const [selectedTechs, setSelectedTechs] = useState([]);

  const { data: technologies, isPending } = useQuery({
    queryKey: ["technology", "list"],
    queryFn: getTechnologyList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const queryClient = useQueryClient();
  const { mutate: addTechnology, isPending: isAdding } = useMutation({
    mutationFn: addCourseTechnology,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "تکنولوژی‌های دوره اضافه شدند");

      await queryClient.invalidateQueries({
        queryKey: ["course", "details", detail?.courseId],
      });
      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن تکنولوژی ناموفق بود",
      );
    },
  });

  const existingTechs = detail?.courseTeches ?? [];
  const options =
    technologies
      ?.filter((tech) => !existingTechs.includes(tech.techName))
      .map((tech) => ({
        label: tech.techName,
        value: tech.id,
      })) ?? [];

  const handleSubmit = () => {
    const data = selectedTechs.map((tech) => ({
      techId: tech.value,
    }));

    addTechnology({
      courseId: detail.courseId,
      data,
    });
  };

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="md"
      onClosed={() => setSelectedTechs([])}
    >
      <ModalHeader toggle={toggle}>تکنولوژی و دسته‌بندی</ModalHeader>

      <ModalBody>
        <Label className="fw-bolder mb-2">تکنولوژی‌های فعلی دوره</Label>
        <div className="d-flex flex-wrap gap-50 mb-2">
          {existingTechs.map((tech) => (
            <Badge key={tech} color="light-primary">
              {tech}
            </Badge>
          ))}
        </div>

        <hr />

        <p className="text-muted">تکنولوژی و دسته‌بندی دوره را انتخاب کنید</p>
        <Label className="fw-bolder">دسته‌بندی دوره</Label>
        <Select
          isMulti
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={options}
          value={selectedTechs}
          onChange={(values) => setSelectedTechs(values)}
          isLoading={isPending}
          isDisabled={isAdding}
          placeholder="انتخاب تکنولوژی..."
          noOptionsMessage={() => "تکنولوژی دیگری وجود ندارد"}
        />
      </ModalBody>

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          انصراف
        </Button>

        <Button
          color="primary"
          disabled={!selectedTechs.length || isAdding || !detail?.courseId}
          onClick={handleSubmit}
        >
          {isAdding ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};
export default CourseTechnologyModal;
