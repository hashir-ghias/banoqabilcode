import { FacebookPost } from "../components/facebookpost"
import { Bulb } from "../components/Bulb"

export function Home() {
    return(
        <>
        <h1>hello</h1>
        <FacebookPost
        userName={"Hashir Ghias"}
        description={
          "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates magnam quas error qui fugiat et nihil, cumque culpa odio? Accusantium facilis aliquid ipsam autem?"
        }
        image={"./public/domino-studio-164_6wVEHfI-unsplash.jpg"}
      />
      <Bulb />
        </>
    )
}