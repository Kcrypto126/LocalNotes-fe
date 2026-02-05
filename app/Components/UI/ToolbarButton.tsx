import React from "react"
import { Icon } from "@iconify/react"

type Props = {
  icon: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
}

const ToolbarButton = React.memo(
  ({ icon, active, disabled, onClick }: Props) => {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`p-1 rounded
          ${active ? "bg-gray-200" : "hover:bg-gray-100"}
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        <Icon icon={icon} className="w-5 h-5" />
      </button>
    )
  }
)

export default ToolbarButton
