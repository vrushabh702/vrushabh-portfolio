// components/VideoReelSection.tsx
import type { FC } from "react"

const VideoReelSection: FC = () => (
  <section className="theme-light flex flex-col items-center py-16 px-4 ">
    <div className="max-w-[640px] w-full flex flex-col items-start">
      <span className="h5 mb-4">Video Reel</span>
      <h2 className="h2 mb-6">Unlock The Greatest Value Possible</h2>
      <p className="text-gray mb-12">
        Design, business understanding, ability to put themselves in the
        merchant's shoes meant to partner.
      </p>

      {/* Video Thumbnail */}
      <div className="rounded-lg overflow-hidden mb-12 w-full h-[284px] flex items-center justify-center relative shadow-lg">
        {/* Replace `/video-thumb.jpg` with your actual thumbnail, or implement a <video> if needed */}
        <img
          src="/video-thumb.jpg"
          alt="Unlock The Greatest Value Possible"
          className="w-full h-full object-cover"
        />
        {/* Play Button Overlay */}
        <button
          aria-label="Play video"
          className="absolute flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(239,109,88,0.7)] hover:bg-[#EF6D58] transition-colors duration-200 focus:outline-none"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="white" fillOpacity="0.15" />
            <polygon points="13,11 23,16 13,21" fill="white" />
          </svg>
        </button>
        {/* Video Duration */}
        <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-white bg-opacity-90 text-xs font-semibold text-[#391400]">
          1:45
        </span>
      </div>

      {/* Section Texts */}
      <p className="text mb-4">
        Ability to put themselves in the merchant’s shoes. It is meant to
        partner on the long run, and work as an extension of the merchant’s
        team.
      </p>
      <p className="text">
        A digital agency is a business you hire to outsource your digital
        marketing efforts, instead of handling in-house. They can provide your
        business with a variety of digital solutions to promote your product or
        service online and help you.
      </p>
    </div>
  </section>
)

export default VideoReelSection
