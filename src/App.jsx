import React from "react";
import { useEmailProcessor } from "./useApp";

const EmailProcessor = () => {
  const { images, handleImageSelect, failedImageIndex } = useEmailProcessor();

  return (
    <div className="container">
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageSelect}
        className="file-input"
      />

      <div className="image-list">
        {images.map((img, index) => (
          <div
            key={index}
            className={`image-item ${index === failedImageIndex ? "failed" : ""}`}
          >
            <img
              src={img.url}
              alt={`img-${index}`}
              className="image-preview"
            />

            <div className="image-details">
              <p><strong>Status:</strong> {img.status}</p>
              {img.email && <p><strong>Email:</strong> {img.email}</p>}
              {img.status === "no-email" && <p>No email found</p>}
              {img.status === "api-failed" && (
                <p className="error-text">
                  API failed for extracted email: {img.email}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmailProcessor;
