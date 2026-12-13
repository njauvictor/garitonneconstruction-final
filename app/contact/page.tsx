import type { Metadata } from "next";
import ContactWithMap from "@/components/blocks/marketing/contact-sections/with-map";
import { getSeoPage } from "@/lib/data";
import { metadataFromSeoPage } from "@/lib/seo";

const FALLBACK_TITLE = "Contact Garitonne Construction | Get a Project Quote";
const FALLBACK_DESCRIPTION =
    "Contact Garitonne Construction for building, civil engineering, and construction project quotes across Kenya. Call +254 707 290 012 or send us your project brief.";

export async function generateMetadata(): Promise<Metadata> {
    const seo = await getSeoPage("/contact");
    return metadataFromSeoPage(seo, "/contact", FALLBACK_TITLE, FALLBACK_DESCRIPTION);
}

export default function ContactPage() {

    return (
        <div>
            <ContactWithMap />
        </div>
    )
}
