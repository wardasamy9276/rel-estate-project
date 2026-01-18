import ProudectTypeHeader from "./ProudectTypeHeader";
import UploadImage from "./UploadImage";
import PropertyList from "./PropertyList";
interface PropertiesProps {
  classname?: string;
}

export default function Properties({ classname }: PropertiesProps) {
  return (
    <div className={`w-full min-h-screen bg-gray-100 p-10 ${classname || ""}`}>
      {/* Header */}
      <div className="ounded-lg p-6 mb-6 shadow-md">
        <ProudectTypeHeader />
      </div>

      {/* Upload Section */}
      <div className="w-full bg-white rounded-lg p-6 shadow-md">
        <UploadImage />
      </div>
      <PropertyList />
    </div>
  );
}
