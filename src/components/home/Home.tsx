import { About, Calc, Intro, Discount } from "./components"

export const Home = () => {
    return (
        <div>
            <Intro />
            <Calc />
            <About />
            <Discount />
        </div>
    )
}