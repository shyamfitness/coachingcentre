import { cn } from "../../utils/cn";
import { patterns } from "../../assets/design";

export default function BackgroundSection({ 
  children, 
  className, 
  pattern = "dots",
  overlay = false,
  image,
  imageOpacity = 0.15,
  patternOpacity = 0.05,
  dark = false
}) {
  return (
    <div className={cn(
      "relative isolate overflow-hidden",
      dark ? "text-white" : "text-gray-900",
      className
    )}>
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${patterns[pattern]})`,
          opacity: patternOpacity
        }}
      />

      {/* Background Image */}
      {image && (
        <div 
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: imageOpacity
          }}
        />
      )}

      {/* Overlay for better text readability */}
      {overlay && (
        <div 
          className={cn(
            "absolute inset-0 -z-10",
            dark ? "bg-gray-900/70" : "bg-white/70"
          )}
        />
      )}

      {/* Content */}
      {children}
    </div>
  );
} 