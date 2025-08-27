import React from "react";
import Button from "./Button";
import heroImage from "../assests/iphone.webp";
import Image from "next/image";

const Banner = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-primary opacity-20 animate-pulse"></div>
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center z-10">
        {/* Hero Content */}
        <div className="space-y-8 text-center lg:text-left">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Next-Gen Gadgets
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-md mx-auto lg:mx-0">
            Discover the future of technology with our curated collection of cutting-edge gadgets and accessories.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <buton
              className="border border-black px-4 py-2"
            >
              Shop now
            </buton>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-primary rounded-full blur-3xl opacity-30"></div>
          <Image
          src={heroImage}
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
