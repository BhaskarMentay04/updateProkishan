import React, { useState } from 'react';

const DiseaseIdentifier = () => {
  const [image, setImage] = useState(null);
  const [diseaseInfo, setDiseaseInfo] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        // Placeholder for AI model call
        // In a real application, you would send the image to a server
        // with a machine learning model for disease identification.
        // For this example, we'll use a mock response.
        setTimeout(() => {
          setDiseaseInfo({
            name: 'Apple Scab',
            solution: 'Apply a fungicide containing myclobutanil or captan. Rake and destroy fallen leaves and fruit to reduce the source of infection.',
          });
        }, 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Plant Disease Identifier</h1>
      <div className="mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
        />
      </div>
      {image && (
        <div className="mb-4">
          <img src={image} alt="Uploaded Plant" className="max-w-sm mx-auto rounded-lg shadow-md" />
        </div>
      )}
      {diseaseInfo ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-2">Disease Detected: {diseaseInfo.name}</h2>
          <h3 className="text-lg font-semibold mb-2">Recommended Solution:</h3>
          <p>{diseaseInfo.solution}</p>
        </div>
      ) : (
        image && <p className="text-center">Detecting disease...</p>
      )}
       {!diseaseInfo && !image && (
        <p className="text-center text-gray-500">No disease detected. Please try another image.</p>
      )}
    </div>
  );
};

export default DiseaseIdentifier;
