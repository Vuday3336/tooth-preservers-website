"use client"
import BreadCrumb from "../common/BreadCrumb";
import banner from "../../assets/images/banners/healthTalk.png";
import { useEffect, useState } from "react";
import BlogsPageCard from "../BlogsPageCard";
import { getHealthVideos } from "@/services/api";
import Heading from "../common/Heading";

const breadCrumb = [
    { href: "/healthTalk", title: "Health Talk" },
];

const HealthTalkNew = () => {
    const [activeButton, setActiveButton] = useState('1');
    const [searchTerm, setSearchTerm] = useState('');
    const [healthtalks, setHealthtalks] = useState([]);
    const [filteredTalks, setFilteredTalks] = useState([]);

    const handleButtonClick = (button) => {
        setActiveButton(button);
        handleVideoTypeChange(button);
    };

    const handleVideoTypeChange = (value) => {
        const selectedValue = value;
        const filtered = healthtalks.filter(healthtalk => 
            healthtalk.category === selectedValue && 
            healthtalk.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredTalks(filtered);
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        // Filter talks based on search input while retaining category filtering
        const selectedCategory = activeButton;
        const filtered = healthtalks.filter(healthtalk => 
            healthtalk.category === selectedCategory && 
            healthtalk.title.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredTalks(filtered);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getHealthVideos("");
                if (response && response.data) {
                    setHealthtalks(response.data);
                    setFilteredTalks(response.data.filter(data => 
                        data.category === "1"
                    )); // Initialize filtered talks
                }
            } catch (error) {
                console.error('Error fetching Health talks:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <div className="md:mt-24 lg:mt-24 lg:pt-10 xl:mt-24 ">
                <img src={banner.src} alt="banner" className="w-full" />
            </div>
            <div>
                <BreadCrumb linkData={breadCrumb} />
            </div>
            <div className="max-w-7xl container">
                <div className="mt-6">
                    <Heading text={"Health Talks"} center={true} bgsize="180px"/>
                </div>
            </div>
            <section className="max-w-7xl container flex flex-col sm:flex-row justify-between items-center p-4 space-y-4 sm:space-y-0">
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
                    <button
                        className={`px-4 py-2 border border-black rounded-full font-medium text-sm sm:text-base w-full sm:w-auto ${
                            activeButton === '1' ? 'bg-highlight text-white' : 'text-gray-600'
                        }`}
                        onClick={() => handleButtonClick('1')}
                    >
                        Doctor Videos
                    </button>
                    <button
                        className={`px-4 py-2 border border-black rounded-full font-medium text-sm sm:text-base w-full sm:w-auto ${
                            activeButton === '2' ? 'bg-highlight text-white' : 'text-gray-600'
                        }`}
                        onClick={() => handleButtonClick('2')}
                    >
                        Our Celebrities Talk
                    </button>
                </div>
                <div className="relative w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search Topic"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full sm:w-64 md:w-80 pl-4 pr-10 py-2 text-sm border border-black rounded focus:outline-none focus:ring-2 focus:ring-[#1E84B5] focus:border-transparent"
                    />
                    <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21.0002 21L16.6572 16.657M16.6572 16.657C17.4001 15.9141 17.9894 15.0322 18.3914 14.0616C18.7935 13.0909 19.0004 12.0506 19.0004 11C19.0004 9.94942 18.7935 8.90911 18.3914 7.93848C17.9894 6.96785 17.4001 6.08591 16.6572 5.34302C15.9143 4.60014 15.0324 4.01084 14.0618 3.6088C13.0911 3.20675 12.0508 2.99982 11.0002 2.99982C9.9496 2.99982 8.90929 3.20675 7.93866 3.6088C6.96803 4.01084 6.08609 4.60014 5.34321 5.34302C3.84288 6.84335 3 8.87824 3 11C3 13.1218 3.84288 15.1567 5.34321 16.657C6.84354 18.1574 8.87842 19.0002 11.0002 19.0002C13.122 19.0002 15.1569 18.1574 16.6572 16.657Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                </div>
            </section>

            <section className="my-10">
                <div className="max-w-7xl container mobile-gap-x">
                    <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                        {filteredTalks.length > 0 ? (
                            filteredTalks.map((video, index) => (
                                <div key={index}>
                                    <BlogsPageCard blogData={video} />
                                </div>
                            ))
                        ) : (
                            <p>No videos available.</p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HealthTalkNew;
