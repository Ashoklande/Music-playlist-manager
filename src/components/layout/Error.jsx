import React from 'react'

export const Error = ({error}) => {
  return (
      <div className="min-h-screen bg-[#090909] p-8 text-center text-red-400">
        {error}
      </div>
    );
}
