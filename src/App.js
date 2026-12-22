
import styled from "styled-components";
import Navi from "./components/Navi";
import FeatureItem from "./components/FeatureItem";
import "./App.css";

export default function App() {

    let features = [
        {
            id: 1,
            icon: "🎾",
            title: "Training",
            description: "Improve your technique with professional coaches."
        },
        {
            id: 2,
            icon: "👥",
            title: "Community",
            description: "Meet other tennis lovers and play together."
        },
        {
            id: 3,
            icon: "🏆",
            title: "Tournaments",
            description: "Join club tournaments and challenge yourself."
        }
    ];

    let Container = styled.section`
        width: 100%;
        background-color: white;
    `;

    let Hero = styled.section`
        min-height: 260px;
        padding: 35px 6%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        background-image: linear-gradient(
            to right,
            rgba(0, 40, 20, 0.85),
            rgba(0, 40, 20, 0.1)
        ), url("https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1400");
        background-size: cover;
        background-position: center;
        color: white;
    `;

    let Title = styled.h1`
        font-size: 40px;
        margin: 0 0 10px;
    `;

    let Description = styled.p`
        font-size: 17px;
        line-height: 1.5;
        margin-bottom: 18px;
    `;

    let Button = styled.button`
        background-color: #b8f45b;
        color: black;
        border: none;
        border-radius: 9px;
        padding: 12px 27px;
        font-size: 15px;
        font-weight: bold;
        cursor: pointer;
        width: fit-content;

        &:hover {
            background-color: #a1dc43;
        }
    `;

    let Features = styled.section`
        display: flex;
        gap: 15px;
        padding: 25px 6%;
    `;

    let Footer = styled.footer`
        background-color: #064e3b;
        color: white;
        text-align: center;
        padding: 14px;
        font-size: 13px;
    `;

    return (
        <Container>

            <Navi />

            <Hero id="home">

                <Title>
                    Welcome to
                    <br />
                    Tennis Club
                </Title>

                <Description>
                    Play, train and improve your tennis skills
                    <br />
                    with our friendly community.
                </Description>

                <Button>
                    Join the Club
                </Button>

            </Hero>

            <Features id="programs">

                {
                    features.map((feature) => (
                        <FeatureItem
                            key={feature.id}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))
                }

            </Features>

            <Footer id="contact">
                © 2025 Tennis Club. All rights reserved.
            </Footer>

        </Container>
    )
}
