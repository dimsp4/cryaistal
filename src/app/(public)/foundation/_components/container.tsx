import Loading from "@/components/loading";
import Section1 from "./section-1";

export default function Container() {
  return (
    <Loading>
      <>
        <Section1 />
        {/* <Section2 /> */}
      </>
    </Loading>
  );
}
