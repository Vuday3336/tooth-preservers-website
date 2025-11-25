import Image from "next/image";
import Heading from "./Heading";
import BlogsSlider from "../BlogsSliderHome";

import blog from "../../assets/images/home/blogs.png";
import { useEffect, useState } from "react";
import { getblogs } from "@/services/api";

const BlogsSection = () => {
  const [blogs, setBlogs] = useState();
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getblogs("");
        if (response && response.data) {
          setBlogs(response.data);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);
  useEffect(() => {}, [blogs]);
  return (
    <div>
      <div
        className="md:pb-4 pt-8 blogs flex flex-col justify-center container max-w-7xl mobile-gap-x overflow-hidden"
        id="homeBlogs"
      >
        <div>
          <Heading text={"Blogs"} center={true} />
          <p className="mb-16 text-center font-medium">Explore our informative blogs for the latest tips, insights, and trends in dental health and wellness.<br/> Stay updated and enhance your oral care knowledge!
          </p>
          <div className="lg:grid xl:grid-cols-12 lg:grid-cols-12 grid-cols-8 justify-end">
            <div className="lg:col-span-3 col-span-4 md:hidden lg:block">
              {/* <Image width={500} height={600} src={blog.src}/> */}
            </div>
            <div className="lg:col-span-9 col-span-4 lg:pl-20 xl:pl-40  3xl:pl-0">
              <BlogsSlider slides={blogs}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BlogsSection;
