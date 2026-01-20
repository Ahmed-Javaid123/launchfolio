import React from 'react';
import Image from "next/image";
import user_img from "../../../public/images/user_img.avif";


function Testimonial() {
    return (
        <section className="border-b border-[#dedede]">
            <div className="wrapper">
                <div className="py-[64px] px-[44px] text-center">
                    <p className="text-[28px] leading-[28px] font-medium mb-[24px] w-[70%] mx-auto">"Working with Joseph felt like having a seasoned design partner <strong>who truly understood our vision for Zazzle</strong> and brought it to life in ways we hadn't even imagined."</p>
                    <div className="flex gap-[10px] mt-auto text-left justify-center">
                        <figure className="w-[38px] h-[38px] rounded-full overflow-hidden shrink-0">
                            <Image src={user_img} alt="user_img" />
                        </figure>
                        <div className="font-semibold">
                            <h6 className="text-black text-[14px] leading-[14px] ">Thomas Weber</h6>
                            <span className="text-[12px] leading-[12px]">Co-founder of Zazzle</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonial;
