import { useEffect, useState } from "react";
import SiteButton from "../../features/buttons/SiteButton";
import ButtonTypes from "../../features/buttons/types/buttonTypes";
import "../../features/buttons/ui/SiteButton.css";
import SectionCard from "../../features/section_card/SectionCard";
import "./ui/Home.css"
// import Label from "../../features/label/Label";
// import LabelTypes from "../../features/label/types/LabelTypes";

export default function Home() {
    const [homePageContent, setHomePageContent] = useState<homePageContent | null>(null);
    useEffect(() => { setTimeout(() => { setHomePageContent(homePageJSON) }, 300); }, [])
    return <>
        <h1>HOME <i className="bi bi-house"></i></h1>
        <SiteButton buttonType={ButtonTypes.Red} text="Red"></SiteButton>
        <SiteButton buttonType={ButtonTypes.Red} text="White"></SiteButton>
        <div className="content-container">
            {homePageContent?.sections.map(sec => (
                <SectionCard section={sec} key={sec.title} />
            ))}
        </div>
    </>;
}

type homePageSection = {
    imageUrl: string,
    title: string,
    slug: string
};

type homePageContent =
    {
        sections: Array<homePageSection>,
    }

const homePageJSON =
{
    "sections":
        [
            {
                "imageUrl": "/img/big-ps5full.png.webp",
                "title": "Консоли",
                "slug": " "
            },
            {
                "imageUrl": "/img/image19full.png.webp",
                "title": "Ноутбуки",
                "slug": " "

            },
            {
                "imageUrl": "/img/image24full.png.webp",
                "title": "Телевизоры",
                "slug": " "

            },
            {
                "imageUrl": "/img/wide-noutfull.png.webp",
                "title": "Экшн камеры",
                "slug": " "

            },
            {
                "imageUrl": "/img/wide-photoofull.png.webp",
                "title": "Фотоапараты",
                "slug": " "

            },
            {
                "imageUrl": "/img/image24full.png.webp",
                "title": "Мониторы",
                "slug": " "
            },
            {
                "imageUrl": "/img/wide-garminfull.png.webp",
                "title": "garminfull",
                "slug": " "
            },
            {
                "imageUrl": "/img/big-kitchenfull.png.webp",
                "title": "kitchenfull",
                "slug": " "
            },
            {
                "imageUrl": "/img/home-carefull.png.webp",
                "title": "home-carefull",
                "slug": " "
            },

            {
                "imageUrl": "/img/gaming-micefull.png.webp",
                "title": "micefull",
                "slug": " "
            },
            {
                "imageUrl": "/img/gaming-acsfull.png.webp",
                "title": "acsfull",
                "slug": " "
            },

            {
                "imageUrl": "/img/headphonesfull.png.webp",
                "title": "headphonesfull",
                "slug": " "
            },

        ]
}