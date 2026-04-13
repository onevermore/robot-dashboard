interface Props {
    onClick?: () => void
    disabled?: boolean
    children: React.ReactNode
    type?: 'button' | 'submit'
}

export default function Button({ onClick, disabled = false, children, type = 'button'}: Props) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
            {children}
        </button>
    )
}