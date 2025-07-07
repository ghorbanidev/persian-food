"use client"

import Link from "next/link"
import { Button } from "../../ui/button"

export const HeaderUserSection: React.FC = () => {
    return (
        <Button type="button" size="normal" variant="primary" shape="circle" >
            <Link href="/login">
                ورود
            </Link>
        </Button>
    )
}

