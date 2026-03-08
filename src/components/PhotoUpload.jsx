
import { useState } from "react";
import { Upload, CheckCircle } from "lucide-react";
import { toast } from 'react-toastify';

const PhotoUpload = ({ data, setData }) => {

  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

 const handlePhotoChange = (e) => {

  const file = e.target.files[0];

  if (!file) return;

  // validate image type
  if (!file.type.startsWith("image/")) {
    toast.warn("Please upload a valid image file");
    return;
  }

  // validate size (max 2MB)
  const maxSize = 2 * 1024 * 1024;

  if (file.size > maxSize) {
    toast.warn("Image must be smaller than 2MB");
    return;
  }

  // create preview
  const imagePreview = URL.createObjectURL(file);
  setPreview(imagePreview);

  // simulate upload
  setUploading(true);

  setTimeout(() => {
    setData({
      ...data,
      photo: imagePreview
    });

    setUploading(false);
    setUploaded(true);
    toast.success("Photo uploaded successfully");

  }, 1200);

};

  return (
    <div className="bg-white shadow rounded-lg p-4 space-y-4">

      <h2 className="font-semibold text-red-500">
        Profile Photo
      </h2>

      {/* Preview */}
      {preview && (
        <div className="flex justify-center">
          <img src={preview} alt="Preview"
            className="w-32 h-32 rounded-full object-cover border"/>
        </div>
      )}

      {/* Upload input */}
      <div className="flex justify-center">

        <label className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded cursor-pointer">

          <Upload size={18} />
          Upload Photo

          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />

        </label>

      </div>

      {/* Uploading state */}
      {uploading && (
        <p className="text-center text-sm text-gray-500">
          Uploading photo...
        </p>
      )}

      {/* Uploaded state */}
      {uploaded && !uploading && (
        <div className="flex justify-center items-center gap-1 text-green-600 text-sm">

          <CheckCircle size={16} />
          Photo uploaded successfully

        </div>
      )}

    </div>
  );
};

export default PhotoUpload;