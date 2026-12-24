import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { InquiryProvider } from "./lib/inquiry-context";
import { HomePage } from "./pages/HomePage";

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <InquiryProvider>
          <HomePage />
        </InquiryProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
