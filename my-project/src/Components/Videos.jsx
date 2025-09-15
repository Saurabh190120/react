import React from 'react'

const Videos = () => {
   const videos = [
    {
      id: 1,
      title: "Nature Landscape",
      src: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      id: 2,
      title: "Ocean Waves",
      src: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: 3,
      title: "City Timelapse",
      src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    },
  ];

  return (
   <>
  <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        🎥 Video Gallery
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <video
              controls
              className="w-full h-64 object-cover"
              src={video.src}
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-700">
                {video.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
   </>
  )
}

export default Videos