import React from "react";

export const Button = ({onClickEvent ,style,text,title,disabled}) => {
  return (
    <button
      onClick={onClickEvent}
      className={style}
      title={title}
      disabled = {disabled}
    >
      {text}
    </button>
  );
};
