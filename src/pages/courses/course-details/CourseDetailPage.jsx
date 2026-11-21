import { Col, Row } from "reactstrap";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import CourseInfoCard from "./components/CourseInfoCard";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCourseById } from "../../../core/services/course/course.service";
import CreateTabsWithSection from "../../../common/components/create-tabs/CreateTabsWithSection";
import { AlignJustify, Book, CreditCard, MessageSquare } from "react-feather";
import DetailsTabSection from "./components/more-detail/DetailsTabSection";
import CourseComments from "./components/course-comments/CourseComments";
import CourseReserves from "./components/reservaion/CourseReserves";
import CoursePaymentTab from "./components/payment/CoursePaymentTab";

const CourseDetailPage = () => {
  const { id } = useParams();

  const { data: courseDetail } = useQuery({
    queryKey: ["course", "details", id],
    queryFn: () => getCourseById(id),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  console.log(courseDetail);

  const DetailCourseTabs = [
    {
      id: 1,
      title: "جزئیات دوره",
      Icon: AlignJustify,
      Section: DetailsTabSection,
      props: { detail: courseDetail },
    },
    {
      id: 2,
      title: "کامنت ها",
      Icon: MessageSquare,
      Section: CourseComments,
    },
    {
      id: 3,
      title: "رزور ها",
      Icon: Book,
      Section: CourseReserves,
    },
    {
      id: 4,
      title: "پرداخت ها",
      Icon: CreditCard,
      Section: CoursePaymentTab,
    },
  ];

  return (
    <div className="app-user-view">
      <BreadCrumbs
        title="جزئیات دوره"
        data={[
          { title: "دوره ها", link: "/courses" },
          { title: "جزئیات دوره" },
        ]}
      />
      <Row>
        <Col xl="4" lg="5" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <CourseInfoCard detail={courseDetail} />
        </Col>
        <Col xl="8" lg="7" xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <CreateTabsWithSection tabsData={DetailCourseTabs} />
        </Col>
      </Row>
    </div>
  );
};
export default CourseDetailPage;
