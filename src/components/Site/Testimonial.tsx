import React from 'react';
import {ArrowUpRight, Quote} from 'lucide-react';
import Image from "next/image";
import project_img1 from "../../../public/images/project_img1.png";
import Link from "next/link";



function ProjectSection() {
    return (
        <section className="border-b border-[#dedede]">
            <div className="wrapper">
                <div className="py-[128px] px-[44px]">
                    <div className="grid grid-cols-2 gap-[24px]">
                        <div className="">
                            <Link href="">
                                <figure className="rounded-[16px] h-[363px] overflow-hidden mb-[12px]">
                                    <Image src={project_img1} alt="project_img" className="w-full h-full"/>
                                </figure>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h6 className="text-black text-[18px] leading-[18px] mb-[2px] font-medium">Axiom</h6>
                                        <span className="text-[12px] leading-[12px] text-[#545454] font-bold">Ecommerce Site</span>
                                    </div>
                                    <div>
                                        <Link href="" className="flex text-[12px] leading-[12px] font-medium text-[#545454] items-center"><ArrowUpRight size={16}/> View Project</Link>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="">
                            <Link href="">
                                <figure className="rounded-[16px] h-[363px] overflow-hidden mb-[12px]">
                                    <Image src={project_img1} alt="project_img" className="w-full h-full"/>
                                </figure>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h6 className="text-black text-[18px] leading-[18px] mb-[2px] font-medium">Axiom</h6>
                                        <span className="text-[12px] leading-[12px] text-[#545454] font-bold">Ecommerce Site</span>
                                    </div>
                                    <div>
                                        <Link href="" className="flex text-[12px] leading-[12px] font-medium text-[#545454] items-center"><ArrowUpRight size={16}/> View Project</Link>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="">
                            <Link href="">
                                <figure className="rounded-[16px] h-[363px] overflow-hidden mb-[12px]">
                                    <Image src={project_img1} alt="project_img" className="w-full h-full"/>
                                </figure>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h6 className="text-black text-[18px] leading-[18px] mb-[2px] font-medium">Axiom</h6>
                                        <span className="text-[12px] leading-[12px] text-[#545454] font-bold">Ecommerce Site</span>
                                    </div>
                                    <div>
                                        <Link href="" className="flex text-[12px] leading-[12px] font-medium text-[#545454] items-center"><ArrowUpRight size={16}/> View Project</Link>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="">
                            <Link href="">
                                <figure className="rounded-[16px] h-[363px] overflow-hidden mb-[12px]">
                                    <Image src={project_img1} alt="project_img" className="w-full h-full"/>
                                </figure>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h6 className="text-black text-[18px] leading-[18px] mb-[2px] font-medium">Axiom</h6>
                                        <span className="text-[12px] leading-[12px] text-[#545454] font-bold">Ecommerce Site</span>
                                    </div>
                                    <div>
                                        <Link href="" className="flex text-[12px] leading-[12px] font-medium text-[#545454] items-center"><ArrowUpRight size={16}/> View Project</Link>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div className="mt-[64px] ">
                        <Link href="" className="text-[18px] leading-[18px] text-black font-medium flex items-center justify-center w-fit mx-auto">View all my projects <ArrowUpRight size={18}/></Link>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default ProjectSection;
