"use client";
import React from "react";
import Header from "@/app/tugasLimaSatu/page";
import Banner from "@/app/tugasLimaDua/page";
import LeftAside from "@/app/tugasLimaTiga/page";
import RightAside from "@/app/tugasLimaEmpat/page";
import MainContent from "@/app/tugasLimaLima/page";
import LowContent from "@/app/tugasLimaEnam/page";
import Footer from "@/app/tugasLimaTujuh/page";

export default function Page() {
  return (
    <div className="flex flex-col h-screen border-4 border-white">
      <Header />
      <div className="flex flex-1">
        <LeftAside />
        <div className="flex flex-col flex-1 mx-1 my-1">
          <Banner />
          <MainContent />
          <LowContent />
        </div>
        <RightAside />
      </div>
      <Footer />
    </div>
  );
}
