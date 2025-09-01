import { useState } from "react";
import Tesseract from "tesseract.js";

export const useEmailProcessor = () => {
  const [images, setImages] = useState([]);
  const [stopProcessing, setStopProcessing] = useState(false);
  const [failedImageIndex, setFailedImageIndex] = useState(null);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []);
    const filesWithInfo = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      status: "pending",
      email: null,
    }));

    setImages(filesWithInfo);
    setStopProcessing(false);
    setFailedImageIndex(null);

    processImagesSequentially(filesWithInfo);
  };

  const processImagesSequentially = async (files) => {
    for (let i = 0; i < files.length; i++) {
      if (stopProcessing) break;

      let updated = [...files];
      updated[i].status = "processing";
      setImages([...updated]);

      try {
        const { data: { text } } = await Tesseract.recognize(
          files[i].file,
          "eng"
        );

        const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+/);
        if (!match) {
          updated[i].status = "no-email";
          setImages([...updated]);
          continue;
        }

        const email = match[0];
        updated[i].email = email;

        const apiSuccess = await fakeApiCall(email);

        if (apiSuccess) {
          updated[i].status = "success";
        } else {
          updated[i].status = "api-failed";
          setStopProcessing(true);
          // setFailedImageIndex(i);
          // break;
        }

        setImages([...updated]);
      } catch (error) {
        console.error(error);
        updated[i].status = "error";
        setImages([...updated]);
        // break;
      }
    }
  };

  const fakeApiCall = async (email) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return email !== "fail@domain.com"; // simulate success except one
  };

  return {
    images,
    handleImageSelect,
    failedImageIndex,
  };
};
