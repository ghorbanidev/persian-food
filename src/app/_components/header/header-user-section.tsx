import Link from "next/link"

export const HeaderUserSection: React.FC = () => {
    return (
        <Link
            href="/login"
            className="inline-block lg:mt-0 px-8 py-2 bg-primary text-white rounded-full hover:bg-primary-hover transition-colors duration-300"
        >
            ورود
        </Link>
    )
}

