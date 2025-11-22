import DomeGallery from "./DomeGallery";

export function Hero() {
  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {/* Dome Gallery with grayscale filter */}
      <div className="absolute inset-0">
        <DomeGallery
          
            grayscale={true}
            imageBorderRadius="20px"
            minRadius={1000}
              maxVerticalRotationDeg= {0}
     
          
        />
      </div>

      {/* Company Name - Fixed to use standard h1 */}
     

      {/* Enhanced gradient overlay for better text readability */}
      <div
        className="absolute bottom-0 left-0 w-full h-32 z-10"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
        }}
      />
    </div>
  );
}
