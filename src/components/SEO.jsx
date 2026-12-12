
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.onetouchsolutions.lk";

export default function SEO({
    title,
    description,
    path = "/",
    noIndex = false,
    image = `${SITE_URL}/og-image.jpg`,
}) {
    const canonicalUrl = `${SITE_URL}${path}`;

    return (
        <Helmet>
            <title>{title}</title>

            <meta name="description" content={description} />

            <meta
                name="robots"
                content={noIndex ? "noindex, nofollow" : "index, follow"}
            />

            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="OneTouch Solutions" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
}
