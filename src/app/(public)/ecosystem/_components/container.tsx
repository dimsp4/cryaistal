"use client";

import dynamic from "next/dynamic";
import ContainerWrapper from "./containerWrapper";
import Section2 from "./section-2";

const Section1 = dynamic(() => import("./section-1"), {
  ssr: false,
})

export default function Container() {
  return (
    <ContainerWrapper isLoaded>
      <Section1 />
      <Section2 />
    </ContainerWrapper>
  );
}
