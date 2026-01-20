import React from 'react';
import Link from "next/link";
import blog_img1 from "../../../public/images/blog_img1.png";
import blog_img2 from "../../../public/images/blog_img2.png";
import blog_img3 from "../../../public/images/blog_img3.png";
import { ArrowUpRight } from 'lucide-react';
import Image from "next/image";


function Blog() {
    return (
        <section >
            <div className="wrapper">
                <div className="py-[128px] px-[44px]">
                    <div className="flex justify-between items-end mb-[64px]">
                        <div className="text-[64px] leading-[64px] text-black font-medium">
                            <h2 className="text-[#828282]">From my blog,</h2>
                            design insights.
                        </div>
                        <div>
                            <Link href="" className="flex text-[18px] leading-[18px] font-medium">View All <ArrowUpRight size={18}/></Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-[12px]">
                        <div className="col-span-full border border-[#dedede] bg-white rounded-[16px] shadow ">
                           <Link href="" className="flex">
                               <figure className="h-[500px] w-[488px] shrink-0">
                                   <Image src={blog_img1} alt="blog_img" className="w-full h-full rounded-tl-[16px] rounded-bl-[16px]"/>
                               </figure>
                               <div className="p-[32px] flex justify-center flex-col">
                                   <h4 className="text-[32px] leading-[32px] font-medium text-black mb-[20px]">How designers and developers can actually collaborate.</h4>
                                   <div className="flex gap-[12px] text-[12px] leading-[12px] font-semibold mb-[24px]">
                                       <div className="text-[#545454]">Apr 22, 2025</div>
                                       <div className="text-black">By Joseph Alexander</div>
                                   </div>
                                   <p className="text-[16px] leading-[18px] text-[#545454]">Discover proven strategies to bridge the designer-developer gap. Learn how top teams eliminate handoff friction and ship better products faster through true collaboration.</p>
                               </div>
                           </Link>
                        </div>
                        <div className="border border-[#dedede] bg-white rounded-[16px] shadow">
                           <Link href="">
                               <figure className="h-[275px] w-full ">
                                   <Image src={blog_img2} alt="blog_img" className="w-full h-full rounded-tl-[16px] rounded-tr-[16px]"/>
                               </figure>
                               <div className="p-[32px]">
                                   <h4 className="text-[24px] leading-[24px] font-medium text-black mb-[20px]">Why faster isn't always better.</h4>
                                   <div className="flex gap-[12px] text-[12px] leading-[12px] font-semibold">
                                       <div className="text-[#545454]">Apr 22, 2025</div>
                                       <div className="text-black">By Joseph Alexander</div>
                                   </div>
                               </div>
                           </Link>
                        </div>
                        <div className="border border-[#dedede] bg-white rounded-[16px] shadow">
                            <Link href="">
                                <figure className="h-[275px] w-full ">
                                    <Image src={blog_img3} alt="blog_img" className="w-full h-full rounded-tl-[16px] rounded-tr-[16px]"/>
                                </figure>
                                <div className="p-[32px]">
                                    <h4 className="text-[24px] leading-[24px] font-medium text-black mb-[20px]">Why faster isn't always better.</h4>
                                    <div className="flex gap-[12px] text-[12px] leading-[12px] font-semibold">
                                        <div className="text-[#545454]">Apr 22, 2025</div>
                                        <div className="text-black">By Joseph Alexander</div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Blog;