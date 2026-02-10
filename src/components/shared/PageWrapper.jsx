import AnimatedBackground from "./AnimatedBackground";

function PageWrapper({ children }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
      <AnimatedBackground />
      {children}
    </div>
  );
}

export default PageWrapper;
