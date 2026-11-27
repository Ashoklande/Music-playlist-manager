import React from 'react'

const InputBox = ({type,placeholder,value,onchangeEvent,keyDownEvent,style}) => {
  return (
    <input
              type={type}
              placeholder={placeholder}
              value={value}
              onChange={(e) => onchangeEvent(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") keyDownEvent();
              }}
              className={style}
            />
  )
}

export default InputBox