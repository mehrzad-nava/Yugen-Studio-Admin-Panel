import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import { Col, Row } from "reactstrap";
import CreateTabsWithSection from "../../../common/components/create-tabs/CreateTabsWithSection";
import { AlignJustify, MessageSquare } from "react-feather";
import BlogInfoCard from "./components/BlogInfoCard";
import { getBlogById } from "../../../core/services/blogs/blogs.service";
import BlogMoreDetailsTabs from "./components/more-detail/BlogMoreDetailsTabs";
import BlogCommentList from "./components/comment-blog/BlogCommentList";

const BlogDetailPage = () => {
  const { id } = useParams();
  const { data: blogDetail, isPending } = useQuery({
    queryKey: ["blog", "details", id],
    queryFn: () => getBlogById(id),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  // console.log(blogDetail);
  const DetailBlogsTabs = [
    {
      id: 1,
      title: "جزئیات",
      Icon: AlignJustify,
      Section: BlogMoreDetailsTabs,
      props: { detail: blogDetail?.detailsNewsDto },
    },
    {
      id: 2,
      title: "کامنت‌ها",
      Icon: MessageSquare,
      Section: BlogCommentList,
    },
  ];
  return (
    <div className="app-user-view">
      <BreadCrumbs
        title="جزئیات بلاگ"
        data={[{ title: "بلاگ‌ها", link: "/blogs" }, { title: "جزئیات بلاگ" }]}
      />
      <Row>
        <Col xl="4" lg="5" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <BlogInfoCard detail={blogDetail?.detailsNewsDto} />
        </Col>
        <Col xl="8" lg="7" xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <CreateTabsWithSection tabsData={DetailBlogsTabs} />
        </Col>
      </Row>
    </div>
  );
};

export default BlogDetailPage;
