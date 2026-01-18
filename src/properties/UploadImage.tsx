import { useState } from "react";
import { MdDelete } from "react-icons/md";

function UploadImage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
  };

  const removeImage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setImageUrl(null);
  };

  return (
    <div
      className="w-[80%] m-auto
     h-[600px] p-6"
    >
      <label htmlFor="inputimg" className="cursor-pointer block w-full h-full">
        <input
          id="inputimg"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />

        {imageUrl ? (
          <div className="relative w-full h-full">
            <img
              src={imageUrl}
              alt="preview"
              className="w-full h-full object-cover rounded-2xl"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 bg-white rounded-full p-1 
              shadow hover:bg-gray-100 transition"
            >
              <MdDelete size={20} />
            </button>
          </div>
        ) : (
          <div
            className="bg-[#8f8f90] w-full h-full rounded-2xl flex items-center justify-center text-center
                       outline outline-2 outline-dashed outline-[#0277Bd] outline-offset-[17px] p-[16px]"
          >
            <div className="flex flex-col items-center gap-[10px]">
              <div className="bg-[#F2F2F2] rounded-lg p-8 flex justify-center items-center">
                <svg
                  width="43"
                  height="43"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4844 13.1396L13.3644 16.0196L16.2444 13.1396"
                    stroke="#636161"
                    strokeWidth="1.06579"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.3672 4.5V15.9412"
                    stroke="#636161"
                    strokeWidth="1.06579"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22.5 13.7021C22.5 18.6746 19.125 22.7021 13.5 22.7021C7.875 22.7021 4.5 18.6746 4.5 13.7021"
                    stroke="#636161"
                    strokeWidth="1.06579"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h1 className="text-white font-normal text-[16px] leading-5 text-center">
                Drag & Drop File Here
                <span> Drag and Drop Your File Here</span>
              </h1>
            </div>
          </div>
        )}
      </label>
    </div>
  );
}

export default UploadImage;
