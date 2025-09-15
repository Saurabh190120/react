import React from 'react'
import { useRef,useState } from 'react';
const TvSerial = () => {
  const serials = [
    {
      id: 1,
      title: "Mahabharat - Episode 1",
      src: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      title: "Ramayan - Episode 1",
      src: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: 3,
      title: "Comedy Show Clip",
      src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    },
    {
      id: 4,
      title: "Drama Serial Scene",
      src: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
    },
  ];
  const videoRefs = useRef([]);
  const [currentVideo, setCurrentVideo] = useState(null);

  const handlePlay = (index) => {
    // Pause any previously playing video
    if (currentVideo !== null && currentVideo !== index) {
      videoRefs.current[currentVideo].pause();
      videoRefs.current[currentVideo].currentTime = 0; // optional reset
    }
    setCurrentVideo(index);
  };
  return (
    <>
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        📺 TV Serial Episodes
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serials.map((serial, index) => (
          <div
            key={serial.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <video
              ref={(el) => (videoRefs.current[index] = el)}
              controls
              className="w-full h-56 object-cover"
              src={serial.src}
              onPlay={() => handlePlay(index)}
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-700">
                {serial.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default TvSerial