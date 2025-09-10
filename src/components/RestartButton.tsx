'use client'

import { useRef } from "react";
import { MdRefresh } from "react-icons/md";

const RestartButton = ({
  onRestart: handleRestart,
  className = "",

}: { onRestart: () => void; className?: string }) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const handleClick = () => {
    buttonRef.current?.blur(),
      handleRestart()
  }
  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`block rounded px-8 py-2 hover:bg-slate-700/50 ${className}`}
    >
      <MdRefresh className="w-10 h-10" />

    </button>
  )
}

export default RestartButton
