import icon from "../assets/DeletedCard/Featured icon.png";

type CardProps = {
  title: string;
};

function ProductTypeItem({ title }: CardProps) {
  return (
    <div className="flex justify-end items-center gap-3">
      <img src={icon} alt="icon" />
      <h2 className="text-[#212121]">{title}</h2>
    </div>
  );
}

export default ProductTypeItem;
