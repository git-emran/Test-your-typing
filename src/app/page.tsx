
import { faker } from "@faker-js/faker"


const word = faker.word.words(20)
function App() {
  return (
    <div className="">{word}</div>
  )
}

export default App
