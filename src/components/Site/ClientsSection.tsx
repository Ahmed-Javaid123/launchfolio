import React from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import user_img from "../../../public/images/user_img.avif";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from 'lucide-react';
function Faq() {
    return (
        <section className="border-b border-[#dedede]">
            <div className="wrapper">
                <div className="py-[128px] px-[44px] grid grid-cols-[54.3%_42.5%] gap-[32px] items-start">
                    <div>
                        <div className="text-[64px] leading-[64px] text-black font-medium mb-[64px]">
                            <div>Your questions</div>
                            <h2 className="text-[#828282]">answered.</h2>
                        </div>
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full flex gap-[16px] flex-col"
                            defaultValue="item-1"
                        >
                            <AccordionItem value="item-1" className="border border-[#dedede] pt-[17px]  rounded-[16px] bg-white shadow">
                                <AccordionTrigger className="py-0 px-[16px] pb-[17px] overflow-hidden">
                                    <div className="text-[16px] leading-[16px] text-black text-bold flex gap-[20px]">
                                        <span className="text-[#545454] transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">01</span> 
                                        <span className="transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">How long does a typical project take to complete?</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 p-[16px] border-t border-[#dedede] text-[14px] font-semibold">
                                    <p>
                                        Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-2" className="border border-[#dedede] pt-[17px]  rounded-[16px] bg-white shadow">
                                <AccordionTrigger className="py-0 px-[16px] pb-[17px] overflow-hidden">
                                    <div className="text-[16px] leading-[16px] text-black text-bold flex gap-[20px]">
                                        <span className="text-[#545454] transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">02</span>
                                        <span className="transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">How long does a typical project take to complete?</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 p-[16px] border-t border-[#dedede] text-[14px] font-semibold">
                                    <p>
                                        Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3" className="border border-[#dedede] pt-[17px]  rounded-[16px] bg-white shadow">
                                <AccordionTrigger className="py-0 px-[16px] pb-[17px] overflow-hidden">
                                    <div className="text-[16px] leading-[16px] text-black text-bold flex gap-[20px]">
                                        <span className="text-[#545454] transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">03</span>
                                        <span className="transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">How long does a typical project take to complete?</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 p-[16px] border-t border-[#dedede] text-[14px] font-semibold">
                                    <p>
                                        Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4" className="border border-[#dedede] pt-[17px]  rounded-[16px] bg-white shadow">
                                <AccordionTrigger className="py-0 px-[16px] pb-[17px] overflow-hidden">
                                    <div className="text-[16px] leading-[16px] text-black text-bold flex gap-[20px]">
                                        <span className="text-[#545454] transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">04</span>
                                        <span className="transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">How long does a typical project take to complete?</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 p-[16px] border-t border-[#dedede] text-[14px] font-semibold">
                                    <p>
                                        Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-5" className="border border-[#dedede] pt-[17px]  rounded-[16px] bg-white shadow">
                                <AccordionTrigger className="py-0 px-[16px] pb-[17px] overflow-hidden">
                                    <div className="text-[16px] leading-[16px] text-black text-bold flex gap-[20px]">
                                        <span className="text-[#545454] transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">05</span>
                                        <span className="transition-all duration-300 group-data-[state=open]:-translate-x-[40px]">How long does a typical project take to complete?</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 p-[16px] border-t border-[#dedede] text-[14px] font-semibold">
                                    <p>
                                        Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation.
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                    <div className="sticky top-[128px] self-start">
                        <div className="border border-[#dedede] bg-white rounded-[16px] shadow p-[32px]">
                            <figure className="w-[64px] h-[64px] rounded-full overflow-hidden mb-[20px]">
                                <Image src={user_img} alt="user_img"/>
                            </figure>
                            <div>
                                <h3 className="text-[30px] leading-[30px] font-medium mb-[16px]">
                                    <span className="block text-[#828282]">Still not sure?</span>
                                    Book a free discovery call.
                                </h3>
                                <p className="text-[14px] leading-[16px] text-black mb-[30px] font-medium">Learn more about how I work and how I can help you and your business take the next step.</p>
                                <div className="">
                                    <Link href="#" className="schedule_btn">
                                        <CalendarCheck size={18}/> Schedule Now</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Faq;
