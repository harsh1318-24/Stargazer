import React from "react";

const Button = ({
  title,
  id,
  rightIcon,
  leftIcon,
  containerClass = "",
}) => {
  return (
    <button
      id={id}
      className={`group relative z-10 flex w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black transition-all duration-300 hover:scale-105 ${containerClass}`}
    >
      {leftIcon}

      <span className="relative inline-flex overflow-hidden font-sans text-xs font-semibold uppercase tracking-wider">
        {title}
      </span>

      {rightIcon}
    </button>
  );
};

export default Button;