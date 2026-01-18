interface handlBackBoutton {
  title?: string;
  icon?: string;
  className?: string;
}

function BackBoutton({ title, icon, className }: handlBackBoutton) {
  return (
    <div className="flex justify-center">
      <button
        className={`flex justify-center items-center 
        gap-2 text-center w-[250px] p-3
     
        border-2 rounded-2xl
        ${className}`}
      >
        {icon && <img src={icon} alt="icon" className="w-5 h-5" />}
        {title}
      </button>
    </div>
  );
}

export default BackBoutton;
