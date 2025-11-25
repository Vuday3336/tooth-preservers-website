"use client"
import { Tab, TabScreen, Tabs } from "react-tabs-scrollable";
import banner from "../../assets/images/banners/blogs.png";
import BreadCrumb from "../common/BreadCrumb";
import BlogListCard from "../BlogListCard";
import { useEffect, useState } from "react";
import { useBlogData } from "../../controller/blogDataContext";
import { HomeLink } from "../header/Navbar";
import BlogsPageCard from "../BlogsPageCard";
import "react-tabs-scrollable/dist/rts.css";
import { getblogs } from "@/services/api";
import Heading from "../common/Heading";
import aboutBg from "../../assets/images/landing/bgdots.png";


const Blogs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const blogsData = useBlogData()?.allblogs?.filter((blog) => blog.type === 0);
  const [articles, setarticles] = useState([]);

  useEffect(() => {
    const fetchBlogs= async () => {
      try {
        const response = await getblogs("");
        if (response && response.data) {
          setarticles(response.data);
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    fetchBlogs();
  }, []);
  const onTabClick = (e, index) => {
    setActiveTab(index);
  };
  const breadCrumb = [
    { href: "/blogs", title: "Blog" },
  ];
  return (
    <div style={{ backgroundImage: `url(${aboutBg.src})` }}>
      <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
          <img src={banner.src} alt="banner" className="w-full" />
      </div>
      <div>
        <BreadCrumb linkData={breadCrumb} />
      </div>
      <div className="max-w-7xl container">
                <div className="mt-6">
                    <Heading text={"Blog"} center={true} bgsize="70px"/>
                </div>
            </div>
      <section>
        <div className="max-w-7xl m-auto mobile-gap-x">
          {/* <h2 className="text-theme text-2xl font-semibold highlight-border highlight-border-left">
            Blogs
          </h2> */}
          <div>

              <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 pb-10">
                {articles?.map((blog) => (
                    <BlogsPageCard blogData={blog} key={blog.id} />
                  ))}
              </div>

          </div>
        </div>
      </section>
    </div>
  );
};
export default Blogs;
